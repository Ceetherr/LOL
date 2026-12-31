import type {
  ConcurrencyEvent,
  Diagnostic,
  GoRunResult,
  PlaygroundFile,
  TestResult,
  TraceFrame,
  TraceVar,
} from '../types';
import {
  type BlockStmt,
  type Expr,
  type FuncDecl,
  type GoFileAST,
  type ParamDecl,
  type Stmt,
  type TypeDecl,
  type TypeExpr,
  checkGoAST,
  formatTypeExpr,
  parseGoFile,
} from './goParser';
import { typeCheckGoFiles } from './goTypeCheck';

// ==================== RUNTIME VALUES ====================

interface Cell {
  type: string;
  val: GoVal;
}

interface ArrayObj {
  kind: 'array';
  elemType: string;
  elems: Cell[];
  typeName?: string;
}

interface SliceObj {
  kind: 'slice';
  elemType: string;
  backing: Cell[];
  offset: number;
  len: number;
  cap: number;
  isNil: boolean;
  typeName?: string;
}

interface MapObj {
  kind: 'map';
  keyType: string;
  valType: string;
  entries: Map<string, { key: GoVal; cell: Cell }>;
  isNil: boolean;
  typeName?: string;
}

interface StructObj {
  kind: 'struct';
  typeName: string;
  fields: Map<string, Cell>;
  embeddedOrder: string[];
}

interface PtrObj {
  kind: 'ptr';
  targetType: string;
  cell: Cell | null; // null = nil pointer
}

interface ChanObj {
  kind: 'chan';
  id: string;
  name: string;
  elemType: string;
  cap: number;
  buffer: GoVal[];
  closed: boolean;
  isNil: boolean;
}

interface WaitGroupObj {
  kind: 'wg';
  counter: number;
}

interface MutexObj {
  kind: 'mutex';
  locked: boolean;
}

interface ErrorObj {
  kind: 'error';
  message: string;
  wrapped?: GoVal[];
}

interface FuncObj {
  kind: 'func';
  name: string;
  params: ParamDecl[];
  returns: ParamDecl[];
  body?: BlockStmt;
  closureEnv?: Env;
  native?: (args: GoVal[], ctx: ExecCtx) => Generator<SchedYield, GoVal, unknown> | GoVal;
}

interface TestingTObj {
  kind: 'testingT';
  name: string;
  failed: boolean;
  fatalAborted: boolean;
  logs: string[];
  errors: string[];
  subtests: TestResult[];
}

interface PkgObj {
  kind: 'pkg';
  name: string;
  members: Map<string, GoVal>;
}

interface TupleObj {
  kind: 'tuple';
  values: GoVal[];
}

type GoVal =
  | { kind: 'int'; value: number; typeName?: string }
  | { kind: 'float'; value: number; typeName?: string }
  | { kind: 'bool'; value: boolean; typeName?: string }
  | { kind: 'string'; value: string; typeName?: string }
  | { kind: 'rune'; value: number; char: string; typeName?: string }
  | { kind: 'nil' }
  | ArrayObj
  | SliceObj
  | MapObj
  | StructObj
  | PtrObj
  | ChanObj
  | WaitGroupObj
  | MutexObj
  | ErrorObj
  | FuncObj
  | TestingTObj
  | PkgObj
  | TupleObj;

// Control-flow signals
class ReturnSignal {
  constructor(public values: GoVal[]) {}
}
class BreakSignal {}
class ContinueSignal {}
class PanicSignal {
  constructor(public value: GoVal, public line: number) {}
}
class FatalTestSignal {}

// ==================== ENVIRONMENT ====================

class Env {
  public vars = new Map<string, Cell>();
  public types = new Map<string, TypeDecl>();
  constructor(public parent: Env | null = null) {}

  define(name: string, type: string, val: GoVal): Cell {
    const c: Cell = { type, val };
    if (name !== '_') this.vars.set(name, c);
    return c;
  }

  getCell(name: string): Cell | undefined {
    const c = this.vars.get(name);
    if (c) return c;
    return this.parent?.getCell(name);
  }

  getType(name: string): TypeDecl | undefined {
    const t = this.types.get(name);
    if (t) return t;
    return this.parent?.getType(name);
  }

  collectAllLocals(): TraceVar[] {
    const out: TraceVar[] = [];
    const seen = new Set<string>();
    let cur: Env | null = this;
    while (cur && cur.parent !== null) {
      for (const [name, cell] of cur.vars.entries()) {
        if (!seen.has(name) && cell.val.kind !== 'pkg' && cell.val.kind !== 'func') {
          seen.add(name);
          out.push({
            name,
            type: cell.type || inferValType(cell.val),
            value: formatGoVal(cell.val, 'short'),
          });
        }
      }
      cur = cur.parent;
    }
    return out.reverse();
  }
}

// ==================== SCHEDULER TYPES ====================

interface SelectEvalCase {
  kind: 'send' | 'recv';
  chan: ChanObj;
  sendVal?: GoVal;
}

type SchedYield =
  | { op: 'tick'; line: number; funcName: string; env: Env }
  | { op: 'spawn'; fn: () => Generator<SchedYield, void, unknown>; label: string; line: number }
  | { op: 'send'; chan: ChanObj; val: GoVal; line: number }
  | { op: 'recv'; chan: ChanObj; line: number; onResult: (val: GoVal, ok: boolean) => void }
  | { op: 'select'; cases: SelectEvalCase[]; hasDefault: boolean; line: number; onPick: (idx: number, val?: GoVal, ok?: boolean) => void }
  | { op: 'wg_wait'; wg: WaitGroupObj; line: number }
  | { op: 'mutex_lock'; mu: MutexObj; line: number }
  | { op: 'sleep'; ms: number; line: number };

interface Goroutine {
  id: string;
  label: string;
  gen: Generator<SchedYield, void, unknown>;
  status: 'ready' | 'blocked_send' | 'blocked_recv' | 'blocked_select' | 'blocked_wg' | 'blocked_mutex' | 'sleeping' | 'done';
  waitingSend?: { chan: ChanObj; val: GoVal; line: number };
  waitingRecv?: { chan: ChanObj; line: number; onResult: (v: GoVal, ok: boolean) => void };
  waitingSelect?: { cases: SelectEvalCase[]; line: number; onPick: (idx: number, val?: GoVal, ok?: boolean) => void };
  waitingWg?: WaitGroupObj;
  waitingMutex?: MutexObj;
  wakeAtMs?: number;
}

interface ExecCtx {
  env: Env;
  pkgEnv: Env;
  methods: Map<string, Map<string, FuncDecl>>; // TypeName -> MethodName -> FuncDecl
  funcFileEnvs: WeakMap<FuncDecl, Env>;
  typeDecls: Map<string, TypeDecl>;
  activePanic: GoVal | null;
  stdout: string[];
  stderr: string[];
  trace: TraceFrame[];
  concurrencyEvents: ConcurrencyEvent[];
  goroutines: Goroutine[];
  channels: ChanObj[];
  virtualTimeMs: number;
  stepCount: number;
  currentGoroutineId: string;
  currentFuncName: string;
  pendingSpawns: { fn: () => Generator<SchedYield, void, unknown>; label: string; line: number }[];
}

// ==================== FORMATTERS & HELPERS ====================

function getValTypeName(v: GoVal): string | null {
  switch (v.kind) {
    case 'struct':
      return v.typeName;
    case 'int':
    case 'float':
    case 'bool':
    case 'string':
    case 'rune':
    case 'array':
    case 'slice':
    case 'map':
      return v.typeName || null;
    default:
      return null;
  }
}

function qualifyTypeName(name: string, ctx?: ExecCtx): string {
  if (!name || name.includes('.') || name === 'struct') return name;
  if (ctx?.typeDecls.has(name)) return `main.${name}`;
  return name;
}

function formatFloat32(val: number): string {
  const f = Math.fround(val);
  if (Object.is(f, -0)) return '-0';
  if (!Number.isFinite(f)) return String(f);
  if (f === 0) return '0';
  // Shortest decimal representation that round-trips identically through float32
  for (let p = 1; p <= 9; p++) {
    const s = f.toPrecision(p);
    if (Math.fround(Number(s)) === f) {
      // Strip trailing zeros after decimal point unless scientific notation
      if (s.includes('e') || s.includes('E')) {
        return s.replace(/(\.\d*?[1-9])0+(e)/i, '$1$2').replace(/\.0+(e)/i, '$1');
      }
      return s.includes('.') ? s.replace(/\.?0+$/, '') : s;
    }
  }
  return String(f);
}

function inferValType(v: GoVal, ctx?: ExecCtx): string {
  switch (v.kind) {
    case 'int':
      return qualifyTypeName(v.typeName || 'int', ctx);
    case 'float':
      return qualifyTypeName(v.typeName || 'float64', ctx);
    case 'bool':
      return qualifyTypeName(v.typeName || 'bool', ctx);
    case 'string':
      return qualifyTypeName(v.typeName || 'string', ctx);
    case 'rune':
      return qualifyTypeName(v.typeName || 'rune', ctx);
    case 'nil':
      return 'nil';
    case 'array':
      return v.typeName ? qualifyTypeName(v.typeName, ctx) : `[${v.elems.length}]${v.elemType}`;
    case 'slice':
      return v.typeName ? qualifyTypeName(v.typeName, ctx) : `[]${v.elemType}`;
    case 'map':
      return v.typeName ? qualifyTypeName(v.typeName, ctx) : `map[${v.keyType}]${v.valType}`;
    case 'struct':
      return qualifyTypeName(v.typeName, ctx);
    case 'ptr':
      return `*${qualifyTypeName(v.targetType, ctx)}`;
    case 'chan':
      return `chan ${v.elemType}`;
    case 'wg':
      return 'sync.WaitGroup';
    case 'mutex':
      return 'sync.Mutex';
    case 'error':
      return 'error';
    case 'func':
      return 'func';
    case 'testingT':
      return '*testing.T';
    case 'pkg':
      return 'package';
    case 'tuple':
      return 'tuple';
  }
}

export function formatGoVal(v: GoVal, mode: 'v' | 'plusv' | 'sharpv' | 'short' = 'v'): string {
  switch (v.kind) {
    case 'int':
      return String(Math.trunc(v.value));
    case 'float': {
      if (Object.is(v.value, -0)) return '-0';
      if (v.typeName === 'float32') {
        const s = formatFloat32(v.value);
        return !s.includes('.') && !s.includes('e') && mode === 'sharpv' ? `${s}.0` : s;
      }
      return Number.isInteger(v.value) && mode === 'sharpv' ? `${v.value}.0` : String(v.value);
    }
    case 'bool':
      return v.value ? 'true' : 'false';
    case 'string':
      return mode === 'sharpv' ? JSON.stringify(v.value) : v.value;
    case 'rune':
      return mode === 'sharpv' ? `'${v.char}'` : String(v.value);
    case 'nil':
      return '<nil>';
    case 'array': {
      const items = v.elems.map((c) => formatGoVal(c.val, mode === 'sharpv' ? 'sharpv' : 'v'));
      return `[${items.join(' ')}]`;
    }
    case 'slice': {
      if (v.isNil && mode === 'sharpv') return `[]${v.elemType}(nil)`;
      const items: string[] = [];
      for (let i = 0; i < v.len; i++) {
        items.push(formatGoVal(v.backing[v.offset + i].val, mode === 'sharpv' ? 'sharpv' : 'v'));
      }
      if (mode === 'sharpv') return `[]${v.elemType}{${items.join(', ')}}`;
      return `[${items.join(' ')}]`;
    }
    case 'map': {
      if (v.isNil && mode === 'sharpv') return `map[${v.keyType}]${v.valType}(nil)`;
      const keys = Array.from(v.entries.keys()).sort();
      const parts = keys.map((k) => {
        const entry = v.entries.get(k)!;
        return `${formatGoVal(entry.key, 'v')}:${formatGoVal(entry.cell.val, 'v')}`;
      });
      return `map[${parts.join(' ')}]`;
    }
    case 'struct': {
      const entries = Array.from(v.fields.entries());
      if (mode === 'plusv' || mode === 'sharpv') {
        const parts = entries.map(([k, c]) => `${k}:${formatGoVal(c.val, mode === 'sharpv' ? 'sharpv' : 'v')}`);
        return mode === 'sharpv' ? `${v.typeName}{${parts.join(', ')}}` : `{${parts.join(' ')}}`;
      }
      const vals = entries.map(([, c]) => formatGoVal(c.val, 'v'));
      return `{${vals.join(' ')}}`;
    }
    case 'ptr':
      if (!v.cell) return '<nil>';
      return mode === 'short' ? `&${formatGoVal(v.cell.val, 'short')}` : `&${formatGoVal(v.cell.val, mode)}`;
    case 'chan':
      return v.isNil ? '<nil>' : `chan(${v.name})`;
    case 'wg':
      return `WaitGroup(${v.counter})`;
    case 'mutex':
      return `Mutex(${v.locked ? 'locked' : 'unlocked'})`;
    case 'error':
      return v.message;
    case 'func':
      return `func(${v.name})`;
    case 'testingT':
      return `testing.T(${v.name})`;
    case 'pkg':
      return `package ${v.name}`;
    case 'tuple':
      return v.values.map((x) => formatGoVal(x, mode)).join(' ');
  }
}

function formatPrintf(format: string, args: GoVal[], ctx?: ExecCtx): string {
  let out = '';
  let argIdx = 0;
  let i = 0;
  while (i < format.length) {
    if (format[i] !== '%') {
      out += format[i];
      i++;
      continue;
    }
    i++;
    if (i >= format.length) break;
    if (format[i] === '%') {
      out += '%';
      i++;
      continue;
    }

    // Parse flags (+, #, -, 0, space)
    let flags = '';
    while (i < format.length && '+-#0 '.includes(format[i])) {
      flags += format[i];
      i++;
    }
    // Parse width
    let widthStr = '';
    while (i < format.length && /[0-9]/.test(format[i])) {
      widthStr += format[i];
      i++;
    }
    const width = widthStr ? parseInt(widthStr, 10) : 0;
    // Parse precision
    let prec: number | null = null;
    if (format[i] === '.') {
      i++;
      let pStr = '';
      while (i < format.length && /[0-9]/.test(format[i])) {
        pStr += format[i];
        i++;
      }
      prec = pStr ? parseInt(pStr, 10) : 0;
    }
    const verb = format[i] || 'v';
    i++;

    if (argIdx >= args.length) {
      out += `%!${verb}(MISSING)`;
      continue;
    }
    const val = args[argIdx++];
    let formatted = '';

    switch (verb) {
      case 'v':
        if (flags.includes('#')) formatted = formatGoVal(val, 'sharpv');
        else if (flags.includes('+')) formatted = formatForPrint(val, ctx, 'plusv');
        else formatted = formatForPrint(val, ctx, 'v');
        break;
      case 'w':
        formatted = formatForPrint(val, ctx, 'v');
        break;
      case 'T':
        formatted = inferValType(val, ctx);
        break;
      case 'd': {
        const num = val.kind === 'int' || val.kind === 'rune' ? Math.trunc(val.value) : val.kind === 'float' ? Math.trunc(val.value) : 0;
        const sign = num < 0 ? '-' : flags.includes('+') ? '+' : flags.includes(' ') ? ' ' : '';
        formatted = sign + String(Math.abs(num));
        break;
      }
      case 'b': {
        const num = val.kind === 'int' || val.kind === 'rune' ? Math.trunc(val.value) : 0;
        formatted = (num >>> 0).toString(2);
        if (num < 0) formatted = '-' + Math.abs(num).toString(2);
        break;
      }
      case 'o': {
        const num = val.kind === 'int' || val.kind === 'rune' ? Math.trunc(val.value) : 0;
        formatted = (flags.includes('#') ? '0' : '') + Math.abs(num).toString(8);
        if (num < 0) formatted = '-' + formatted;
        break;
      }
      case 'O': {
        const num = val.kind === 'int' || val.kind === 'rune' ? Math.trunc(val.value) : 0;
        formatted = '0o' + Math.abs(num).toString(8);
        if (num < 0) formatted = '-' + formatted;
        break;
      }
      case 'x': {
        if (val.kind === 'string') {
          const bytes = new TextEncoder().encode(val.value);
          const hexBytes = Array.from(bytes, (b) => b.toString(16).padStart(2, '0'));
          const sep = flags.includes(' ') ? ' ' : '';
          formatted = (flags.includes('#') && !sep && hexBytes.length > 0 ? '0x' : '') + hexBytes.join(sep);
        } else {
          const num = val.kind === 'int' || val.kind === 'rune' ? Math.trunc(val.value) : 0;
          formatted = (flags.includes('#') ? '0x' : '') + Math.abs(num).toString(16);
          if (num < 0) formatted = '-' + formatted;
        }
        break;
      }
      case 'X': {
        if (val.kind === 'string') {
          const bytes = new TextEncoder().encode(val.value);
          const hexBytes = Array.from(bytes, (b) => b.toString(16).toUpperCase().padStart(2, '0'));
          const sep = flags.includes(' ') ? ' ' : '';
          formatted = (flags.includes('#') && !sep && hexBytes.length > 0 ? '0X' : '') + hexBytes.join(sep);
        } else {
          const num = val.kind === 'int' || val.kind === 'rune' ? Math.trunc(val.value) : 0;
          formatted = (flags.includes('#') ? '0X' : '') + Math.abs(num).toString(16).toUpperCase();
          if (num < 0) formatted = '-' + formatted;
        }
        break;
      }
      case 'f':
      case 'F': {
        const num = val.kind === 'float' || val.kind === 'int' ? val.value : 0;
        formatted = num.toFixed(prec !== null ? prec : 6);
        break;
      }
      case 'e':
      case 'E': {
        const num = val.kind === 'float' || val.kind === 'int' ? val.value : 0;
        formatted = num.toExponential(prec !== null ? prec : 6).replace(/e([+-])(\d)$/, 'e$10$2');
        if (verb === 'E') formatted = formatted.toUpperCase();
        break;
      }
      case 'g':
      case 'G': {
        const num = val.kind === 'float' || val.kind === 'int' ? val.value : 0;
        formatted = prec !== null ? Number(num.toPrecision(prec || 1)).toString() : String(num);
        break;
      }
      case 's':
        formatted = val.kind === 'string' ? val.value : val.kind === 'error' ? val.message : formatForPrint(val, ctx, 'v');
        if (prec !== null) formatted = formatted.slice(0, prec);
        break;
      case 'q':
        if (val.kind === 'rune') formatted = `'${val.char}'`;
        else formatted = JSON.stringify(formatGoVal(val, 'v'));
        break;
      case 't':
        formatted = val.kind === 'bool' && val.value ? 'true' : 'false';
        break;
      case 'c': {
        const cp = val.kind === 'int' || val.kind === 'rune' ? val.value : 63;
        formatted = String.fromCodePoint(Math.max(0, Math.trunc(cp)));
        break;
      }
      case 'U': {
        const cp = val.kind === 'int' || val.kind === 'rune' ? val.value : 0;
        formatted = 'U+' + Math.trunc(cp).toString(16).toUpperCase().padStart(4, '0');
        break;
      }
      case 'p':
        formatted = val.kind === 'ptr' || val.kind === 'slice' || val.kind === 'map' || val.kind === 'chan' ? '0xc000018000' : '0x0';
        break;
      default:
        formatted = formatGoVal(val, 'v');
        break;
    }

    if (width > formatted.length) {
      const zeroPad = flags.includes('0') && !flags.includes('-');
      const padChar = zeroPad ? '0' : ' ';
      const pad = padChar.repeat(width - formatted.length);
      if (flags.includes('-')) {
        formatted = formatted + pad;
      } else if (zeroPad && (formatted.startsWith('+') || formatted.startsWith('-') || formatted.startsWith(' '))) {
        formatted = formatted[0] + pad + formatted.slice(1);
      } else {
        formatted = pad + formatted;
      }
    }

    out += formatted;
  }
  void ctx;
  return out;
}

function zeroValueForType(t: TypeExpr | undefined, ctx: ExecCtx): GoVal {
  if (!t) return { kind: 'nil' };
  switch (t.kind) {
    case 'named': {
      switch (t.name) {
        case 'int':
        case 'int8':
        case 'int16':
        case 'int32':
        case 'int64':
        case 'uint':
        case 'uint8':
        case 'uint16':
        case 'uint32':
        case 'uint64':
        case 'uintptr':
        case 'byte':
          return { kind: 'int', value: 0, typeName: t.name };
        case 'rune':
          return { kind: 'rune', value: 0, char: '\0' };
        case 'float32':
        case 'float64':
          return { kind: 'float', value: 0, typeName: t.name };
        case 'bool':
          return { kind: 'bool', value: false };
        case 'string':
          return { kind: 'string', value: '' };
        case 'error':
        case 'any':
          return { kind: 'nil' };
        case 'WaitGroup':
          return { kind: 'wg', counter: 0 };
        case 'Mutex':
          return { kind: 'mutex', locked: false };
        case 'Duration':
          return { kind: 'int', value: 0, typeName: 'time.Duration' };
        default: {
          const td = ctx.typeDecls.get(t.name);
          if (td) {
            const inner = zeroValueForType(td.type, ctx);
            if (
              inner.kind === 'struct' ||
              inner.kind === 'int' ||
              inner.kind === 'float' ||
              inner.kind === 'bool' ||
              inner.kind === 'string' ||
              inner.kind === 'rune' ||
              inner.kind === 'array' ||
              inner.kind === 'slice' ||
              inner.kind === 'map'
            ) {
              inner.typeName = t.name;
            }
            return inner;
          }
          return { kind: 'nil' };
        }
      }
    }
    case 'ptr':
      return { kind: 'ptr', targetType: formatTypeExpr(t.elem), cell: null };
    case 'slice':
      return { kind: 'slice', elemType: formatTypeExpr(t.elem), backing: [], offset: 0, len: 0, cap: 0, isNil: true };
    case 'array': {
      const n = t.len ?? 0;
      const elems: Cell[] = [];
      for (let i = 0; i < n; i++) {
        elems.push({ type: formatTypeExpr(t.elem), val: zeroValueForType(t.elem, ctx) });
      }
      return { kind: 'array', elemType: formatTypeExpr(t.elem), elems };
    }
    case 'map':
      return { kind: 'map', keyType: formatTypeExpr(t.key), valType: formatTypeExpr(t.val), entries: new Map(), isNil: true };
    case 'chan':
      return { kind: 'chan', id: 'nil', name: 'nil', elemType: formatTypeExpr(t.elem), cap: 0, buffer: [], closed: false, isNil: true };
    case 'struct': {
      const fields = new Map<string, Cell>();
      const embeddedOrder: string[] = [];
      for (const f of t.fields) {
        const fname = f.name || (f.type.kind === 'named' ? f.type.name : 'embedded');
        fields.set(fname, { type: formatTypeExpr(f.type), val: zeroValueForType(f.type, ctx) });
        if (f.embedded) embeddedOrder.push(fname);
      }
      return { kind: 'struct', typeName: 'struct', fields, embeddedOrder };
    }
    case 'interface':
    case 'func':
      return { kind: 'nil' };
  }
}

function coerceToType(v: GoVal, t: TypeExpr | undefined, ctx: ExecCtx): GoVal {
  if (!t || t.kind !== 'named' || t.pkg) return v;
  const name = t.name;
  if (name === 'any' || name === 'error') return v;
  const isFloat32 = name === 'float32';
  const isFloat64 = name === 'float64';
  const isIntType = [
    'int', 'int8', 'int16', 'int32', 'int64',
    'uint', 'uint8', 'uint16', 'uint32', 'uint64', 'uintptr', 'byte',
  ].includes(name);
  if ((isFloat32 || isFloat64) && (v.kind === 'int' || v.kind === 'float' || v.kind === 'rune')) {
    return { kind: 'float', value: isFloat32 ? Math.fround(v.value) : v.value, typeName: name };
  }
  if (isIntType && (v.kind === 'int' || v.kind === 'rune')) {
    return { kind: 'int', value: Math.trunc(v.value), typeName: name };
  }
  if (name === 'rune' && v.kind === 'int') {
    const cp = Math.trunc(v.value);
    return { kind: 'rune', value: cp, char: String.fromCodePoint(Math.max(0, cp)), typeName: 'rune' };
  }
  if (name === 'string' && v.kind === 'string') return { ...v, typeName: 'string' };
  if (name === 'bool' && v.kind === 'bool') return { ...v, typeName: 'bool' };
  // User-defined named type (e.g. type Status int, type Celsius float64)
  if (ctx.typeDecls.has(name)) {
    const td = ctx.typeDecls.get(name)!;
    if (td.type.kind === 'interface') return v;
    if (td.type.kind === 'named') {
      const inner = coerceToType(v, td.type, ctx);
      if (
        inner.kind === 'int' ||
        inner.kind === 'float' ||
        inner.kind === 'bool' ||
        inner.kind === 'string' ||
        inner.kind === 'rune'
      ) {
        return { ...inner, typeName: name };
      }
      return inner;
    }
    if (v.kind === 'array' || v.kind === 'slice' || v.kind === 'map' || v.kind === 'struct') {
      return { ...v, typeName: name };
    }
  }
  return v;
}

function cloneOnCopy(v: GoVal): GoVal {
  if (v.kind === 'struct') {
    const fields = new Map<string, Cell>();
    for (const [k, c] of v.fields.entries()) {
      fields.set(k, { type: c.type, val: cloneOnCopy(c.val) });
    }
    return { kind: 'struct', typeName: v.typeName, fields, embeddedOrder: [...v.embeddedOrder] };
  }
  if (v.kind === 'array') {
    return {
      kind: 'array',
      elemType: v.elemType,
      elems: v.elems.map((c) => ({ type: c.type, val: cloneOnCopy(c.val) })),
      typeName: v.typeName,
    };
  }
  return v;
}

function mapKeyStr(v: GoVal): string {
  switch (v.kind) {
    case 'string':
      return `s:${v.value}`;
    case 'int':
    case 'rune':
      return `i:${Math.trunc(v.value)}`;
    case 'float':
      return `f:${v.value}`;
    case 'bool':
      return `b:${v.value}`;
    default:
      return `o:${formatGoVal(v, 'v')}`;
  }
}

function valuesEqual(a: GoVal, b: GoVal): boolean {
  if (a.kind === 'nil' && b.kind === 'nil') return true;
  if (a.kind === 'nil') {
    if (b.kind === 'ptr') return b.cell === null;
    if (b.kind === 'slice' || b.kind === 'map' || b.kind === 'chan') return b.isNil;
    return false;
  }
  if (b.kind === 'nil') {
    if (a.kind === 'ptr') return a.cell === null;
    if (a.kind === 'slice' || a.kind === 'map' || a.kind === 'chan') return a.isNil;
    return false;
  }
  if ((a.kind === 'int' || a.kind === 'float' || a.kind === 'rune') && (b.kind === 'int' || b.kind === 'float' || b.kind === 'rune')) {
    return a.value === b.value;
  }
  if (a.kind === 'string' && b.kind === 'string') return a.value === b.value;
  if (a.kind === 'bool' && b.kind === 'bool') return a.value === b.value;
  if (a.kind === 'error' && b.kind === 'error') return a.message === b.message;
  if (a.kind === 'struct' && b.kind === 'struct' && a.typeName === b.typeName) {
    for (const [k, ca] of a.fields.entries()) {
      const cb = b.fields.get(k);
      if (!cb || !valuesEqual(ca.val, cb.val)) return false;
    }
    return true;
  }
  if (a.kind === 'array' && b.kind === 'array' && a.elems.length === b.elems.length) {
    return a.elems.every((e, i) => valuesEqual(e.val, b.elems[i].val));
  }
  return a === b;
}

function isTruthy(v: GoVal): boolean {
  return v.kind === 'bool' && v.value;
}

function toNum(v: GoVal): number {
  if (v.kind === 'int' || v.kind === 'float' || v.kind === 'rune') return v.value;
  return 0;
}

function flattenArgs(args: GoVal[]): GoVal[] {
  const out: GoVal[] = [];
  for (const a of args) {
    if (a.kind === 'tuple') out.push(...a.values);
    else out.push(a);
  }
  return out;
}

// ==================== STANDARD PACKAGES ====================

function formatForPrint(val: GoVal, ctx?: ExecCtx, mode: 'v' | 'plusv' = 'v'): string {
  if (ctx) {
    const foundStr = findMethodDecl(val, 'String', ctx);
    if (foundStr && foundStr.decl.body) {
      try {
        const gen = callFuncDecl(foundStr.decl, foundStr.targetVal ?? val, [], ctx);
        let step = gen.next();
        let guard = 0;
        while (!step.done && guard++ < 500) step = gen.next();
        if (step.done && step.value && step.value.kind === 'string') {
          return step.value.value;
        }
      } catch {
        // fallback
      }
    }
    const foundErr = findMethodDecl(val, 'Error', ctx);
    if (foundErr && foundErr.decl.body) {
      try {
        const gen = callFuncDecl(foundErr.decl, foundErr.targetVal ?? val, [], ctx);
        let step = gen.next();
        let guard = 0;
        while (!step.done && guard++ < 500) step = gen.next();
        if (step.done && step.value && step.value.kind === 'string') {
          return step.value.value;
        }
      } catch {
        // fallback
      }
    }
  }
  return formatGoVal(val, mode);
}

function errorIs(err: GoVal, target: GoVal, ctx?: ExecCtx, seen = new Set<GoVal>()): boolean {
  if (valuesEqual(err, target)) return true;
  if (seen.has(err)) return false;
  seen.add(err);
  if (err.kind === 'error' && err.wrapped) {
    for (const w of err.wrapped) {
      if (errorIs(w, target, ctx, seen)) return true;
    }
  }
  if (ctx) {
    const unwrap = findMethodDecl(err, 'Unwrap', ctx);
    if (unwrap && unwrap.decl.body) {
      try {
        const gen = callFuncDecl(unwrap.decl, unwrap.targetVal ?? err, [], ctx);
        let step = gen.next();
        let guard = 0;
        while (!step.done && guard++ < 500) step = gen.next();
        if (step.done && step.value && step.value.kind !== 'nil') {
          if (errorIs(step.value, target, ctx, seen)) return true;
        }
      } catch {
        // fallback
      }
    }
  }
  return false;
}

function buildStdPackages(): Map<string, PkgObj> {
  const pkgs = new Map<string, PkgObj>();
  const makePkg = (name: string, entries: Record<string, GoVal>): PkgObj => {
    const members = new Map<string, GoVal>();
    for (const [k, v] of Object.entries(entries)) members.set(k, v);
    const p: PkgObj = { kind: 'pkg', name, members };
    pkgs.set(name, p);
    return p;
  };
  const fn = (name: string, native: FuncObj['native']): FuncObj => ({
    kind: 'func',
    name,
    params: [],
    returns: [],
    native,
  });

  makePkg('fmt', {
    Print: fn('fmt.Print', (rawArgs, ctx) => {
      const args = flattenArgs(rawArgs);
      let s = '';
      for (let i = 0; i < args.length; i++) {
        const cur = formatForPrint(args[i], ctx);
        if (i > 0 && args[i].kind !== 'string' && args[i - 1].kind !== 'string') s += ' ';
        s += cur;
      }
      ctx.stdout.push(s);
      return { kind: 'int', value: s.length };
    }),
    Println: fn('fmt.Println', (rawArgs, ctx) => {
      const args = flattenArgs(rawArgs);
      const s = args.map((a) => formatForPrint(a, ctx)).join(' ') + '\n';
      ctx.stdout.push(s);
      return { kind: 'int', value: s.length };
    }),
    Printf: fn('fmt.Printf', (rawArgs, ctx) => {
      const args = flattenArgs(rawArgs);
      const fmtStr = args[0]?.kind === 'string' ? args[0].value : '';
      const s = formatPrintf(fmtStr, args.slice(1), ctx);
      ctx.stdout.push(s);
      return { kind: 'int', value: s.length };
    }),
    Sprintf: fn('fmt.Sprintf', (rawArgs, ctx) => {
      const args = flattenArgs(rawArgs);
      const fmtStr = args[0]?.kind === 'string' ? args[0].value : '';
      return { kind: 'string', value: formatPrintf(fmtStr, args.slice(1), ctx) };
    }),
    Errorf: fn('fmt.Errorf', (rawArgs, ctx) => {
      const args = flattenArgs(rawArgs);
      const fmtStr = args[0]?.kind === 'string' ? args[0].value : '';
      const valArgs = args.slice(1);
      const wrapped: GoVal[] = [];
      let argIdx = 0;
      for (let i = 0; i < fmtStr.length; i++) {
        if (fmtStr[i] === '%') {
          i++;
          if (i >= fmtStr.length || fmtStr[i] === '%') continue;
          while (i < fmtStr.length && '+-#0 .0123456789'.includes(fmtStr[i])) i++;
          if (fmtStr[i] === 'w' && argIdx < valArgs.length) {
            wrapped.push(valArgs[argIdx]);
          }
          argIdx++;
        }
      }
      return {
        kind: 'error',
        message: formatPrintf(fmtStr, valArgs, ctx),
        ...(wrapped.length > 0 ? { wrapped } : {}),
      };
    }),
  });

  const strOf = (v: GoVal | undefined) => (v?.kind === 'string' ? v.value : '');

  makePkg('strings', {
    Contains: fn('strings.Contains', ([s, sub]) => ({ kind: 'bool', value: strOf(s).includes(strOf(sub)) })),
    HasPrefix: fn('strings.HasPrefix', ([s, pre]) => ({ kind: 'bool', value: strOf(s).startsWith(strOf(pre)) })),
    HasSuffix: fn('strings.HasSuffix', ([s, suf]) => ({ kind: 'bool', value: strOf(s).endsWith(strOf(suf)) })),
    Index: fn('strings.Index', ([s, sub]) => ({ kind: 'int', value: strOf(s).indexOf(strOf(sub)) })),
    Count: fn('strings.Count', ([s, sub]) => {
      const a = strOf(s), b = strOf(sub);
      if (b === '') return { kind: 'int', value: Array.from(a).length + 1 };
      return { kind: 'int', value: a.split(b).length - 1 };
    }),
    ToLower: fn('strings.ToLower', ([s]) => ({ kind: 'string', value: strOf(s).toLowerCase() })),
    ToUpper: fn('strings.ToUpper', ([s]) => ({ kind: 'string', value: strOf(s).toUpperCase() })),
    TrimSpace: fn('strings.TrimSpace', ([s]) => ({ kind: 'string', value: strOf(s).trim() })),
    Trim: fn('strings.Trim', ([s, cut]) => {
      const chars = strOf(cut).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const re = new RegExp(`^[${chars}]+|[${chars}]+$`, 'g');
      return { kind: 'string', value: strOf(s).replace(re, '') };
    }),
    TrimPrefix: fn('strings.TrimPrefix', ([s, p]) => {
      const a = strOf(s), pre = strOf(p);
      return { kind: 'string', value: a.startsWith(pre) ? a.slice(pre.length) : a };
    }),
    TrimSuffix: fn('strings.TrimSuffix', ([s, suf]) => {
      const a = strOf(s), sf = strOf(suf);
      return { kind: 'string', value: a.endsWith(sf) ? a.slice(0, a.length - sf.length) : a };
    }),
    ReplaceAll: fn('strings.ReplaceAll', ([s, oldS, newS]) => ({
      kind: 'string',
      value: strOf(s).split(strOf(oldS)).join(strOf(newS)),
    })),
    Replace: fn('strings.Replace', ([s, oldS, newS, nVal]) => {
      let str = strOf(s);
      const o = strOf(oldS), n = strOf(newS);
      let count = nVal?.kind === 'int' ? nVal.value : -1;
      if (count < 0) return { kind: 'string', value: str.split(o).join(n) };
      let res = '';
      while (count > 0) {
        const idx = str.indexOf(o);
        if (idx === -1) break;
        res += str.slice(0, idx) + n;
        str = str.slice(idx + o.length);
        count--;
      }
      return { kind: 'string', value: res + str };
    }),
    Split: fn('strings.Split', ([s, sep]) => {
      const a = strOf(s), sp = strOf(sep);
      const parts = sp === '' ? Array.from(a) : a.split(sp);
      const backing: Cell[] = parts.map((p) => ({ type: 'string', val: { kind: 'string', value: p } }));
      return { kind: 'slice', elemType: 'string', backing, offset: 0, len: backing.length, cap: backing.length, isNil: false };
    }),
    Fields: fn('strings.Fields', ([s]) => {
      const parts = strOf(s).trim().split(/\s+/).filter(Boolean);
      const backing: Cell[] = parts.map((p) => ({ type: 'string', val: { kind: 'string', value: p } }));
      return { kind: 'slice', elemType: 'string', backing, offset: 0, len: backing.length, cap: backing.length, isNil: false };
    }),
    Join: fn('strings.Join', ([sl, sep]) => {
      if (sl?.kind !== 'slice') return { kind: 'string', value: '' };
      const items: string[] = [];
      for (let i = 0; i < sl.len; i++) {
        items.push(formatGoVal(sl.backing[sl.offset + i].val, 'v'));
      }
      return { kind: 'string', value: items.join(strOf(sep)) };
    }),
    Repeat: fn('strings.Repeat', ([s, count]) => ({
      kind: 'string',
      value: strOf(s).repeat(Math.max(0, count?.kind === 'int' ? count.value : 0)),
    })),
    EqualFold: fn('strings.EqualFold', ([a, b]) => ({
      kind: 'bool',
      value: strOf(a).toLowerCase() === strOf(b).toLowerCase(),
    })),
  });

  makePkg('strconv', {
    Atoi: fn('strconv.Atoi', ([s]) => {
      const raw = strOf(s).trim();
      if (!/^[+-]?\d+$/.test(raw)) {
        return {
          kind: 'tuple',
          values: [{ kind: 'int', value: 0 }, { kind: 'error', message: `strconv.Atoi: parsing ${JSON.stringify(strOf(s))}: invalid syntax` }],
        };
      }
      return { kind: 'tuple', values: [{ kind: 'int', value: parseInt(raw, 10) }, { kind: 'nil' }] };
    }),
    Itoa: fn('strconv.Itoa', ([n]) => ({ kind: 'string', value: String(Math.trunc(toNum(n))) })),
    ParseFloat: fn('strconv.ParseFloat', ([s]) => {
      const raw = strOf(s).trim();
      const num = Number(raw);
      if (raw === '' || Number.isNaN(num)) {
        return {
          kind: 'tuple',
          values: [{ kind: 'float', value: 0 }, { kind: 'error', message: `strconv.ParseFloat: parsing ${JSON.stringify(strOf(s))}: invalid syntax` }],
        };
      }
      return { kind: 'tuple', values: [{ kind: 'float', value: num }, { kind: 'nil' }] };
    }),
    ParseBool: fn('strconv.ParseBool', ([s]) => {
      const raw = strOf(s);
      if (['1', 't', 'T', 'TRUE', 'true', 'True'].includes(raw)) {
        return { kind: 'tuple', values: [{ kind: 'bool', value: true }, { kind: 'nil' }] };
      }
      if (['0', 'f', 'F', 'FALSE', 'false', 'False'].includes(raw)) {
        return { kind: 'tuple', values: [{ kind: 'bool', value: false }, { kind: 'nil' }] };
      }
      return {
        kind: 'tuple',
        values: [{ kind: 'bool', value: false }, { kind: 'error', message: `strconv.ParseBool: parsing ${JSON.stringify(raw)}: invalid syntax` }],
      };
    }),
    FormatInt: fn('strconv.FormatInt', ([n, base]) => ({
      kind: 'string',
      value: Math.trunc(toNum(n)).toString(Math.trunc(toNum(base)) || 10),
    })),
    FormatFloat: fn('strconv.FormatFloat', ([f, _fmt, prec]) => {
      const p = prec?.kind === 'int' && prec.value >= 0 ? prec.value : 2;
      return { kind: 'string', value: toNum(f).toFixed(p) };
    }),
    FormatBool: fn('strconv.FormatBool', ([b]) => ({ kind: 'string', value: isTruthy(b) ? 'true' : 'false' })),
  });

  makePkg('math', {
    Pi: { kind: 'float', value: Math.PI },
    E: { kind: 'float', value: Math.E },
    MaxInt: { kind: 'int', value: Number.MAX_SAFE_INTEGER },
    MinInt: { kind: 'int', value: Number.MIN_SAFE_INTEGER },
    Abs: fn('math.Abs', ([x]) => ({ kind: 'float', value: Math.abs(toNum(x)) })),
    Ceil: fn('math.Ceil', ([x]) => ({ kind: 'float', value: Math.ceil(toNum(x)) })),
    Floor: fn('math.Floor', ([x]) => ({ kind: 'float', value: Math.floor(toNum(x)) })),
    Round: fn('math.Round', ([x]) => ({ kind: 'float', value: Math.round(toNum(x)) })),
    Max: fn('math.Max', ([a, b]) => ({ kind: 'float', value: Math.max(toNum(a), toNum(b)) })),
    Min: fn('math.Min', ([a, b]) => ({ kind: 'float', value: Math.min(toNum(a), toNum(b)) })),
    Pow: fn('math.Pow', ([a, b]) => ({ kind: 'float', value: Math.pow(toNum(a), toNum(b)) })),
    Sqrt: fn('math.Sqrt', ([x]) => ({ kind: 'float', value: Math.sqrt(toNum(x)) })),
    Mod: fn('math.Mod', ([a, b]) => ({ kind: 'float', value: toNum(a) % toNum(b) })),
  });

  makePkg('errors', {
    New: fn('errors.New', ([msg]) => ({ kind: 'error', message: strOf(msg) })),
    Is: fn('errors.Is', ([err, target], ctx) => ({ kind: 'bool', value: errorIs(err, target, ctx) })),
  });

  makePkg('sort', {
    Ints: fn('sort.Ints', ([sl]) => {
      if (sl?.kind === 'slice') {
        const sub = sl.backing.slice(sl.offset, sl.offset + sl.len);
        sub.sort((a, b) => toNum(a.val) - toNum(b.val));
        for (let i = 0; i < sub.length; i++) sl.backing[sl.offset + i] = sub[i];
      }
      return { kind: 'nil' };
    }),
    Float64s: fn('sort.Float64s', ([sl]) => {
      if (sl?.kind === 'slice') {
        const sub = sl.backing.slice(sl.offset, sl.offset + sl.len);
        sub.sort((a, b) => toNum(a.val) - toNum(b.val));
        for (let i = 0; i < sub.length; i++) sl.backing[sl.offset + i] = sub[i];
      }
      return { kind: 'nil' };
    }),
    Strings: fn('sort.Strings', ([sl]) => {
      if (sl?.kind === 'slice') {
        const sub = sl.backing.slice(sl.offset, sl.offset + sl.len);
        sub.sort((a, b) => (strOf(a.val) < strOf(b.val) ? -1 : strOf(a.val) > strOf(b.val) ? 1 : 0));
        for (let i = 0; i < sub.length; i++) sl.backing[sl.offset + i] = sub[i];
      }
      return { kind: 'nil' };
    }),
    IntsAreSorted: fn('sort.IntsAreSorted', ([sl]) => {
      if (sl?.kind !== 'slice') return { kind: 'bool', value: true };
      for (let i = 1; i < sl.len; i++) {
        if (toNum(sl.backing[sl.offset + i - 1].val) > toNum(sl.backing[sl.offset + i].val)) {
          return { kind: 'bool', value: false };
        }
      }
      return { kind: 'bool', value: true };
    }),
    Slice: fn('sort.Slice', function* ([sl, lessFn], ctx) {
      if (sl?.kind === 'slice' && lessFn?.kind === 'func') {
        // Simple insertion sort using less(i, j)
        for (let i = 1; i < sl.len; i++) {
          let j = i;
          while (j > 0) {
            const res = yield* invokeFuncVal(lessFn, [{ kind: 'int', value: j }, { kind: 'int', value: j - 1 }], ctx, 0);
            if (!isTruthy(res)) break;
            const tmp = sl.backing[sl.offset + j];
            sl.backing[sl.offset + j] = sl.backing[sl.offset + j - 1];
            sl.backing[sl.offset + j - 1] = tmp;
            j--;
          }
        }
      }
      return { kind: 'nil' };
    }),
  });

  makePkg('slices', {
    Contains: fn('slices.Contains', ([sl, target]) => {
      if (sl?.kind !== 'slice') return { kind: 'bool', value: false };
      for (let i = 0; i < sl.len; i++) {
        if (valuesEqual(sl.backing[sl.offset + i].val, target)) return { kind: 'bool', value: true };
      }
      return { kind: 'bool', value: false };
    }),
    Index: fn('slices.Index', ([sl, target]) => {
      if (sl?.kind !== 'slice') return { kind: 'int', value: -1 };
      for (let i = 0; i < sl.len; i++) {
        if (valuesEqual(sl.backing[sl.offset + i].val, target)) return { kind: 'int', value: i };
      }
      return { kind: 'int', value: -1 };
    }),
    Sort: fn('slices.Sort', ([sl]) => {
      if (sl?.kind === 'slice') {
        const sub = sl.backing.slice(sl.offset, sl.offset + sl.len);
        sub.sort((a, b) => {
          if (a.val.kind === 'string' && b.val.kind === 'string') {
            return a.val.value < b.val.value ? -1 : a.val.value > b.val.value ? 1 : 0;
          }
          return toNum(a.val) - toNum(b.val);
        });
        for (let i = 0; i < sub.length; i++) sl.backing[sl.offset + i] = sub[i];
      }
      return { kind: 'nil' };
    }),
    Reverse: fn('slices.Reverse', ([sl]) => {
      if (sl?.kind === 'slice') {
        let l = 0, r = sl.len - 1;
        while (l < r) {
          const tmp = sl.backing[sl.offset + l];
          sl.backing[sl.offset + l] = sl.backing[sl.offset + r];
          sl.backing[sl.offset + r] = tmp;
          l++;
          r--;
        }
      }
      return { kind: 'nil' };
    }),
    Clone: fn('slices.Clone', ([sl]) => {
      if (sl?.kind !== 'slice') return sl;
      if (sl.isNil) return { ...sl, backing: [], offset: 0, len: 0, cap: 0, isNil: true };
      const backing = sl.backing.slice(sl.offset, sl.offset + sl.len).map((c) => ({ type: c.type, val: cloneOnCopy(c.val) }));
      return { kind: 'slice', elemType: sl.elemType, backing, offset: 0, len: backing.length, cap: backing.length, isNil: false };
    }),
  });

  makePkg('maps', {
    Clone: fn('maps.Clone', ([m]) => {
      if (m?.kind !== 'map') return m;
      if (m.isNil) return { ...m, entries: new Map(), isNil: true };
      const entries = new Map<string, { key: GoVal; cell: Cell }>();
      for (const [k, e] of m.entries.entries()) {
        entries.set(k, { key: e.key, cell: { type: e.cell.type, val: cloneOnCopy(e.cell.val) } });
      }
      return { kind: 'map', keyType: m.keyType, valType: m.valType, entries, isNil: false };
    }),
  });

  makePkg('time', {
    Millisecond: { kind: 'int', value: 1, typeName: 'time.Duration' },
    Second: { kind: 'int', value: 1000, typeName: 'time.Duration' },
    Minute: { kind: 'int', value: 60000, typeName: 'time.Duration' },
    Sleep: fn('time.Sleep', function* ([dur], ctx) {
      const ms = Math.max(0, toNum(dur));
      ctx.concurrencyEvents.push({
        step: ctx.stepCount,
        timeMs: ctx.virtualTimeMs,
        goroutineId: ctx.currentGoroutineId,
        kind: 'sleep',
        detail: `${ctx.currentGoroutineId} sleeps ${ms}ms`,
      });
      yield { op: 'sleep', ms, line: 0 };
      return { kind: 'nil' };
    }),
    After: fn('time.After', function* ([dur], ctx) {
      const ms = Math.max(0, toNum(dur));
      const id = `ch${ctx.channels.length + 1}`;
      const ch: ChanObj = {
        kind: 'chan',
        id,
        name: `time.After(${ms}ms)`,
        elemType: 'time.Time',
        cap: 1,
        buffer: [],
        closed: false,
        isNil: false,
      };
      ctx.channels.push(ch);
      yield {
        op: 'spawn',
        label: 'time.After',
        line: 0,
        fn: function* () {
          yield { op: 'sleep', ms, line: 0 };
          yield { op: 'send', chan: ch, val: { kind: 'int', value: ctx.virtualTimeMs, typeName: 'time.Time' }, line: 0 };
        },
      };
      return ch;
    }),
  });

  makePkg('utf8', {
    RuneCountInString: fn('utf8.RuneCountInString', ([s]) => ({
      kind: 'int',
      value: Array.from(strOf(s)).length,
    })),
    ValidString: fn('utf8.ValidString', ([s]) => ({ kind: 'bool', value: typeof strOf(s) === 'string' })),
  });

  makePkg('sync', {});
  makePkg('testing', {});

  return pkgs;
}

// ==================== INTERPRETER ====================

function* invokeFuncVal(
  fn: FuncObj,
  args: GoVal[],
  ctx: ExecCtx,
  line: number,
  recvVal?: GoVal
): Generator<SchedYield, GoVal, unknown> {
  if (fn.native) {
    const res = fn.native(args, ctx);
    if (res && typeof (res as Generator<SchedYield, GoVal, unknown>).next === 'function') {
      return yield* res as Generator<SchedYield, GoVal, unknown>;
    }
    return res as GoVal;
  }

  const prevFuncName = ctx.currentFuncName;
  ctx.currentFuncName = fn.name;

  const callEnv = new Env(fn.closureEnv ?? ctx.pkgEnv);
  const defers: (() => Generator<SchedYield, void, unknown>)[] = [];

  // Bind parameters
  let argIdx = 0;
  for (let i = 0; i < fn.params.length; i++) {
    const p = fn.params[i];
    if (p.variadic && p.names.length > 0) {
      const rest = args.slice(argIdx);
      const elemType = formatTypeExpr(p.type);
      const backing: Cell[] = rest.map((v) => ({ type: elemType, val: cloneOnCopy(coerceToType(v, p.type, ctx)) }));
      callEnv.define(p.names[0], `[]${elemType}`, {
        kind: 'slice',
        elemType,
        backing,
        offset: 0,
        len: backing.length,
        cap: backing.length,
        isNil: backing.length === 0,
      });
      argIdx = args.length;
    } else {
      for (const name of p.names) {
        const raw = argIdx < args.length ? cloneOnCopy(args[argIdx++]) : zeroValueForType(p.type, ctx);
        const val = coerceToType(raw, p.type, ctx);
        callEnv.define(name, formatTypeExpr(p.type), val);
      }
    }
  }

  // Bind named return values if any
  const namedReturnCells: Cell[] = [];
  for (const r of fn.returns) {
    for (const name of r.names) {
      const cell = callEnv.define(name, formatTypeExpr(r.type), zeroValueForType(r.type, ctx));
      namedReturnCells.push(cell);
    }
  }

  let retVal: GoVal = { kind: 'nil' };
  let caughtSignal: unknown = null;

  try {
    if (fn.body) {
      yield* execBlock(fn.body, callEnv, ctx, defers);
    }
    if (namedReturnCells.length === 1) retVal = namedReturnCells[0].val;
    else if (namedReturnCells.length > 1) retVal = { kind: 'tuple', values: namedReturnCells.map((c) => c.val) };
  } catch (sig) {
    if (sig instanceof ReturnSignal) {
      if (sig.values.length > 0 && namedReturnCells.length > 0) {
        for (let idx = 0; idx < namedReturnCells.length && idx < sig.values.length; idx++) {
          namedReturnCells[idx].val = cloneOnCopy(sig.values[idx]);
        }
        retVal =
          namedReturnCells.length === 1
            ? namedReturnCells[0].val
            : { kind: 'tuple', values: namedReturnCells.map((c) => c.val) };
      } else if (sig.values.length === 0 && namedReturnCells.length > 0) {
        retVal =
          namedReturnCells.length === 1
            ? namedReturnCells[0].val
            : { kind: 'tuple', values: namedReturnCells.map((c) => c.val) };
      } else if (sig.values.length === 1) {
        retVal = sig.values[0];
      } else if (sig.values.length > 1) {
        retVal = { kind: 'tuple', values: sig.values };
      }
    } else if (sig instanceof PanicSignal) {
      ctx.activePanic = sig.value;
      caughtSignal = sig;
    } else {
      caughtSignal = sig;
    }
  }

  // Run defers in LIFO order
  for (let i = defers.length - 1; i >= 0; i--) {
    try {
      yield* defers[i]();
    } catch (inner) {
      if (inner instanceof PanicSignal) {
        ctx.activePanic = inner.value;
        caughtSignal = inner;
      }
    }
  }

  ctx.currentFuncName = prevFuncName;

  if (caughtSignal instanceof PanicSignal && ctx.activePanic !== null) {
    throw caughtSignal;
  }
  if (caughtSignal && !(caughtSignal instanceof PanicSignal)) {
    throw caughtSignal;
  }

  // Refresh named return values after defers run (covers defer mutations & recover())
  if (namedReturnCells.length === 1) {
    retVal = namedReturnCells[0].val;
  } else if (namedReturnCells.length > 1) {
    retVal = { kind: 'tuple', values: namedReturnCells.map((c) => c.val) };
  } else if (caughtSignal instanceof PanicSignal && fn.returns.length > 0) {
    const zeros = fn.returns.flatMap((r) =>
      r.names.length > 0 ? r.names.map(() => zeroValueForType(r.type, ctx)) : [zeroValueForType(r.type, ctx)]
    );
    retVal = zeros.length === 1 ? zeros[0] : { kind: 'tuple', values: zeros };
  }

  void recvVal;
  void line;
  return retVal;
}

function* callFuncDecl(
  decl: FuncDecl,
  recvCellOrVal: Cell | GoVal | undefined,
  args: GoVal[],
  ctx: ExecCtx
): Generator<SchedYield, GoVal, unknown> {
  const fnEnv = new Env(ctx.funcFileEnvs.get(decl) ?? ctx.pkgEnv);
  if (decl.recv && decl.recv.names.length > 0 && recvCellOrVal !== undefined) {
    const rName = decl.recv.names[0];
    if ('type' in recvCellOrVal && 'val' in recvCellOrVal && !('kind' in recvCellOrVal)) {
      // Cell passed
      if (decl.recv.type.kind === 'ptr') {
        if (recvCellOrVal.val.kind === 'ptr') {
          fnEnv.define(rName, formatTypeExpr(decl.recv.type), recvCellOrVal.val);
        } else {
          fnEnv.define(rName, formatTypeExpr(decl.recv.type), {
            kind: 'ptr',
            targetType: formatTypeExpr(decl.recv.type.elem),
            cell: recvCellOrVal,
          });
        }
      } else {
        const raw = recvCellOrVal.val.kind === 'ptr' && recvCellOrVal.val.cell ? recvCellOrVal.val.cell.val : recvCellOrVal.val;
        fnEnv.define(rName, formatTypeExpr(decl.recv.type), cloneOnCopy(raw));
      }
    } else {
      const rv = recvCellOrVal as GoVal;
      if (decl.recv.type.kind === 'ptr') {
        if (rv.kind === 'ptr') {
          fnEnv.define(rName, formatTypeExpr(decl.recv.type), rv);
        } else {
          fnEnv.define(rName, formatTypeExpr(decl.recv.type), {
            kind: 'ptr',
            targetType: formatTypeExpr(decl.recv.type.elem),
            cell: { type: inferValType(rv), val: rv },
          });
        }
      } else {
        const raw = rv.kind === 'ptr' && rv.cell ? rv.cell.val : rv;
        fnEnv.define(rName, formatTypeExpr(decl.recv.type), cloneOnCopy(raw));
      }
    }
  }

  const funcObj: FuncObj = {
    kind: 'func',
    name: decl.name,
    params: decl.params,
    returns: decl.returns,
    body: decl.body,
    closureEnv: fnEnv,
  };
  return yield* invokeFuncVal(funcObj, args, ctx, decl.line);
}

function* execBlock(
  block: BlockStmt,
  parentEnv: Env,
  ctx: ExecCtx,
  defers: (() => Generator<SchedYield, void, unknown>)[]
): Generator<SchedYield, void, unknown> {
  const env = new Env(parentEnv);
  for (const s of block.stmts) {
    yield* execStmt(s, env, ctx, defers);
  }
}

function* execStmt(
  stmt: Stmt,
  env: Env,
  ctx: ExecCtx,
  defers: (() => Generator<SchedYield, void, unknown>)[]
): Generator<SchedYield, void, unknown> {
  if (stmt.kind === 'empty') return;

  yield { op: 'tick', line: stmt.line, funcName: ctx.currentFuncName, env };

  switch (stmt.kind) {
    case 'block':
      yield* execBlock(stmt, env, ctx, defers);
      return;

    case 'var': {
      for (const sp of stmt.specs) {
        const vals: GoVal[] = [];
        if (sp.values) {
          for (const e of sp.values) {
            const v = yield* evalExpr(e, env, ctx);
            if (v.kind === 'tuple') vals.push(...v.values);
            else vals.push(v);
          }
        }
        sp.names.forEach((n, idx) => {
          const raw = vals[idx] !== undefined ? cloneOnCopy(vals[idx]) : zeroValueForType(sp.type, ctx);
          const val = coerceToType(raw, sp.type, ctx);
          env.define(n, sp.type ? formatTypeExpr(sp.type) : inferValType(val, ctx), val);
        });
      }
      return;
    }

    case 'const': {
      let iota = 0;
      let prevExprs: Expr[] = [];
      let prevType: TypeExpr | undefined;
      for (const sp of stmt.specs) {
        const hasValues = Boolean(sp.values && sp.values.length > 0);
        const exprs = hasValues ? sp.values! : prevExprs;
        const effType = hasValues ? sp.type : (sp.type ?? prevType);
        prevExprs = exprs;
        prevType = effType;
        env.define('iota', 'int', { kind: 'int', value: iota });
        const vals: GoVal[] = [];
        for (const e of exprs) {
          vals.push(yield* evalExpr(e, env, ctx));
        }
        sp.names.forEach((n, idx) => {
          const raw = vals[idx] ?? { kind: 'int', value: iota };
          const val = coerceToType(raw, effType, ctx);
          env.define(n, effType ? formatTypeExpr(effType) : inferValType(val, ctx), val);
        });
        iota++;
      }
      return;
    }

    case 'type': {
      ctx.typeDecls.set(stmt.name, { kind: 'type', name: stmt.name, type: stmt.type, line: stmt.line });
      return;
    }

    case 'expr': {
      yield* evalExpr(stmt.expr, env, ctx);
      return;
    }

    case 'send': {
      const chVal = yield* evalExpr(stmt.chan, env, ctx);
      const val = yield* evalExpr(stmt.val, env, ctx);
      if (chVal.kind !== 'chan' || chVal.isNil) {
        throw new PanicSignal({ kind: 'string', value: 'send on nil channel' }, stmt.line);
      }
      if (chVal.closed) {
        throw new PanicSignal({ kind: 'string', value: 'send on closed channel' }, stmt.line);
      }
      yield { op: 'send', chan: chVal, val: cloneOnCopy(val), line: stmt.line };
      return;
    }

    case 'incdec': {
      const cell = yield* resolveLValueCell(stmt.target, env, ctx, stmt.line, true);
      if (cell) {
        const delta = stmt.op === '++' ? 1 : -1;
        if (cell.val.kind === 'float') cell.val = { kind: 'float', value: cell.val.value + delta, typeName: cell.val.typeName };
        else cell.val = { kind: 'int', value: toNum(cell.val) + delta, typeName: cell.val.kind === 'int' ? cell.val.typeName : undefined };
      }
      return;
    }

    case 'assign': {
      const rhsVals: GoVal[] = [];
      for (const e of stmt.rhs) {
        // Special comma-ok support: `v, ok := m[k]`, `v, ok := <-ch`, `v, ok := x.(T)`
        if (stmt.lhs.length === 2 && stmt.rhs.length === 1) {
          if (e.kind === 'index') {
            const target = yield* evalExpr(e.target, env, ctx);
            const idx = yield* evalExpr(e.index, env, ctx);
            if (target.kind === 'map') {
              const entry = target.entries.get(mapKeyStr(idx));
              if (entry) {
                rhsVals.push(entry.cell.val, { kind: 'bool', value: true });
              } else {
                rhsVals.push(zeroValueForType({ kind: 'named', name: target.valType }, ctx), { kind: 'bool', value: false });
              }
              continue;
            }
          } else if (e.kind === 'unary' && e.op === '<-') {
            const ch = yield* evalExpr(e.expr, env, ctx);
            if (ch.kind === 'chan' && !ch.isNil) {
              let recV: GoVal = { kind: 'nil' };
              let recOk = false;
              yield {
                op: 'recv',
                chan: ch,
                line: stmt.line,
                onResult: (v, ok) => {
                  recV = v;
                  recOk = ok;
                },
              };
              if (recV.kind === 'nil' && !recOk) {
                recV = zeroValueForType({ kind: 'named', name: ch.elemType }, ctx);
              }
              rhsVals.push(recV, { kind: 'bool', value: recOk });
              continue;
            }
          } else if (e.kind === 'typeAssert') {
            const tv = yield* evalExpr(e.target, env, ctx);
            const ok = matchesTypeAssertion(tv, e.assertType, ctx);
            rhsVals.push(ok ? tv : zeroValueForType(e.assertType, ctx), { kind: 'bool', value: ok });
            continue;
          }
        }
        const v = yield* evalExpr(e, env, ctx);
        if (v.kind === 'tuple') rhsVals.push(...v.values);
        else rhsVals.push(v);
      }

      if (stmt.op === ':=') {
        stmt.lhs.forEach((l, idx) => {
          if (l.kind === 'ident') {
            const val = rhsVals[idx] !== undefined ? cloneOnCopy(rhsVals[idx]) : { kind: 'nil' as const };
            const existing = env.vars.get(l.name);
            if (existing) existing.val = val;
            else env.define(l.name, inferValType(val), val);
          }
        });
      } else if (stmt.op === '=') {
        for (let i = 0; i < stmt.lhs.length; i++) {
          const val = rhsVals[i] !== undefined ? cloneOnCopy(rhsVals[i]) : { kind: 'nil' as const };
          yield* assignLValue(stmt.lhs[i], val, env, ctx, stmt.line);
        }
      } else {
        // Compound assignment +=, -=, etc.
        const binOp = stmt.op.slice(0, -1);
        const curCell = yield* resolveLValueCell(stmt.lhs[0], env, ctx, stmt.line, true);
        if (curCell) {
          curCell.val = applyBinaryOp(binOp, curCell.val, rhsVals[0] ?? { kind: 'int', value: 0 }, stmt.line);
        }
      }
      return;
    }

    case 'return': {
      const vals: GoVal[] = [];
      for (const r of stmt.results) {
        const v = yield* evalExpr(r, env, ctx);
        if (v.kind === 'tuple') vals.push(...v.values);
        else vals.push(cloneOnCopy(v));
      }
      throw new ReturnSignal(vals);
    }

    case 'break':
      throw new BreakSignal();

    case 'continue':
      throw new ContinueSignal();

    case 'if': {
      const ifEnv = new Env(env);
      if (stmt.init) yield* execStmt(stmt.init, ifEnv, ctx, defers);
      const cond = yield* evalExpr(stmt.cond, ifEnv, ctx);
      if (isTruthy(cond)) {
        yield* execBlock(stmt.then, ifEnv, ctx, defers);
      } else if (stmt.elseStmt) {
        if (stmt.elseStmt.kind === 'block') {
          yield* execBlock(stmt.elseStmt, ifEnv, ctx, defers);
        } else {
          yield* execStmt(stmt.elseStmt, ifEnv, ctx, defers);
        }
      }
      return;
    }

    case 'for': {
      const loopEnv = new Env(env);
      if (stmt.init) yield* execStmt(stmt.init, loopEnv, ctx, defers);
      while (true) {
        if (stmt.cond) {
          const cond = yield* evalExpr(stmt.cond, loopEnv, ctx);
          if (!isTruthy(cond)) break;
        }
        try {
          yield* execBlock(stmt.body, loopEnv, ctx, defers);
        } catch (sig) {
          if (sig instanceof BreakSignal) break;
          if (!(sig instanceof ContinueSignal)) throw sig;
        }
        if (stmt.post) yield* execStmt(stmt.post, loopEnv, ctx, defers);
      }
      return;
    }

    case 'range': {
      const iterVal = yield* evalExpr(stmt.iterable, env, ctx);
      const pairs: [GoVal, GoVal][] = [];

      if (iterVal.kind === 'slice') {
        for (let i = 0; i < iterVal.len; i++) {
          pairs.push([{ kind: 'int', value: i }, cloneOnCopy(iterVal.backing[iterVal.offset + i].val)]);
        }
      } else if (iterVal.kind === 'array') {
        for (let i = 0; i < iterVal.elems.length; i++) {
          pairs.push([{ kind: 'int', value: i }, cloneOnCopy(iterVal.elems[i].val)]);
        }
      } else if (iterVal.kind === 'string') {
        let byteIdx = 0;
        for (const ch of iterVal.value) {
          const cp = ch.codePointAt(0) ?? 0;
          pairs.push([{ kind: 'int', value: byteIdx }, { kind: 'rune', value: cp, char: ch }]);
          byteIdx += new TextEncoder().encode(ch).length;
        }
      } else if (iterVal.kind === 'map') {
        for (const entry of iterVal.entries.values()) {
          pairs.push([entry.key, cloneOnCopy(entry.cell.val)]);
        }
      } else if (iterVal.kind === 'int') {
        // Go 1.22+ `for i := range n`
        for (let i = 0; i < iterVal.value; i++) {
          pairs.push([{ kind: 'int', value: i }, { kind: 'int', value: i }]);
        }
      } else if (iterVal.kind === 'chan') {
        if (iterVal.isNil) {
          // Receiving from nil channel blocks forever (deadlock)
          yield { op: 'recv', chan: iterVal, line: stmt.line, onResult: () => {} };
          return;
        }
        while (true) {
          let recV: GoVal = { kind: 'nil' };
          let recOk = false;
          yield {
            op: 'recv',
            chan: iterVal,
            line: stmt.line,
            onResult: (v, ok) => {
              recV = v;
              recOk = ok;
            },
          };
          if (!recOk) break;
          const iterEnv = new Env(env);
          if (stmt.key && stmt.key.kind === 'ident') {
            if (stmt.define) iterEnv.define(stmt.key.name, inferValType(recV), recV);
            else yield* assignLValue(stmt.key, recV, iterEnv, ctx, stmt.line);
          }
          try {
            yield* execBlock(stmt.body, iterEnv, ctx, defers);
          } catch (sig) {
            if (sig instanceof BreakSignal) break;
            if (!(sig instanceof ContinueSignal)) throw sig;
          }
        }
        return;
      }

      for (const [k, v] of pairs) {
        const iterEnv = new Env(env);
        if (stmt.key && stmt.key.kind === 'ident') {
          if (stmt.define) iterEnv.define(stmt.key.name, inferValType(k), k);
          else yield* assignLValue(stmt.key, k, iterEnv, ctx, stmt.line);
        }
        if (stmt.val && stmt.val.kind === 'ident') {
          if (stmt.define) iterEnv.define(stmt.val.name, inferValType(v), v);
          else yield* assignLValue(stmt.val, v, iterEnv, ctx, stmt.line);
        }
        try {
          yield* execBlock(stmt.body, iterEnv, ctx, defers);
        } catch (sig) {
          if (sig instanceof BreakSignal) break;
          if (!(sig instanceof ContinueSignal)) throw sig;
        }
      }
      return;
    }

    case 'switch': {
      const swEnv = new Env(env);
      if (stmt.init) yield* execStmt(stmt.init, swEnv, ctx, defers);
      const isTypeSwitch =
        stmt.tag?.kind === 'typeAssert' &&
        stmt.tag.assertType.kind === 'named' &&
        stmt.tag.assertType.name === '__type__';
      const tagVal: GoVal = stmt.tag ? yield* evalExpr(stmt.tag, swEnv, ctx) : { kind: 'bool', value: true };
      let matched = false;
      let defaultCase = stmt.cases.find((c) => c.exprs === null);

      for (const c of stmt.cases) {
        if (c.exprs === null) continue;
        for (const ce of c.exprs) {
          let isMatch = false;
          if (isTypeSwitch) {
            if (ce.kind === 'typeArg') {
              isMatch = matchesTypeAssertion(tagVal, ce.type, ctx);
            } else if (ce.kind === 'ident' && ce.name === 'nil') {
              isMatch = tagVal.kind === 'nil';
            }
          } else {
            const cv = yield* evalExpr(ce, swEnv, ctx);
            isMatch = valuesEqual(tagVal, cv);
          }
          if (isMatch) {
            matched = true;
            try {
              const caseEnv = new Env(swEnv);
              for (const cs of c.stmts) yield* execStmt(cs, caseEnv, ctx, defers);
            } catch (sig) {
              if (!(sig instanceof BreakSignal)) throw sig;
            }
            break;
          }
        }
        if (matched) break;
      }
      if (!matched && defaultCase) {
        try {
          const caseEnv = new Env(swEnv);
          for (const cs of defaultCase.stmts) yield* execStmt(cs, caseEnv, ctx, defers);
        } catch (sig) {
          if (!(sig instanceof BreakSignal)) throw sig;
        }
      }
      return;
    }

    case 'select': {
      const evalCases: SelectEvalCase[] = [];
      const caseIndices: number[] = [];
      let defaultIdx = -1;

      for (let i = 0; i < stmt.cases.length; i++) {
        const c = stmt.cases[i];
        if (!c.comm) {
          defaultIdx = i;
          continue;
        }
        if (c.comm.kind === 'send') {
          const ch = yield* evalExpr(c.comm.chan, env, ctx);
          const sv = yield* evalExpr(c.comm.val, env, ctx);
          if (ch.kind === 'chan') {
            evalCases.push({ kind: 'send', chan: ch, sendVal: cloneOnCopy(sv) });
            caseIndices.push(i);
          }
        } else {
          const ch = yield* evalExpr(c.comm.chan, env, ctx);
          if (ch.kind === 'chan') {
            evalCases.push({ kind: 'recv', chan: ch });
            caseIndices.push(i);
          }
        }
      }

      let pickedEvalIdx = -1;
      let pickedVal: GoVal | undefined;
      let pickedOk = false;

      yield {
        op: 'select',
        cases: evalCases,
        hasDefault: defaultIdx !== -1,
        line: stmt.line,
        onPick: (idx, val, ok) => {
          pickedEvalIdx = idx;
          pickedVal = val;
          pickedOk = Boolean(ok);
        },
      };

      const chosenCase = pickedEvalIdx === -1 ? stmt.cases[defaultIdx] : stmt.cases[caseIndices[pickedEvalIdx]];
      if (chosenCase) {
        const cEnv = new Env(env);
        if (chosenCase.comm?.kind === 'recv' && chosenCase.comm.lhs) {
          const recV =
            pickedVal ??
            zeroValueForType({ kind: 'named', name: evalCases[pickedEvalIdx]?.chan.elemType || 'int' }, ctx);
          const lhs = chosenCase.comm.lhs;
          if (chosenCase.comm.define) {
            if (lhs[0]?.kind === 'ident') cEnv.define(lhs[0].name, inferValType(recV), recV);
            if (lhs[1]?.kind === 'ident') cEnv.define(lhs[1].name, 'bool', { kind: 'bool', value: pickedOk });
          } else {
            if (lhs[0]) yield* assignLValue(lhs[0], recV, cEnv, ctx, chosenCase.line);
            if (lhs[1]) yield* assignLValue(lhs[1], { kind: 'bool', value: pickedOk }, cEnv, ctx, chosenCase.line);
          }
        }
        try {
          for (const cs of chosenCase.stmts) yield* execStmt(cs, cEnv, ctx, defers);
        } catch (sig) {
          if (!(sig instanceof BreakSignal)) throw sig;
        }
      }
      return;
    }

    case 'defer': {
      if (stmt.call.kind === 'call') {
        const callExpr = stmt.call;
        const resolved = yield* resolveCallable(callExpr.callee, env, ctx, stmt.line);
        const evaledArgs: GoVal[] = [];
        for (const a of callExpr.args) {
          const v = yield* evalExpr(a, env, ctx);
          if (callExpr.spread && v.kind === 'slice') {
            for (let k = 0; k < v.len; k++) evaledArgs.push(v.backing[v.offset + k].val);
          } else {
            evaledArgs.push(cloneOnCopy(v));
          }
        }
        defers.push(function* () {
          yield* executeResolvedCall(resolved, evaledArgs, ctx, stmt.line);
        });
      }
      return;
    }

    case 'go': {
      if (stmt.call.kind === 'call') {
        const callExpr = stmt.call;
        const resolved = yield* resolveCallable(callExpr.callee, env, ctx, stmt.line);
        const evaledArgs: GoVal[] = [];
        for (const a of callExpr.args) {
          const v = yield* evalExpr(a, env, ctx);
          if (callExpr.spread && v.kind === 'slice') {
            for (let k = 0; k < v.len; k++) evaledArgs.push(v.backing[v.offset + k].val);
          } else {
            evaledArgs.push(cloneOnCopy(v));
          }
        }
        const label =
          callExpr.callee.kind === 'ident'
            ? callExpr.callee.name
            : callExpr.callee.kind === 'selector'
            ? callExpr.callee.field
            : 'anon';
        yield {
          op: 'spawn',
          label,
          line: stmt.line,
          fn: function* () {
            try {
              yield* executeResolvedCall(resolved, evaledArgs, ctx, stmt.line);
            } catch (err) {
              if (err instanceof PanicSignal) {
                ctx.stderr.push(`panic: ${formatGoVal(err.value, 'v')}\n`);
              }
            }
          },
        };
      }
      return;
    }
  }
}

function matchesTypeAssertion(v: GoVal, target: TypeExpr, ctx?: ExecCtx): boolean {
  if (target.kind === 'named') {
    if (target.name === 'any') return true;
    if (target.name === 'string') return v.kind === 'string';
    if (target.name === 'bool') return v.kind === 'bool';
    if (target.name === 'int' || target.name === 'int64') return v.kind === 'int';
    if (target.name === 'float64' || target.name === 'float32') return v.kind === 'float';
    if (target.name === 'rune') return v.kind === 'rune' || v.kind === 'int';
    if (target.name === 'error') return v.kind === 'error';
    if (target.pkg === 'fmt' && target.name === 'Stringer' && ctx) {
      return findMethodDecl(v, 'String', ctx) !== null;
    }
    if (ctx) {
      const td = ctx.typeDecls.get(target.name);
      if (td?.type.kind === 'interface') {
        return td.type.methods.every((m) => findMethodDecl(v, m.name, ctx) !== null);
      }
    }
    if (v.kind === 'struct') {
      if (v.typeName === target.name) return true;
    }
    const tn = getValTypeName(v);
    if (tn && tn === target.name) return true;
  }
  if (target.kind === 'ptr' && v.kind === 'ptr' && target.elem.kind === 'named') {
    return v.targetType === target.elem.name;
  }
  if (target.kind === 'slice' && v.kind === 'slice') return true;
  if (target.kind === 'interface' && target.methods.length === 0) return true;
  return false;
}

function* resolveLValueCell(
  expr: Expr,
  env: Env,
  ctx: ExecCtx,
  line: number,
  createMapEntry = false,
): Generator<SchedYield, Cell | null, unknown> {
  if (expr.kind === 'ident') {
    return env.getCell(expr.name) ?? null;
  }
  if (expr.kind === 'unary' && expr.op === '*') {
    const pv = yield* evalExpr(expr.expr, env, ctx);
    if (pv.kind !== 'ptr' || !pv.cell) {
      throw new PanicSignal({ kind: 'string', value: 'runtime error: invalid memory address or nil pointer dereference' }, line);
    }
    return pv.cell;
  }
  if (expr.kind === 'selector') {
    const targetVal = yield* evalExpr(expr.target, env, ctx);
    const s = targetVal.kind === 'ptr' ? targetVal.cell?.val : targetVal;
    if (s && s.kind === 'struct') {
      return findStructFieldCell(s, expr.field);
    }
  }
  if (expr.kind === 'index') {
    const targetVal = yield* evalExpr(expr.target, env, ctx);
    const idxVal = yield* evalExpr(expr.index, env, ctx);
    if (targetVal.kind === 'slice') {
      const i = Math.trunc(toNum(idxVal));
      if (i < 0 || i >= targetVal.len) {
        throw new PanicSignal({ kind: 'string', value: `runtime error: index out of range [${i}] with length ${targetVal.len}` }, line);
      }
      return targetVal.backing[targetVal.offset + i];
    }
    if (targetVal.kind === 'array') {
      const i = Math.trunc(toNum(idxVal));
      if (i < 0 || i >= targetVal.elems.length) {
        throw new PanicSignal({ kind: 'string', value: `runtime error: index out of range [${i}]` }, line);
      }
      return targetVal.elems[i];
    }
    if (targetVal.kind === 'map' && createMapEntry) {
      if (targetVal.isNil) {
        throw new PanicSignal({ kind: 'string', value: 'assignment to entry in nil map' }, line);
      }
      const keyStr = mapKeyStr(idxVal);
      let entry = targetVal.entries.get(keyStr);
      if (!entry) {
        const zero = zeroValueForType({ kind: 'named', name: targetVal.valType }, ctx);
        entry = { key: idxVal, cell: { type: targetVal.valType, val: zero } };
        targetVal.entries.set(keyStr, entry);
      }
      return entry.cell;
    }
  }
  return null;
}

function* assignLValue(lhs: Expr, val: GoVal, env: Env, ctx: ExecCtx, line: number): Generator<SchedYield, void, unknown> {
  if (lhs.kind === 'ident' && lhs.name === '_') return;
  if (lhs.kind === 'index') {
    const targetVal = yield* evalExpr(lhs.target, env, ctx);
    const idxVal = yield* evalExpr(lhs.index, env, ctx);
    if (targetVal.kind === 'map') {
      if (targetVal.isNil) {
        throw new PanicSignal({ kind: 'string', value: 'assignment to entry in nil map' }, line);
      }
      const keyStr = mapKeyStr(idxVal);
      const existing = targetVal.entries.get(keyStr);
      if (existing) existing.cell.val = val;
      else targetVal.entries.set(keyStr, { key: idxVal, cell: { type: targetVal.valType, val } });
      return;
    }
  }
  const cell = yield* resolveLValueCell(lhs, env, ctx, line);
  if (cell) cell.val = val;
}

function findStructFieldCell(s: StructObj, field: string): Cell | null {
  const direct = s.fields.get(field);
  if (direct) return direct;
  for (const emb of s.embeddedOrder) {
    const embCell = s.fields.get(emb);
    if (!embCell) continue;
    const inner = embCell.val.kind === 'ptr' ? embCell.val.cell?.val : embCell.val;
    if (inner?.kind === 'struct') {
      const found = findStructFieldCell(inner, field);
      if (found) return found;
    }
  }
  return null;
}

function findMethodDecl(
  v: GoVal,
  methodName: string,
  ctx: ExecCtx
): { decl: FuncDecl; targetVal?: GoVal } | null {
  const inner = v.kind === 'ptr' ? (v.cell?.val ?? null) : v;
  if (!inner) return null;
  const typeName = getValTypeName(inner);
  if (!typeName) return null;
  const direct = ctx.methods.get(typeName)?.get(methodName) ?? ctx.methods.get('*' + typeName)?.get(methodName);
  if (direct) return { decl: direct };
  if (inner.kind === 'struct') {
    for (const emb of inner.embeddedOrder) {
      const embCell = inner.fields.get(emb);
      if (!embCell) continue;
      const found = findMethodDecl(embCell.val, methodName, ctx);
      if (found) return { decl: found.decl, targetVal: found.targetVal ?? embCell.val };
    }
  }
  return null;
}

type ResolvedCallable =
  | { kind: 'funcVal'; fn: FuncObj }
  | { kind: 'method'; decl: FuncDecl; recvCellOrVal: Cell | GoVal }
  | { kind: 'builtin'; name: string }
  | { kind: 'typeConv'; type: TypeExpr };

function* resolveCallable(callee: Expr, env: Env, ctx: ExecCtx, line: number): Generator<SchedYield, ResolvedCallable, unknown> {
  if (callee.kind === 'typeArg') {
    return { kind: 'typeConv', type: callee.type };
  }
  if (callee.kind === 'ident') {
    const builtins = new Set([
      'len',
      'cap',
      'append',
      'copy',
      'make',
      'new',
      'delete',
      'close',
      'clear',
      'min',
      'max',
      'panic',
      'recover',
      'print',
      'println',
    ]);
    if (builtins.has(callee.name)) {
      return { kind: 'builtin', name: callee.name };
    }
    const typeConversions = new Set([
      'int',
      'int8',
      'int16',
      'int32',
      'int64',
      'uint',
      'uint8',
      'uint16',
      'uint32',
      'uint64',
      'float32',
      'float64',
      'string',
      'byte',
      'rune',
      'bool',
    ]);
    if (typeConversions.has(callee.name) || ctx.typeDecls.has(callee.name)) {
      return { kind: 'typeConv', type: { kind: 'named', name: callee.name } };
    }
    const cell = env.getCell(callee.name);
    if (cell && cell.val.kind === 'func') {
      return { kind: 'funcVal', fn: cell.val };
    }
  }
  if (callee.kind === 'selector') {
    const field = callee.field;
    // Try resolving addressable cell first for pointer receivers
    const targetCell = yield* resolveLValueCell(callee.target, env, ctx, line);
    const targetVal = targetCell ? targetCell.val : yield* evalExpr(callee.target, env, ctx);

    if (targetVal.kind === 'pkg') {
      const m = targetVal.members.get(field);
      if (m && m.kind === 'func') return { kind: 'funcVal', fn: m };
    }
    if (targetVal.kind === 'wg') {
      return {
        kind: 'funcVal',
        fn: {
          kind: 'func',
          name: `WaitGroup.${field}`,
          params: [],
          returns: [],
          native: function* (args) {
            if (field === 'Add') {
              targetVal.counter += Math.trunc(toNum(args[0]));
              ctx.concurrencyEvents.push({
                step: ctx.stepCount,
                timeMs: ctx.virtualTimeMs,
                goroutineId: ctx.currentGoroutineId,
                kind: 'wg_add',
                detail: `WaitGroup.Add(${Math.trunc(toNum(args[0]))}) -> ${targetVal.counter}`,
              });
            } else if (field === 'Done') {
              targetVal.counter--;
              ctx.concurrencyEvents.push({
                step: ctx.stepCount,
                timeMs: ctx.virtualTimeMs,
                goroutineId: ctx.currentGoroutineId,
                kind: 'wg_done',
                detail: `WaitGroup.Done() -> ${targetVal.counter}`,
              });
            } else if (field === 'Wait') {
              ctx.concurrencyEvents.push({
                step: ctx.stepCount,
                timeMs: ctx.virtualTimeMs,
                goroutineId: ctx.currentGoroutineId,
                kind: 'wg_wait',
                detail: `${ctx.currentGoroutineId} WaitGroup.Wait()`,
              });
              if (targetVal.counter > 0) {
                yield { op: 'wg_wait', wg: targetVal, line };
              }
            }
            return { kind: 'nil' };
          },
        },
      };
    }
    if (targetVal.kind === 'mutex') {
      return {
        kind: 'funcVal',
        fn: {
          kind: 'func',
          name: `Mutex.${field}`,
          params: [],
          returns: [],
          native: function* () {
            if (field === 'Lock') {
              if (targetVal.locked) yield { op: 'mutex_lock', mu: targetVal, line };
              targetVal.locked = true;
            } else if (field === 'Unlock') {
              targetVal.locked = false;
            }
            return { kind: 'nil' };
          },
        },
      };
    }
    if (targetVal.kind === 'error' && field === 'Error') {
      return {
        kind: 'funcVal',
        fn: {
          kind: 'func',
          name: 'error.Error',
          params: [],
          returns: [],
          native: () => ({ kind: 'string', value: targetVal.message }),
        },
      };
    }
    if (targetVal.kind === 'testingT') {
      return {
        kind: 'funcVal',
        fn: {
          kind: 'func',
          name: `t.${field}`,
          params: [],
          returns: [],
          native: function* (args) {
            const flat = flattenArgs(args);
            if (field === 'Helper') return { kind: 'nil' };
            if (field === 'Failed') return { kind: 'bool', value: targetVal.failed };
            if (field === 'Log') {
              targetVal.logs.push(flat.map((a) => formatGoVal(a, 'v')).join(' '));
              return { kind: 'nil' };
            }
            if (field === 'Logf') {
              const fs = flat[0]?.kind === 'string' ? flat[0].value : '';
              targetVal.logs.push(formatPrintf(fs, flat.slice(1), ctx));
              return { kind: 'nil' };
            }
            if (field === 'Error') {
              targetVal.failed = true;
              targetVal.errors.push(flat.map((a) => formatGoVal(a, 'v')).join(' '));
              return { kind: 'nil' };
            }
            if (field === 'Errorf') {
              targetVal.failed = true;
              const fs = flat[0]?.kind === 'string' ? flat[0].value : '';
              targetVal.errors.push(formatPrintf(fs, flat.slice(1), ctx));
              return { kind: 'nil' };
            }
            if (field === 'Fatal' || field === 'Fatalf') {
              targetVal.failed = true;
              targetVal.fatalAborted = true;
              const msg =
                field === 'Fatalf'
                  ? formatPrintf(flat[0]?.kind === 'string' ? flat[0].value : '', flat.slice(1), ctx)
                  : flat.map((a) => formatGoVal(a, 'v')).join(' ');
              targetVal.errors.push(msg);
              throw new FatalTestSignal();
            }
            if (field === 'Run') {
              const subName = flat[0]?.kind === 'string' ? flat[0].value : 'subtest';
              const subFn = flat[1];
              if (subFn?.kind === 'func') {
                const subT: TestingTObj = {
                  kind: 'testingT',
                  name: `${targetVal.name}/${subName}`,
                  failed: false,
                  fatalAborted: false,
                  logs: [],
                  errors: [],
                  subtests: [],
                };
                try {
                  yield* invokeFuncVal(subFn, [subT], ctx, line);
                } catch (e) {
                  if (!(e instanceof FatalTestSignal)) {
                    subT.failed = true;
                    subT.errors.push(String(e));
                  }
                }
                if (subT.failed) targetVal.failed = true;
                targetVal.subtests.push({
                  name: subT.name,
                  passed: !subT.failed,
                  logs: subT.logs,
                  errors: subT.errors,
                  durationMs: 0,
                });
              }
              return { kind: 'bool', value: !targetVal.failed };
            }
            return { kind: 'nil' };
          },
        },
      };
    }

    const foundMethod = findMethodDecl(targetVal, field, ctx);
    if (foundMethod) {
      return {
        kind: 'method',
        decl: foundMethod.decl,
        recvCellOrVal: foundMethod.targetVal ?? targetCell ?? targetVal,
      };
    }
    const sVal = targetVal.kind === 'ptr' ? targetVal.cell?.val : targetVal;
    if (sVal && sVal.kind === 'struct') {
      // Check if struct field holds a func value
      const fc = findStructFieldCell(sVal, field);
      if (fc && fc.val.kind === 'func') {
        return { kind: 'funcVal', fn: fc.val };
      }
    }
  }

  const fallbackVal = yield* evalExpr(callee, env, ctx);
  if (fallbackVal.kind === 'func') {
    return { kind: 'funcVal', fn: fallbackVal };
  }
  return { kind: 'builtin', name: '__unknown__' };
}

function* executeResolvedCall(
  resolved: ResolvedCallable,
  args: GoVal[],
  ctx: ExecCtx,
  line: number,
  rawTypeArg?: TypeExpr
): Generator<SchedYield, GoVal, unknown> {
  if (resolved.kind === 'funcVal') {
    return yield* invokeFuncVal(resolved.fn, args, ctx, line);
  }
  if (resolved.kind === 'method') {
    return yield* callFuncDecl(resolved.decl, resolved.recvCellOrVal, args, ctx);
  }
  if (resolved.kind === 'typeConv') {
    return convertType(resolved.type, args[0] ?? { kind: 'nil' });
  }
  if (resolved.kind === 'builtin') {
    return execBuiltin(resolved.name, args, ctx, line, rawTypeArg);
  }
  return { kind: 'nil' };
}

function convertType(t: TypeExpr, val: GoVal): GoVal {
  if (t.kind === 'slice' && t.elem.kind === 'named') {
    if (t.elem.name === 'byte' && val.kind === 'string') {
      const bytes = Array.from(new TextEncoder().encode(val.value));
      const backing: Cell[] = bytes.map((b) => ({ type: 'byte', val: { kind: 'int', value: b, typeName: 'byte' } }));
      return { kind: 'slice', elemType: 'byte', backing, offset: 0, len: backing.length, cap: backing.length, isNil: false };
    }
    if (t.elem.name === 'rune' && val.kind === 'string') {
      const chars = Array.from(val.value);
      const backing: Cell[] = chars.map((ch) => ({
        type: 'rune',
        val: { kind: 'rune', value: ch.codePointAt(0) ?? 0, char: ch },
      }));
      return { kind: 'slice', elemType: 'rune', backing, offset: 0, len: backing.length, cap: backing.length, isNil: false };
    }
  }
  if (t.kind === 'named') {
    switch (t.name) {
      case 'string': {
        if (val.kind === 'rune' || val.kind === 'int') {
          return { kind: 'string', value: String.fromCodePoint(Math.max(0, Math.trunc(val.value))) };
        }
        if (val.kind === 'slice' && (val.elemType === 'byte' || val.elemType === 'uint8')) {
          const arr = new Uint8Array(val.len);
          for (let i = 0; i < val.len; i++) arr[i] = Math.trunc(toNum(val.backing[val.offset + i].val));
          return { kind: 'string', value: new TextDecoder().decode(arr) };
        }
        if (val.kind === 'slice' && val.elemType === 'rune') {
          let s = '';
          for (let i = 0; i < val.len; i++) s += String.fromCodePoint(Math.trunc(toNum(val.backing[val.offset + i].val)));
          return { kind: 'string', value: s };
        }
        return { kind: 'string', value: formatGoVal(val, 'v') };
      }
      case 'int':
      case 'int8':
      case 'int16':
      case 'int32':
      case 'int64':
      case 'uint':
      case 'uint8':
      case 'uint16':
      case 'uint32':
      case 'uint64':
      case 'byte':
        return { kind: 'int', value: Math.trunc(toNum(val)), typeName: t.name };
      case 'rune': {
        const cp = Math.trunc(toNum(val));
        return { kind: 'rune', value: cp, char: String.fromCodePoint(Math.max(0, cp)) };
      }
      case 'float32':
        return { kind: 'float', value: Math.fround(toNum(val)), typeName: 'float32' };
      case 'float64':
        return { kind: 'float', value: toNum(val), typeName: 'float64' };
      case 'bool':
        return { kind: 'bool', value: isTruthy(val) };
      default: {
        // Named user type e.g. Celsius(100)
        if (val.kind === 'int') return { ...val, typeName: t.name };
        if (val.kind === 'float') return { ...val, typeName: t.name };
        return val;
      }
    }
  }
  return val;
}

function execBuiltin(name: string, rawArgs: GoVal[], ctx: ExecCtx, line: number, typeArg?: TypeExpr): GoVal {
  const args = flattenArgs(rawArgs);
  switch (name) {
    case 'len': {
      const x = args[0];
      if (!x) return { kind: 'int', value: 0 };
      if (x.kind === 'string') return { kind: 'int', value: new TextEncoder().encode(x.value).length };
      if (x.kind === 'slice') return { kind: 'int', value: x.len };
      if (x.kind === 'array') return { kind: 'int', value: x.elems.length };
      if (x.kind === 'map') return { kind: 'int', value: x.entries.size };
      if (x.kind === 'chan') return { kind: 'int', value: x.buffer.length };
      return { kind: 'int', value: 0 };
    }
    case 'cap': {
      const x = args[0];
      if (!x) return { kind: 'int', value: 0 };
      if (x.kind === 'slice') return { kind: 'int', value: x.cap };
      if (x.kind === 'array') return { kind: 'int', value: x.elems.length };
      if (x.kind === 'chan') return { kind: 'int', value: x.cap };
      return { kind: 'int', value: 0 };
    }
    case 'append': {
      const sl = args[0];
      if (!sl || sl.kind !== 'slice') return sl ?? { kind: 'nil' };
      const extra = args.slice(1);
      if (extra.length === 0) return sl;
      const newLen = sl.len + extra.length;
      if (!sl.isNil && sl.offset + newLen <= sl.backing.length && newLen <= sl.cap) {
        for (let i = 0; i < extra.length; i++) {
          sl.backing[sl.offset + sl.len + i] = { type: sl.elemType, val: cloneOnCopy(extra[i]) };
        }
        return { ...sl, len: newLen, isNil: false };
      }
      const newCap = Math.max(sl.cap === 0 ? 1 : sl.cap * 2, newLen);
      const newBacking: Cell[] = [];
      for (let i = 0; i < sl.len; i++) {
        newBacking.push({ type: sl.elemType, val: sl.backing[sl.offset + i].val });
      }
      for (let i = 0; i < extra.length; i++) {
        newBacking.push({ type: sl.elemType, val: cloneOnCopy(extra[i]) });
      }
      while (newBacking.length < newCap) {
        newBacking.push({ type: sl.elemType, val: zeroValueForType({ kind: 'named', name: sl.elemType }, ctx) });
      }
      return {
        kind: 'slice',
        elemType: sl.elemType,
        backing: newBacking,
        offset: 0,
        len: newLen,
        cap: newCap,
        isNil: false,
      };
    }
    case 'copy': {
      const dst = args[0];
      const src = args[1];
      if (dst?.kind !== 'slice') return { kind: 'int', value: 0 };
      if (src?.kind === 'slice') {
        const count = Math.min(dst.len, src.len);
        for (let i = 0; i < count; i++) {
          dst.backing[dst.offset + i].val = cloneOnCopy(src.backing[src.offset + i].val);
        }
        return { kind: 'int', value: count };
      }
      if (src?.kind === 'string') {
        const bytes = new TextEncoder().encode(src.value);
        const count = Math.min(dst.len, bytes.length);
        for (let i = 0; i < count; i++) {
          dst.backing[dst.offset + i].val = { kind: 'int', value: bytes[i], typeName: 'byte' };
        }
        return { kind: 'int', value: count };
      }
      return { kind: 'int', value: 0 };
    }
    case 'make': {
      if (!typeArg) return { kind: 'nil' };
      if (typeArg.kind === 'slice') {
        const len = Math.max(0, Math.trunc(toNum(args[0] ?? { kind: 'int', value: 0 })));
        const cap = Math.max(len, Math.trunc(toNum(args[1] ?? { kind: 'int', value: len })));
        const backing: Cell[] = [];
        const elemT = formatTypeExpr(typeArg.elem);
        for (let i = 0; i < cap; i++) {
          backing.push({ type: elemT, val: zeroValueForType(typeArg.elem, ctx) });
        }
        return { kind: 'slice', elemType: elemT, backing, offset: 0, len, cap, isNil: false };
      }
      if (typeArg.kind === 'map') {
        return {
          kind: 'map',
          keyType: formatTypeExpr(typeArg.key),
          valType: formatTypeExpr(typeArg.val),
          entries: new Map(),
          isNil: false,
        };
      }
      if (typeArg.kind === 'chan') {
        const cap = Math.max(0, Math.trunc(toNum(args[0] ?? { kind: 'int', value: 0 })));
        const id = `ch${ctx.channels.length + 1}`;
        const ch: ChanObj = {
          kind: 'chan',
          id,
          name: `${id}(${formatTypeExpr(typeArg.elem)}${cap > 0 ? ',' + cap : ''})`,
          elemType: formatTypeExpr(typeArg.elem),
          cap,
          buffer: [],
          closed: false,
          isNil: false,
        };
        ctx.channels.push(ch);
        return ch;
      }
      return zeroValueForType(typeArg, ctx);
    }
    case 'new': {
      if (!typeArg) return { kind: 'nil' };
      const z = zeroValueForType(typeArg, ctx);
      return {
        kind: 'ptr',
        targetType: formatTypeExpr(typeArg),
        cell: { type: formatTypeExpr(typeArg), val: z },
      };
    }
    case 'delete': {
      const m = args[0];
      const k = args[1];
      if (m?.kind === 'map' && !m.isNil && k) {
        m.entries.delete(mapKeyStr(k));
      }
      return { kind: 'nil' };
    }
    case 'clear': {
      const target = args[0];
      if (target?.kind === 'map') target.entries.clear();
      if (target?.kind === 'slice') {
        for (let i = 0; i < target.len; i++) {
          target.backing[target.offset + i].val = zeroValueForType({ kind: 'named', name: target.elemType }, ctx);
        }
      }
      return { kind: 'nil' };
    }
    case 'close': {
      const ch = args[0];
      if (!ch || ch.kind !== 'chan' || ch.isNil) {
        throw new PanicSignal({ kind: 'string', value: 'close of nil channel' }, line);
      }
      if (ch.closed) {
        throw new PanicSignal({ kind: 'string', value: 'close of closed channel' }, line);
      }
      ch.closed = true;
      ctx.concurrencyEvents.push({
        step: ctx.stepCount,
        timeMs: ctx.virtualTimeMs,
        goroutineId: ctx.currentGoroutineId,
        kind: 'close',
        detail: `close(${ch.name})`,
      });
      return { kind: 'nil' };
    }
    case 'min': {
      if (args.length === 0) return { kind: 'int', value: 0 };
      let best = args[0];
      for (const a of args.slice(1)) {
        if (a.kind === 'string' && best.kind === 'string') {
          if (a.value < best.value) best = a;
        } else if (toNum(a) < toNum(best)) best = a;
      }
      return best;
    }
    case 'max': {
      if (args.length === 0) return { kind: 'int', value: 0 };
      let best = args[0];
      for (const a of args.slice(1)) {
        if (a.kind === 'string' && best.kind === 'string') {
          if (a.value > best.value) best = a;
        } else if (toNum(a) > toNum(best)) best = a;
      }
      return best;
    }
    case 'panic':
      throw new PanicSignal(args[0] ?? { kind: 'string', value: 'panic' }, line);
    case 'recover': {
      if (ctx.activePanic !== null) {
        const val = ctx.activePanic;
        ctx.activePanic = null;
        return val;
      }
      return { kind: 'nil' };
    }
    case 'print': {
      const s = args.map((a) => formatGoVal(a, 'v')).join('');
      ctx.stderr.push(s);
      return { kind: 'nil' };
    }
    case 'println': {
      const s = args.map((a) => formatGoVal(a, 'v')).join(' ') + '\n';
      ctx.stderr.push(s);
      return { kind: 'nil' };
    }
    default:
      return { kind: 'nil' };
  }
}

function applyBinaryOp(op: string, l: GoVal, r: GoVal, line: number): GoVal {
  if (op === '+') {
    if (l.kind === 'string' || r.kind === 'string') {
      return { kind: 'string', value: formatGoVal(l, 'v') + formatGoVal(r, 'v') };
    }
    if (l.kind === 'float' || r.kind === 'float') {
      return { kind: 'float', value: toNum(l) + toNum(r) };
    }
    return { kind: 'int', value: Math.trunc(toNum(l) + toNum(r)) };
  }
  if (op === '-') {
    if (l.kind === 'float' || r.kind === 'float') return { kind: 'float', value: toNum(l) - toNum(r) };
    return { kind: 'int', value: Math.trunc(toNum(l) - toNum(r)) };
  }
  if (op === '*') {
    if (l.kind === 'float' || r.kind === 'float') return { kind: 'float', value: toNum(l) * toNum(r) };
    return { kind: 'int', value: Math.trunc(toNum(l) * toNum(r)) };
  }
  if (op === '/') {
    const rv = toNum(r);
    if (rv === 0) throw new PanicSignal({ kind: 'string', value: 'runtime error: integer divide by zero' }, line);
    if (l.kind === 'float' || r.kind === 'float') return { kind: 'float', value: toNum(l) / rv };
    return { kind: 'int', value: Math.trunc(toNum(l) / rv) };
  }
  if (op === '%') {
    const rv = Math.trunc(toNum(r));
    if (rv === 0) throw new PanicSignal({ kind: 'string', value: 'runtime error: integer divide by zero' }, line);
    return { kind: 'int', value: Math.trunc(toNum(l)) % rv };
  }
  if (op === '&') return { kind: 'int', value: Math.trunc(toNum(l)) & Math.trunc(toNum(r)) };
  if (op === '|') return { kind: 'int', value: Math.trunc(toNum(l)) | Math.trunc(toNum(r)) };
  if (op === '^') return { kind: 'int', value: Math.trunc(toNum(l)) ^ Math.trunc(toNum(r)) };
  if (op === '&^') return { kind: 'int', value: Math.trunc(toNum(l)) & ~Math.trunc(toNum(r)) };
  if (op === '<<') return { kind: 'int', value: Math.trunc(toNum(l)) << Math.trunc(toNum(r)) };
  if (op === '>>') return { kind: 'int', value: Math.trunc(toNum(l)) >> Math.trunc(toNum(r)) };

  if (op === '==') return { kind: 'bool', value: valuesEqual(l, r) };
  if (op === '!=') return { kind: 'bool', value: !valuesEqual(l, r) };
  if (op === '<') {
    if (l.kind === 'string' && r.kind === 'string') return { kind: 'bool', value: l.value < r.value };
    return { kind: 'bool', value: toNum(l) < toNum(r) };
  }
  if (op === '<=') {
    if (l.kind === 'string' && r.kind === 'string') return { kind: 'bool', value: l.value <= r.value };
    return { kind: 'bool', value: toNum(l) <= toNum(r) };
  }
  if (op === '>') {
    if (l.kind === 'string' && r.kind === 'string') return { kind: 'bool', value: l.value > r.value };
    return { kind: 'bool', value: toNum(l) > toNum(r) };
  }
  if (op === '>=') {
    if (l.kind === 'string' && r.kind === 'string') return { kind: 'bool', value: l.value >= r.value };
    return { kind: 'bool', value: toNum(l) >= toNum(r) };
  }
  return { kind: 'nil' };
}

function* evalExpr(expr: Expr, env: Env, ctx: ExecCtx): Generator<SchedYield, GoVal, unknown> {
  switch (expr.kind) {
    case 'int':
      return { kind: 'int', value: expr.value };
    case 'float':
      return { kind: 'float', value: expr.value };
    case 'string':
      return { kind: 'string', value: expr.value };
    case 'rune':
      return { kind: 'rune', value: expr.value, char: expr.char };
    case 'ident': {
      if (expr.name === 'true') return { kind: 'bool', value: true };
      if (expr.name === 'false') return { kind: 'bool', value: false };
      if (expr.name === 'nil') return { kind: 'nil' };
      const c = env.getCell(expr.name);
      return c ? c.val : { kind: 'nil' };
    }
    case 'unary': {
      if (expr.op === '&') {
        const cell = yield* resolveLValueCell(expr.expr, env, ctx, expr.line);
        if (cell) return { kind: 'ptr', targetType: cell.type, cell };
        const val = yield* evalExpr(expr.expr, env, ctx);
        return { kind: 'ptr', targetType: inferValType(val), cell: { type: inferValType(val), val: cloneOnCopy(val) } };
      }
      if (expr.op === '*') {
        const pv = yield* evalExpr(expr.expr, env, ctx);
        if (pv.kind !== 'ptr' || !pv.cell) {
          throw new PanicSignal({ kind: 'string', value: 'runtime error: invalid memory address or nil pointer dereference' }, expr.line);
        }
        return pv.cell.val;
      }
      if (expr.op === '<-') {
        const ch = yield* evalExpr(expr.expr, env, ctx);
        if (ch.kind !== 'chan' || ch.isNil) {
          // Receiving from nil channel blocks forever
          const nilCh: ChanObj = { kind: 'chan', id: 'nil', name: 'nil', elemType: 'any', cap: 0, buffer: [], closed: false, isNil: true };
          yield { op: 'recv', chan: nilCh, line: expr.line, onResult: () => {} };
          return { kind: 'nil' };
        }
        let recV: GoVal = { kind: 'nil' };
        let recOk = false;
        yield {
          op: 'recv',
          chan: ch,
          line: expr.line,
          onResult: (v, ok) => {
            recV = v;
            recOk = ok;
          },
        };
        if (recV.kind === 'nil' && !recOk) {
          return zeroValueForType({ kind: 'named', name: ch.elemType }, ctx);
        }
        return recV;
      }
      const v = yield* evalExpr(expr.expr, env, ctx);
      if (expr.op === '-') {
        return v.kind === 'float' ? { kind: 'float', value: -v.value } : { kind: 'int', value: -toNum(v) };
      }
      if (expr.op === '+') return v;
      if (expr.op === '!') return { kind: 'bool', value: !isTruthy(v) };
      if (expr.op === '^') return { kind: 'int', value: ~Math.trunc(toNum(v)) };
      return v;
    }
    case 'binary': {
      if (expr.op === '&&') {
        const l = yield* evalExpr(expr.left, env, ctx);
        if (!isTruthy(l)) return { kind: 'bool', value: false };
        const r = yield* evalExpr(expr.right, env, ctx);
        return { kind: 'bool', value: isTruthy(r) };
      }
      if (expr.op === '||') {
        const l = yield* evalExpr(expr.left, env, ctx);
        if (isTruthy(l)) return { kind: 'bool', value: true };
        const r = yield* evalExpr(expr.right, env, ctx);
        return { kind: 'bool', value: isTruthy(r) };
      }
      const l = yield* evalExpr(expr.left, env, ctx);
      const r = yield* evalExpr(expr.right, env, ctx);
      return applyBinaryOp(expr.op, l, r, expr.line);
    }
    case 'selector': {
      const target = yield* evalExpr(expr.target, env, ctx);
      if (target.kind === 'pkg') {
        return target.members.get(expr.field) ?? { kind: 'nil' };
      }
      const s = target.kind === 'ptr' ? target.cell?.val : target;
      if (s && s.kind === 'struct') {
        const fc = findStructFieldCell(s, expr.field);
        if (fc) return fc.val;
      }
      return { kind: 'nil' };
    }
    case 'index': {
      const target = yield* evalExpr(expr.target, env, ctx);
      const idx = yield* evalExpr(expr.index, env, ctx);
      if (target.kind === 'slice') {
        const i = Math.trunc(toNum(idx));
        if (i < 0 || i >= target.len) {
          throw new PanicSignal({ kind: 'string', value: `runtime error: index out of range [${i}] with length ${target.len}` }, expr.line);
        }
        return target.backing[target.offset + i].val;
      }
      if (target.kind === 'array') {
        const i = Math.trunc(toNum(idx));
        if (i < 0 || i >= target.elems.length) {
          throw new PanicSignal({ kind: 'string', value: `runtime error: index out of range [${i}]` }, expr.line);
        }
        return target.elems[i].val;
      }
      if (target.kind === 'string') {
        const bytes = new TextEncoder().encode(target.value);
        const i = Math.trunc(toNum(idx));
        if (i < 0 || i >= bytes.length) {
          throw new PanicSignal({ kind: 'string', value: `runtime error: index out of range [${i}]` }, expr.line);
        }
        return { kind: 'int', value: bytes[i], typeName: 'byte' };
      }
      if (target.kind === 'map') {
        const entry = target.entries.get(mapKeyStr(idx));
        return entry ? entry.cell.val : zeroValueForType({ kind: 'named', name: target.valType }, ctx);
      }
      return { kind: 'nil' };
    }
    case 'slice': {
      const target = yield* evalExpr(expr.target, env, ctx);
      const low = expr.low ? Math.trunc(toNum(yield* evalExpr(expr.low, env, ctx))) : 0;
      if (target.kind === 'string') {
        const bytes = new TextEncoder().encode(target.value);
        const high = expr.high ? Math.trunc(toNum(yield* evalExpr(expr.high, env, ctx))) : bytes.length;
        return { kind: 'string', value: new TextDecoder().decode(bytes.slice(low, high)) };
      }
      if (target.kind === 'slice') {
        const high = expr.high ? Math.trunc(toNum(yield* evalExpr(expr.high, env, ctx))) : target.len;
        const max = expr.max ? Math.trunc(toNum(yield* evalExpr(expr.max, env, ctx))) : target.cap;
        if (low < 0 || high < low || high > target.cap) {
          throw new PanicSignal({ kind: 'string', value: `runtime error: slice bounds out of range [${low}:${high}]` }, expr.line);
        }
        return {
          kind: 'slice',
          elemType: target.elemType,
          backing: target.backing,
          offset: target.offset + low,
          len: high - low,
          cap: max - low,
          isNil: false,
        };
      }
      if (target.kind === 'array') {
        const high = expr.high ? Math.trunc(toNum(yield* evalExpr(expr.high, env, ctx))) : target.elems.length;
        return {
          kind: 'slice',
          elemType: target.elemType,
          backing: target.elems,
          offset: low,
          len: high - low,
          cap: target.elems.length - low,
          isNil: false,
        };
      }
      return target;
    }
    case 'typeAssert': {
      const tv = yield* evalExpr(expr.target, env, ctx);
      if (expr.assertType.kind === 'named' && expr.assertType.name === '__type__') {
        return tv;
      }
      if (!matchesTypeAssertion(tv, expr.assertType, ctx)) {
        throw new PanicSignal({ kind: 'string', value: `interface conversion: interface {} is ${inferValType(tv)}, not ${formatTypeExpr(expr.assertType)}` }, expr.line);
      }
      return tv;
    }
    case 'funcLit':
      return {
        kind: 'func',
        name: 'anon',
        params: expr.params,
        returns: expr.returns,
        body: expr.body,
        closureEnv: env,
      };
    case 'call': {
      const resolved = yield* resolveCallable(expr.callee, env, ctx, expr.line);
      let rawTypeArg: TypeExpr | undefined;
      const args: GoVal[] = [];
      for (let idx = 0; idx < expr.args.length; idx++) {
        const a = expr.args[idx];
        const isLast = idx === expr.args.length - 1;
        if (a.kind === 'typeArg') {
          rawTypeArg = a.type;
        } else {
          const v = yield* evalExpr(a, env, ctx);
          if (expr.spread && isLast && v.kind === 'slice') {
            for (let i = 0; i < v.len; i++) args.push(v.backing[v.offset + i].val);
          } else {
            args.push(v);
          }
        }
      }
      return yield* executeResolvedCall(resolved, args, ctx, expr.line, rawTypeArg);
    }
    case 'compositeLit': {
      return yield* evalCompositeLit(expr.type, expr.elements, env, ctx);
    }
    case 'typeArg':
      return { kind: 'nil' };
  }
}

function* evalCompositeLit(
  type: TypeExpr | undefined,
  elements: { key?: Expr | string; val: Expr }[],
  env: Env,
  ctx: ExecCtx
): Generator<SchedYield, GoVal, unknown> {
  if (!type) {
    // Untyped nested literal e.g. {1, 2}
    const backing: Cell[] = [];
    for (const el of elements) {
      const v = yield* evalExpr(el.val, env, ctx);
      backing.push({ type: inferValType(v), val: v });
    }
    return {
      kind: 'slice',
      elemType: backing[0]?.type || 'any',
      backing,
      offset: 0,
      len: backing.length,
      cap: backing.length,
      isNil: false,
    };
  }

  if (type.kind === 'slice') {
    const elemType = formatTypeExpr(type.elem);
    const backing: Cell[] = [];
    let nextIdx = 0;
    for (const el of elements) {
      if (el.key && typeof el.key !== 'string') {
        const kv = yield* evalExpr(el.key, env, ctx);
        nextIdx = Math.max(0, Math.trunc(toNum(kv)));
      }
      while (backing.length <= nextIdx) {
        backing.push({ type: elemType, val: zeroValueForType(type.elem, ctx) });
      }
      const v =
        el.val.kind === 'compositeLit' && !el.val.type
          ? yield* evalCompositeLit(type.elem, el.val.elements, env, ctx)
          : yield* evalExpr(el.val, env, ctx);
      backing[nextIdx] = { type: elemType, val: cloneOnCopy(coerceToType(v, type.elem, ctx)) };
      nextIdx++;
    }
    return { kind: 'slice', elemType, backing, offset: 0, len: backing.length, cap: backing.length, isNil: false };
  }

  if (type.kind === 'array') {
    const elemType = formatTypeExpr(type.elem);
    const indexed: { idx: number; val: GoVal }[] = [];
    let nextIdx = 0;
    let maxIdx = -1;
    for (const el of elements) {
      if (el.key && typeof el.key !== 'string') {
        const kv = yield* evalExpr(el.key, env, ctx);
        nextIdx = Math.max(0, Math.trunc(toNum(kv)));
      }
      const v =
        el.val.kind === 'compositeLit' && !el.val.type
          ? yield* evalCompositeLit(type.elem, el.val.elements, env, ctx)
          : yield* evalExpr(el.val, env, ctx);
      indexed.push({ idx: nextIdx, val: cloneOnCopy(coerceToType(v, type.elem, ctx)) });
      if (nextIdx > maxIdx) maxIdx = nextIdx;
      nextIdx++;
    }
    const count = type.len === null ? maxIdx + 1 : type.len;
    const elems: Cell[] = [];
    for (let i = 0; i < count; i++) {
      elems.push({ type: elemType, val: zeroValueForType(type.elem, ctx) });
    }
    for (const item of indexed) {
      if (item.idx >= 0 && item.idx < count) {
        elems[item.idx] = { type: elemType, val: item.val };
      }
    }
    return { kind: 'array', elemType, elems };
  }

  if (type.kind === 'map') {
    const entries = new Map<string, { key: GoVal; cell: Cell }>();
    const keyType = formatTypeExpr(type.key);
    const valType = formatTypeExpr(type.val);
    for (const el of elements) {
      const k = el.key && typeof el.key !== 'string' ? yield* evalExpr(el.key, env, ctx) : { kind: 'string' as const, value: '' };
      const v =
        el.val.kind === 'compositeLit' && !el.val.type
          ? yield* evalCompositeLit(type.val, el.val.elements, env, ctx)
          : yield* evalExpr(el.val, env, ctx);
      entries.set(mapKeyStr(k), { key: k, cell: { type: valType, val: cloneOnCopy(coerceToType(v, type.val, ctx)) } });
    }
    return { kind: 'map', keyType, valType, entries, isNil: false };
  }

  if (type.kind === 'named') {
    const td = ctx.typeDecls.get(type.name);
    if (td && td.type.kind !== 'struct') {
      const inner = yield* evalCompositeLit(td.type, elements, env, ctx);
      if (inner.kind === 'array' || inner.kind === 'slice' || inner.kind === 'map' || inner.kind === 'struct') {
        inner.typeName = type.name;
      }
      return inner;
    }
  }

  if (type.kind === 'struct' || type.kind === 'named') {
    const typeName = type.kind === 'named' ? type.name : 'struct';
    const base = zeroValueForType(type, ctx);
    const sObj: StructObj =
      base.kind === 'struct' ? base : { kind: 'struct', typeName, fields: new Map(), embeddedOrder: [] };
    sObj.typeName = typeName;

    const fieldNames = Array.from(sObj.fields.keys());
    for (let i = 0; i < elements.length; i++) {
      const el = elements[i];
      const v = yield* evalExpr(el.val, env, ctx);
      if (el.key) {
        const kName = typeof el.key === 'string' ? el.key : el.key.kind === 'ident' ? el.key.name : '';
        const existing = sObj.fields.get(kName);
        if (existing) existing.val = cloneOnCopy(v);
        else {
          const promoted = findStructFieldCell(sObj, kName);
          if (promoted) promoted.val = cloneOnCopy(v);
          else sObj.fields.set(kName, { type: inferValType(v, ctx), val: cloneOnCopy(v) });
        }
      } else {
        const kName = fieldNames[i];
        if (kName) {
          sObj.fields.get(kName)!.val = cloneOnCopy(v);
        }
      }
    }
    return sObj;
  }

  return zeroValueForType(type, ctx);
}

// ==================== SCHEDULER ENGINE ====================

const MAX_STEPS = 45000;
const MAX_TRACE_FRAMES = 500;

function runGoroutineScheduler(ctx: ExecCtx, entryFn: () => Generator<SchedYield, void, unknown>, entryLabel = 'main') {
  const mainG: Goroutine = {
    id: 'g1',
    label: entryLabel,
    gen: entryFn(),
    status: 'ready',
  };
  ctx.goroutines.push(mainG);
  let nextGId = 2;
  let rrIdx = 0;
  let selectCounter = 0;

  const tryWakeWaiters = () => {
    for (const g of ctx.goroutines) {
      if (g.status === 'blocked_wg' && g.waitingWg && g.waitingWg.counter <= 0) {
        g.status = 'ready';
        g.waitingWg = undefined;
      }
      if (g.status === 'blocked_mutex' && g.waitingMutex && !g.waitingMutex.locked) {
        g.status = 'ready';
        g.waitingMutex = undefined;
      }
      // Buffered channel send space available
      if (g.status === 'blocked_send' && g.waitingSend) {
        const { chan, val, line } = g.waitingSend;
        if (chan.closed) {
          g.status = 'done';
          ctx.stderr.push(`panic: send on closed channel (line ${line})\n`);
        } else if (chan.cap > 0 && chan.buffer.length < chan.cap) {
          chan.buffer.push(val);
          ctx.concurrencyEvents.push({
            step: ctx.stepCount,
            timeMs: ctx.virtualTimeMs,
            goroutineId: g.id,
            kind: 'send',
            detail: `${g.id} -> ${chan.name}: ${formatGoVal(val, 'short')}`,
          });
          g.waitingSend = undefined;
          g.status = 'ready';
        }
      }
      // Channel recv ready (buffered or closed)
      if (g.status === 'blocked_recv' && g.waitingRecv) {
        const { chan, onResult } = g.waitingRecv;
        if (chan.buffer.length > 0) {
          const val = chan.buffer.shift()!;
          ctx.concurrencyEvents.push({
            step: ctx.stepCount,
            timeMs: ctx.virtualTimeMs,
            goroutineId: g.id,
            kind: 'recv',
            detail: `${g.id} <- ${chan.name}: ${formatGoVal(val, 'short')}`,
          });
          onResult(val, true);
          g.waitingRecv = undefined;
          g.status = 'ready';
        } else if (chan.closed) {
          onResult({ kind: 'nil' }, false);
          g.waitingRecv = undefined;
          g.status = 'ready';
        }
      }
    }

    // Rendezvous unbuffered send <-> recv (including select!)
    for (const sg of ctx.goroutines) {
      if (sg.status !== 'blocked_send' || !sg.waitingSend) continue;
      const ch = sg.waitingSend.chan;
      const partner = ctx.goroutines.find(
        (rg) =>
          (rg.status === 'blocked_recv' && rg.waitingRecv?.chan === ch) ||
          (rg.status === 'blocked_select' && rg.waitingSelect?.cases.some((c) => c.kind === 'recv' && c.chan === ch))
      );
      if (partner) {
        const val = sg.waitingSend.val;
        ctx.concurrencyEvents.push({
          step: ctx.stepCount,
          timeMs: ctx.virtualTimeMs,
          goroutineId: sg.id,
          kind: 'send',
          detail: `${sg.id} -> ${ch.name} -> ${partner.id}: ${formatGoVal(val, 'short')}`,
        });
        if (partner.status === 'blocked_recv' && partner.waitingRecv) {
          partner.waitingRecv.onResult(val, true);
          partner.waitingRecv = undefined;
        } else if (partner.status === 'blocked_select' && partner.waitingSelect) {
          const idx = partner.waitingSelect.cases.findIndex((c) => c.kind === 'recv' && c.chan === ch);
          partner.waitingSelect.onPick(idx, val, true);
          partner.waitingSelect = undefined;
        }
        sg.waitingSend = undefined;
        sg.status = 'ready';
        partner.status = 'ready';
      }
    }

    // Wake sleeping goroutines whose time arrived
    for (const g of ctx.goroutines) {
      if (g.status === 'sleeping' && g.wakeAtMs !== undefined && ctx.virtualTimeMs >= g.wakeAtMs) {
        g.status = 'ready';
        g.wakeAtMs = undefined;
      }
    }
  };

  while (mainG.status !== 'done') {
    if (ctx.stepCount >= MAX_STEPS) {
      ctx.stderr.push(`runtime error: execution limit exceeded (${MAX_STEPS} steps — possible infinite loop)\n`);
      break;
    }

    tryWakeWaiters();

    const ready = ctx.goroutines.filter((g) => g.status === 'ready');
    if (ready.length === 0) {
      // Advance virtual clock if any goroutine is sleeping
      const sleepers = ctx.goroutines.filter((g) => g.status === 'sleeping' && g.wakeAtMs !== undefined);
      if (sleepers.length > 0) {
        const nextWake = Math.min(...sleepers.map((s) => s.wakeAtMs!));
        ctx.virtualTimeMs = Math.max(ctx.virtualTimeMs, nextWake);
        continue;
      }
      // All goroutines blocked -> Deadlock!
      ctx.concurrencyEvents.push({
        step: ctx.stepCount,
        timeMs: ctx.virtualTimeMs,
        goroutineId: mainG.id,
        kind: 'deadlock',
        detail: 'fatal error: all goroutines are asleep - deadlock!',
      });
      ctx.stderr.push('fatal error: all goroutines are asleep - deadlock!\n');
      break;
    }

    const g = ready[rrIdx % ready.length];
    rrIdx++;
    ctx.currentGoroutineId = g.id;

    let res: IteratorResult<SchedYield, void>;
    try {
      res = g.gen.next();
    } catch (err) {
      if (err instanceof PanicSignal) {
        ctx.stderr.push(`panic: ${formatGoVal(err.value, 'v')}\n`);
      } else {
        ctx.stderr.push(`runtime error: ${String(err)}\n`);
      }
      g.status = 'done';
      if (g === mainG) break;
      continue;
    }

    if (res.done) {
      g.status = 'done';
      ctx.concurrencyEvents.push({
        step: ctx.stepCount,
        timeMs: ctx.virtualTimeMs,
        goroutineId: g.id,
        kind: 'done',
        detail: `${g.id} (${g.label}) exited`,
      });
      continue;
    }

    const op = res.value;
    ctx.stepCount++;

    if (op.op === 'tick') {
      if (ctx.trace.length < MAX_TRACE_FRAMES) {
        ctx.trace.push({
          step: ctx.trace.length + 1,
          line: op.line,
          funcName: op.funcName || g.label,
          goroutineId: g.id,
          timeMs: ctx.virtualTimeMs,
          locals: op.env.collectAllLocals(),
          outputSoFar: ctx.stdout.join(''),
          goroutineStates: ctx.goroutines.map((gr) => ({ id: gr.id, label: gr.label, status: gr.status })),
          channels: ctx.channels.map((ch) => ({
            name: ch.name,
            cap: ch.cap,
            buffered: ch.buffer.map((b) => formatGoVal(b, 'short')),
            closed: ch.closed,
          })),
        });
      }
    } else if (op.op === 'spawn') {
      const id = `g${nextGId++}`;
      const child: Goroutine = {
        id,
        label: op.label,
        gen: op.fn(),
        status: 'ready',
      };
      ctx.goroutines.push(child);
      ctx.concurrencyEvents.push({
        step: ctx.stepCount,
        timeMs: ctx.virtualTimeMs,
        goroutineId: id,
        kind: 'spawn',
        detail: `go ${op.label}() -> ${id}`,
      });
    } else if (op.op === 'sleep') {
      g.status = 'sleeping';
      g.wakeAtMs = ctx.virtualTimeMs + op.ms;
    } else if (op.op === 'wg_wait') {
      if (op.wg.counter > 0) {
        g.status = 'blocked_wg';
        g.waitingWg = op.wg;
      }
    } else if (op.op === 'mutex_lock') {
      if (op.mu.locked) {
        g.status = 'blocked_mutex';
        g.waitingMutex = op.mu;
      }
    } else if (op.op === 'send') {
      const { chan, val, line } = op;
      // Check waiting receiver first (unbuffered or empty buffered)
      const receiver = ctx.goroutines.find(
        (rg) =>
          (rg.status === 'blocked_recv' && rg.waitingRecv?.chan === chan) ||
          (rg.status === 'blocked_select' && rg.waitingSelect?.cases.some((c) => c.kind === 'recv' && c.chan === chan))
      );
      if (receiver) {
        ctx.concurrencyEvents.push({
          step: ctx.stepCount,
          timeMs: ctx.virtualTimeMs,
          goroutineId: g.id,
          kind: 'send',
          detail: `${g.id} -> ${chan.name} -> ${receiver.id}: ${formatGoVal(val, 'short')}`,
        });
        if (receiver.status === 'blocked_recv' && receiver.waitingRecv) {
          receiver.waitingRecv.onResult(val, true);
          receiver.waitingRecv = undefined;
        } else if (receiver.status === 'blocked_select' && receiver.waitingSelect) {
          const idx = receiver.waitingSelect.cases.findIndex((c) => c.kind === 'recv' && c.chan === chan);
          receiver.waitingSelect.onPick(idx, val, true);
          receiver.waitingSelect = undefined;
        }
        receiver.status = 'ready';
      } else if (chan.cap > 0 && chan.buffer.length < chan.cap) {
        chan.buffer.push(val);
        ctx.concurrencyEvents.push({
          step: ctx.stepCount,
          timeMs: ctx.virtualTimeMs,
          goroutineId: g.id,
          kind: 'send',
          detail: `${g.id} -> ${chan.name}: ${formatGoVal(val, 'short')}`,
        });
      } else {
        g.status = 'blocked_send';
        g.waitingSend = { chan, val, line };
      }
    } else if (op.op === 'recv') {
      const { chan, line, onResult } = op;
      if (chan.buffer.length > 0) {
        const val = chan.buffer.shift()!;
        ctx.concurrencyEvents.push({
          step: ctx.stepCount,
          timeMs: ctx.virtualTimeMs,
          goroutineId: g.id,
          kind: 'recv',
          detail: `${g.id} <- ${chan.name}: ${formatGoVal(val, 'short')}`,
        });
        onResult(val, true);
        // Also wake any blocked sender into buffer if space opened
        const sender = ctx.goroutines.find((sg) => sg.status === 'blocked_send' && sg.waitingSend?.chan === chan);
        if (sender && sender.waitingSend && chan.buffer.length < chan.cap) {
          chan.buffer.push(sender.waitingSend.val);
          sender.waitingSend = undefined;
          sender.status = 'ready';
        }
      } else if (chan.closed) {
        onResult({ kind: 'nil' }, false);
      } else {
        // Check if a sender is waiting on unbuffered channel (or select send)
        const sender = ctx.goroutines.find(
          (sg) =>
            (sg.status === 'blocked_send' && sg.waitingSend?.chan === chan) ||
            (sg.status === 'blocked_select' && sg.waitingSelect?.cases.some((c) => c.kind === 'send' && c.chan === chan))
        );
        if (sender) {
          let val: GoVal = { kind: 'nil' };
          if (sender.status === 'blocked_send' && sender.waitingSend) {
            val = sender.waitingSend.val;
            sender.waitingSend = undefined;
          } else if (sender.status === 'blocked_select' && sender.waitingSelect) {
            const idx = sender.waitingSelect.cases.findIndex((c) => c.kind === 'send' && c.chan === chan);
            val = sender.waitingSelect.cases[idx].sendVal ?? { kind: 'nil' };
            sender.waitingSelect.onPick(idx);
            sender.waitingSelect = undefined;
          }
          ctx.concurrencyEvents.push({
            step: ctx.stepCount,
            timeMs: ctx.virtualTimeMs,
            goroutineId: g.id,
            kind: 'recv',
            detail: `${sender.id} -> ${chan.name} -> ${g.id}: ${formatGoVal(val, 'short')}`,
          });
          sender.status = 'ready';
          onResult(val, true);
        } else {
          g.status = 'blocked_recv';
          g.waitingRecv = { chan, line, onResult };
        }
      }
    } else if (op.op === 'select') {
      const readyIndices: number[] = [];
      for (let i = 0; i < op.cases.length; i++) {
        const c = op.cases[i];
        if (c.chan.isNil) continue;
        if (c.kind === 'recv') {
          const hasSender = ctx.goroutines.some((sg) => sg.status === 'blocked_send' && sg.waitingSend?.chan === c.chan);
          if (c.chan.buffer.length > 0 || c.chan.closed || hasSender) readyIndices.push(i);
        } else {
          const hasReceiver = ctx.goroutines.some((rg) => rg.status === 'blocked_recv' && rg.waitingRecv?.chan === c.chan);
          if ((c.chan.cap > 0 && c.chan.buffer.length < c.chan.cap) || hasReceiver) readyIndices.push(i);
        }
      }

      if (readyIndices.length > 0) {
        const chosenIdx = readyIndices[selectCounter++ % readyIndices.length];
        const c = op.cases[chosenIdx];
        if (c.kind === 'recv') {
          if (c.chan.buffer.length > 0) {
            const v = c.chan.buffer.shift()!;
            op.onPick(chosenIdx, v, true);
          } else if (c.chan.closed) {
            op.onPick(chosenIdx, { kind: 'nil' }, false);
          } else {
            const sender = ctx.goroutines.find((sg) => sg.status === 'blocked_send' && sg.waitingSend?.chan === c.chan);
            if (sender && sender.waitingSend) {
              const v = sender.waitingSend.val;
              sender.waitingSend = undefined;
              sender.status = 'ready';
              op.onPick(chosenIdx, v, true);
            }
          }
        } else {
          const receiver = ctx.goroutines.find((rg) => rg.status === 'blocked_recv' && rg.waitingRecv?.chan === c.chan);
          if (receiver && receiver.waitingRecv) {
            receiver.waitingRecv.onResult(c.sendVal ?? { kind: 'nil' }, true);
            receiver.waitingRecv = undefined;
            receiver.status = 'ready';
            op.onPick(chosenIdx);
          } else {
            c.chan.buffer.push(c.sendVal ?? { kind: 'nil' });
            op.onPick(chosenIdx);
          }
        }
      } else if (op.hasDefault) {
        op.onPick(-1);
      } else {
        g.status = 'blocked_select';
        g.waitingSelect = { cases: op.cases, line: op.line, onPick: op.onPick };
      }
    }
  }
}

// ==================== PUBLIC API ====================

export function runGoFiles(
  files: PlaygroundFile[],
  options: { mode?: 'run' | 'test' | 'check' } = {}
): GoRunResult {
  const mode = options.mode ?? 'run';
  const parsedFiles: { file: PlaygroundFile; ast: GoFileAST; errors: Diagnostic[] }[] = [];
  const allDiagnostics: Diagnostic[] = [];
  const allSymbols: GoRunResult['symbols'] = [];

  for (const f of files) {
    if (mode !== 'test' && f.name.endsWith('_test.go')) continue;
    const { ast, errors } = parseGoFile(f.content, f.name);
    const checked = checkGoAST(ast, f.content, mode === 'test');
    parsedFiles.push({ file: f, ast, errors: [...errors, ...checked.diagnostics] });
    allDiagnostics.push(...errors, ...checked.diagnostics);
    allSymbols.push(...checked.symbols);
  }

  // Run multi-file static type checking
  const typeDiags = typeCheckGoFiles(parsedFiles.map((pf) => pf.ast));
  allDiagnostics.push(...typeDiags);

  // Stop before executing if there are hard errors
  const hasErrors = allDiagnostics.some((d) => d.severity === 'error');
  if (mode === 'check' || hasErrors) {
    const errText = allDiagnostics
      .filter((d) => d.severity === 'error')
      .map((d) => `line ${d.line}: ${d.messageEn}`)
      .join('\n');
    return {
      ok: !hasErrors,
      stdout: '',
      stderr: errText ? errText + '\n' : '',
      diagnostics: allDiagnostics,
      trace: [],
      concurrencyEvents: [],
      testResults: [],
      symbols: allSymbols,
      virtualTimeMs: 0,
    };
  }

  const stdPkgs = buildStdPackages();
  const pkgEnv = new Env(null);
  for (const [k, v] of stdPkgs.entries()) {
    pkgEnv.define(k, 'package', v);
  }

  const ctx: ExecCtx = {
    env: pkgEnv,
    pkgEnv,
    methods: new Map(),
    funcFileEnvs: new WeakMap(),
    typeDecls: new Map(),
    activePanic: null,
    stdout: [],
    stderr: [],
    trace: [],
    concurrencyEvents: [],
    goroutines: [],
    channels: [],
    virtualTimeMs: 0,
    stepCount: 0,
    currentGoroutineId: 'g1',
    currentFuncName: 'main',
    pendingSpawns: [],
  };

  // Helper to build a file-scoped import environment (supports import aliases & dot imports)
  const buildFileEnv = (ast: GoFileAST, parent: Env): Env => {
    const fEnv = new Env(parent);
    for (const imp of ast.imports) {
      if (imp.alias === '_') continue;
      const pkgBaseName = imp.path.split('/').pop() || imp.path;
      const targetCell = pkgEnv.getCell(pkgBaseName);
      if (!targetCell || targetCell.val.kind !== 'pkg') continue;
      if (imp.alias === '.') {
        for (const [mk, mv] of targetCell.val.members.entries()) {
          fEnv.define(mk, inferValType(mv, ctx), mv);
        }
      } else {
        const localName = imp.alias || pkgBaseName;
        fEnv.define(localName, 'package', targetCell.val);
      }
    }
    return fEnv;
  };

  // Register non-main local packages first (for Ch 09 package lessons / multi-file playground)
  for (const pf of parsedFiles) {
    if (pf.ast.packageName !== 'main') {
      const members = new Map<string, GoVal>();
      const localEnv = new Env(pkgEnv);
      for (const d of pf.ast.decls) {
        if (d.kind === 'func' && !d.recv) {
          const fn: FuncObj = {
            kind: 'func',
            name: d.name,
            params: d.params,
            returns: d.returns,
            body: d.body,
            closureEnv: localEnv,
          };
          localEnv.define(d.name, 'func', fn);
          if (/^[A-Z]/.test(d.name)) members.set(d.name, fn);
        } else if (d.kind === 'const') {
          let iota = 0;
          for (const sp of d.specs) {
            for (let i = 0; i < sp.names.length; i++) {
              const v = sp.values?.[i] ? evalSimpleConst(sp.values[i], iota) : { kind: 'int' as const, value: iota };
              localEnv.define(sp.names[i], inferValType(v, ctx), v);
              if (/^[A-Z]/.test(sp.names[i])) members.set(sp.names[i], v);
            }
            iota++;
          }
        } else if (d.kind === 'type') {
          ctx.typeDecls.set(d.name, d);
        }
      }
      pkgEnv.define(pf.ast.packageName, 'package', { kind: 'pkg', name: pf.ast.packageName, members });
    }
  }

  // Register main package types, methods, constants, package vars, functions
  const mainFiles = parsedFiles.filter((pf) => pf.ast.packageName === 'main');
  const mainDecls = mainFiles.flatMap((pf) => pf.ast.decls);

  for (const d of mainDecls) {
    if (d.kind === 'type') {
      ctx.typeDecls.set(d.name, d);
    }
  }

  for (const pf of mainFiles) {
    const fileEnv = buildFileEnv(pf.ast, pkgEnv);
    for (const d of pf.ast.decls) {
      if (d.kind === 'func') {
        if (d.recv) {
          const tName = formatTypeExpr(d.recv.type);
          if (!ctx.methods.has(tName)) ctx.methods.set(tName, new Map());
          ctx.methods.get(tName)!.set(d.name, d);
          ctx.funcFileEnvs.set(d, fileEnv);
        } else {
          pkgEnv.define(d.name, 'func', {
            kind: 'func',
            name: d.name,
            params: d.params,
            returns: d.returns,
            body: d.body,
            closureEnv: fileEnv,
          });
        }
      }
    }
  }

  for (const pf of mainFiles) {
    const fileEnv = buildFileEnv(pf.ast, pkgEnv);
    for (const d of pf.ast.decls) {
      if (d.kind === 'const') {
        let iota = 0;
        let prevExprs: Expr[] = [];
        let prevType: TypeExpr | undefined;
        for (const sp of d.specs) {
          const hasValues = Boolean(sp.values && sp.values.length > 0);
          const exprs = hasValues ? sp.values! : prevExprs;
          const effType = hasValues ? sp.type : (sp.type ?? prevType);
          prevExprs = exprs;
          prevType = effType;
          pkgEnv.define('iota', 'int', { kind: 'int', value: iota });
          const vals: GoVal[] = [];
          for (const e of exprs) {
            const gen = evalExpr(e, fileEnv, ctx);
            let step = gen.next();
            while (!step.done) step = gen.next();
            vals.push(step.value);
          }
          sp.names.forEach((n, idx) => {
            const raw = vals[idx] ?? { kind: 'int', value: iota };
            const v = coerceToType(raw, effType, ctx);
            pkgEnv.define(n, effType ? formatTypeExpr(effType) : inferValType(v, ctx), v);
          });
          iota++;
        }
      } else if (d.kind === 'var') {
        for (const sp of d.specs) {
          const vals: GoVal[] = [];
          if (sp.values) {
            for (const e of sp.values) {
              const gen = evalExpr(e, fileEnv, ctx);
              let step = gen.next();
              while (!step.done) step = gen.next();
              if (step.value.kind === 'tuple') vals.push(...step.value.values);
              else vals.push(step.value);
            }
          }
          sp.names.forEach((n, idx) => {
            const raw = vals[idx] !== undefined ? cloneOnCopy(vals[idx]) : zeroValueForType(sp.type, ctx);
            const v = coerceToType(raw, sp.type, ctx);
            pkgEnv.define(n, sp.type ? formatTypeExpr(sp.type) : inferValType(v, ctx), v);
          });
        }
      }
    }
  }

  // Test runner mode
  if (mode === 'test') {
    const testFuncs = mainDecls.filter((d): d is FuncDecl => d.kind === 'func' && !d.recv && d.name.startsWith('Test'));
    const testResults: TestResult[] = [];
    let allPassed = true;

    for (const tf of testFuncs) {
      const tObj: TestingTObj = {
        kind: 'testingT',
        name: tf.name,
        failed: false,
        fatalAborted: false,
        logs: [],
        errors: [],
        subtests: [],
      };
      ctx.stdout.push(`=== RUN   ${tf.name}\n`);
      ctx.goroutines = [];
      ctx.stepCount = 0;

      const t0 = ctx.virtualTimeMs;
      runGoroutineScheduler(
        ctx,
        function* () {
          try {
            yield* callFuncDecl(tf, undefined, [tObj], ctx);
          } catch (err) {
            if (!(err instanceof FatalTestSignal)) {
              tObj.failed = true;
              tObj.errors.push(err instanceof PanicSignal ? `panic: ${formatGoVal(err.value, 'v')}` : String(err));
            }
          }
        },
        tf.name
      );

      if (ctx.stderr.some((s) => s.includes('deadlock!'))) {
        tObj.failed = true;
        tObj.errors.push('fatal error: all goroutines are asleep - deadlock!');
      }

      const dur = Math.max(0, ctx.virtualTimeMs - t0);
      for (const l of tObj.logs) ctx.stdout.push(`    ${l}\n`);
      for (const e of tObj.errors) ctx.stdout.push(`    ${e}\n`);

      if (tObj.failed) {
        allPassed = false;
        ctx.stdout.push(`--- FAIL: ${tf.name} (${(dur / 1000).toFixed(2)}s)\n`);
      } else {
        ctx.stdout.push(`--- PASS: ${tf.name} (${(dur / 1000).toFixed(2)}s)\n`);
      }

      testResults.push({
        name: tf.name,
        passed: !tObj.failed,
        logs: tObj.logs,
        errors: tObj.errors,
        durationMs: dur,
      });
    }

    if (testFuncs.length === 0) {
      ctx.stdout.push('testing: warning: no tests to run\nPASS\n');
    } else {
      ctx.stdout.push(allPassed ? 'PASS\n' : 'FAIL\n');
    }

    return {
      ok: allPassed && ctx.stderr.length === 0,
      stdout: ctx.stdout.join(''),
      stderr: ctx.stderr.join(''),
      diagnostics: allDiagnostics,
      trace: ctx.trace,
      concurrencyEvents: ctx.concurrencyEvents,
      testResults,
      symbols: allSymbols,
      virtualTimeMs: ctx.virtualTimeMs,
    };
  }

  // Normal `go run` mode
  const mainCell = pkgEnv.getCell('main');
  if (mainCell && mainCell.val.kind === 'func') {
    const mainFn = mainCell.val;
    runGoroutineScheduler(
      ctx,
      function* () {
        yield* invokeFuncVal(mainFn, [], ctx, 1);
      },
      'main'
    );
  }

  return {
    ok: ctx.stderr.length === 0,
    stdout: ctx.stdout.join(''),
    stderr: ctx.stderr.join(''),
    diagnostics: allDiagnostics,
    trace: ctx.trace,
    concurrencyEvents: ctx.concurrencyEvents,
    testResults: [],
    symbols: allSymbols,
    virtualTimeMs: ctx.virtualTimeMs,
  };
}

function evalSimpleConst(e: Expr, iota: number): GoVal {
  if (e.kind === 'int') return { kind: 'int', value: e.value };
  if (e.kind === 'float') return { kind: 'float', value: e.value };
  if (e.kind === 'string') return { kind: 'string', value: e.value };
  if (e.kind === 'ident' && e.name === 'iota') return { kind: 'int', value: iota };
  return { kind: 'int', value: iota };
}

export function runGo(code: string, options: { mode?: 'run' | 'test' | 'check'; testCode?: string } = {}): GoRunResult {
  const files: PlaygroundFile[] = [{ name: 'main.go', content: code }];
  if (options.testCode) {
    files.push({ name: 'main_test.go', content: options.testCode });
  }
  return runGoFiles(files, { mode: options.mode ?? (options.testCode ? 'test' : 'run') });
}
