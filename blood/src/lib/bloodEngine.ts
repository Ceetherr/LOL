export type BloodTokenKind =
  | 'keyword'
  | 'effect'
  | 'type'
  | 'fn'
  | 'string'
  | 'interp'
  | 'number'
  | 'comment'
  | 'variant'
  | 'attr'
  | 'operator'
  | 'bool'
  | 'plain';

export interface BloodToken {
  kind: BloodTokenKind;
  value: string;
  start: number;
  end: number;
}

export interface QuickFix {
  label: string;
  apply: (source: string) => string;
}

export interface BloodDiagnostic {
  id: string;
  code: string;
  severity: 'error' | 'warning';
  line: number; // 1-indexed
  col: number; // 1-indexed
  endCol: number; // 1-indexed exclusive
  message: string;
  hint?: string;
  docId?: string;
  quickFix?: QuickFix;
}

export interface FunctionSymbol {
  name: string;
  line: number;
  params: string;
  returnType: string;
  needs: string[];
  fails: string[];
  isPub: boolean;
}

export interface EnumSymbol {
  name: string;
  line: number;
  variants: string[];
}

export interface StructSymbol {
  name: string;
  line: number;
  fields: string[];
}

export interface TestSymbol {
  name: string;
  line: number;
  provides: string[];
}

export interface BloodAnalysis {
  diagnostics: BloodDiagnostic[];
  functions: FunctionSymbol[];
  enums: EnumSymbol[];
  structs: StructSymbol[];
  tests: TestSymbol[];
  services: { name: string; line: number }[];
  checkTimeMs: number;
}

export interface TestResult {
  name: string;
  passed: boolean;
  durationMs: number;
  error?: string;
  provided: string[];
}

export interface RuntimeEvent {
  id: number;
  kind: 'fs' | 'http' | 'clock' | 'env' | 'rand';
  op: string;
  target: string;
  result: string;
  status: 'ok' | 'miss' | 'error';
  provider: string;
  scope: string;
}

export interface TraceFrame {
  step: number;
  line: number;
  code: string;
  scope: string;
  depth: number;
  provided: string[];
  vars: Record<string, string>;
  stdoutCount: number;
}

export interface RunOptions {
  initialMemFs?: Record<string, string>;
  initialMemEnv?: Record<string, string>;
  initialRandSeed?: number;
  mockHttpResponses?: Record<string, string>;
}

export interface RunResult {
  ok: boolean;
  mode: 'run' | 'check' | 'test';
  stdout: string[];
  stderr: string[];
  exitCode: number;
  durationMs: number;
  diagnostics: BloodDiagnostic[];
  tests: TestResult[];
  memFsSnapshot: Record<string, string>;
  memEnvSnapshot: Record<string, string>;
  events: RuntimeEvent[];
  trace: TraceFrame[];
}

const KEYWORDS = new Set([
  'pub', 'fn', 'let', 'mut', 'struct', 'enum', 'match', 'if', 'else',
  'for', 'in', 'while', 'return', 'test', 'assert', 'verify', 'service',
  'layer', 'import', 'const', 'type', 'as', 'break', 'continue', 'mod',
  'trait', 'impl', 'loop', 'where', 'use',
]);

const EFFECT_KEYWORDS = new Set([
  'needs', 'fails', 'provide', 'effect', 'handler', 'deep', 'shallow',
  'perform', 'resume', 'with', 'handle', 'op',
]);

const BOOLEANS = new Set(['true', 'false']);

const PRIMITIVE_TYPES = new Set([
  'i8', 'i16', 'i32', 'i64', 'i128',
  'u8', 'u16', 'u32', 'u64', 'u128',
  'f32', 'f64', 'bool', 'char', 'str', 'String',
  'Option', 'Result', 'Vec', 'Map', 'Set', 'Unit', 'Self',
]);

const CAPABILITY_PROVIDERS: Record<string, string[]> = {
  'std.sys.Fs': ['std.sys.Fs', 'std.sys.MemFs', 'MemFs'],
  'std.http': ['std.http.Client', 'std.http.Loopback', 'http.Call.Loopback', 'Loopback'],
  'std.clock': ['std.clock.Clock', 'std.clock.Fake', 'FakeClock'],
  'std.env': ['std.env.Env', 'std.env.MemEnv'],
  'std.rand': ['std.rand.Rng', 'std.rand.Seeded'],
};

// Map capability call patterns to the required `needs` entry
const CAPABILITY_CALLS: Array<{ regex: RegExp; cap: string; providerHint: string; label: string }> = [
  {
    regex: /\bstd\.sys\.Fs\.(?:read_text|write_text|exists|remove|list_dir)\b|\bstd\.sys\.(?:read_text|write_text)\b/,
    cap: 'std.sys.Fs',
    providerHint: 'std.sys.MemFs',
    label: 'Filesystem capability',
  },
  {
    regex: /\bstd\.http\.(?:get|post|put|delete)\b|\bhttp\.Call\./,
    cap: 'std.http',
    providerHint: 'http.Call.Loopback',
    label: 'HTTP client capability',
  },
  {
    regex: /\bstd\.clock\.(?:now_ms|now|sleep)\b/,
    cap: 'std.clock',
    providerHint: 'std.clock.Fake',
    label: 'System clock capability',
  },
  {
    regex: /\bstd\.env\.(?:get|set)\b/,
    cap: 'std.env',
    providerHint: 'std.env.MemEnv',
    label: 'Environment capability',
  },
  {
    regex: /\bstd\.rand\.(?:int|next)\b/,
    cap: 'std.rand',
    providerHint: 'std.rand.Seeded',
    label: 'Randomness capability',
  },
];

// Built-in fallible functions
const FALLIBLE_CALLS: Array<{ regex: RegExp; errorType: string; name: string }> = [
  { regex: /\bstd\.sys\.Fs\.read_text\b|\bstd\.sys\.read_text\b/, errorType: 'FsError', name: 'read_text' },
  { regex: /\bstd\.sys\.Fs\.write_text\b|\bstd\.sys\.write_text\b/, errorType: 'FsError', name: 'write_text' },
  { regex: /\bstd\.num\.parse_(?:u64|i64|i32|u32|f64)\b/, errorType: 'ParseError', name: 'parse_num' },
  { regex: /\bstd\.http\.(?:get|post|put|delete)\b/, errorType: 'HttpError', name: 'http' },
  { regex: /\bstd\.env\.get\b/, errorType: 'EnvError', name: 'env.get' },
  { regex: /\bstd\.json\.decode\b/, errorType: 'JsonError', name: 'json.decode' },
];

export function tokenizeBloodLine(line: string): BloodToken[] {
  const tokens: BloodToken[] = [];
  let i = 0;
  const n = line.length;

  const push = (kind: BloodTokenKind, start: number, end: number) => {
    if (end > start) {
      tokens.push({ kind, value: line.slice(start, end), start, end });
    }
  };

  while (i < n) {
    const ch = line[i];

    // Comment
    if (ch === '/' && line[i + 1] === '/') {
      push('comment', i, n);
      break;
    }

    // Whitespace
    if (/\s/.test(ch)) {
      let j = i;
      while (j < n && /\s/.test(line[j])) j++;
      push('plain', i, j);
      i = j;
      continue;
    }

    // Attribute (@derive, @route)
    if (ch === '@' && /[A-Za-z_]/.test(line[i + 1] || '')) {
      let j = i + 1;
      while (j < n && /[A-Za-z0-9_.]/.test(line[j])) j++;
      push('attr', i, j);
      i = j;
      continue;
    }

    // String with $interpolation
    if (ch === '"') {
      let segStart = i;
      let j = i + 1;
      while (j < n) {
        if (line[j] === '\\' && j + 1 < n) {
          j += 2;
          continue;
        }
        if (line[j] === '"') {
          j++;
          push('string', segStart, j);
          segStart = j;
          break;
        }
        if (line[j] === '$' && j + 1 < n && (line[j + 1] === '{' || /[A-Za-z_]/.test(line[j + 1]))) {
          if (j > segStart) push('string', segStart, j);
          if (line[j + 1] === '{') {
            let k = j + 2;
            while (k < n && line[k] !== '}') k++;
            if (k < n) k++;
            push('interp', j, k);
            j = k;
            segStart = j;
            continue;
          } else {
            let k = j + 1;
            while (k < n && /[A-Za-z0-9_.]/.test(line[k])) k++;
            push('interp', j, k);
            j = k;
            segStart = j;
            continue;
          }
        }
        j++;
      }
      if (j > segStart) push('string', segStart, j);
      i = j;
      continue;
    }

    // Number
    if (/[0-9]/.test(ch)) {
      let j = i;
      if (ch === '0' && (line[j + 1] === 'x' || line[j + 1] === 'b')) {
        j += 2;
        while (j < n && /[0-9a-fA-F_]/.test(line[j])) j++;
      } else {
        while (j < n && /[0-9_]/.test(line[j])) j++;
        if (line[j] === '.' && /[0-9]/.test(line[j + 1] || '')) {
          j++;
          while (j < n && /[0-9_]/.test(line[j])) j++;
        }
        if ((line[j] === 'u' || line[j] === 'i' || line[j] === 'f') && /[0-9]/.test(line[j + 1] || '')) {
          j++;
          while (j < n && /[0-9]/.test(line[j])) j++;
        }
      }
      push('number', i, j);
      i = j;
      continue;
    }

    // Enum variant literal (.Queued, .Failed) when preceded by non-identifier
    const prev = i > 0 ? line[i - 1] : '';
    if (ch === '.' && /[A-Z]/.test(line[i + 1] || '') && !/[A-Za-z0-9_)]/.test(prev)) {
      let j = i + 1;
      while (j < n && /[A-Za-z0-9_]/.test(line[j])) j++;
      push('variant', i, j);
      i = j;
      continue;
    }

    // Identifiers
    if (/[A-Za-z_]/.test(ch)) {
      let j = i;
      while (j < n && /[A-Za-z0-9_]/.test(line[j])) j++;
      const word = line.slice(i, j);

      // Look ahead for '('
      let look = j;
      while (look < n && line[look] === ' ') look++;
      const nextIsParen = line[look] === '(';

      const prevNonSpace = line.slice(0, i).trimEnd();
      const afterFn = /\bfn$/.test(prevNonSpace);

      if (EFFECT_KEYWORDS.has(word)) {
        push('effect', i, j);
      } else if (KEYWORDS.has(word)) {
        push('keyword', i, j);
      } else if (BOOLEANS.has(word)) {
        push('bool', i, j);
      } else if (afterFn || (nextIsParen && !/^[A-Z]/.test(word))) {
        push('fn', i, j);
      } else if (PRIMITIVE_TYPES.has(word) || (/^[A-Z][A-Za-z0-9_]*$/.test(word) && !nextIsParen)) {
        push('type', i, j);
      } else if (/^[A-Z][A-Za-z0-9_]*$/.test(word) && nextIsParen) {
        push('type', i, j);
      } else {
        push('plain', i, j);
      }
      i = j;
      continue;
    }

    // Multi-char operators
    const two = line.slice(i, i + 2);
    if (['->', '=>', '??', '==', '!=', '<=', '>=', '&&', '||', '::', '..', '+=', '-=', '*='].includes(two)) {
      push('operator', i, i + 2);
      i += 2;
      continue;
    }

    if ('{}()[],:;.=+-*/%<>!?&|'.includes(ch)) {
      push('operator', i, i + 1);
      i++;
      continue;
    }

    push('plain', i, i + 1);
    i++;
  }

  return tokens;
}

function stripCommentsAndStrings(line: string): string {
  let out = '';
  let inStr = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (!inStr && ch === '/' && line[i + 1] === '/') {
      return out + ' '.repeat(line.length - i);
    }
    if (inStr) {
      if (ch === '\\' && i + 1 < line.length) {
        out += '  ';
        i++;
        continue;
      }
      if (ch === '"') {
        inStr = false;
        out += '"';
      } else {
        out += ' ';
      }
    } else {
      if (ch === '"') {
        inStr = true;
        out += '"';
      } else {
        out += ch;
      }
    }
  }
  return out;
}

function findBlockEndLine(lines: string[], startLineIdx: number): number {
  let depth = 0;
  let started = false;
  for (let i = startLineIdx; i < lines.length; i++) {
    const clean = stripCommentsAndStrings(lines[i]);
    // On the header line itself, start from the LAST '{' so clauses like
    // `needs { std.sys.Fs } fails { FsError } {` or `provide { MemFs } {`
    // do not prematurely terminate at the clause's closing '}'.
    let startCol = 0;
    if (i === startLineIdx) {
      const lastOpen = clean.lastIndexOf('{');
      if (lastOpen !== -1) startCol = lastOpen;
    }
    for (let j = startCol; j < clean.length; j++) {
      if (clean[j] === '{') {
        depth++;
        started = true;
      } else if (clean[j] === '}') {
        depth--;
        if (started && depth === 0) return i;
      }
    }
  }
  return lines.length - 1;
}

function parseList(raw: string | undefined): string[] {
  if (!raw) return [];
  return raw
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
}

export function analyzeBlood(source: string): BloodAnalysis {
  const startPerf = typeof performance !== 'undefined' ? performance.now() : Date.now();
  const lines = source.split('\n');
  const diagnostics: BloodDiagnostic[] = [];
  const functions: FunctionSymbol[] = [];
  const enums: EnumSymbol[] = [];
  const structs: StructSymbol[] = [];
  const tests: TestSymbol[] = [];
  const services: { name: string; line: number }[] = [];

  let diagSeq = 0;
  const addDiag = (d: Omit<BloodDiagnostic, 'id'>) => {
    diagSeq++;
    diagnostics.push({ id: `${d.code}-${d.line}-${diagSeq}`, ...d });
  };

  // 1. Delimiter matching & unterminated strings
  const stack: Array<{ ch: string; line: number; col: number }> = [];
  const pairs: Record<string, string> = { '(': ')', '{': '}', '[': ']' };
  const closers: Record<string, string> = { ')': '(', '}': '{', ']': '[' };

  for (let i = 0; i < lines.length; i++) {
    const raw = lines[i];
    let inStr = false;
    let strStart = 0;
    for (let j = 0; j < raw.length; j++) {
      const ch = raw[j];
      if (!inStr && ch === '/' && raw[j + 1] === '/') break;
      if (inStr) {
        if (ch === '\\' && j + 1 < raw.length) {
          j++;
          continue;
        }
        if (ch === '"') inStr = false;
      } else {
        if (ch === '"') {
          inStr = true;
          strStart = j;
        } else if (pairs[ch]) {
          stack.push({ ch, line: i + 1, col: j + 1 });
        } else if (closers[ch]) {
          const top = stack[stack.length - 1];
          if (!top || top.ch !== closers[ch]) {
            addDiag({
              code: 'E0501',
              severity: 'error',
              line: i + 1,
              col: j + 1,
              endCol: j + 2,
              message: `Unexpected closing delimiter '${ch}'`,
              hint: top ? `Expected '${pairs[top.ch]}' to close '${top.ch}' opened at line ${top.line}.` : `No matching opening '${closers[ch]}' found.`,
              docId: 'errors',
            });
          } else {
            stack.pop();
          }
        }
      }
    }
    if (inStr) {
      addDiag({
        code: 'E0502',
        severity: 'error',
        line: i + 1,
        col: strStart + 1,
        endCol: raw.length + 1,
        message: 'Unterminated string literal',
        hint: 'Close this string with a matching double quote (").',
        docId: 'errors',
        quickFix: {
          label: 'Append closing quote',
          apply: (src) => {
            const ls = src.split('\n');
            if (ls[i] !== undefined) ls[i] = ls[i] + '"';
            return ls.join('\n');
          },
        },
      });
    }
  }

  for (const unclosed of stack) {
    addDiag({
      code: 'E0501',
      severity: 'error',
      line: unclosed.line,
      col: unclosed.col,
      endCol: unclosed.col + 1,
      message: `Unclosed delimiter '${unclosed.ch}'`,
      hint: `Add a matching '${pairs[unclosed.ch]}' to close this block.`,
      docId: 'errors',
    });
  }

  // 2. Collect enums, structs, services, functions, and tests
  const fnBodyRanges: Array<{ sym: FunctionSymbol; start: number; end: number }> = [];
  const testBodyRanges: Array<{ sym: TestSymbol; start: number; end: number }> = [];

  for (let i = 0; i < lines.length; i++) {
    const clean = stripCommentsAndStrings(lines[i]);

    // Enum
    const enumMatch = clean.match(/^\s*(?:pub\s+)?enum\s+([A-Z][A-Za-z0-9_]*)\s*\{/);
    if (enumMatch) {
      const end = findBlockEndLine(lines, i);
      const variants: string[] = [];
      for (let k = i; k <= end; k++) {
        const bodyLine = stripCommentsAndStrings(lines[k]);
        const slice = k === i ? bodyLine.slice(bodyLine.indexOf('{') + 1) : bodyLine;
        const vMatches = slice.matchAll(/\.([A-Z][A-Za-z0-9_]*)/g);
        for (const vm of vMatches) {
          if (!variants.includes(vm[1])) variants.push(vm[1]);
        }
      }
      enums.push({ name: enumMatch[1], line: i + 1, variants });
    }

    // Struct
    const structMatch = clean.match(/^\s*(?:pub\s+)?struct\s+([A-Z][A-Za-z0-9_]*)\s*\{/);
    if (structMatch) {
      const end = findBlockEndLine(lines, i);
      const fields: string[] = [];
      for (let k = i + 1; k < end; k++) {
        const fMatch = stripCommentsAndStrings(lines[k]).match(/^\s*(?:pub\s+)?([a-z_][A-Za-z0-9_]*)\s*:\s*([^,\n}]+)/);
        if (fMatch) fields.push(`${fMatch[1]}: ${fMatch[2].trim()}`);
      }
      structs.push({ name: structMatch[1], line: i + 1, fields });
    }

    // Service
    const serviceMatch = clean.match(/^\s*(?:pub\s+)?(?:service|effect)\s+([A-Z][A-Za-z0-9_]*)\b/);
    if (serviceMatch) {
      services.push({ name: serviceMatch[1], line: i + 1 });
    }

    // Function
    const fnMatch = clean.match(
      /^\s*(pub\s+)?fn\s+([a-z_][A-Za-z0-9_]*)\s*\(([^)]*)\)(?:\s*->\s*([A-Za-z0-9_<>,.\s\[\]]+?))?(?:\s+needs\s*\{([^}]*)\})?(?:\s+fails\s*\{([^}]*)\})?(?:\s*\/\s*\{([^}]*)\})?\s*\{/
    );
    if (fnMatch) {
      const isPub = Boolean(fnMatch[1]);
      const name = fnMatch[2];
      const params = (fnMatch[3] || '').trim();
      const returnType = (fnMatch[4] || 'Unit').trim();
      const needs = [...parseList(fnMatch[5]), ...parseList(fnMatch[7])];
      const fails = parseList(fnMatch[6]);
      const sym: FunctionSymbol = { name, line: i + 1, params, returnType, needs, fails, isPub };
      functions.push(sym);
      const end = findBlockEndLine(lines, i);
      fnBodyRanges.push({ sym, start: i, end });
    }

    // Test block
    const testMatch = lines[i].match(/^\s*test\s+"([^"]+)"\s*\{/);
    if (testMatch) {
      const end = findBlockEndLine(lines, i);
      const provides: string[] = [];
      for (let k = i; k <= end; k++) {
        const pm = stripCommentsAndStrings(lines[k]).match(/\bprovide\s*\{([^}]*)\}/);
        if (pm) {
          for (const p of parseList(pm[1])) {
            if (!provides.includes(p)) provides.push(p);
          }
        }
      }
      const sym: TestSymbol = { name: testMatch[1], line: i + 1, provides };
      tests.push(sym);
      testBodyRanges.push({ sym, start: i, end });
    }
  }

  const fnMap = new Map(functions.map((f) => [f.name, f]));
  const enumMap = new Map(enums.map((e) => [e.name, e]));

  // 3. Function-level checks: needs, fails, return type mismatch, unused mut
  for (const { sym, start, end } of fnBodyRanges) {
    // Parse parameter types for enum tracking
    const varTypes = new Map<string, string>();
    if (sym.params) {
      for (const p of sym.params.split(',')) {
        const pm = p.trim().match(/^([a-z_][A-Za-z0-9_]*)\s*:\s*([A-Za-z0-9_<>]+)/);
        if (pm) varTypes.set(pm[1], pm[2]);
      }
    }

    const declaredNeeds = new Set(sym.needs);
    const hasFails = sym.fails.length > 0;

    // Collect local variable types, mut usage, and provide { ... } scope ranges
    const mutVars: Array<{ name: string; line: number; col: number }> = [];
    const provideScopes: Array<{ start: number; end: number; caps: string[] }> = [];
    for (let k = start + 1; k < end; k++) {
      const pClean = stripCommentsAndStrings(lines[k]);
      const pMatch = pClean.match(/\bprovide\s*\{([^}]*)\}\s*\{/);
      if (pMatch) {
        provideScopes.push({
          start: k,
          end: findBlockEndLine(lines, k),
          caps: parseList(pMatch[1]),
        });
      }
    }

    const isProvidedAtLine = (lineIdx: number, reqCap: string): boolean => {
      const accepted = CAPABILITY_PROVIDERS[reqCap] || [reqCap];
      return provideScopes.some(
        (sc) =>
          lineIdx >= sc.start &&
          lineIdx <= sc.end &&
          sc.caps.some((c) => accepted.includes(c) || c === reqCap || c.startsWith(reqCap))
      );
    };

    for (let k = start + 1; k < end; k++) {
      const clean = stripCommentsAndStrings(lines[k]);
      const rawLine = lines[k];
      const isProvideHeader = /\bprovide\s*\{/.test(clean);

      const typedLet = clean.match(/\blet\s+(mut\s+)?([a-z_][A-Za-z0-9_]*)\s*:\s*([A-Za-z0-9_<>]+)\s*=\s*(.+)/);
      if (typedLet) {
        const varName = typedLet[2];
        const declaredType = typedLet[3];
        const rhs = typedLet[4].trim();
        varTypes.set(varName, declaredType);

        // E0602 basic literal mismatch check
        const rawRhs = rawLine.slice(rawLine.indexOf('=') + 1).trim();
        if (/^(i8|i16|i32|i64|u8|u16|u32|u64|f32|f64)$/.test(declaredType) && rawRhs.startsWith('"')) {
          const col = rawLine.indexOf('"') + 1;
          addDiag({
            code: 'E0602',
            severity: 'error',
            line: k + 1,
            col,
            endCol: rawLine.length + 1,
            message: `Type mismatch: expected '${declaredType}', found 'str'`,
            hint: `Convert with std.num.parse_${declaredType}(...) or change '${varName}' to type 'str'.`,
            docId: 'errors',
          });
        } else if ((declaredType === 'str' || declaredType === 'String') && /^-?\d+(?:\.\d+)?$/.test(rhs)) {
          const col = rawLine.indexOf(rhs) + 1;
          addDiag({
            code: 'E0602',
            severity: 'error',
            line: k + 1,
            col,
            endCol: col + rhs.length,
            message: `Type mismatch: expected '${declaredType}', found integer literal`,
            hint: `Wrap the value in double quotes ("${rhs}") or change type annotation.`,
            docId: 'errors',
          });
        }
      }

      const mutMatch = clean.match(/\blet\s+mut\s+([a-z_][A-Za-z0-9_]*)\b/);
      if (mutMatch) {
        mutVars.push({ name: mutMatch[1], line: k + 1, col: clean.indexOf(mutMatch[1]) + 1 });
      }

      // Check capability calls inside function body (skip provide header lines)
      if (!isProvideHeader) {
        for (const rule of CAPABILITY_CALLS) {
          const m = clean.match(rule.regex);
          if (m) {
            const satisfied =
              declaredNeeds.has(rule.cap) ||
              Array.from(declaredNeeds).some((n) => n.startsWith(rule.cap) || n === rule.cap.split('.').pop()) ||
              isProvidedAtLine(k, rule.cap);
            if (!satisfied) {
              const col = (m.index ?? 0) + 1;
              const fnLineIdx = sym.line - 1;
              addDiag({
                code: 'E0101',
                severity: 'error',
                line: k + 1,
                col,
                endCol: col + m[0].length,
                message: `Missing capability '${rule.cap}' in function '${sym.name}'`,
                hint: `${rule.label} used without declaring \`needs { ${rule.cap} }\` on \`fn ${sym.name}\`.`,
                docId: 'effects',
                quickFix: {
                  label: `Add needs { ${rule.cap} }`,
                  apply: (src) => {
                    const ls = src.split('\n');
                    const sig = ls[fnLineIdx];
                    if (!sig) return src;
                    if (/\bneeds\s*\{/.test(sig)) {
                      ls[fnLineIdx] = sig.replace(/\bneeds\s*\{([^}]*)\}/, (_, inner) => {
                        const trimmed = inner.trim();
                        return `needs { ${trimmed ? trimmed + ', ' : ''}${rule.cap} }`;
                      });
                    } else {
                      ls[fnLineIdx] = sig.replace(/\s*\{/, ` needs { ${rule.cap} } {`);
                    }
                    return ls.join('\n');
                  },
                },
              });
            }
          }
        }
      }

      // Check fallible calls without ?, ??, or fails
      for (const fc of FALLIBLE_CALLS) {
        const m = clean.match(fc.regex);
        if (m) {
          const hasPropagation = clean.includes('??') || /\?\s*(?:;|$|\)|,)/.test(clean);
          const handledInLine = hasPropagation || (hasFails && clean.includes('?'));
          if (!handledInLine) {
            const col = (m.index ?? 0) + 1;
            addDiag({
              code: 'E0312',
              severity: 'error',
              line: k + 1,
              col,
              endCol: col + m[0].length,
              message: `Unhandled failure '${fc.errorType}' from ${fc.name}`,
              hint: `Propagate with '?' (requires \`fails { ${fc.errorType} }\`) or provide a fallback with '??'.`,
              docId: 'errors',
              quickFix: {
                label: hasFails ? 'Propagate error with ?' : `Add ?? fallback`,
                apply: (src) => {
                  const ls = src.split('\n');
                  if (!ls[k]) return src;
                  ls[k] = hasFails ? ls[k].trimEnd() + '?' : ls[k].trimEnd() + ' ?? ""';
                  return ls.join('\n');
                },
              },
            });
          }
        }
      }

      // Check calling user functions that declare `needs` or `fails`
      const callMatches = clean.matchAll(/\b([a-z_][A-Za-z0-9_]*)\s*\(/g);
      for (const cm of callMatches) {
        const calleeName = cm[1];
        if (calleeName === sym.name || KEYWORDS.has(calleeName) || calleeName === 'println' || calleeName === 'print') continue;
        const callee = fnMap.get(calleeName);
        if (!callee) continue;

        for (const req of callee.needs) {
          if (!declaredNeeds.has(req) && !isProvidedAtLine(k, req)) {
            const col = (cm.index ?? 0) + 1;
            const fnLineIdx = sym.line - 1;
            addDiag({
              code: 'E0101',
              severity: 'error',
              line: k + 1,
              col,
              endCol: col + calleeName.length,
              message: `Call to '${calleeName}' requires capability '${req}'`,
              hint: `Add \`needs { ${req} }\` to \`fn ${sym.name}\` or wrap the call in \`provide { ... }\`.`,
              docId: 'effects',
              quickFix: {
                label: `Add needs { ${req} }`,
                apply: (src) => {
                  const ls = src.split('\n');
                  const sig = ls[fnLineIdx];
                  if (!sig) return src;
                  if (/\bneeds\s*\{/.test(sig)) {
                    ls[fnLineIdx] = sig.replace(/\bneeds\s*\{([^}]*)\}/, (_, inner) => `needs { ${inner.trim()}, ${req} }`);
                  } else {
                    ls[fnLineIdx] = sig.replace(/\s*\{/, ` needs { ${req} } {`);
                  }
                  return ls.join('\n');
                },
              },
            });
          }
        }

        if (callee.fails.length > 0 && !clean.includes('??') && !clean.includes('?') && !hasFails) {
          const col = (cm.index ?? 0) + 1;
          addDiag({
            code: 'E0312',
            severity: 'error',
            line: k + 1,
            col,
            endCol: col + calleeName.length,
            message: `Call to '${calleeName}' may fail with { ${callee.fails.join(', ')} }`,
            hint: `Use '??' for a default value or add \`fails { ${callee.fails[0]} }\` to '${sym.name}'.`,
            docId: 'errors',
          });
        }
      }

      // Check exhaustive match on known enum parameter/variable
      const matchStmt = clean.match(/\bmatch\s+([a-z_][A-Za-z0-9_]*)\s*\{/);
      if (matchStmt) {
        const targetVar = matchStmt[1];
        const targetType = varTypes.get(targetVar);
        const enumSym = targetType ? enumMap.get(targetType) : undefined;
        if (enumSym && enumSym.variants.length > 0) {
          const matchEnd = findBlockEndLine(lines, k);
          const covered = new Set<string>();
          let hasWildcard = false;
          for (let mLine = k + 1; mLine < matchEnd; mLine++) {
            const mClean = stripCommentsAndStrings(lines[mLine]);
            if (/^\s*_\s*=>/.test(mClean)) hasWildcard = true;
            const armMatch = mClean.match(/^\s*\.([A-Z][A-Za-z0-9_]*)/);
            if (armMatch) covered.add(armMatch[1]);
          }
          if (!hasWildcard) {
            const missing = enumSym.variants.filter((v) => !covered.has(v));
            if (missing.length > 0) {
              const col = (matchStmt.index ?? 0) + 1;
              addDiag({
                code: 'E0204',
                severity: 'error',
                line: k + 1,
                col,
                endCol: col + matchStmt[0].length,
                message: `Non-exhaustive match on '${enumSym.name}': missing ${missing.map((v) => `.${v}`).join(', ')}`,
                hint: `Blood enforces exhaustive pattern matching. Handle ${missing.map((v) => `.${v}`).join(', ')} or add a '_ =>' arm.`,
                docId: 'match',
                quickFix: {
                  label: `Insert missing arm${missing.length > 1 ? 's' : ''}: ${missing.map((v) => `.${v}`).join(', ')}`,
                  apply: (src) => {
                    const ls = src.split('\n');
                    const indent = (ls[k].match(/^\s*/) || [''])[0] + '    ';
                    const newArms = missing.map((v) => `${indent}.${v} => "unhandled",`);
                    ls.splice(matchEnd, 0, ...newArms);
                    return ls.join('\n');
                  },
                },
              });
            }
          }
        }
      }
    }

    // Check unused mut
    const bodyText = lines.slice(start + 1, end).map(stripCommentsAndStrings).join('\n');
    for (const mv of mutVars) {
      const assignRegex = new RegExp(`\\b${mv.name}\\s*(?:=|\\+=|-=|\\*=)(?!=)`);
      const matches = bodyText.match(new RegExp(assignRegex, 'g')) || [];
      if (matches.length <= 1) {
        addDiag({
          code: 'W0104',
          severity: 'warning',
          line: mv.line,
          col: mv.col,
          endCol: mv.col + mv.name.length,
          message: `Variable '${mv.name}' is marked 'mut' but never reassigned`,
          hint: `Remove 'mut' if '${mv.name}' does not need to change.`,
          docId: 'syntax',
          quickFix: {
            label: 'Remove mut keyword',
            apply: (src) => {
              const ls = src.split('\n');
              ls[mv.line - 1] = ls[mv.line - 1].replace(/\blet\s+mut\s+/, 'let ');
              return ls.join('\n');
            },
          },
        });
      }
    }

    // Basic return type literal mismatch on last expression
    if (sym.returnType && sym.returnType !== 'Unit') {
      for (let k = end - 1; k > start; k--) {
        const trimmed = lines[k].trim();
        if (!trimmed || trimmed.startsWith('//')) continue;
        const cleanTrim = stripCommentsAndStrings(trimmed);
        if (/^(i8|i16|i32|i64|u8|u16|u32|u64)$/.test(sym.returnType) && /^"[^"]*"$/.test(trimmed)) {
          addDiag({
            code: 'E0602',
            severity: 'error',
            line: k + 1,
            col: lines[k].indexOf('"') + 1,
            endCol: lines[k].length + 1,
            message: `Return type mismatch in '${sym.name}': expected '${sym.returnType}', found 'str'`,
            hint: `Return a numeric value or update '${sym.name}' signature to '-> str'.`,
            docId: 'errors',
          });
        } else if ((sym.returnType === 'str' || sym.returnType === 'String') && /^\d+$/.test(cleanTrim)) {
          addDiag({
            code: 'E0602',
            severity: 'error',
            line: k + 1,
            col: lines[k].indexOf(cleanTrim) + 1,
            endCol: lines[k].indexOf(cleanTrim) + cleanTrim.length + 1,
            message: `Return type mismatch in '${sym.name}': expected '${sym.returnType}', found integer`,
            hint: `Wrap the return value in quotes or update '${sym.name}' to return 'i64'.`,
            docId: 'errors',
          });
        }
        break;
      }
    }
  }

  // 4. Test block checks: verify required capabilities are provided
  for (const { sym, start, end } of testBodyRanges) {
    const providedSet = new Set(sym.provides);
    for (let k = start + 1; k < end; k++) {
      const clean = stripCommentsAndStrings(lines[k]);
      const callMatches = clean.matchAll(/\b([a-z_][A-Za-z0-9_]*)\s*\(/g);
      for (const cm of callMatches) {
        const callee = fnMap.get(cm[1]);
        if (!callee) continue;
        for (const req of callee.needs) {
          const accepted = CAPABILITY_PROVIDERS[req] || [req];
          const isProvided = accepted.some((acc) => providedSet.has(acc)) || providedSet.has(req);
          if (!isProvided) {
            const suggestedProvider =
              req === 'std.sys.Fs'
                ? 'std.sys.MemFs'
                : req === 'std.clock'
                  ? 'std.clock.Fake'
                  : req === 'std.http'
                    ? 'http.Call.Loopback'
                    : req;
            const col = (cm.index ?? 0) + 1;
            addDiag({
              code: 'E0408',
              severity: 'error',
              line: k + 1,
              col,
              endCol: col + cm[1].length,
              message: `Service '${req}' required by '${callee.name}' is not provided in test "${sym.name}"`,
              hint: `Wrap the call in \`provide { ${suggestedProvider} } { ... }\` to run deterministically without real I/O.`,
              docId: 'provide',
              quickFix: {
                label: `Wrap in provide { ${suggestedProvider} }`,
                apply: (src) => {
                  const ls = src.split('\n');
                  const bodyLines = ls.slice(start + 1, end);
                  const baseIndent = (ls[start].match(/^\s*/) || [''])[0];
                  const wrapped = [
                    `${baseIndent}    provide { ${suggestedProvider} } {`,
                    ...bodyLines.map((l) => `    ${l}`),
                    `${baseIndent}    }`,
                  ];
                  ls.splice(start + 1, end - start - 1, ...wrapped);
                  return ls.join('\n');
                },
              },
            });
          }
        }
      }
    }
  }

  diagnostics.sort((a, b) => a.line - b.line || a.col - b.col);
  const checkTimeMs = Math.max(0.1, Number(((typeof performance !== 'undefined' ? performance.now() : Date.now()) - startPerf).toFixed(2)));

  return { diagnostics, functions, enums, structs, tests, services, checkTimeMs };
}

export function formatBloodCode(source: string): string {
  const lines = source.split('\n');
  let indent = 0;
  const result: string[] = [];

  for (const raw of lines) {
    const trimmed = raw.trim();
    if (!trimmed) {
      result.push('');
      continue;
    }
    const startsWithClose = trimmed.startsWith('}') || trimmed.startsWith(']');
    const effectiveIndent = Math.max(0, indent - (startsWithClose ? 1 : 0));
    result.push('    '.repeat(effectiveIndent) + trimmed);

    const clean = stripCommentsAndStrings(trimmed);
    const opens = (clean.match(/\{/g) || []).length;
    const closes = (clean.match(/\}/g) || []).length;
    indent = Math.max(0, indent + opens - closes);
  }
  return result.join('\n').replace(/\n{3,}/g, '\n\n');
}

// =========================================================================
// Lightweight Safe Blood Evaluator (no eval / new Function)
// =========================================================================

type BVal =
  | number
  | string
  | boolean
  | null
  | BVal[]
  | { __kind: 'enum'; variant: string; payload?: unknown }
  | { __kind: 'struct'; type: string; fields: Record<string, BVal> }
  | { __kind: 'err'; error: string };

interface RuntimeEnv {
  vars: Map<string, BVal>;
  parent?: RuntimeEnv;
  memFs: Record<string, string>;
  memEnv: Record<string, string>;
  mockHttp: Record<string, string>;
  provided: Set<string>;
  clockMs: number;
  randState: { seed: number };
  stdout: string[];
  stderr: string[];
  events: RuntimeEvent[];
  trace: TraceFrame[];
  scopeName: string;
  depth: number;
}

function nextRandUnit(state: { seed: number }): number {
  state.seed = (Math.imul(state.seed, 1664525) + 1013904223) >>> 0;
  return state.seed / 4294967296;
}

function snapshotVars(env: RuntimeEnv): Record<string, string> {
  const out: Record<string, string> = {};
  const chain: RuntimeEnv[] = [];
  let cur: RuntimeEnv | undefined = env;
  while (cur) {
    chain.push(cur);
    cur = cur.parent;
  }
  for (let i = chain.length - 1; i >= 0; i--) {
    chain[i].vars.forEach((v, k) => {
      out[k] = formatBVal(v);
    });
  }
  return out;
}

class ReturnSignal {
  constructor(public value: BVal) {}
}

class FailSignal {
  constructor(public error: string) {}
}

interface ParsedFn {
  name: string;
  params: string[];
  body: string[];
  bodyStartLine: number;
  needs: string[];
  fails: string[];
}

function getVar(env: RuntimeEnv, name: string): BVal | undefined {
  let cur: RuntimeEnv | undefined = env;
  while (cur) {
    if (cur.vars.has(name)) return cur.vars.get(name);
    cur = cur.parent;
  }
  return undefined;
}

function setExistingVar(env: RuntimeEnv, name: string, value: BVal): boolean {
  let cur: RuntimeEnv | undefined = env;
  while (cur) {
    if (cur.vars.has(name)) {
      cur.vars.set(name, value);
      return true;
    }
    cur = cur.parent;
  }
  return false;
}

function splitTopLevel(input: string, sep: string): string[] {
  const parts: string[] = [];
  let cur = '';
  let depthParen = 0;
  let depthBrace = 0;
  let depthBracket = 0;
  let inStr = false;

  for (let i = 0; i < input.length; i++) {
    const ch = input[i];
    if (inStr) {
      cur += ch;
      if (ch === '\\' && i + 1 < input.length) {
        cur += input[++i];
      } else if (ch === '"') {
        inStr = false;
      }
      continue;
    }
    if (ch === '"') {
      inStr = true;
      cur += ch;
      continue;
    }
    if (ch === '(') depthParen++;
    else if (ch === ')') depthParen--;
    else if (ch === '{') depthBrace++;
    else if (ch === '}') depthBrace--;
    else if (ch === '[') depthBracket++;
    else if (ch === ']') depthBracket--;

    if (depthParen === 0 && depthBrace === 0 && depthBracket === 0 && input.slice(i, i + sep.length) === sep) {
      parts.push(cur.trim());
      cur = '';
      i += sep.length - 1;
      continue;
    }
    cur += ch;
  }
  if (cur.trim() || parts.length > 0) parts.push(cur.trim());
  return parts;
}

function formatBVal(v: BVal): string {
  if (v === null || v === undefined) return '()';
  if (typeof v === 'string') return v;
  if (typeof v === 'number' || typeof v === 'boolean') return String(v);
  if (Array.isArray(v)) return `[${v.map(formatBVal).join(', ')}]`;
  if (v.__kind === 'enum') {
    return v.payload !== undefined ? `.${v.variant}(${formatBVal(v.payload as BVal)})` : `.${v.variant}`;
  }
  if (v.__kind === 'struct') {
    const entries = Object.entries(v.fields).map(([k, val]) => `${k}: ${formatBVal(val)}`);
    return `${v.type} { ${entries.join(', ')} }`;
  }
  if (v.__kind === 'err') return `Err(${v.error})`;
  return String(v);
}

function evalStringLiteral(raw: string, env: RuntimeEnv, fns: Map<string, ParsedFn>): string {
  const inner = raw.slice(1, -1);
  let out = '';
  for (let i = 0; i < inner.length; i++) {
    const ch = inner[i];
    if (ch === '\\' && i + 1 < inner.length) {
      const next = inner[++i];
      if (next === 'n') out += '\n';
      else if (next === 't') out += '\t';
      else out += next;
      continue;
    }
    if (ch === '$' && i + 1 < inner.length) {
      if (inner[i + 1] === '{') {
        const close = inner.indexOf('}', i + 2);
        if (close !== -1) {
          const expr = inner.slice(i + 2, close);
          out += formatBVal(evalExpr(expr, env, fns));
          i = close;
          continue;
        }
      } else if (/[A-Za-z_]/.test(inner[i + 1])) {
        let j = i + 1;
        while (j < inner.length && /[A-Za-z0-9_.]/.test(inner[j])) j++;
        const ident = inner.slice(i + 1, j);
        out += formatBVal(evalExpr(ident, env, fns));
        i = j - 1;
        continue;
      }
    }
    out += ch;
  }
  return out;
}

function evalExpr(raw: string, env: RuntimeEnv, fns: Map<string, ParsedFn>): BVal {
  const s = raw.trim();
  if (!s) return null;

  // Null-coalescing / fallback operator `??`
  const nullishParts = splitTopLevel(s, '??');
  if (nullishParts.length > 1) {
    for (let i = 0; i < nullishParts.length; i++) {
      try {
        const val = evalExpr(nullishParts[i], env, fns);
        if (val !== null && !(typeof val === 'object' && !Array.isArray(val) && val.__kind === 'err')) {
          return val;
        }
      } catch (e) {
        if (e instanceof FailSignal && i < nullishParts.length - 1) continue;
        throw e;
      }
    }
    return null;
  }

  // Trailing ? propagation
  if (s.endsWith('?') && !s.endsWith('??')) {
    return evalExpr(s.slice(0, -1), env, fns);
  }

  // Logical OR / AND
  const orParts = splitTopLevel(s, '||');
  if (orParts.length > 1) return orParts.some((p) => Boolean(evalExpr(p, env, fns)));
  const andParts = splitTopLevel(s, '&&');
  if (andParts.length > 1) return andParts.every((p) => Boolean(evalExpr(p, env, fns)));

  // Equality / comparison
  for (const op of ['==', '!=', '<=', '>=', '<', '>']) {
    const parts = splitTopLevel(s, op);
    if (parts.length === 2 && parts[0] && parts[1]) {
      const l = evalExpr(parts[0], env, fns);
      const r = evalExpr(parts[1], env, fns);
      if (op === '==') return JSON.stringify(l) === JSON.stringify(r);
      if (op === '!=') return JSON.stringify(l) !== JSON.stringify(r);
      if (op === '<=') return Number(l) <= Number(r);
      if (op === '>=') return Number(l) >= Number(r);
      if (op === '<') return Number(l) < Number(r);
      if (op === '>') return Number(l) > Number(r);
    }
  }

  // Addition / Subtraction (avoid leading unary minus or scientific)
  const addParts = splitTopLevel(s, '+');
  if (addParts.length > 1) {
    const vals = addParts.map((p) => evalExpr(p, env, fns));
    if (vals.some((v) => typeof v === 'string')) return vals.map(formatBVal).join('');
    return vals.reduce<number>((acc, v) => acc + Number(v), 0);
  }
  const subParts = splitTopLevel(s, '-');
  if (subParts.length > 1 && subParts[0] !== '') {
    // Check that minus is not inside an arrow or trailing operator
    const valid = subParts.every((p) => !p.endsWith('>') && !p.endsWith('('));
    if (valid) {
      let acc = Number(evalExpr(subParts[0], env, fns));
      for (let i = 1; i < subParts.length; i++) acc -= Number(evalExpr(subParts[i], env, fns));
      return acc;
    }
  }

  // Multiply / Divide / Modulo
  const mulParts = splitTopLevel(s, '*');
  if (mulParts.length > 1) {
    return mulParts.reduce<number>((acc, p) => acc * Number(evalExpr(p, env, fns)), 1);
  }
  const divParts = splitTopLevel(s, '/');
  if (divParts.length === 2 && divParts[0] && divParts[1]) {
    const denom = Number(evalExpr(divParts[1], env, fns));
    if (denom === 0) throw new FailSignal('DivisionByZero');
    return Number(evalExpr(divParts[0], env, fns)) / denom;
  }
  const modParts = splitTopLevel(s, '%');
  if (modParts.length === 2 && modParts[0] && modParts[1]) {
    return Number(evalExpr(modParts[0], env, fns)) % Number(evalExpr(modParts[1], env, fns));
  }

  // Parenthesized expr
  if (s.startsWith('(') && s.endsWith(')')) {
    let depth = 0;
    let wrapsAll = true;
    for (let i = 0; i < s.length - 1; i++) {
      if (s[i] === '(') depth++;
      else if (s[i] === ')') depth--;
      if (depth === 0) {
        wrapsAll = false;
        break;
      }
    }
    if (wrapsAll) return evalExpr(s.slice(1, -1), env, fns);
  }

  // Unary !
  if (s.startsWith('!')) return !evalExpr(s.slice(1), env, fns);

  // String literal
  if (s.startsWith('"') && s.endsWith('"') && s.length >= 2) {
    return evalStringLiteral(s, env, fns);
  }

  // Booleans / numbers
  if (s === 'true') return true;
  if (s === 'false') return false;
  if (/^-?\d+(?:\.\d+)?(?:u\d+|i\d+|f\d+)?$/.test(s)) {
    return parseFloat(s.replace(/[uif]\d+$/, ''));
  }

  // Array literal
  if (s.startsWith('[') && s.endsWith(']')) {
    const inner = s.slice(1, -1).trim();
    if (!inner) return [];
    return splitTopLevel(inner, ',').map((item) => evalExpr(item, env, fns));
  }

  // Enum variant literal (.Queued, .Failed(code: 42), .Failed(42))
  const enumCall = s.match(/^\.([A-Z][A-Za-z0-9_]*)(?:\((.*)\))?$/);
  if (enumCall) {
    const variant = enumCall[1];
    if (enumCall[2] !== undefined) {
      const argStr = enumCall[2].trim();
      const named = argStr.match(/^[a-z_][A-Za-z0-9_]*\s*:\s*(.+)$/);
      const payload = evalExpr(named ? named[1] : argStr, env, fns);
      return { __kind: 'enum', variant, payload };
    }
    return { __kind: 'enum', variant };
  }

  // Struct instantiation (User { id: 42, name: "Ada" })
  const structLit = s.match(/^([A-Z][A-Za-z0-9_]*)\s*\{([\s\S]*)\}$/);
  if (structLit) {
    const fields: Record<string, BVal> = {};
    const body = structLit[2].trim();
    if (body) {
      for (const entry of splitTopLevel(body, ',')) {
        const kv = entry.match(/^([a-z_][A-Za-z0-9_]*)\s*:\s*([\s\S]+)$/);
        if (kv) fields[kv[1]] = evalExpr(kv[2], env, fns);
        else if (/^[a-z_][A-Za-z0-9_]*$/.test(entry)) {
          fields[entry] = getVar(env, entry) ?? null;
        }
      }
    }
    return { __kind: 'struct', type: structLit[1], fields };
  }

  // Method call directly on a string literal (e.g. "a,b,c".split(","), " hi ".trim())
  const strLitMethod = s.match(/^("(?:\\.|[^"\\])*")\.([A-Za-z_][A-Za-z0-9_]*)\s*\(([\s\S]*)\)$/);
  if (strLitMethod) {
    const receiver = evalStringLiteral(strLitMethod[1], env, fns);
    const methodName = strLitMethod[2];
    const argsRaw = strLitMethod[3].trim();
    const args = argsRaw ? splitTopLevel(argsRaw, ',').map((a) => evalExpr(a, env, fns)) : [];
    if (methodName === 'trim') return receiver.trim();
    if (methodName === 'to_upper') return receiver.toUpperCase();
    if (methodName === 'to_lower') return receiver.toLowerCase();
    if (methodName === 'len') return receiver.length;
    if (methodName === 'contains') return receiver.includes(String(args[0] ?? ''));
    if (methodName === 'starts_with') return receiver.startsWith(String(args[0] ?? ''));
    if (methodName === 'ends_with') return receiver.endsWith(String(args[0] ?? ''));
    if (methodName === 'split') return receiver.split(String(args[0] ?? ''));
    if (methodName === 'replace') {
      const from = String(args[0] ?? '');
      const to = String(args[1] ?? '');
      return from ? receiver.split(from).join(to) : receiver;
    }
  }

  // Function call
  const callMatch = s.match(/^([A-Za-z_][A-Za-z0-9_.]*)\s*\(([\s\S]*)\)$/);
  if (callMatch) {
    const name = callMatch[1];
    const argsRaw = callMatch[2].trim();
    const args = argsRaw ? splitTopLevel(argsRaw, ',').map((a) => evalExpr(a, env, fns)) : [];

    // Built-in functions
    if (name === 'println' || name === 'println_str' || name === 'println_int') {
      env.stdout.push(args.map(formatBVal).join(' '));
      return null;
    }
    if (name === 'print') {
      env.stdout.push(args.map(formatBVal).join(''));
      return null;
    }
    if (name === 'std.sys.Fs.read_text' || name === 'std.sys.read_text') {
      const path = String(args[0] ?? '');
      const provider = env.provided.has('std.sys.MemFs') ? 'MemFs' : env.provided.has('std.sys.Fs') ? 'Fs' : 'MemFs';
      if (!(path in env.memFs)) {
        env.events.push({
          id: env.events.length + 1,
          kind: 'fs',
          op: 'read_text',
          target: path,
          result: 'FsError (not found)',
          status: 'miss',
          provider,
          scope: env.scopeName,
        });
        throw new FailSignal(`FsError: file not found '${path}'`);
      }
      env.events.push({
        id: env.events.length + 1,
        kind: 'fs',
        op: 'read_text',
        target: path,
        result: JSON.stringify(env.memFs[path]),
        status: 'ok',
        provider,
        scope: env.scopeName,
      });
      return env.memFs[path];
    }
    if (name === 'std.sys.Fs.write_text' || name === 'std.sys.write_text') {
      const path = String(args[0] ?? '');
      const content = String(args[1] ?? '');
      const provider = env.provided.has('std.sys.MemFs') ? 'MemFs' : 'Fs';
      env.memFs[path] = content;
      env.events.push({
        id: env.events.length + 1,
        kind: 'fs',
        op: 'write_text',
        target: path,
        result: `${content.length} bytes`,
        status: 'ok',
        provider,
        scope: env.scopeName,
      });
      return null;
    }
    if (name === 'std.sys.Fs.exists') {
      const path = String(args[0] ?? '');
      const exists = path in env.memFs;
      env.events.push({
        id: env.events.length + 1,
        kind: 'fs',
        op: 'exists',
        target: path,
        result: String(exists),
        status: exists ? 'ok' : 'miss',
        provider: env.provided.has('std.sys.MemFs') ? 'MemFs' : 'Fs',
        scope: env.scopeName,
      });
      return exists;
    }
    if (name === 'std.num.parse_u64' || name === 'std.num.parse_i64' || name === 'std.num.parse_i32') {
      const rawStr = String(args[0] ?? '').trim();
      if (!/^-?\d+$/.test(rawStr)) {
        throw new FailSignal(`ParseError: cannot parse '${rawStr}' as integer`);
      }
      return parseInt(rawStr, 10);
    }
    if (name === 'std.clock.now_ms') {
      env.events.push({
        id: env.events.length + 1,
        kind: 'clock',
        op: 'now_ms',
        target: 'clock',
        result: `${env.clockMs}ms`,
        status: 'ok',
        provider: env.provided.has('std.clock.Fake') ? 'FakeClock' : 'SystemClock',
        scope: env.scopeName,
      });
      return env.clockMs;
    }
    if (name === 'std.clock.Fake.set') {
      env.clockMs = Number(args[0] ?? 0);
      env.events.push({
        id: env.events.length + 1,
        kind: 'clock',
        op: 'Fake.set',
        target: 'clock',
        result: `${env.clockMs}ms`,
        status: 'ok',
        provider: 'FakeClock',
        scope: env.scopeName,
      });
      return null;
    }
    if (name === 'std.http.get') {
      const url = String(args[0] ?? '');
      if (env.provided.has('http.Call.Loopback') || env.provided.has('std.http.Loopback')) {
        const body =
          url in env.mockHttp
            ? env.mockHttp[url]
            : `{ "status": 200, "url": "${url}", "mode": "loopback" }`;
        env.events.push({
          id: env.events.length + 1,
          kind: 'http',
          op: 'GET',
          target: url,
          result: body,
          status: 'ok',
          provider: 'Loopback',
          scope: env.scopeName,
        });
        return body;
      }
      env.events.push({
        id: env.events.length + 1,
        kind: 'http',
        op: 'GET',
        target: url,
        result: 'HttpError (no provider)',
        status: 'error',
        provider: 'none',
        scope: env.scopeName,
      });
      throw new FailSignal(`HttpError: no HTTP provider for '${url}'`);
    }
    if (name === 'std.env.get') {
      const key = String(args[0] ?? '');
      const provider = env.provided.has('std.env.MemEnv') ? 'MemEnv' : 'Env';
      if (!(key in env.memEnv)) {
        env.events.push({
          id: env.events.length + 1,
          kind: 'env',
          op: 'get',
          target: key,
          result: 'EnvError (unset)',
          status: 'miss',
          provider,
          scope: env.scopeName,
        });
        throw new FailSignal(`EnvError: variable '${key}' is not set`);
      }
      env.events.push({
        id: env.events.length + 1,
        kind: 'env',
        op: 'get',
        target: key,
        result: JSON.stringify(env.memEnv[key]),
        status: 'ok',
        provider,
        scope: env.scopeName,
      });
      return env.memEnv[key];
    }
    if (name === 'std.env.set') {
      const key = String(args[0] ?? '');
      const val = String(args[1] ?? '');
      const provider = env.provided.has('std.env.MemEnv') ? 'MemEnv' : 'Env';
      env.memEnv[key] = val;
      env.events.push({
        id: env.events.length + 1,
        kind: 'env',
        op: 'set',
        target: key,
        result: JSON.stringify(val),
        status: 'ok',
        provider,
        scope: env.scopeName,
      });
      return null;
    }
    if (name === 'std.rand.Seeded.seed') {
      const seedVal = Math.abs(Math.floor(Number(args[0] ?? 1))) >>> 0;
      env.randState.seed = seedVal || 1;
      env.events.push({
        id: env.events.length + 1,
        kind: 'rand',
        op: 'Seeded.seed',
        target: 'rng',
        result: `seed=${env.randState.seed}`,
        status: 'ok',
        provider: 'Seeded',
        scope: env.scopeName,
      });
      return null;
    }
    if (name === 'std.rand.next') {
      const val = Number(nextRandUnit(env.randState).toFixed(4));
      env.events.push({
        id: env.events.length + 1,
        kind: 'rand',
        op: 'next',
        target: 'rng',
        result: String(val),
        status: 'ok',
        provider: env.provided.has('std.rand.Seeded') ? 'Seeded' : 'SystemRng',
        scope: env.scopeName,
      });
      return val;
    }
    if (name === 'std.rand.int') {
      const hasRange = args.length >= 2;
      const lo = hasRange ? Math.floor(Number(args[0] ?? 0)) : 0;
      const hi = hasRange ? Math.floor(Number(args[1] ?? 1)) : Math.max(1, Math.floor(Number(args[0] ?? 1)));
      const span = Math.max(1, hi - lo);
      const val = lo + Math.floor(nextRandUnit(env.randState) * span);
      env.events.push({
        id: env.events.length + 1,
        kind: 'rand',
        op: 'int',
        target: hasRange ? `${lo}..${hi}` : `0..${hi}`,
        result: String(val),
        status: 'ok',
        provider: env.provided.has('std.rand.Seeded') ? 'Seeded' : 'SystemRng',
        scope: env.scopeName,
      });
      return val;
    }
    if (name === 'len') {
      const target = args[0];
      if (typeof target === 'string' || Array.isArray(target)) return target.length;
      return 0;
    }

    // Method call on variable (e.g., text.trim(), text.split(","), items.join("-"), items.pop())
    const dotIdx = name.lastIndexOf('.');
    if (dotIdx !== -1) {
      const receiverName = name.slice(0, dotIdx);
      const methodName = name.slice(dotIdx + 1);
      const receiver = evalExpr(receiverName, env, fns);
      if (typeof receiver === 'string') {
        if (methodName === 'trim') return receiver.trim();
        if (methodName === 'to_upper') return receiver.toUpperCase();
        if (methodName === 'to_lower') return receiver.toLowerCase();
        if (methodName === 'len') return receiver.length;
        if (methodName === 'contains') return receiver.includes(String(args[0] ?? ''));
        if (methodName === 'starts_with') return receiver.startsWith(String(args[0] ?? ''));
        if (methodName === 'ends_with') return receiver.endsWith(String(args[0] ?? ''));
        if (methodName === 'split') return receiver.split(String(args[0] ?? ''));
        if (methodName === 'replace') {
          const from = String(args[0] ?? '');
          const to = String(args[1] ?? '');
          return from ? receiver.split(from).join(to) : receiver;
        }
      }
      if (Array.isArray(receiver)) {
        if (methodName === 'len') return receiver.length;
        if (methodName === 'contains') return receiver.some((v) => formatBVal(v) === formatBVal(args[0]));
        if (methodName === 'push') {
          receiver.push(args[0]);
          return null;
        }
        if (methodName === 'pop') {
          return receiver.length > 0 ? receiver.pop() ?? null : null;
        }
        if (methodName === 'join') {
          return receiver.map(formatBVal).join(String(args[0] ?? ','));
        }
      }
    }

    // User-defined function
    const fn = fns.get(name);
    if (fn) {
      if (env.depth > 32) throw new FailSignal('StackOverflow: recursion depth exceeded');
      const localEnv: RuntimeEnv = {
        vars: new Map(),
        parent: undefined,
        memFs: env.memFs,
        memEnv: env.memEnv,
        mockHttp: env.mockHttp,
        provided: env.provided,
        clockMs: env.clockMs,
        randState: env.randState,
        stdout: env.stdout,
        stderr: env.stderr,
        events: env.events,
        trace: env.trace,
        scopeName: `${fn.name}()`,
        depth: env.depth + 1,
      };
      fn.params.forEach((p, idx) => {
        localEnv.vars.set(p, args[idx] ?? null);
      });
      try {
        return execBlock(fn.body, localEnv, fns, fn.bodyStartLine);
      } catch (sig) {
        if (sig instanceof ReturnSignal) return sig.value;
        throw sig;
      }
    }
  }

  // Indexing (arr[0])
  const idxMatch = s.match(/^([A-Za-z_][A-Za-z0-9_]*)\[(.+)\]$/);
  if (idxMatch) {
    const arr = getVar(env, idxMatch[1]);
    const idx = Number(evalExpr(idxMatch[2], env, fns));
    if (Array.isArray(arr)) return arr[idx] ?? null;
    if (typeof arr === 'string') return arr[idx] ?? '';
  }

  // Field access (user.name)
  if (s.includes('.') && /^[A-Za-z_][A-Za-z0-9_.]*$/.test(s)) {
    const parts = s.split('.');
    let cur: BVal | undefined = getVar(env, parts[0]);
    for (let i = 1; i < parts.length; i++) {
      if (cur && typeof cur === 'object' && !Array.isArray(cur) && cur.__kind === 'struct') {
        cur = cur.fields[parts[i]];
      } else {
        cur = undefined;
      }
    }
    if (cur !== undefined) return cur;
  }

  // Variable lookup
  if (/^[A-Za-z_][A-Za-z0-9_]*$/.test(s)) {
    const val = getVar(env, s);
    if (val !== undefined) return val;
  }

  return null;
}

function evalMatchBlock(targetVal: BVal, blockLines: string[], env: RuntimeEnv, fns: Map<string, ParsedFn>): BVal {
  for (const raw of blockLines) {
    const line = stripCommentsAndStrings(raw) !== raw ? raw.trim() : raw.trim();
    if (!line || line.startsWith('//')) continue;
    const arrowIdx = line.indexOf('=>');
    if (arrowIdx === -1) continue;
    const pattern = line.slice(0, arrowIdx).trim();
    const rhs = line.slice(arrowIdx + 2).trim().replace(/,$/, '');

    if (pattern === '_') {
      return evalExpr(rhs, env, fns);
    }

    const enumPat = pattern.match(/^\.([A-Z][A-Za-z0-9_]*)(?:\(([a-z_][A-Za-z0-9_]*)\))?$/);
    if (enumPat && targetVal && typeof targetVal === 'object' && !Array.isArray(targetVal) && targetVal.__kind === 'enum') {
      if (targetVal.variant === enumPat[1]) {
        const armEnv: RuntimeEnv = { ...env, vars: new Map(env.vars), parent: env };
        if (enumPat[2] && targetVal.payload !== undefined) {
          armEnv.vars.set(enumPat[2], targetVal.payload as BVal);
        }
        return evalExpr(rhs, armEnv, fns);
      }
    } else if (formatBVal(targetVal) === pattern.replace(/^"|"$/g, '')) {
      return evalExpr(rhs, env, fns);
    }
  }
  return null;
}

function execBlock(lines: string[], env: RuntimeEnv, fns: Map<string, ParsedFn>, baseLine = 1): BVal {
  let lastVal: BVal = null;
  let i = 0;

  while (i < lines.length) {
    const raw = lines[i];
    const line = raw.trim();
    if (!line || line.startsWith('//')) {
      i++;
      continue;
    }

    // Record step-through execution trace frame (capped at 200 steps)
    if (env.trace.length < 200 && line !== '}') {
      env.trace.push({
        step: env.trace.length + 1,
        line: baseLine + i,
        code: line,
        scope: env.scopeName,
        depth: env.depth,
        provided: Array.from(env.provided),
        vars: snapshotVars(env),
        stdoutCount: env.stdout.length,
      });
    }

    // provide { ... } { ... }
    const provideMatch = line.match(/^provide\s*\{([^}]*)\}\s*\{$/);
    if (provideMatch) {
      const end = findBlockEndLine(lines, i);
      const nextProvided = new Set(env.provided);
      for (const p of parseList(provideMatch[1])) nextProvided.add(p);
      const scopedEnv: RuntimeEnv = {
        ...env,
        vars: new Map(),
        parent: env,
        provided: nextProvided,
      };
      lastVal = execBlock(lines.slice(i + 1, end), scopedEnv, fns, baseLine + i + 1);
      i = end + 1;
      continue;
    }

    // match expr { ... }
    const matchMatch = line.match(/^match\s+([^{]+)\s*\{$/);
    if (matchMatch) {
      const end = findBlockEndLine(lines, i);
      const targetVal = evalExpr(matchMatch[1], env, fns);
      lastVal = evalMatchBlock(targetVal, lines.slice(i + 1, end), env, fns);
      i = end + 1;
      continue;
    }

    // if cond { ... } else if cond2 { ... } else { ... }
    const ifMatch = line.match(/^if\s+([^{]+)\s*\{$/);
    if (ifMatch) {
      const branches: Array<{ condExpr: string | null; start: number; end: number }> = [];
      let branchStart = i;
      let branchEnd = findBlockEndLine(lines, branchStart);
      branches.push({ condExpr: ifMatch[1].trim(), start: branchStart, end: branchEnd });
      let nextIdx = branchEnd + 1;

      while (true) {
        const tailLine = (lines[branchEnd] || '').trim();
        const elseIfMatch = tailLine.match(/^\}\s*else\s+if\s+([^{]+)\s*\{$/);
        const elseMatch = /^\}\s*else\s*\{$/.test(tailLine);
        if (elseIfMatch) {
          branchStart = branchEnd;
          branchEnd = findBlockEndLine(lines, branchStart);
          branches.push({ condExpr: elseIfMatch[1].trim(), start: branchStart, end: branchEnd });
          nextIdx = branchEnd + 1;
        } else if (elseMatch) {
          branchStart = branchEnd;
          branchEnd = findBlockEndLine(lines, branchStart);
          branches.push({ condExpr: null, start: branchStart, end: branchEnd });
          nextIdx = branchEnd + 1;
          break;
        } else {
          break;
        }
      }

      for (const br of branches) {
        if (br.condExpr === null || Boolean(evalExpr(br.condExpr, env, fns))) {
          lastVal = execBlock(lines.slice(br.start + 1, br.end), env, fns, baseLine + br.start + 1);
          break;
        }
      }
      i = nextIdx;
      continue;
    }

    // for x in start..end { ... } or for x in list { ... }
    const forMatch = line.match(/^for\s+([a-z_][A-Za-z0-9_]*)\s+in\s+([^{]+)\s*\{$/);
    if (forMatch) {
      const end = findBlockEndLine(lines, i);
      const varName = forMatch[1];
      const iterExpr = forMatch[2].trim();
      const rangeMatch = iterExpr.match(/^(.+)\.\.(.+)$/);
      const body = lines.slice(i + 1, end);
      if (rangeMatch) {
        const lo = Number(evalExpr(rangeMatch[1], env, fns));
        const hi = Number(evalExpr(rangeMatch[2], env, fns));
        for (let k = lo; k < hi && k - lo < 200; k++) {
          env.vars.set(varName, k);
          lastVal = execBlock(body, env, fns, baseLine + i + 1);
        }
      } else {
        const arr = evalExpr(iterExpr, env, fns);
        if (Array.isArray(arr)) {
          for (const item of arr) {
            env.vars.set(varName, item);
            lastVal = execBlock(body, env, fns, baseLine + i + 1);
          }
        }
      }
      i = end + 1;
      continue;
    }

    // while cond { ... } (capped at 200 iterations for browser safety)
    const whileMatch = line.match(/^while\s+([^{]+)\s*\{$/);
    if (whileMatch) {
      const end = findBlockEndLine(lines, i);
      const condExpr = whileMatch[1].trim();
      const body = lines.slice(i + 1, end);
      let guard = 0;
      while (Boolean(evalExpr(condExpr, env, fns)) && guard < 200) {
        lastVal = execBlock(body, env, fns, baseLine + i + 1);
        guard++;
      }
      if (guard >= 200) {
        throw new FailSignal('LoopLimit: while loop exceeded 200 iterations');
      }
      i = end + 1;
      continue;
    }

    // let [mut] name [: Type] = expr
    const letMatch = line.match(/^(?:let\s+(?:mut\s+)?|const\s+)([a-z_][A-Za-z0-9_]*)(?:\s*:\s*[^=]+)?\s*=\s*(.+)$/);
    if (letMatch) {
      const val = evalExpr(letMatch[2].replace(/;$/, ''), env, fns);
      env.vars.set(letMatch[1], val);
      lastVal = null;
      i++;
      continue;
    }

    // Assignment x = expr or x += expr
    const compoundMatch = line.match(/^([a-z_][A-Za-z0-9_]*)\s*(\+=|-=|\*=)\s*(.+)$/);
    if (compoundMatch) {
      const cur = Number(getVar(env, compoundMatch[1]) ?? 0);
      const rhs = Number(evalExpr(compoundMatch[3].replace(/;$/, ''), env, fns));
      const next = compoundMatch[2] === '+=' ? cur + rhs : compoundMatch[2] === '-=' ? cur - rhs : cur * rhs;
      setExistingVar(env, compoundMatch[1], next);
      i++;
      continue;
    }

    const assignMatch = line.match(/^([a-z_][A-Za-z0-9_]*)\s*=\s*(.+)$/);
    if (assignMatch) {
      const val = evalExpr(assignMatch[2].replace(/;$/, ''), env, fns);
      setExistingVar(env, assignMatch[1], val);
      i++;
      continue;
    }

    // return expr
    const retMatch = line.match(/^return\b\s*(.*)$/);
    if (retMatch) {
      const val = retMatch[1] ? evalExpr(retMatch[1].replace(/;$/, ''), env, fns) : null;
      throw new ReturnSignal(val);
    }

    // assert cond [, "msg"]  OR  assert(cond)
    if (/^assert[\s(]/.test(line)) {
      let cleanAssert = line.slice('assert'.length).trim().replace(/;$/, '').trim();
      if (cleanAssert.startsWith('(') && cleanAssert.endsWith(')')) {
        let depth = 0;
        let wrapsAll = true;
        for (let ci = 0; ci < cleanAssert.length - 1; ci++) {
          if (cleanAssert[ci] === '(') depth++;
          else if (cleanAssert[ci] === ')') depth--;
          if (depth === 0) {
            wrapsAll = false;
            break;
          }
        }
        if (wrapsAll) cleanAssert = cleanAssert.slice(1, -1).trim();
      }
      const parts = splitTopLevel(cleanAssert, ',');
      const condExpr = parts[0];
      const msg = parts[1] ? formatBVal(evalExpr(parts[1], env, fns)) : `assertion failed: ${condExpr}`;
      const ok = Boolean(evalExpr(condExpr, env, fns));
      if (!ok) {
        throw new FailSignal(`AssertionError: ${msg}`);
      }
      i++;
      continue;
    }

    // Generic expression
    lastVal = evalExpr(line.replace(/;$/, ''), env, fns);
    i++;
  }

  return lastVal;
}

export function runBloodCode(
  source: string,
  mode: 'run' | 'check' | 'test',
  options?: RunOptions
): RunResult {
  const startPerf = typeof performance !== 'undefined' ? performance.now() : Date.now();
  const analysis = analyzeBlood(source);
  const errors = analysis.diagnostics.filter((d) => d.severity === 'error');
  const stdout: string[] = [];
  const stderr: string[] = [];
  const tests: TestResult[] = [];
  const events: RuntimeEvent[] = [];
  const trace: TraceFrame[] = [];
  const seededFs = options?.initialMemFs ? { ...options.initialMemFs } : {};
  const seededEnv = options?.initialMemEnv ? { ...options.initialMemEnv } : {};
  const initialSeed =
    typeof options?.initialRandSeed === 'number' && Number.isFinite(options.initialRandSeed)
      ? Math.abs(Math.floor(options.initialRandSeed)) >>> 0 || 1
      : 42;
  const mockHttp = options?.mockHttpResponses ? { ...options.mockHttpResponses } : {};
  const memFs: Record<string, string> = { ...seededFs };
  const memEnv: Record<string, string> = { ...seededEnv };

  if (mode === 'check') {
    const durationMs = Math.max(0.2, Number(((typeof performance !== 'undefined' ? performance.now() : Date.now()) - startPerf).toFixed(2)));
    return {
      ok: errors.length === 0,
      mode,
      stdout:
        errors.length === 0
          ? [`blood check: ok (${analysis.functions.length} fn, ${analysis.enums.length} enum, ${analysis.tests.length} test) in ${durationMs}ms`]
          : [],
      stderr: errors.map((e) => `error[${e.code}]: ${e.message} (line ${e.line}:${e.col})`),
      exitCode: errors.length === 0 ? 0 : 1,
      durationMs,
      diagnostics: analysis.diagnostics,
      tests: [],
      memFsSnapshot: memFs,
      memEnvSnapshot: memEnv,
      events,
      trace,
    };
  }

  if (errors.length > 0) {
    const durationMs = Math.max(0.2, Number(((typeof performance !== 'undefined' ? performance.now() : Date.now()) - startPerf).toFixed(2)));
    return {
      ok: false,
      mode,
      stdout: [],
      stderr: [
        `aborting due to ${errors.length} error${errors.length === 1 ? '' : 's'}`,
        ...errors.map((e) => `error[${e.code}] line ${e.line}:${e.col} — ${e.message}`),
      ],
      exitCode: 1,
      durationMs,
      diagnostics: analysis.diagnostics,
      tests: [],
      memFsSnapshot: memFs,
      memEnvSnapshot: memEnv,
      events,
      trace,
    };
  }

  // Parse top-level functions & test blocks
  const lines = source.split('\n');
  const fns = new Map<string, ParsedFn>();
  const testBlocks: Array<{ name: string; body: string[]; bodyStartLine: number; provided: string[] }> = [];

  for (let i = 0; i < lines.length; i++) {
    const clean = stripCommentsAndStrings(lines[i]);
    const fnMatch = clean.match(
      /^\s*(?:pub\s+)?fn\s+([a-z_][A-Za-z0-9_]*)\s*\(([^)]*)\)(?:\s*->\s*([A-Za-z0-9_<>,.\s\[\]]+?))?(?:\s+needs\s*\{([^}]*)\})?(?:\s+fails\s*\{([^}]*)\})?\s*\{/
    );
    if (fnMatch) {
      const end = findBlockEndLine(lines, i);
      const paramNames = (fnMatch[2] || '')
        .split(',')
        .map((p) => p.trim().split(':')[0].trim())
        .filter(Boolean);
      fns.set(fnMatch[1], {
        name: fnMatch[1],
        params: paramNames,
        body: lines.slice(i + 1, end),
        bodyStartLine: i + 2,
        needs: parseList(fnMatch[4]),
        fails: parseList(fnMatch[5]),
      });
      i = end;
      continue;
    }

    const testMatch = lines[i].match(/^\s*test\s+"([^"]+)"\s*\{/);
    if (testMatch) {
      const end = findBlockEndLine(lines, i);
      const body = lines.slice(i + 1, end);
      const provided: string[] = [];
      for (const b of body) {
        const pm = stripCommentsAndStrings(b).match(/\bprovide\s*\{([^}]*)\}/);
        if (pm) provided.push(...parseList(pm[1]));
      }
      testBlocks.push({ name: testMatch[1], body, bodyStartLine: i + 2, provided });
      i = end;
    }
  }

  const rootEnv: RuntimeEnv = {
    vars: new Map(),
    memFs,
    memEnv,
    mockHttp,
    provided: new Set(),
    clockMs: 1735390000000,
    randState: { seed: initialSeed },
    stdout,
    stderr,
    events,
    trace,
    scopeName: 'main()',
    depth: 0,
  };

  let exitCode = 0;

  if (mode === 'run') {
    const mainFn = fns.get('main');
    if (mainFn) {
      try {
        const res = execBlock(mainFn.body, rootEnv, fns, mainFn.bodyStartLine);
        if (typeof res === 'number' && Number.isInteger(res)) exitCode = res;
      } catch (sig) {
        if (sig instanceof ReturnSignal) {
          if (typeof sig.value === 'number') exitCode = sig.value;
        } else if (sig instanceof FailSignal) {
          stderr.push(`runtime error: ${sig.error}`);
          exitCode = 1;
        }
      }
    } else if (testBlocks.length > 0) {
      stdout.push(`no fn main() found — running ${testBlocks.length} test block${testBlocks.length === 1 ? '' : 's'}...`);
    } else {
      stdout.push('compiled cleanly (no fn main() or test blocks to execute)');
    }
  }

  // Run tests in test mode, or if no main() existed in run mode
  if (mode === 'test' || (!fns.has('main') && testBlocks.length > 0)) {
    for (const tb of testBlocks) {
      const tStart = typeof performance !== 'undefined' ? performance.now() : Date.now();
      const tEnv: RuntimeEnv = {
        vars: new Map(),
        memFs: { ...seededFs },
        memEnv: { ...seededEnv },
        mockHttp,
        provided: new Set(),
        clockMs: 1735390000000,
        randState: { seed: initialSeed },
        stdout,
        stderr,
        events,
        trace,
        scopeName: `test "${tb.name}"`,
        depth: 0,
      };
      try {
        execBlock(tb.body, tEnv, fns, tb.bodyStartLine);
        Object.assign(memFs, tEnv.memFs);
        Object.assign(memEnv, tEnv.memEnv);
        const dur = Math.max(0.1, Number(((typeof performance !== 'undefined' ? performance.now() : Date.now()) - tStart).toFixed(2)));
        tests.push({ name: tb.name, passed: true, durationMs: dur, provided: tb.provided });
      } catch (sig) {
        const dur = Math.max(0.1, Number(((typeof performance !== 'undefined' ? performance.now() : Date.now()) - tStart).toFixed(2)));
        const errMsg = sig instanceof FailSignal ? sig.error : String(sig);
        tests.push({ name: tb.name, passed: false, durationMs: dur, error: errMsg, provided: tb.provided });
        exitCode = 1;
      }
    }
  }

  const durationMs = Math.max(0.2, Number(((typeof performance !== 'undefined' ? performance.now() : Date.now()) - startPerf).toFixed(2)));
  return {
    ok: exitCode === 0,
    mode,
    stdout,
    stderr,
    exitCode,
    durationMs,
    diagnostics: analysis.diagnostics,
    tests,
    memFsSnapshot: memFs,
    memEnvSnapshot: memEnv,
    events,
    trace,
  };
}
