import type { Diagnostic } from '../types';
import {
  type BlockStmt,
  type Expr,
  type FuncDecl,
  type GoFileAST,
  type ParamDecl,
  type Stmt,
  type TypeDecl,
  type TypeExpr,
  formatTypeExpr,
} from './goParser';

// ==================== TYPE REPRESENTATION ====================

export type GType =
  | { kind: 'untyped'; base: 'int' | 'float' | 'rune' | 'string' | 'bool' | 'nil'; constNum?: number; constStr?: string }
  | { kind: 'basic'; name: string }
  | { kind: 'named'; pkg?: string; name: string }
  | { kind: 'ptr'; elem: GType }
  | { kind: 'slice'; elem: GType }
  | { kind: 'array'; len: number | null; elem: GType }
  | { kind: 'map'; key: GType; val: GType }
  | { kind: 'chan'; dir: 'both' | 'send' | 'recv'; elem: GType }
  | { kind: 'func'; params: { type: GType; variadic?: boolean }[]; returns: GType[] }
  | { kind: 'struct'; fields: { name: string; type: GType; embedded?: boolean }[] }
  | { kind: 'interface'; methods: { name: string; params: GType[]; returns: GType[] }[] }
  | { kind: 'pkg'; name: string; isLocal: boolean }
  | { kind: 'tuple'; types: GType[] }
  | { kind: 'void' }
  | { kind: 'unknown' };

const T_UNKNOWN: GType = { kind: 'unknown' };
const T_VOID: GType = { kind: 'void' };
const T_BOOL: GType = { kind: 'basic', name: 'bool' };
const T_STRING: GType = { kind: 'basic', name: 'string' };
const T_INT: GType = { kind: 'basic', name: 'int' };
const T_INT64: GType = { kind: 'basic', name: 'int64' };
const T_FLOAT64: GType = { kind: 'basic', name: 'float64' };
const T_BYTE: GType = { kind: 'basic', name: 'byte' };
const T_RUNE: GType = { kind: 'basic', name: 'rune' };
const T_ANY: GType = { kind: 'interface', methods: [] };
const T_ERROR: GType = { kind: 'named', name: 'error' };
const T_NIL: GType = { kind: 'untyped', base: 'nil' };

const BASIC_TYPES = new Set([
  'bool', 'string',
  'int', 'int8', 'int16', 'int32', 'int64',
  'uint', 'uint8', 'uint16', 'uint32', 'uint64', 'uintptr',
  'byte', 'rune',
  'float32', 'float64',
]);

const INT_TYPES = new Set([
  'int', 'int8', 'int16', 'int32', 'int64',
  'uint', 'uint8', 'uint16', 'uint32', 'uint64', 'uintptr',
  'byte', 'rune',
]);

const FLOAT_TYPES = new Set(['float32', 'float64']);

const BUILTIN_FUNCS = new Set([
  'len', 'cap', 'append', 'copy', 'make', 'new', 'delete', 'clear',
  'close', 'min', 'max', 'panic', 'recover', 'print', 'println',
]);

function isNumericBasicName(name: string): boolean {
  return INT_TYPES.has(name) || FLOAT_TYPES.has(name);
}

function canonBasic(name: string): string {
  if (name === 'byte') return 'uint8';
  if (name === 'rune') return 'int32';
  return name;
}

function fmtType(t: GType): string {
  switch (t.kind) {
    case 'untyped':
      return t.base === 'nil' ? 'untyped nil' : `untyped ${t.base}`;
    case 'basic':
      return t.name;
    case 'named':
      return t.pkg ? `${t.pkg}.${t.name}` : t.name;
    case 'ptr':
      return `*${fmtType(t.elem)}`;
    case 'slice':
      return `[]${fmtType(t.elem)}`;
    case 'array':
      return `[${t.len === null ? '...' : t.len}]${fmtType(t.elem)}`;
    case 'map':
      return `map[${fmtType(t.key)}]${fmtType(t.val)}`;
    case 'chan':
      if (t.dir === 'send') return `chan<- ${fmtType(t.elem)}`;
      if (t.dir === 'recv') return `<-chan ${fmtType(t.elem)}`;
      return `chan ${fmtType(t.elem)}`;
    case 'func':
      return `func(${t.params.map((p) => (p.variadic ? '...' : '') + fmtType(p.type)).join(', ')})`;
    case 'struct':
      return 'struct{...}';
    case 'interface':
      return t.methods.length === 0 ? 'any' : 'interface{...}';
    case 'pkg':
      return `package ${t.name}`;
    case 'tuple':
      return `(${t.types.map(fmtType).join(', ')})`;
    case 'void':
      return 'void';
    case 'unknown':
      return 'unknown';
  }
}

function fmtExpr(e: Expr): string {
  switch (e.kind) {
    case 'ident':
      return e.name;
    case 'int':
      return String(e.value);
    case 'float':
      return String(e.value);
    case 'string':
      return JSON.stringify(e.value);
    case 'rune':
      return `'${e.char}'`;
    case 'unary':
      return `${e.op}${fmtExpr(e.expr)}`;
    case 'binary':
      return `${fmtExpr(e.left)} ${e.op} ${fmtExpr(e.right)}`;
    case 'call':
      return `${fmtExpr(e.callee)}(${e.args.map(fmtExpr).join(', ')}${e.spread ? '...' : ''})`;
    case 'selector':
      return `${fmtExpr(e.target)}.${e.field}`;
    case 'index':
      return `${fmtExpr(e.target)}[${fmtExpr(e.index)}]`;
    case 'slice':
      return `${fmtExpr(e.target)}[${e.low ? fmtExpr(e.low) : ''}:${e.high ? fmtExpr(e.high) : ''}]`;
    case 'typeAssert':
      return `${fmtExpr(e.target)}.(${formatTypeExpr(e.assertType)})`;
    case 'compositeLit':
      return `${e.type ? formatTypeExpr(e.type) : ''}{}`;
    case 'funcLit':
      return 'func(...)';
    case 'typeArg':
      return formatTypeExpr(e.type);
  }
}

function describeExprValue(e: Expr, t: GType): string {
  if (t.kind === 'untyped') {
    if (t.base === 'nil') return 'untyped nil';
    return `untyped ${t.base} constant`;
  }
  if (t.kind === 'struct' || t.kind === 'named') {
    if (e.kind === 'compositeLit') return `value of struct type ${fmtType(t)}`;
  }
  if (e.kind === 'ident') return `variable of type ${fmtType(t)}`;
  return `value of type ${fmtType(t)}`;
}

// ==================== STDLIB SIGNATURES ====================

const fnSig = (params: { type: GType; variadic?: boolean }[], returns: GType[]): GType => ({
  kind: 'func',
  params,
  returns,
});
const p = (type: GType, variadic = false) => ({ type, variadic });

const STD_PKGS: Record<string, Record<string, GType>> = {
  fmt: {
    Print: fnSig([p(T_ANY, true)], [T_INT, T_ERROR]),
    Println: fnSig([p(T_ANY, true)], [T_INT, T_ERROR]),
    Printf: fnSig([p(T_STRING), p(T_ANY, true)], [T_INT, T_ERROR]),
    Sprintf: fnSig([p(T_STRING), p(T_ANY, true)], [T_STRING]),
    Errorf: fnSig([p(T_STRING), p(T_ANY, true)], [T_ERROR]),
    Stringer: { kind: 'interface', methods: [{ name: 'String', params: [], returns: [T_STRING] }] },
  },
  strings: {
    Contains: fnSig([p(T_STRING), p(T_STRING)], [T_BOOL]),
    HasPrefix: fnSig([p(T_STRING), p(T_STRING)], [T_BOOL]),
    HasSuffix: fnSig([p(T_STRING), p(T_STRING)], [T_BOOL]),
    Index: fnSig([p(T_STRING), p(T_STRING)], [T_INT]),
    Count: fnSig([p(T_STRING), p(T_STRING)], [T_INT]),
    ToLower: fnSig([p(T_STRING)], [T_STRING]),
    ToUpper: fnSig([p(T_STRING)], [T_STRING]),
    TrimSpace: fnSig([p(T_STRING)], [T_STRING]),
    Trim: fnSig([p(T_STRING), p(T_STRING)], [T_STRING]),
    TrimPrefix: fnSig([p(T_STRING), p(T_STRING)], [T_STRING]),
    TrimSuffix: fnSig([p(T_STRING), p(T_STRING)], [T_STRING]),
    ReplaceAll: fnSig([p(T_STRING), p(T_STRING), p(T_STRING)], [T_STRING]),
    Replace: fnSig([p(T_STRING), p(T_STRING), p(T_STRING), p(T_INT)], [T_STRING]),
    Split: fnSig([p(T_STRING), p(T_STRING)], [{ kind: 'slice', elem: T_STRING }]),
    Fields: fnSig([p(T_STRING)], [{ kind: 'slice', elem: T_STRING }]),
    Join: fnSig([p({ kind: 'slice', elem: T_STRING }), p(T_STRING)], [T_STRING]),
    Repeat: fnSig([p(T_STRING), p(T_INT)], [T_STRING]),
    EqualFold: fnSig([p(T_STRING), p(T_STRING)], [T_BOOL]),
  },
  strconv: {
    Atoi: fnSig([p(T_STRING)], [T_INT, T_ERROR]),
    Itoa: fnSig([p(T_INT)], [T_STRING]),
    ParseFloat: fnSig([p(T_STRING), p(T_INT)], [T_FLOAT64, T_ERROR]),
    ParseBool: fnSig([p(T_STRING)], [T_BOOL, T_ERROR]),
    FormatInt: fnSig([p(T_INT64), p(T_INT)], [T_STRING]),
    FormatFloat: fnSig([p(T_FLOAT64), p(T_BYTE), p(T_INT), p(T_INT)], [T_STRING]),
    FormatBool: fnSig([p(T_BOOL)], [T_STRING]),
  },
  math: {
    Pi: { kind: 'untyped', base: 'float', constNum: Math.PI },
    E: { kind: 'untyped', base: 'float', constNum: Math.E },
    MaxInt: { kind: 'untyped', base: 'int', constNum: Number.MAX_SAFE_INTEGER },
    MinInt: { kind: 'untyped', base: 'int', constNum: Number.MIN_SAFE_INTEGER },
    Abs: fnSig([p(T_FLOAT64)], [T_FLOAT64]),
    Ceil: fnSig([p(T_FLOAT64)], [T_FLOAT64]),
    Floor: fnSig([p(T_FLOAT64)], [T_FLOAT64]),
    Round: fnSig([p(T_FLOAT64)], [T_FLOAT64]),
    Max: fnSig([p(T_FLOAT64), p(T_FLOAT64)], [T_FLOAT64]),
    Min: fnSig([p(T_FLOAT64), p(T_FLOAT64)], [T_FLOAT64]),
    Pow: fnSig([p(T_FLOAT64), p(T_FLOAT64)], [T_FLOAT64]),
    Sqrt: fnSig([p(T_FLOAT64)], [T_FLOAT64]),
    Mod: fnSig([p(T_FLOAT64), p(T_FLOAT64)], [T_FLOAT64]),
  },
  errors: {
    New: fnSig([p(T_STRING)], [T_ERROR]),
    Is: fnSig([p(T_ERROR), p(T_ERROR)], [T_BOOL]),
    As: fnSig([p(T_ERROR), p(T_ANY)], [T_BOOL]),
  },
  sort: {
    Ints: fnSig([p({ kind: 'slice', elem: T_INT })], []),
    Float64s: fnSig([p({ kind: 'slice', elem: T_FLOAT64 })], []),
    Strings: fnSig([p({ kind: 'slice', elem: T_STRING })], []),
    IntsAreSorted: fnSig([p({ kind: 'slice', elem: T_INT })], [T_BOOL]),
    Slice: fnSig([p(T_ANY), p(fnSig([p(T_INT), p(T_INT)], [T_BOOL]))], []),
  },
  slices: {
    Contains: fnSig([p(T_UNKNOWN), p(T_UNKNOWN)], [T_BOOL]),
    Index: fnSig([p(T_UNKNOWN), p(T_UNKNOWN)], [T_INT]),
    Sort: fnSig([p(T_UNKNOWN)], []),
    Reverse: fnSig([p(T_UNKNOWN)], []),
    Clone: fnSig([p(T_UNKNOWN)], [T_UNKNOWN]),
  },
  maps: {
    Clone: fnSig([p(T_UNKNOWN)], [T_UNKNOWN]),
  },
  time: {
    Duration: { kind: 'named', pkg: 'time', name: 'Duration' },
    Time: { kind: 'named', pkg: 'time', name: 'Time' },
    Millisecond: { kind: 'named', pkg: 'time', name: 'Duration' },
    Second: { kind: 'named', pkg: 'time', name: 'Duration' },
    Minute: { kind: 'named', pkg: 'time', name: 'Duration' },
    Sleep: fnSig([p({ kind: 'named', pkg: 'time', name: 'Duration' })], []),
    After: fnSig(
      [p({ kind: 'named', pkg: 'time', name: 'Duration' })],
      [{ kind: 'chan', dir: 'recv', elem: { kind: 'named', pkg: 'time', name: 'Time' } }]
    ),
  },
  utf8: {
    RuneCountInString: fnSig([p(T_STRING)], [T_INT]),
    ValidString: fnSig([p(T_STRING)], [T_BOOL]),
  },
  sync: {
    WaitGroup: { kind: 'named', pkg: 'sync', name: 'WaitGroup' },
    Mutex: { kind: 'named', pkg: 'sync', name: 'Mutex' },
  },
  testing: {
    T: { kind: 'named', pkg: 'testing', name: 'T' },
  },
};

const STD_TYPE_METHODS: Record<string, Record<string, GType>> = {
  'sync.WaitGroup': {
    Add: fnSig([p(T_INT)], []),
    Done: fnSig([], []),
    Wait: fnSig([], []),
  },
  'sync.Mutex': {
    Lock: fnSig([], []),
    Unlock: fnSig([], []),
  },
  'testing.T': {
    Helper: fnSig([], []),
    Failed: fnSig([], [T_BOOL]),
    Log: fnSig([p(T_ANY, true)], []),
    Logf: fnSig([p(T_STRING), p(T_ANY, true)], []),
    Error: fnSig([p(T_ANY, true)], []),
    Errorf: fnSig([p(T_STRING), p(T_ANY, true)], []),
    Fatal: fnSig([p(T_ANY, true)], []),
    Fatalf: fnSig([p(T_STRING), p(T_ANY, true)], []),
    Run: fnSig([p(T_STRING), p(fnSig([p({ kind: 'ptr', elem: { kind: 'named', pkg: 'testing', name: 'T' } })], []))], [T_BOOL]),
  },
};

// ==================== TYPE CHECKER ====================

interface PkgInfo {
  name: string;
  types: Map<string, TypeDecl>;
  methods: Map<string, Map<string, FuncDecl>>; // bareTypeName -> methodName -> FuncDecl
  ptrMethods: Map<string, Map<string, FuncDecl>>; // bareTypeName -> methodName -> FuncDecl (pointer receivers only)
  valMethods: Map<string, Map<string, FuncDecl>>; // bareTypeName -> methodName -> FuncDecl (value receivers only)
  decls: Map<string, GType>; // top-level funcs, vars, consts
  exported: Map<string, GType>;
}

interface Binding {
  type: GType;
  isType?: boolean;
  isPkg?: boolean;
  isConst?: boolean;
}

class TypeScope {
  public bindings = new Map<string, Binding>();
  constructor(public parent: TypeScope | null = null) {}
  define(name: string, binding: Binding) {
    if (name !== '_') this.bindings.set(name, binding);
  }
  lookup(name: string): Binding | undefined {
    const b = this.bindings.get(name);
    if (b) return b;
    return this.parent?.lookup(name);
  }
}

export function typeCheckGoFiles(asts: GoFileAST[]): Diagnostic[] {
  const diagnostics: Diagnostic[] = [];
  const reportedLines = new Set<string>();

  const addError = (line: number, code: string, messageEn: string, messageFa: string) => {
    const key = `${line}:${code}`;
    if (reportedLines.has(key)) return;
    reportedLines.add(key);
    diagnostics.push({ line, col: 1, severity: 'error', code, messageEn, messageFa });
  };

  // Build package map
  const pkgs = new Map<string, PkgInfo>();
  const getPkg = (name: string): PkgInfo => {
    let pInfo = pkgs.get(name);
    if (!pInfo) {
      pInfo = {
        name,
        types: new Map(),
        methods: new Map(),
        ptrMethods: new Map(),
        valMethods: new Map(),
        decls: new Map(),
        exported: new Map(),
      };
      pkgs.set(name, pInfo);
    }
    return pInfo;
  };

  const resolveTypeExpr = (te: TypeExpr, pkgInfo: PkgInfo, fileImports: Map<string, string>): GType => {
    switch (te.kind) {
      case 'named': {
        if (te.pkg) {
          const targetPkg = fileImports.get(te.pkg) ?? te.pkg;
          if (targetPkg === 'fmt' && te.name === 'Stringer') {
            return STD_PKGS.fmt.Stringer;
          }
          if (STD_PKGS[targetPkg] && (te.name in STD_PKGS[targetPkg])) {
            return { kind: 'named', pkg: targetPkg, name: te.name };
          }
          return { kind: 'named', pkg: targetPkg, name: te.name };
        }
        if (te.name === 'any') return T_ANY;
        if (te.name === 'error') return T_ERROR;
        if (BASIC_TYPES.has(te.name)) return { kind: 'basic', name: te.name };
        if (pkgInfo.types.has(te.name)) return { kind: 'named', name: te.name };
        return { kind: 'named', name: te.name };
      }
      case 'ptr':
        return { kind: 'ptr', elem: resolveTypeExpr(te.elem, pkgInfo, fileImports) };
      case 'slice':
        return { kind: 'slice', elem: resolveTypeExpr(te.elem, pkgInfo, fileImports) };
      case 'array':
        return { kind: 'array', len: te.len, elem: resolveTypeExpr(te.elem, pkgInfo, fileImports) };
      case 'map':
        return {
          kind: 'map',
          key: resolveTypeExpr(te.key, pkgInfo, fileImports),
          val: resolveTypeExpr(te.val, pkgInfo, fileImports),
        };
      case 'chan':
        return { kind: 'chan', dir: te.dir, elem: resolveTypeExpr(te.elem, pkgInfo, fileImports) };
      case 'func':
        return {
          kind: 'func',
          params: te.params.map((pt) => ({ type: resolveTypeExpr(pt, pkgInfo, fileImports) })),
          returns: te.returns.map((rt) => resolveTypeExpr(rt, pkgInfo, fileImports)),
        };
      case 'struct':
        return {
          kind: 'struct',
          fields: te.fields.map((f) => ({
            name: f.name || (f.type.kind === 'named' ? f.type.name : ''),
            type: resolveTypeExpr(f.type, pkgInfo, fileImports),
            embedded: f.embedded,
          })),
        };
      case 'interface': {
        const expandIface = (
          methods: { name: string; params: ParamDecl[]; returns: ParamDecl[] }[],
          seen = new Set<string>()
        ): { name: string; params: GType[]; returns: GType[] }[] => {
          const out: { name: string; params: GType[]; returns: GType[] }[] = [];
          for (const m of methods) {
            if (m.params.length === 0 && m.returns.length === 0 && !seen.has(m.name)) {
              const td = pkgInfo.types.get(m.name);
              if (td?.type.kind === 'interface') {
                seen.add(m.name);
                out.push(...expandIface(td.type.methods, seen));
                continue;
              }
              if (m.name === 'fmt.Stringer') {
                out.push({ name: 'String', params: [], returns: [T_STRING] });
                continue;
              }
              if (m.name === 'error') {
                out.push({ name: 'Error', params: [], returns: [T_STRING] });
                continue;
              }
            }
            out.push({
              name: m.name,
              params: m.params.flatMap((mp) =>
                mp.names.length > 0
                  ? mp.names.map(() => resolveTypeExpr(mp.type, pkgInfo, fileImports))
                  : [resolveTypeExpr(mp.type, pkgInfo, fileImports)]
              ),
              returns: m.returns.flatMap((mr) =>
                mr.names.length > 0
                  ? mr.names.map(() => resolveTypeExpr(mr.type, pkgInfo, fileImports))
                  : [resolveTypeExpr(mr.type, pkgInfo, fileImports)]
              ),
            });
          }
          return out;
        };
        return { kind: 'interface', methods: expandIface(te.methods) };
      }
    }
  };

  const paramsToFuncParams = (params: ParamDecl[], pkgInfo: PkgInfo, fileImports: Map<string, string>) => {
    const out: { type: GType; variadic?: boolean }[] = [];
    for (const pm of params) {
      const t = resolveTypeExpr(pm.type, pkgInfo, fileImports);
      if (pm.variadic) {
        out.push({ type: t, variadic: true });
      } else if (pm.names.length > 0) {
        for (const _ of pm.names) out.push({ type: t });
      } else {
        out.push({ type: t });
      }
    }
    return out;
  };

  const returnsToTypes = (returns: ParamDecl[], pkgInfo: PkgInfo, fileImports: Map<string, string>): GType[] => {
    const out: GType[] = [];
    for (const rt of returns) {
      const t = resolveTypeExpr(rt.type, pkgInfo, fileImports);
      if (rt.names.length > 0) {
        for (const _ of rt.names) out.push(t);
      } else {
        out.push(t);
      }
    }
    return out;
  };

  const buildFileImports = (ast: GoFileAST): Map<string, string> => {
    const m = new Map<string, string>();
    for (const imp of ast.imports) {
      if (imp.alias === '_') continue;
      const short = imp.alias || imp.path.split('/').pop() || imp.path;
      m.set(short, imp.path.split('/').pop() || imp.path);
    }
    return m;
  };

  // Pass 1: register types and methods across all files
  for (const ast of asts) {
    const pkgInfo = getPkg(ast.packageName);
    for (const d of ast.decls) {
      if (d.kind === 'type') {
        pkgInfo.types.set(d.name, d);
      } else if (d.kind === 'func' && d.recv) {
        const isPtr = d.recv.type.kind === 'ptr';
        const base = d.recv.type.kind === 'ptr' ? d.recv.type.elem : d.recv.type;
        if (base.kind === 'named') {
          if (!pkgInfo.methods.has(base.name)) pkgInfo.methods.set(base.name, new Map());
          pkgInfo.methods.get(base.name)!.set(d.name, d);
          const bucket = isPtr ? pkgInfo.ptrMethods : pkgInfo.valMethods;
          if (!bucket.has(base.name)) bucket.set(base.name, new Map());
          bucket.get(base.name)!.set(d.name, d);
        }
      }
    }
  }

  // Helper: unwrap named type to its underlying structural type
  const underlying = (t: GType, pkgInfo: PkgInfo, fileImports: Map<string, string>, seen = new Set<string>()): GType => {
    if (t.kind === 'named') {
      if (t.pkg === 'time' && t.name === 'Duration') return T_INT64;
      if (t.pkg === 'fmt' && t.name === 'Stringer') return STD_PKGS.fmt.Stringer;
      if (t.name === 'error' && !t.pkg) {
        return { kind: 'interface', methods: [{ name: 'Error', params: [], returns: [T_STRING] }] };
      }
      if (seen.has(t.name)) return T_UNKNOWN;
      seen.add(t.name);
      const td = pkgInfo.types.get(t.name);
      if (td) {
        const resolved = resolveTypeExpr(td.type, pkgInfo, fileImports);
        return underlying(resolved, pkgInfo, fileImports, seen);
      }
    }
    return t;
  };

  // Helper: check if type has method (respecting Go's pointer vs value receiver method sets!)
  const hasMethod = (
    t: GType,
    methodName: string,
    allowAutoAddr: boolean,
    pkgInfo: PkgInfo,
    fileImports: Map<string, string>,
    seen = new Set<string>()
  ): FuncDecl | 'std' | null => {
    if (t.kind === 'ptr') {
      const inner = t.elem;
      if (inner.kind === 'named') {
        const key = inner.pkg ? `${inner.pkg}.${inner.name}` : inner.name;
        if (STD_TYPE_METHODS[key]?.[methodName]) return 'std';
        const m = pkgInfo.methods.get(inner.name)?.get(methodName);
        if (m) return m;
      }
      return hasMethod(inner, methodName, true, pkgInfo, fileImports, seen);
    }
    if (t.kind === 'named') {
      const key = t.pkg ? `${t.pkg}.${t.name}` : t.name;
      if (STD_TYPE_METHODS[key]?.[methodName]) return 'std';
      if (t.name === 'error' && !t.pkg && methodName === 'Error') return 'std';
      const vm = pkgInfo.valMethods.get(t.name)?.get(methodName);
      if (vm) return vm;
      if (allowAutoAddr) {
        const pm = pkgInfo.ptrMethods.get(t.name)?.get(methodName);
        if (pm) return pm;
      }
      if (seen.has(t.name)) return null;
      seen.add(t.name);
      const td = pkgInfo.types.get(t.name);
      if (td?.type.kind === 'struct') {
        for (const f of td.type.fields) {
          if (!f.embedded) continue;
          const ft = resolveTypeExpr(f.type, pkgInfo, fileImports);
          const found = hasMethod(ft, methodName, allowAutoAddr, pkgInfo, fileImports, seen);
          if (found) return found;
        }
      }
    }
    return null;
  };

  // BFS lookup for struct fields & methods with ambiguity detection
  const lookupStructMember = (
    structType: GType,
    name: string,
    pkgInfo: PkgInfo,
    fileImports: Map<string, string>,
    fieldsOnly = false
  ): { found: true; type: GType; isMethod: boolean } | { found: false; ambiguous: boolean } => {
    const startType = structType.kind === 'ptr' ? structType.elem : structType;
    if (startType.kind === 'named') {
      const key = startType.pkg ? `${startType.pkg}.${startType.name}` : startType.name;
      if (!fieldsOnly && STD_TYPE_METHODS[key]?.[name]) {
        return { found: true, type: STD_TYPE_METHODS[key][name], isMethod: true };
      }
    }

    type Node = { type: GType; depth: number; allowPtrRecv: boolean };
    const queue: Node[] = [{ type: startType, depth: 0, allowPtrRecv: true }];
    const visited = new Set<string>();
    let bestDepth = Infinity;
    const matches: { type: GType; isMethod: boolean }[] = [];

    while (queue.length > 0) {
      const cur = queue.shift()!;
      if (cur.depth > bestDepth) break;
      const isPtr = cur.type.kind === 'ptr';
      const base = cur.type.kind === 'ptr' ? cur.type.elem : cur.type;
      if (base.kind === 'named') {
        const vk = `${base.pkg || ''}.${base.name}:${cur.depth}`;
        if (visited.has(vk)) continue;
        visited.add(vk);

        if (!fieldsOnly) {
          const m = cur.allowPtrRecv || isPtr
            ? pkgInfo.methods.get(base.name)?.get(name)
            : pkgInfo.valMethods.get(base.name)?.get(name);
          if (m) {
            bestDepth = cur.depth;
            matches.push({
              type: {
                kind: 'func',
                params: paramsToFuncParams(m.params, pkgInfo, fileImports),
                returns: returnsToTypes(m.returns, pkgInfo, fileImports),
              },
              isMethod: true,
            });
            continue;
          }
        }
      }
      const u = underlying(base, pkgInfo, fileImports);
      if (u.kind === 'struct') {
        let directHit = false;
        for (const f of u.fields) {
          if (f.name === name) {
            bestDepth = cur.depth;
            matches.push({ type: f.type, isMethod: false });
            directHit = true;
            break;
          }
        }
        if (!directHit && cur.depth < bestDepth) {
          for (const f of u.fields) {
            if (f.embedded) {
              queue.push({ type: f.type, depth: cur.depth + 1, allowPtrRecv: true });
            }
          }
        }
      }
    }

    if (matches.length === 1) return { found: true, ...matches[0] };
    if (matches.length > 1) return { found: false, ambiguous: true };
    return { found: false, ambiguous: false };
  };

  const isNilable = (t: GType, pkgInfo: PkgInfo, fileImports: Map<string, string>): boolean => {
    const u = underlying(t, pkgInfo, fileImports);
    return (
      u.kind === 'ptr' ||
      u.kind === 'slice' ||
      u.kind === 'map' ||
      u.kind === 'chan' ||
      u.kind === 'func' ||
      u.kind === 'interface' ||
      u.kind === 'unknown' ||
      (t.kind === 'named' && !t.pkg && t.name === 'error')
    );
  };

  // Returns missing method name if src does not implement iface, else null
  const missingInterfaceMethod = (
    src: GType,
    iface: Extract<GType, { kind: 'interface' }>,
    pkgInfo: PkgInfo,
    fileImports: Map<string, string>
  ): string | null => {
    if (iface.methods.length === 0) return null;
    if (src.kind === 'unknown' || (src.kind === 'untyped' && src.base === 'nil')) return null;
    const srcUnder = underlying(src, pkgInfo, fileImports);
    if (srcUnder.kind === 'interface') return null; // assume runtime type check handles interface->interface
    for (const m of iface.methods) {
      if (!hasMethod(src, m.name, false, pkgInfo, fileImports)) {
        return m.name;
      }
    }
    return null;
  };

  const sameType = (a: GType, b: GType): boolean => {
    if (a.kind === 'unknown' || b.kind === 'unknown') return true;
    if (a.kind === 'basic' && b.kind === 'basic') return canonBasic(a.name) === canonBasic(b.name);
    if (a.kind === 'named' && b.kind === 'named') return (a.pkg || '') === (b.pkg || '') && a.name === b.name;
    if (a.kind === 'ptr' && b.kind === 'ptr') return sameType(a.elem, b.elem);
    if (a.kind === 'slice' && b.kind === 'slice') return sameType(a.elem, b.elem);
    if (a.kind === 'array' && b.kind === 'array') return a.len === b.len && sameType(a.elem, b.elem);
    if (a.kind === 'map' && b.kind === 'map') return sameType(a.key, b.key) && sameType(a.val, b.val);
    if (a.kind === 'chan' && b.kind === 'chan') return a.dir === b.dir && sameType(a.elem, b.elem);
    if (a.kind === 'interface' && b.kind === 'interface') return a.methods.length === 0 && b.methods.length === 0;
    if (a.kind === 'func' && b.kind === 'func') return true;
    return false;
  };

  const checkAssignability = (
    src: GType,
    dst: GType,
    pkgInfo: PkgInfo,
    fileImports: Map<string, string>
  ): { ok: true } | { ok: false; missingMethod?: string } => {
    if (src.kind === 'unknown' || dst.kind === 'unknown') return { ok: true };
    if (dst.kind === 'interface' && dst.methods.length === 0) return { ok: true };
    if (src.kind === 'untyped' && src.base === 'nil') {
      return isNilable(dst, pkgInfo, fileImports) ? { ok: true } : { ok: false };
    }
    if (sameType(src, dst)) return { ok: true };

    const dstUnder = underlying(dst, pkgInfo, fileImports);
    if (dstUnder.kind === 'interface') {
      const missing = missingInterfaceMethod(src, dstUnder, pkgInfo, fileImports);
      return missing ? { ok: false, missingMethod: missing } : { ok: true };
    }
    if (dstUnder.kind === 'chan' && src.kind === 'chan' && src.dir === 'both' && sameType(src.elem, dstUnder.elem)) {
      return { ok: true };
    }
    // Untyped constants assignable to matching underlying basic type
    if (src.kind === 'untyped') {
      if (dstUnder.kind === 'basic') {
        if (src.base === 'string' && dstUnder.name === 'string') return { ok: true };
        if (src.base === 'bool' && dstUnder.name === 'bool') return { ok: true };
        if (src.base === 'int' && isNumericBasicName(dstUnder.name)) return { ok: true };
        if (src.base === 'rune' && isNumericBasicName(dstUnder.name)) return { ok: true };
        if (src.base === 'float') {
          if (FLOAT_TYPES.has(dstUnder.name)) return { ok: true };
          if (INT_TYPES.has(dstUnder.name) && src.constNum !== undefined && Number.isInteger(src.constNum)) {
            return { ok: true };
          }
        }
      }
      return { ok: false };
    }
    // Type alias compatibility for named byte/rune
    if (src.kind === 'basic' && dst.kind === 'basic' && canonBasic(src.name) === canonBasic(dst.name)) {
      return { ok: true };
    }
    return { ok: false };
  };

  // Pass 2: register top-level func, const, var signatures
  for (const ast of asts) {
    const pkgInfo = getPkg(ast.packageName);
    const fileImports = buildFileImports(ast);
    for (const d of ast.decls) {
      if (d.kind === 'func' && !d.recv) {
        const ft: GType = {
          kind: 'func',
          params: paramsToFuncParams(d.params, pkgInfo, fileImports),
          returns: returnsToTypes(d.returns, pkgInfo, fileImports),
        };
        pkgInfo.decls.set(d.name, ft);
        if (/^[A-Z]/.test(d.name)) pkgInfo.exported.set(d.name, ft);
      } else if (d.kind === 'const') {
        let prevType: TypeExpr | undefined;
        let prevVals: Expr[] | undefined;
        for (const sp of d.specs) {
          const effType = sp.type ?? (sp.values && sp.values.length > 0 ? undefined : prevType);
          const effVals = sp.values && sp.values.length > 0 ? sp.values : prevVals;
          if (sp.values && sp.values.length > 0) prevType = sp.type;
          prevVals = effVals;
          sp.names.forEach((n, idx) => {
            let ct: GType = effType ? resolveTypeExpr(effType, pkgInfo, fileImports) : T_UNKNOWN;
            if (!effType && effVals?.[idx]) {
              const ev = effVals[idx];
              if (ev.kind === 'int') ct = { kind: 'untyped', base: 'int', constNum: ev.value };
              else if (ev.kind === 'float') ct = { kind: 'untyped', base: 'float', constNum: ev.value };
              else if (ev.kind === 'string') ct = { kind: 'untyped', base: 'string', constStr: ev.value };
              else if (ev.kind === 'rune') ct = { kind: 'untyped', base: 'rune', constNum: ev.value };
              else if (ev.kind === 'ident' && (ev.name === 'true' || ev.name === 'false')) ct = { kind: 'untyped', base: 'bool' };
              else if (ev.kind === 'ident' && ev.name === 'iota') ct = { kind: 'untyped', base: 'int' };
            }
            pkgInfo.decls.set(n, ct);
            if (/^[A-Z]/.test(n)) pkgInfo.exported.set(n, ct);
          });
        }
      } else if (d.kind === 'var') {
        for (const sp of d.specs) {
          const vt: GType = sp.type ? resolveTypeExpr(sp.type, pkgInfo, fileImports) : T_UNKNOWN;
          sp.names.forEach((n) => {
            pkgInfo.decls.set(n, vt);
            if (/^[A-Z]/.test(n)) pkgInfo.exported.set(n, vt);
          });
        }
      }
    }
  }

  // Pass 2b: infer untyped top-level vars (e.g. `var ErrPermission = errors.New(...)`)
  for (const ast of asts) {
    const pkgInfo = getPkg(ast.packageName);
    const fileImports = buildFileImports(ast);
    const pkgScope = new TypeScope(null);
    for (const imp of ast.imports) {
      if (imp.alias === '_') continue;
      const short = imp.alias || imp.path.split('/').pop() || imp.path;
      const target = imp.path.split('/').pop() || imp.path;
      if (imp.alias === '.') {
        if (STD_PKGS[target]) {
          for (const [k, v] of Object.entries(STD_PKGS[target])) pkgScope.define(k, { type: v });
        } else if (pkgs.has(target)) {
          for (const [k, v] of pkgs.get(target)!.exported.entries()) pkgScope.define(k, { type: v });
        }
      } else {
        pkgScope.define(short, { type: { kind: 'pkg', name: target, isLocal: !STD_PKGS[target] }, isPkg: true });
      }
    }
    for (const [k, v] of pkgInfo.decls.entries()) pkgScope.define(k, { type: v });
    for (const [k] of pkgInfo.types.entries()) pkgScope.define(k, { type: { kind: 'named', name: k }, isType: true });

    for (const d of ast.decls) {
      if (d.kind === 'var') {
        for (const sp of d.specs) {
          if (!sp.type && sp.values) {
            sp.names.forEach((n, idx) => {
              const ev = sp.values![idx];
              if (!ev) return;
              const inferred = evalExprType(ev, pkgScope, pkgInfo, fileImports, true);
              const finalized = defaultType(inferred);
              if (finalized.kind !== 'unknown') {
                pkgInfo.decls.set(n, finalized);
                if (/^[A-Z]/.test(n)) pkgInfo.exported.set(n, finalized);
              }
            });
          }
        }
      }
    }
  }

  function defaultType(t: GType): GType {
    if (t.kind === 'untyped') {
      if (t.base === 'int') return T_INT;
      if (t.base === 'float') return T_FLOAT64;
      if (t.base === 'rune') return T_RUNE;
      if (t.base === 'string') return T_STRING;
      if (t.base === 'bool') return T_BOOL;
    }
    return t;
  }

  function ensureSingleValue(e: Expr, t: GType): GType {
    if (t.kind === 'tuple') {
      addError(
        e.line,
        'MULTI_VALUE_SINGLE_CTX',
        `multiple-value ${fmtExpr(e)} (value of type ${fmtType(t)}) in single-value context`,
        `خروجی چندگانه ${fmtExpr(e)} (نوع ${fmtType(t)}) در جایی استفاده شده که فقط یک مقدار می‌پذیرد`
      );
      return T_UNKNOWN;
    }
    return t;
  }

  function evalExprType(
    e: Expr,
    scope: TypeScope,
    pkgInfo: PkgInfo,
    fileImports: Map<string, string>,
    silent = false
  ): GType {
    const err = (line: number, code: string, en: string, fa: string) => {
      if (!silent) addError(line, code, en, fa);
    };

    switch (e.kind) {
      case 'int':
        return { kind: 'untyped', base: 'int', constNum: e.value };
      case 'float':
        return { kind: 'untyped', base: 'float', constNum: e.value };
      case 'string':
        return { kind: 'untyped', base: 'string', constStr: e.value };
      case 'rune':
        return { kind: 'untyped', base: 'rune', constNum: e.value };
      case 'ident': {
        if (e.name === 'true' || e.name === 'false') return { kind: 'untyped', base: 'bool' };
        if (e.name === 'nil') return T_NIL;
        if (e.name === 'iota') return { kind: 'untyped', base: 'int' };
        if (e.name === '_') return T_UNKNOWN;
        if (BUILTIN_FUNCS.has(e.name)) return T_UNKNOWN;
        if (BASIC_TYPES.has(e.name) || e.name === 'any' || e.name === 'error') {
          return { kind: 'basic', name: e.name };
        }
        const b = scope.lookup(e.name);
        if (!b) {
          err(e.line, 'UNDEFINED', `undefined: ${e.name}`, `شناسه '${e.name}' تعریف نشده است`);
          return T_UNKNOWN;
        }
        return b.type;
      }
      case 'unary': {
        const inner = ensureSingleValue(e.expr, evalExprType(e.expr, scope, pkgInfo, fileImports, silent));
        if (e.op === '&') {
          if (inner.kind === 'unknown') return T_UNKNOWN;
          return { kind: 'ptr', elem: defaultType(inner) };
        }
        if (e.op === '*') {
          if (inner.kind === 'ptr') return inner.elem;
          return T_UNKNOWN;
        }
        if (e.op === '<-') {
          const u = underlying(inner, pkgInfo, fileImports);
          if (u.kind === 'chan') return u.elem;
          return T_UNKNOWN;
        }
        if (e.op === '!') {
          return T_BOOL;
        }
        return inner;
      }
      case 'binary': {
        const ltRaw = evalExprType(e.left, scope, pkgInfo, fileImports, silent);
        const rtRaw = evalExprType(e.right, scope, pkgInfo, fileImports, silent);
        const lt = silent ? ltRaw : ensureSingleValue(e.left, ltRaw);
        const rt = silent ? rtRaw : ensureSingleValue(e.right, rtRaw);

        // Logical operators require booleans
        if (e.op === '&&' || e.op === '||') {
          const lOk = lt.kind === 'unknown' || (lt.kind === 'untyped' && lt.base === 'bool') || (underlying(lt, pkgInfo, fileImports).kind === 'basic' && (underlying(lt, pkgInfo, fileImports) as { name: string }).name === 'bool');
          const rOk = rt.kind === 'unknown' || (rt.kind === 'untyped' && rt.base === 'bool') || (underlying(rt, pkgInfo, fileImports).kind === 'basic' && (underlying(rt, pkgInfo, fileImports) as { name: string }).name === 'bool');
          if (!lOk) {
            err(
              e.line,
              'INVALID_OP',
              `invalid operation: operator ${e.op} not defined on ${fmtExpr(e.left)} (${describeExprValue(e.left, lt)})`,
              `عملگر ${e.op} روی ${fmtExpr(e.left)} (${fmtType(lt)}) قابل استفاده نیست`
            );
          } else if (!rOk) {
            err(
              e.line,
              'INVALID_OP',
              `invalid operation: operator ${e.op} not defined on ${fmtExpr(e.right)} (${describeExprValue(e.right, rt)})`,
              `عملگر ${e.op} روی ${fmtExpr(e.right)} (${fmtType(rt)}) قابل استفاده نیست`
            );
          }
          return T_BOOL;
        }

        // Equality comparisons against nil
        if (e.op === '==' || e.op === '!=') {
          if (lt.kind === 'untyped' && lt.base === 'nil' && !isNilable(rt, pkgInfo, fileImports)) {
            err(
              e.line,
              'MISMATCHED_TYPES',
              `invalid operation: ${fmtExpr(e)} (mismatched types untyped nil and ${fmtType(rt)})`,
              `مقایسه نامعتبر: ${fmtExpr(e)} (نوع ${fmtType(rt)} قابل مقایسه با nil نیست)`
            );
          } else if (rt.kind === 'untyped' && rt.base === 'nil' && !isNilable(lt, pkgInfo, fileImports)) {
            err(
              e.line,
              'MISMATCHED_TYPES',
              `invalid operation: ${fmtExpr(e)} (mismatched types ${fmtType(lt)} and untyped nil)`,
              `مقایسه نامعتبر: ${fmtExpr(e)} (نوع ${fmtType(lt)} قابل مقایسه با nil نیست)`
            );
          }
          return T_BOOL;
        }

        if (e.op === '<' || e.op === '<=' || e.op === '>' || e.op === '>=') {
          return T_BOOL;
        }

        // Arithmetic & string +
        if (e.op === '+') {
          if (lt.kind === 'unknown' || rt.kind === 'unknown') return T_UNKNOWN;
          const lu = underlying(lt, pkgInfo, fileImports);
          const ru = underlying(rt, pkgInfo, fileImports);
          const lIsStr = (lt.kind === 'untyped' && lt.base === 'string') || (lu.kind === 'basic' && lu.name === 'string');
          const rIsStr = (rt.kind === 'untyped' && rt.base === 'string') || (ru.kind === 'basic' && ru.name === 'string');
          if (lIsStr || rIsStr) {
            if (!lIsStr || !rIsStr) {
              err(
                e.line,
                'MISMATCHED_TYPES',
                `invalid operation: ${fmtExpr(e)} (mismatched types ${fmtType(lt)} and ${fmtType(rt)})`,
                `عملیات نامعتبر: ${fmtExpr(e)} (تعارض نوع بین ${fmtType(lt)} و ${fmtType(rt)})`
              );
              return T_UNKNOWN;
            }
            return lt.kind === 'untyped' && rt.kind === 'untyped'
              ? { kind: 'untyped', base: 'string' }
              : (lt.kind !== 'untyped' ? lt : rt);
          }
        }

        // Promote untyped/typed numeric combinations
        if (lt.kind === 'untyped' && rt.kind === 'untyped') {
          if (lt.base === 'float' || rt.base === 'float') return { kind: 'untyped', base: 'float' };
          return lt;
        }
        if (lt.kind === 'untyped') return rt;
        if (rt.kind === 'untyped') return lt;
        return lt;
      }
      case 'selector': {
        const target = ensureSingleValue(e.target, evalExprType(e.target, scope, pkgInfo, fileImports, silent));
        if (target.kind === 'unknown') return T_UNKNOWN;

        if (target.kind === 'pkg') {
          if (!target.isLocal && STD_PKGS[target.name]) {
            const member = STD_PKGS[target.name][e.field];
            if (!member) {
              err(
                e.line,
                'UNDEFINED',
                `undefined: ${target.name}.${e.field}`,
                `'${target.name}.${e.field}' تعریف نشده است`
              );
              return T_UNKNOWN;
            }
            return member;
          }
          const localPkg = pkgs.get(target.name);
          if (localPkg) {
            const member = localPkg.exported.get(e.field);
            if (!member) {
              err(
                e.line,
                'UNDEFINED',
                `undefined: ${target.name}.${e.field}`,
                `'${target.name}.${e.field}' در پکیج ${target.name} export نشده یا وجود ندارد`
              );
              return T_UNKNOWN;
            }
            return member;
          }
          return T_UNKNOWN;
        }

        const u = underlying(target.kind === 'ptr' ? target.elem : target, pkgInfo, fileImports);
        if (u.kind === 'map' || u.kind === 'slice' || u.kind === 'array' || u.kind === 'basic' || u.kind === 'chan') {
          // Check if named type actually defines this method
          if (target.kind === 'named' || (target.kind === 'ptr' && target.elem.kind === 'named')) {
            const res = lookupStructMember(target, e.field, pkgInfo, fileImports, false);
            if (res.found) return res.type;
          }
          err(
            e.line,
            'INVALID_SELECTOR',
            `${fmtExpr(e)} undefined (type ${fmtType(target)} has no field or method ${e.field})`,
            `'${fmtExpr(e)}' تعریف نشده است (نوع ${fmtType(target)} فیلد یا متد '${e.field}' ندارد)`
          );
          return T_UNKNOWN;
        }

        if (u.kind === 'interface') {
          if (u.methods.length === 0) return T_UNKNOWN;
          const m = u.methods.find((mm) => mm.name === e.field);
          if (!m) {
            err(
              e.line,
              'INVALID_SELECTOR',
              `${fmtExpr(e)} undefined (type ${fmtType(target)} has no field or method ${e.field})`,
              `'${fmtExpr(e)}' تعریف نشده است (نوع ${fmtType(target)} متد '${e.field}' ندارد)`
            );
            return T_UNKNOWN;
          }
          return { kind: 'func', params: m.params.map((pt) => ({ type: pt })), returns: m.returns };
        }

        const res = lookupStructMember(target, e.field, pkgInfo, fileImports, false);
        if (res.found) return res.type;
        if (res.ambiguous) {
          err(
            e.line,
            'AMBIGUOUS_SELECTOR',
            `ambiguous selector ${fmtExpr(e)}`,
            `دسترسی مبهم: '${fmtExpr(e)}' در بیش از یک استراکت داخلی وجود دارد`
          );
          return T_UNKNOWN;
        }
        if (target.kind === 'named' || target.kind === 'struct' || (target.kind === 'ptr' && (target.elem.kind === 'named' || target.elem.kind === 'struct'))) {
          err(
            e.line,
            'INVALID_SELECTOR',
            `${fmtExpr(e)} undefined (type ${fmtType(target)} has no field or method ${e.field})`,
            `'${fmtExpr(e)}' تعریف نشده است (نوع ${fmtType(target)} فیلد یا متد '${e.field}' ندارد)`
          );
        }
        return T_UNKNOWN;
      }
      case 'index': {
        const target = evalExprType(e.target, scope, pkgInfo, fileImports, silent);
        evalExprType(e.index, scope, pkgInfo, fileImports, silent);
        const u = underlying(target, pkgInfo, fileImports);
        if (u.kind === 'slice' || u.kind === 'array') return u.elem;
        if (u.kind === 'map') return u.val;
        if (u.kind === 'basic' && u.name === 'string') return T_BYTE;
        return T_UNKNOWN;
      }
      case 'slice': {
        const target = evalExprType(e.target, scope, pkgInfo, fileImports, silent);
        if (e.low) evalExprType(e.low, scope, pkgInfo, fileImports, silent);
        if (e.high) evalExprType(e.high, scope, pkgInfo, fileImports, silent);
        if (e.max) evalExprType(e.max, scope, pkgInfo, fileImports, silent);
        const u = underlying(target, pkgInfo, fileImports);
        if (u.kind === 'array') return { kind: 'slice', elem: u.elem };
        if (u.kind === 'slice' || (u.kind === 'basic' && u.name === 'string')) return target;
        return T_UNKNOWN;
      }
      case 'typeAssert': {
        evalExprType(e.target, scope, pkgInfo, fileImports, silent);
        if (e.assertType.kind === 'named' && e.assertType.name === '__type__') return T_UNKNOWN;
        return resolveTypeExpr(e.assertType, pkgInfo, fileImports);
      }
      case 'typeArg':
        return resolveTypeExpr(e.type, pkgInfo, fileImports);
      case 'compositeLit': {
        if (!e.type) {
          e.elements.forEach((el) => evalExprType(el.val, scope, pkgInfo, fileImports, silent));
          return T_UNKNOWN;
        }
        const t = resolveTypeExpr(e.type, pkgInfo, fileImports);
        const u = underlying(t, pkgInfo, fileImports);
        if (u.kind === 'struct') {
          for (const el of e.elements) {
            if (el.key) {
              const keyName = typeof el.key === 'string' ? el.key : el.key.kind === 'ident' ? el.key.name : '';
              if (keyName) {
                const hit = lookupStructMember(t, keyName, pkgInfo, fileImports, true);
                if (!hit.found && !hit.ambiguous) {
                  err(
                    e.line,
                    'UNKNOWN_FIELD',
                    `unknown field ${keyName} in struct literal of type ${fmtType(t)}`,
                    `فیلد '${keyName}' در struct با نوع ${fmtType(t)} وجود ندارد`
                  );
                } else if (hit.found) {
                  const vt = evalExprType(el.val, scope, pkgInfo, fileImports, silent);
                  const chk = checkAssignability(vt, hit.type, pkgInfo, fileImports);
                  if (!chk.ok) {
                    err(
                      e.line,
                      'TYPE_MISMATCH',
                      chk.missingMethod
                        ? `cannot use ${fmtExpr(el.val)} (${describeExprValue(el.val, vt)}) as ${fmtType(hit.type)} value in struct literal: ${fmtType(vt)} does not implement ${fmtType(hit.type)} (missing method ${chk.missingMethod})`
                        : `cannot use ${fmtExpr(el.val)} (${describeExprValue(el.val, vt)}) as ${fmtType(hit.type)} value in struct literal`,
                      `عدم تطابق نوع در فیلد '${keyName}': انتظار ${fmtType(hit.type)} می‌رفت، اما ${fmtType(vt)} داده شد`
                    );
                  }
                  continue;
                }
              }
            }
            evalExprType(el.val, scope, pkgInfo, fileImports, silent);
          }
        } else {
          for (const el of e.elements) {
            if (el.key && typeof el.key !== 'string') {
              evalExprType(el.key, scope, pkgInfo, fileImports, silent);
            }
            if (!(el.val.kind === 'compositeLit' && !el.val.type)) {
              evalExprType(el.val, scope, pkgInfo, fileImports, silent);
            }
          }
        }
        return t;
      }
      case 'funcLit': {
        const fnScope = new TypeScope(scope);
        for (const pm of e.params) {
          const pt = resolveTypeExpr(pm.type, pkgInfo, fileImports);
          const bound: GType = pm.variadic ? { kind: 'slice', elem: pt } : pt;
          pm.names.forEach((n) => fnScope.define(n, { type: bound }));
        }
        for (const rt of e.returns) {
          const rtType = resolveTypeExpr(rt.type, pkgInfo, fileImports);
          rt.names.forEach((n) => fnScope.define(n, { type: rtType }));
        }
        if (!silent) {
          checkBlock(e.body, fnScope, pkgInfo, fileImports, returnsToTypes(e.returns, pkgInfo, fileImports));
        }
        return {
          kind: 'func',
          params: paramsToFuncParams(e.params, pkgInfo, fileImports),
          returns: returnsToTypes(e.returns, pkgInfo, fileImports),
        };
      }
      case 'call': {
        // Type conversion via `typeArg` like []byte("abc")
        if (e.callee.kind === 'typeArg') {
          const targetT = resolveTypeExpr(e.callee.type, pkgInfo, fileImports);
          if (e.args[0]) {
            const argT = evalExprType(e.args[0], scope, pkgInfo, fileImports, silent);
            checkConstConversion(e.args[0], argT, targetT, e.line, silent);
          }
          return targetT;
        }
        // Builtin calls or named type conversions
        if (e.callee.kind === 'ident') {
          const name = e.callee.name;
          if (BASIC_TYPES.has(name) || pkgInfo.types.has(name)) {
            const isShadowed = scope.lookup(name) && !scope.lookup(name)?.isType;
            if (!isShadowed) {
              const targetT: GType = BASIC_TYPES.has(name) ? { kind: 'basic', name } : { kind: 'named', name };
              if (e.args[0]) {
                const argT = evalExprType(e.args[0], scope, pkgInfo, fileImports, silent);
                checkConstConversion(e.args[0], argT, targetT, e.line, silent);
              }
              return targetT;
            }
          }
          if (BUILTIN_FUNCS.has(name)) {
            return checkBuiltinCall(name, e, scope, pkgInfo, fileImports, silent);
          }
        }

        const calleeT = evalExprType(e.callee, scope, pkgInfo, fileImports, silent);
        const argTypes = e.args.map((a) => evalExprType(a, scope, pkgInfo, fileImports, silent));

        if (calleeT.kind === 'func') {
          const hasVariadic = calleeT.params.length > 0 && Boolean(calleeT.params[calleeT.params.length - 1].variadic);
          // Check argument assignability (skip single-value check if forwarding a tuple to matching multi-param or variadic func)
          const singleTupleForward =
            argTypes.length === 1 &&
            argTypes[0].kind === 'tuple' &&
            (hasVariadic
              ? argTypes[0].types.length >= calleeT.params.length - 1
              : argTypes[0].types.length === calleeT.params.length);
          if (!singleTupleForward) {
            for (let i = 0; i < e.args.length; i++) {
              const at = silent ? argTypes[i] : ensureSingleValue(e.args[i], argTypes[i]);
              const paramIdx = hasVariadic ? Math.min(i, calleeT.params.length - 1) : i;
              const param = calleeT.params[paramIdx];
              if (!param) break;
              const isVariadicSpread = hasVariadic && paramIdx === calleeT.params.length - 1 && e.spread && i === e.args.length - 1;
              const expected = isVariadicSpread ? { kind: 'slice' as const, elem: param.type } : param.type;
              const chk = checkAssignability(at, expected, pkgInfo, fileImports);
              if (!chk.ok) {
                err(
                  e.line,
                  'TYPE_MISMATCH',
                  chk.missingMethod
                    ? `cannot use ${fmtExpr(e.args[i])} (${describeExprValue(e.args[i], at)}) as ${fmtType(expected)} value in argument to ${fmtExpr(e.callee)}: ${fmtType(at)} does not implement ${fmtType(expected)} (missing method ${chk.missingMethod})`
                    : `cannot use ${fmtExpr(e.args[i])} (${describeExprValue(e.args[i], at)}) as ${fmtType(expected)} value in argument to ${fmtExpr(e.callee)}`,
                  chk.missingMethod
                    ? `نوع '${fmtType(at)}' اینترفیس '${fmtType(expected)}' را پیاده‌سازی نمی‌کند (متد '${chk.missingMethod}' وجود ندارد)`
                    : `عدم تطابق نوع آرگومان در فراخوانی ${fmtExpr(e.callee)}: انتظار ${fmtType(expected)} می‌رفت، اما ${fmtType(at)} داده شد`
                );
              }
            }
          }
          if (calleeT.returns.length === 0) return T_VOID;
          if (calleeT.returns.length === 1) return calleeT.returns[0];
          return { kind: 'tuple', types: calleeT.returns };
        }

        return T_UNKNOWN;
      }
    }
  }

  function checkConstConversion(arg: Expr, argT: GType, targetT: GType, line: number, silent: boolean) {
    if (silent) return;
    if (
      targetT.kind === 'basic' &&
      INT_TYPES.has(targetT.name) &&
      argT.kind === 'untyped' &&
      argT.base === 'float' &&
      argT.constNum !== undefined &&
      !Number.isInteger(argT.constNum)
    ) {
      addError(
        line,
        'CONST_TRUNCATED',
        `constant ${fmtExpr(arg)} truncated to integer`,
        `ثابت اعشاری ${fmtExpr(arg)} هنگام تبدیل به ${targetT.name} بریده می‌شود (ابتدا آن را در متغیر float64 بگذارید)`
      );
    }
  }

  function checkBuiltinCall(
    name: string,
    call: Extract<Expr, { kind: 'call' }>,
    scope: TypeScope,
    pkgInfo: PkgInfo,
    fileImports: Map<string, string>,
    silent: boolean
  ): GType {
    const err = (line: number, code: string, en: string, fa: string) => {
      if (!silent) addError(line, code, en, fa);
    };
    const argTypes = call.args.map((a) => evalExprType(a, scope, pkgInfo, fileImports, silent));

    switch (name) {
      case 'len':
      case 'cap':
        return T_INT;
      case 'copy':
        return T_INT;
      case 'make':
        if (call.args[0]?.kind === 'typeArg') return resolveTypeExpr(call.args[0].type, pkgInfo, fileImports);
        return argTypes[0] ?? T_UNKNOWN;
      case 'new':
        if (call.args[0]?.kind === 'typeArg') {
          return { kind: 'ptr', elem: resolveTypeExpr(call.args[0].type, pkgInfo, fileImports) };
        }
        return { kind: 'ptr', elem: argTypes[0] ?? T_UNKNOWN };
      case 'append': {
        const sliceT = argTypes[0] ?? T_UNKNOWN;
        const u = underlying(sliceT, pkgInfo, fileImports);
        if (u.kind === 'slice') {
          for (let i = 1; i < call.args.length; i++) {
            const at = silent ? argTypes[i] : ensureSingleValue(call.args[i], argTypes[i]);
            const isSpreadLast = call.spread && i === call.args.length - 1;
            if (isSpreadLast) {
              const isByteString =
                u.elem.kind === 'basic' &&
                canonBasic(u.elem.name) === 'uint8' &&
                ((at.kind === 'untyped' && at.base === 'string') || (at.kind === 'basic' && at.name === 'string'));
              if (!isByteString) {
                const chk = checkAssignability(at, u, pkgInfo, fileImports);
                if (!chk.ok) {
                  err(
                    call.line,
                    'TYPE_MISMATCH',
                    `cannot use ${fmtExpr(call.args[i])} (${describeExprValue(call.args[i], at)}) as ${fmtType(u)} value in argument to append`,
                    `عدم تطابق نوع در append: انتظار ${fmtType(u)} می‌رفت، اما ${fmtType(at)} داده شد`
                  );
                }
              }
            } else {
              const chk = checkAssignability(at, u.elem, pkgInfo, fileImports);
              if (!chk.ok) {
                err(
                  call.line,
                  'TYPE_MISMATCH',
                  `cannot use ${fmtExpr(call.args[i])} (${describeExprValue(call.args[i], at)}) as ${fmtType(u.elem)} value in argument to append`,
                  `نمی‌توان '${fmtExpr(call.args[i])}' (نوع ${fmtType(at)}) را به‌عنوان عنصر '${fmtType(u.elem)}' به append داد`
                );
              }
            }
          }
        }
        return sliceT;
      }
      case 'min':
      case 'max':
        return argTypes[0] ? defaultType(argTypes[0]) : T_UNKNOWN;
      case 'recover':
        return T_ANY;
      case 'delete':
      case 'clear':
      case 'close':
      case 'panic':
      case 'print':
      case 'println':
        return T_VOID;
      default:
        return T_UNKNOWN;
    }
  }

  function isCommaOkExpr(e: Expr, scope: TypeScope, pkgInfo: PkgInfo, fileImports: Map<string, string>): { ok: boolean; types: GType[] } {
    if (e.kind === 'index') {
      const target = evalExprType(e.target, scope, pkgInfo, fileImports, true);
      const u = underlying(target, pkgInfo, fileImports);
      if (u.kind === 'map') return { ok: true, types: [u.val, T_BOOL] };
    }
    if (e.kind === 'unary' && e.op === '<-') {
      const target = evalExprType(e.expr, scope, pkgInfo, fileImports, true);
      const u = underlying(target, pkgInfo, fileImports);
      if (u.kind === 'chan') return { ok: true, types: [u.elem, T_BOOL] };
    }
    if (e.kind === 'typeAssert') {
      const at = resolveTypeExpr(e.assertType, pkgInfo, fileImports);
      return { ok: true, types: [at, T_BOOL] };
    }
    return { ok: false, types: [] };
  }

  function checkBlock(
    block: BlockStmt,
    scope: TypeScope,
    pkgInfo: PkgInfo,
    fileImports: Map<string, string>,
    funcReturns: GType[]
  ) {
    for (const s of block.stmts) {
      checkStmt(s, scope, pkgInfo, fileImports, funcReturns);
    }
  }

  function checkStmt(
    s: Stmt,
    scope: TypeScope,
    pkgInfo: PkgInfo,
    fileImports: Map<string, string>,
    funcReturns: GType[]
  ) {
    switch (s.kind) {
      case 'empty':
      case 'break':
      case 'continue':
        return;
      case 'block': {
        checkBlock(s, new TypeScope(scope), pkgInfo, fileImports, funcReturns);
        return;
      }
      case 'type': {
        pkgInfo.types.set(s.name, { kind: 'type', name: s.name, type: s.type, line: s.line });
        scope.define(s.name, { type: { kind: 'named', name: s.name }, isType: true });
        return;
      }
      case 'var': {
        for (const sp of s.specs) {
          const declType = sp.type ? resolveTypeExpr(sp.type, pkgInfo, fileImports) : undefined;
          const rhsTypes: GType[] = [];
          if (sp.values && sp.values.length > 0) {
            if (sp.names.length === 2 && sp.values.length === 1) {
              const cok = isCommaOkExpr(sp.values[0], scope, pkgInfo, fileImports);
              if (cok.ok) {
                rhsTypes.push(...cok.types);
              }
            }
            if (rhsTypes.length === 0) {
              for (const ve of sp.values) {
                const vt = evalExprType(ve, scope, pkgInfo, fileImports);
                if (vt.kind === 'tuple') {
                  if (sp.values.length === 1) {
                    rhsTypes.push(...vt.types);
                  } else {
                    ensureSingleValue(ve, vt);
                    rhsTypes.push(T_UNKNOWN);
                  }
                } else {
                  rhsTypes.push(vt);
                }
              }
            }
            if (sp.names.length === 1 && sp.values.length === 1 && rhsTypes.length > 1) {
              const vt = { kind: 'tuple' as const, types: rhsTypes };
              addError(
                sp.line,
                'MULTI_VALUE_SINGLE_CTX',
                `multiple-value ${fmtExpr(sp.values[0])} (value of type ${fmtType(vt)}) in single-value context`,
                `خروجی چندگانه ${fmtExpr(sp.values[0])} (نوع ${fmtType(vt)}) در مقداردهی یک متغیر استفاده شده است`
              );
            } else if (rhsTypes.length !== sp.names.length) {
              addError(
                sp.line,
                'ASSIGN_MISMATCH',
                `assignment mismatch: ${sp.names.length} variable${sp.names.length === 1 ? '' : 's'} but ${rhsTypes.length} value${rhsTypes.length === 1 ? '' : 's'}`,
                `تعداد متغیرها (${sp.names.length}) با تعداد مقدارها (${rhsTypes.length}) برابر نیست`
              );
            }
          }
          sp.names.forEach((n, idx) => {
            const initVal = sp.values?.[idx];
            const initType = rhsTypes[idx] ?? T_UNKNOWN;
            if (declType && sp.values && sp.values.length > 0 && idx < rhsTypes.length && initType.kind !== 'unknown') {
              // Skip redundant mismatch when we already emitted MULTI_VALUE_SINGLE_CTX
              if (!(sp.names.length === 1 && rhsTypes.length > 1)) {
                const chk = checkAssignability(initType, declType, pkgInfo, fileImports);
                if (!chk.ok) {
                  addError(
                    sp.line,
                    'TYPE_MISMATCH',
                    `cannot use ${initVal ? fmtExpr(initVal) : 'value'} (${describeExprValue(initVal ?? { kind: 'ident', name: '_', line: sp.line }, initType)}) as ${fmtType(declType)} value in variable declaration`,
                    `عدم تطابق نوع در تعریف '${n}': انتظار ${fmtType(declType)} می‌رفت، اما ${fmtType(initType)} داده شد`
                  );
                }
              }
            }
            scope.define(n, { type: declType ?? defaultType(initType) });
          });
        }
        return;
      }
      case 'const': {
        let prevType: TypeExpr | undefined;
        let prevVals: Expr[] | undefined;
        for (const sp of s.specs) {
          const effType = sp.type ?? (sp.values && sp.values.length > 0 ? undefined : prevType);
          const effVals = sp.values && sp.values.length > 0 ? sp.values : prevVals;
          if (sp.values && sp.values.length > 0) prevType = sp.type;
          prevVals = effVals;
          const declType = effType ? resolveTypeExpr(effType, pkgInfo, fileImports) : undefined;
          sp.names.forEach((n, idx) => {
            const valExpr = effVals?.[idx];
            const valType = valExpr ? evalExprType(valExpr, scope, pkgInfo, fileImports) : T_UNKNOWN;
            scope.define(n, { type: declType ?? valType, isConst: true });
          });
        }
        return;
      }
      case 'assign': {
        const rhsTypes: GType[] = [];
        if (s.lhs.length === 2 && s.rhs.length === 1) {
          const cok = isCommaOkExpr(s.rhs[0], scope, pkgInfo, fileImports);
          if (cok.ok) {
            evalExprType(s.rhs[0], scope, pkgInfo, fileImports);
            rhsTypes.push(...cok.types);
          }
        }
        let singleCallTupleName: string | null = null;
        if (rhsTypes.length === 0) {
          for (const re of s.rhs) {
            const rt = evalExprType(re, scope, pkgInfo, fileImports);
            if (rt.kind === 'tuple') {
              if (s.rhs.length === 1) {
                rhsTypes.push(...rt.types);
                if (re.kind === 'call') singleCallTupleName = fmtExpr(re.callee);
              } else {
                ensureSingleValue(re, rt);
                rhsTypes.push(T_UNKNOWN);
              }
            } else {
              rhsTypes.push(rt);
            }
          }
        }

        if (s.op === '=' || s.op === ':=') {
          if (rhsTypes.length !== s.lhs.length && !(s.rhs.length === 1 && rhsTypes.length === 1 && rhsTypes[0].kind === 'unknown')) {
            const msgEn = singleCallTupleName
              ? `assignment mismatch: ${s.lhs.length} variable${s.lhs.length === 1 ? '' : 's'} but ${singleCallTupleName} returns ${rhsTypes.length} values`
              : `assignment mismatch: ${s.lhs.length} variable${s.lhs.length === 1 ? '' : 's'} but ${rhsTypes.length} value${rhsTypes.length === 1 ? '' : 's'}`;
            const msgFa = singleCallTupleName
              ? `عدم تطابق تعداد: ${s.lhs.length} متغیر در سمت چپ، اما ${singleCallTupleName} تعداد ${rhsTypes.length} مقدار برمی‌گرداند`
              : `تعداد متغیرها (${s.lhs.length}) با تعداد مقدارها (${rhsTypes.length}) برابر نیست`;
            addError(s.line, 'ASSIGN_MISMATCH', msgEn, msgFa);
          }
        }

        if (s.op === ':=') {
          s.lhs.forEach((l, idx) => {
            if (l.kind === 'ident') {
              const t = rhsTypes[idx] ? defaultType(rhsTypes[idx]) : T_UNKNOWN;
              scope.define(l.name, { type: t });
            }
          });
        } else {
          s.lhs.forEach((l, idx) => {
            if (l.kind === 'ident' && l.name === '_') return;
            const lt = evalExprType(l, scope, pkgInfo, fileImports);
            const rt = rhsTypes[idx] ?? T_UNKNOWN;
            if (s.op === '=' && lt.kind !== 'unknown' && rt.kind !== 'unknown') {
              const chk = checkAssignability(rt, lt, pkgInfo, fileImports);
              if (!chk.ok) {
                addError(
                  s.line,
                  'TYPE_MISMATCH',
                  chk.missingMethod
                    ? `cannot use ${fmtExpr(s.rhs[idx] ?? l)} (${describeExprValue(s.rhs[idx] ?? l, rt)}) as ${fmtType(lt)} value in assignment: ${fmtType(rt)} does not implement ${fmtType(lt)} (missing method ${chk.missingMethod})`
                    : `cannot use ${fmtExpr(s.rhs[idx] ?? l)} (${describeExprValue(s.rhs[idx] ?? l, rt)}) as ${fmtType(lt)} value in assignment`,
                  `عدم تطابق نوع در انتساب: نمی‌توان ${fmtType(rt)} را در ${fmtType(lt)} قرار داد`
                );
              }
            }
          });
        }
        return;
      }
      case 'incdec':
        evalExprType(s.target, scope, pkgInfo, fileImports);
        return;
      case 'expr':
        evalExprType(s.expr, scope, pkgInfo, fileImports);
        return;
      case 'send':
        evalExprType(s.chan, scope, pkgInfo, fileImports);
        evalExprType(s.val, scope, pkgInfo, fileImports);
        return;
      case 'return': {
        for (const r of s.results) {
          const rt = evalExprType(r, scope, pkgInfo, fileImports);
          if (s.results.length === 1 && funcReturns.length === 1) {
            const chk = checkAssignability(rt, funcReturns[0], pkgInfo, fileImports);
            if (!chk.ok) {
              addError(
                s.line,
                'TYPE_MISMATCH',
                chk.missingMethod
                  ? `cannot use ${fmtExpr(r)} (${describeExprValue(r, rt)}) as ${fmtType(funcReturns[0])} value in return statement: ${fmtType(rt)} does not implement ${fmtType(funcReturns[0])} (missing method ${chk.missingMethod})`
                  : `cannot use ${fmtExpr(r)} (${describeExprValue(r, rt)}) as ${fmtType(funcReturns[0])} value in return statement`,
                `نوع مقدار برگشتی (${fmtType(rt)}) با نوع تعریف‌شده تابع (${fmtType(funcReturns[0])}) هم‌خوانی ندارد`
              );
            }
          }
        }
        return;
      }
      case 'if': {
        const ifScope = new TypeScope(scope);
        if (s.init) checkStmt(s.init, ifScope, pkgInfo, fileImports, funcReturns);
        evalExprType(s.cond, ifScope, pkgInfo, fileImports);
        checkBlock(s.then, new TypeScope(ifScope), pkgInfo, fileImports, funcReturns);
        if (s.elseStmt) checkStmt(s.elseStmt, ifScope, pkgInfo, fileImports, funcReturns);
        return;
      }
      case 'for': {
        const forScope = new TypeScope(scope);
        if (s.init) checkStmt(s.init, forScope, pkgInfo, fileImports, funcReturns);
        if (s.cond) evalExprType(s.cond, forScope, pkgInfo, fileImports);
        if (s.post) checkStmt(s.post, forScope, pkgInfo, fileImports, funcReturns);
        checkBlock(s.body, forScope, pkgInfo, fileImports, funcReturns);
        return;
      }
      case 'range': {
        const iterT = evalExprType(s.iterable, scope, pkgInfo, fileImports);
        const u = underlying(iterT, pkgInfo, fileImports);
        const rScope = new TypeScope(scope);
        let kType: GType = T_INT;
        let vType: GType = T_UNKNOWN;
        if (u.kind === 'slice' || u.kind === 'array') {
          kType = T_INT;
          vType = u.elem;
        } else if (u.kind === 'map') {
          kType = u.key;
          vType = u.val;
        } else if (u.kind === 'basic' && u.name === 'string') {
          kType = T_INT;
          vType = T_RUNE;
        } else if (u.kind === 'chan') {
          kType = u.elem;
        }
        if (s.define) {
          if (s.key?.kind === 'ident') rScope.define(s.key.name, { type: kType });
          if (s.val?.kind === 'ident') rScope.define(s.val.name, { type: vType });
        } else {
          if (s.key) evalExprType(s.key, rScope, pkgInfo, fileImports);
          if (s.val) evalExprType(s.val, rScope, pkgInfo, fileImports);
        }
        checkBlock(s.body, rScope, pkgInfo, fileImports, funcReturns);
        return;
      }
      case 'switch': {
        const swScope = new TypeScope(scope);
        let typeSwitchVar: string | null = null;
        if (s.init) {
          checkStmt(s.init, swScope, pkgInfo, fileImports, funcReturns);
          if (s.init.kind === 'assign' && s.init.rhs[0]?.kind === 'typeAssert' && s.init.lhs[0]?.kind === 'ident') {
            typeSwitchVar = s.init.lhs[0].name;
          }
        }
        const isTypeSwitch =
          s.tag?.kind === 'typeAssert' &&
          s.tag.assertType.kind === 'named' &&
          s.tag.assertType.name === '__type__';
        if (s.tag) evalExprType(s.tag, swScope, pkgInfo, fileImports);
        for (const c of s.cases) {
          const cScope = new TypeScope(swScope);
          if (isTypeSwitch && c.exprs && typeSwitchVar) {
            if (c.exprs.length === 1 && c.exprs[0].kind === 'typeArg') {
              cScope.define(typeSwitchVar, { type: resolveTypeExpr(c.exprs[0].type, pkgInfo, fileImports) });
            }
          } else if (c.exprs) {
            c.exprs.forEach((ce) => evalExprType(ce, swScope, pkgInfo, fileImports));
          }
          for (const cs of c.stmts) checkStmt(cs, cScope, pkgInfo, fileImports, funcReturns);
        }
        return;
      }
      case 'select': {
        for (const c of s.cases) {
          const cScope = new TypeScope(scope);
          if (c.comm?.kind === 'send') {
            evalExprType(c.comm.chan, scope, pkgInfo, fileImports);
            evalExprType(c.comm.val, scope, pkgInfo, fileImports);
          } else if (c.comm?.kind === 'recv') {
            const ct = evalExprType(c.comm.chan, scope, pkgInfo, fileImports);
            const u = underlying(ct, pkgInfo, fileImports);
            const elemT = u.kind === 'chan' ? u.elem : T_UNKNOWN;
            if (c.comm.lhs) {
              if (c.comm.define) {
                if (c.comm.lhs[0]?.kind === 'ident') cScope.define(c.comm.lhs[0].name, { type: elemT });
                if (c.comm.lhs[1]?.kind === 'ident') cScope.define(c.comm.lhs[1].name, { type: T_BOOL });
              } else {
                c.comm.lhs.forEach((l) => evalExprType(l, cScope, pkgInfo, fileImports));
              }
            }
          }
          for (const cs of c.stmts) checkStmt(cs, cScope, pkgInfo, fileImports, funcReturns);
        }
        return;
      }
      case 'defer': {
        if (s.call.kind !== 'call') {
          addError(
            s.line,
            'DEFER_NOT_CALL',
            'expression in defer must be function call',
            'عبارت بعد از defer باید یک فراخوانی تابع باشد (مثلاً با `()` در انتها)'
          );
          return;
        }
        evalExprType(s.call, scope, pkgInfo, fileImports);
        return;
      }
      case 'go': {
        if (s.call.kind !== 'call') {
          addError(
            s.line,
            'GO_NOT_CALL',
            'expression in go must be function call',
            'عبارت بعد از go باید یک فراخوانی تابع باشد (مثلاً با `()` در انتها)'
          );
          return;
        }
        evalExprType(s.call, scope, pkgInfo, fileImports);
        return;
      }
    }
  }

  // Pass 3: type-check function bodies across all files
  for (const ast of asts) {
    const pkgInfo = getPkg(ast.packageName);
    const fileImports = buildFileImports(ast);
    const fileScope = new TypeScope(null);

    for (const imp of ast.imports) {
      if (imp.alias === '_') continue;
      const short = imp.alias || imp.path.split('/').pop() || imp.path;
      const target = imp.path.split('/').pop() || imp.path;
      if (imp.alias === '.') {
        if (STD_PKGS[target]) {
          for (const [k, v] of Object.entries(STD_PKGS[target])) fileScope.define(k, { type: v });
        } else if (pkgs.has(target)) {
          for (const [k, v] of pkgs.get(target)!.exported.entries()) fileScope.define(k, { type: v });
        }
      } else {
        fileScope.define(short, {
          type: { kind: 'pkg', name: target, isLocal: !STD_PKGS[target] },
          isPkg: true,
        });
      }
    }

    for (const [k, v] of pkgInfo.decls.entries()) {
      fileScope.define(k, { type: v });
    }
    for (const [k] of pkgInfo.types.entries()) {
      if (!fileScope.bindings.has(k)) {
        fileScope.define(k, { type: { kind: 'named', name: k }, isType: true });
      }
    }

    for (const d of ast.decls) {
      if (d.kind === 'func' && d.body) {
        const fnScope = new TypeScope(fileScope);
        if (d.recv) {
          const rt = resolveTypeExpr(d.recv.type, pkgInfo, fileImports);
          d.recv.names.forEach((n) => fnScope.define(n, { type: rt }));
        }
        for (const pm of d.params) {
          const pt = resolveTypeExpr(pm.type, pkgInfo, fileImports);
          const bound: GType = pm.variadic ? { kind: 'slice', elem: pt } : pt;
          pm.names.forEach((n) => fnScope.define(n, { type: bound }));
        }
        for (const rt of d.returns) {
          const rType = resolveTypeExpr(rt.type, pkgInfo, fileImports);
          rt.names.forEach((n) => fnScope.define(n, { type: rType }));
        }
        checkBlock(d.body, fnScope, pkgInfo, fileImports, returnsToTypes(d.returns, pkgInfo, fileImports));
      }
    }
  }

  return diagnostics;
}
