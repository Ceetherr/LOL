import { BLOOD_VERSION } from './bloodMeta';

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
  'namespace', 'pub', 'priv', 'fn', 'let', 'struct', 'enum', 'match', 'if', 'else',
  'for', 'in', 'while', 'return', 'test', 'assert', 'verify', 'service',
  'layer', 'const', 'type', 'break', 'continue', 'mod',
  'trait', 'impl', 'loop', 'where', 'fail', 'try', 'catch',
  'is', 'as', 'defer', 'errdefer', 'linear', 'move', 'mut', 'self', 'dbg',
]);

const EFFECT_KEYWORDS = new Set([
  'needs', 'fails', 'provide', 'effect', 'handler', 'deep', 'shallow',
  'perform', 'resume', 'with', 'handle', 'op',
]);

const BOOLEANS = new Set(['true', 'false']);

const PRIMITIVE_TYPES = new Set([
  'i8', 'i16', 'i32', 'i64', 'i128', 'isize',
  'u8', 'u16', 'u32', 'u64', 'u128', 'usize',
  'f32', 'f64', 'bool', 'char', 'str', 'String', 'Bytes',
  'Option', 'Result', 'Vec', 'Map', 'Set', 'Unit', 'Self',
  'Malformed', 'NotFound',
]);

const CAPABILITY_PROVIDERS: Record<string, string[]> = {
  'std.sys.Stdio': ['std.sys.Stdio', 'std.sys.Stdio.Null'],
  'std.sys.Fs': ['std.sys.Fs', 'std.sys.MemFs', 'MemFs', 'std.r#test.TempDir'],
  'std.sys.Clock': ['std.sys.Clock', 'std.sys.Clock.Fixed', 'std.tasks.SimClock'],
  'std.Log': ['std.Log', 'std.Log.Sim'],
};

// Map capability call patterns to the required `needs` entry (Blood v0.0.30 reference)
const CAPABILITY_CALLS: Array<{ regex: RegExp; cap: string; providerHint: string; label: string }> = [
  {
    regex: /\bstd\.sys\.Stdio\.write_out\b/,
    cap: 'std.sys.Stdio',
    providerHint: 'std.sys.Stdio',
    label: 'Standard I/O service',
  },
  {
    regex: /\bstd\.sys\.Fs\.(?:read_text|write_text|read|write|exists)\b|\bstd\.sys\.write_text\b/,
    cap: 'std.sys.Fs',
    providerHint: 'std.sys.MemFs',
    label: 'Filesystem service',
  },
];

// Built-in fallible functions (Blood v0.0.30 uses std.sys.IoError for Stdio/Fs)
const FALLIBLE_CALLS: Array<{ regex: RegExp; errorType: string; name: string }> = [
  { regex: /\bstd\.sys\.Stdio\.write_out\b/, errorType: 'std.sys.IoError', name: 'write_out' },
  { regex: /\bstd\.sys\.Fs\.(?:read_text|write_text|read|write)\b|\bstd\.sys\.write_text\b/, errorType: 'std.sys.IoError', name: 'Fs' },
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
    // `needs { std.sys.Fs } fails { std.sys.IoError } {` or `provide { MemFs } {`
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
    // Refuse block comments /* ... */ (not supported in Blood)
    const cleanComment = stripCommentsAndStrings(raw);
    const blockCommentIdx = cleanComment.indexOf('/*');
    if (blockCommentIdx !== -1) {
      addDiag({
        code: 'syntax_error',
        severity: 'error',
        line: i + 1,
        col: blockCommentIdx + 1,
        endCol: blockCommentIdx + 3,
        message: `Block comments /* ... */ are refused in Blood ${BLOOD_VERSION}`,
        hint: 'Use // for line comments or /// for doc comments.',
        docId: 'syntax',
      });
    }

    // Real Blood mistake checks (line-level)
    const printlnMatch = cleanComment.match(/\b(println|print)\s*\(/);
    if (printlnMatch) {
      const col = (printlnMatch.index ?? 0) + 1;
      addDiag({
        code: 'unbound_name',
        severity: 'error',
        line: i + 1,
        col,
        endCol: col + printlnMatch[1].length,
        message: `unbound_name: ${printlnMatch[1]}`,
        hint: `Blood ${BLOOD_VERSION} has no println. Use std.sys.Stdio.write_out("...\\n")? with needs { std.sys.Stdio } fails { std.sys.IoError }.`,
        docId: 'basics',
        quickFix: {
          label: 'Use std.sys.Stdio.write_out',
          apply: (src) => {
            const ls = src.split('\n');
            ls[i] = ls[i].replace(/\b(?:println|print)\s*\((.*)\)/, 'std.sys.Stdio.write_out($1)?');
            return ls.join('\n');
          },
        },
      });
    }

    const letMutMatch = cleanComment.match(/\blet\s+mut\b/);
    if (letMutMatch) {
      const col = (letMutMatch.index ?? 0) + 1;
      addDiag({
        code: 'old_syntax',
        severity: 'error',
        line: i + 1,
        col,
        endCol: col + letMutMatch[0].length,
        message: `old_syntax: \`let mut\` is rejected in Blood ${BLOOD_VERSION}`,
        hint: 'Local `let` bindings are mutable by default; `mut` and `move` belong at call sites (`f(mut x)`, `f(move x)`). Remove `mut`.',
        docId: 'syntax',
        quickFix: {
          label: 'Remove mut keyword',
          apply: (src) => {
            const ls = src.split('\n');
            ls[i] = ls[i].replace(/\blet\s+mut\s+/, 'let ');
            return ls.join('\n');
          },
        },
      });
    }

    const fakeClockMatch = cleanComment.match(/\bstd\.clock\.Fake\b/);
    if (fakeClockMatch) {
      const col = (fakeClockMatch.index ?? 0) + 1;
      addDiag({
        code: 'unbound_name',
        severity: 'error',
        line: i + 1,
        col,
        endCol: col + fakeClockMatch[0].length,
        message: 'unbound_name: std.clock.Fake',
        hint: `Use real Blood ${BLOOD_VERSION} clock layers: \`std.sys.Clock.Fixed\` or \`std.tasks.SimClock\`.`,
        docId: 'services',
      });
    }

    const fakeErrMatch = cleanComment.match(/\b(FsError|ParseError|EnvError|HttpError)\b/);
    if (fakeErrMatch) {
      const col = (fakeErrMatch.index ?? 0) + 1;
      addDiag({
        code: 'unbound_name',
        severity: 'error',
        line: i + 1,
        col,
        endCol: col + fakeErrMatch[1].length,
        message: `unbound_name: ${fakeErrMatch[1]}`,
        hint: `Not a real Blood ${BLOOD_VERSION} error type. Use \`std.sys.IoError\`, \`Malformed\`, \`NotFound\`, \`std.Overflow\`, or \`std.Nonzero\`.`,
        docId: 'errors',
      });
    }

    const toLowerMatch = cleanComment.match(/\.to_lower\s*\(/);
    if (toLowerMatch) {
      const col = (toLowerMatch.index ?? 0) + 1;
      addDiag({
        code: 'unbound_name',
        severity: 'error',
        line: i + 1,
        col,
        endCol: col + 9,
        message: `str has no .to_lower() method in Blood ${BLOOD_VERSION}`,
        hint: 'Use `std.text` helpers (check `blood map --sig \'std.text.*\'` locally).',
        docId: 'syntax',
      });
    }

    const bareOptionMatch = cleanComment.match(/(?<![.\w])(Some\s*\(|None\b|Ok\s*\(|Err\s*\()/);
    if (bareOptionMatch && !/\benum\s+(?:Option|Result)\b/.test(cleanComment)) {
      const col = (bareOptionMatch.index ?? 0) + 1;
      const word = bareOptionMatch[1].replace(/\s*\($/, '');
      addDiag({
        code: 'unbound_name',
        severity: 'error',
        line: i + 1,
        col,
        endCol: col + word.length,
        message: `unbound_name: ${word}`,
        hint: `Prefix Option/Result variants with a dot in expressions: .${word === 'None' ? 'None' : `${word}(v)`}.`,
        docId: 'data',
      });
    }

    const fakeApiMatch = cleanComment.match(/\b(std\.http\.get|std\.env\.get|http\.Call\.Loopback|std\.env\.MemEnv|std\.rand\.Seeded|std\.clock\.now_ms)\b/);
    if (fakeApiMatch) {
      const col = (fakeApiMatch.index ?? 0) + 1;
      addDiag({
        code: 'unsupported',
        severity: 'error',
        line: i + 1,
        col,
        endCol: col + fakeApiMatch[1].length,
        message: `unsupported: \`${fakeApiMatch[1]}\` does not exist in Blood ${BLOOD_VERSION}`,
        hint: `Use real Blood ${BLOOD_VERSION} APIs: std.sys.Stdio, std.sys.Fs, std.sys.MemFs, std.r#test.TempDir, std.sys.Clock.Fixed, std.tasks.SimClock, std.Log.Sim, pkg/http.`,
        docId: 'errors',
      });
    }

    // Honest unsupported check for REAL Blood v0.0.30 features the browser simulator cannot execute accurately
    const unsupMatch = cleanComment.match(
      /\b(std\.r#test\.TempDir|std\.tasks\.SimClock|std\.sys\.Clock\.Fixed|std\.Log\.Sim|std\.sys\.Fs\.(?:read|write)\b|pkg\/http|pkg\/verify|verify\.ReachTracker|trait\s+[A-Z]|impl\s+[A-Z]|linear\s+(?:fn|struct|enum|type)|Bytes\.from|fork\s*\{|race\s*\{|spawn\s*\{)|^\s*(?:pub\s+|priv\s+)?(service|layer)\s+[A-Z]|(\b(?:extern\s+"|r#"))/
    );
    if (unsupMatch) {
      const matchedText = unsupMatch[1] || unsupMatch[2] || unsupMatch[3];
      const col = (unsupMatch.index ?? 0) + 1;
      addDiag({
        code: 'unsupported',
        severity: 'error',
        line: i + 1,
        col,
        endCol: col + matchedText.length,
        message: `Real Blood only (unsupported in browser simulator): \`${matchedText}\``,
        hint: `This page is an educational simulator, not the real Blood ${BLOOD_VERSION} compiler. Run this snippet locally with \`blood check\` / \`blood test\` / \`blood run\`.`,
        docId: 'errors',
      });
    }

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
              code: 'syntax_error',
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
        code: 'syntax_error',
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
      code: 'syntax_error',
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

    // Enum (variants declared WITHOUT leading dots; reject leading dots inside enum decl)
    const enumMatch = clean.match(/^\s*(?:pub\s+|priv\s+)?enum\s+([A-Z][A-Za-z0-9_]*)(?:<[^>]*>)?\s*\{/);
    if (enumMatch) {
      const end = findBlockEndLine(lines, i);
      const variants: string[] = [];
      for (let k = i; k <= end; k++) {
        const bodyLine = stripCommentsAndStrings(lines[k]);
        const slice = k === i ? bodyLine.slice(bodyLine.indexOf('{') + 1) : k === end ? bodyLine.slice(0, bodyLine.indexOf('}')) : bodyLine;
        const dotMatches = slice.matchAll(/\.([A-Z][A-Za-z0-9_]*)/g);
        for (const dm of dotMatches) {
          addDiag({
            code: 'syntax_error',
            severity: 'error',
            line: k + 1,
            col: (dm.index ?? 0) + 1,
            endCol: (dm.index ?? 0) + dm[0].length + 1,
            message: `Enum variant '${dm[1]}' must be declared without a leading dot`,
            hint: `Write \`${dm[1]}\` inside \`enum ${enumMatch[1]}\`, and use \`.${dm[1]}\` only in expressions and match arms.`,
            docId: 'data',
          });
          if (!variants.includes(dm[1])) variants.push(dm[1]);
        }
        const bareMatches = slice.matchAll(/(?:^|[,\s])([A-Z][A-Za-z0-9_]*)(?=\s*(?:\(|,|$|\n|\}))/g);
        for (const vm of bareMatches) {
          if (vm[1] !== enumMatch[1] && !variants.includes(vm[1])) variants.push(vm[1]);
        }
      }
      enums.push({ name: enumMatch[1], line: i + 1, variants });
    }

    // Struct
    const structMatch = clean.match(/^\s*(?:pub\s+|priv\s+)?struct\s+([A-Z][A-Za-z0-9_]*)(?:<[^>]*>)?\s*\{/);
    if (structMatch) {
      const end = findBlockEndLine(lines, i);
      const fields: string[] = [];
      for (let k = i + 1; k < end; k++) {
        const fMatch = stripCommentsAndStrings(lines[k]).match(/^\s*(?:pub\s+|priv\s+)?([a-z_][A-Za-z0-9_]*)\s*:\s*([^,\n}]+)/);
        if (fMatch) fields.push(`${fMatch[1]}: ${fMatch[2].trim()}`);
      }
      structs.push({ name: structMatch[1], line: i + 1, fields });
    }

    // Service
    const serviceMatch = clean.match(/^\s*(?:pub\s+|priv\s+)?(?:service|effect)\s+([A-Z][A-Za-z0-9_]*)\b/);
    if (serviceMatch) {
      services.push({ name: serviceMatch[1], line: i + 1 });
    }

    // Function or Method (`fn Type.method(...)` / `pub fn name<T>(...)`)
    const fnMatch = clean.match(
      /^\s*(pub\s+|priv\s+)?fn\s+((?:[A-Z][A-Za-z0-9_]*\.)?[a-z_][A-Za-z0-9_]*)(?:<[^>]*>)?\s*\(([^)]*)\)(?:\s*->\s*([A-Za-z0-9_<>,.\s\[\]()]+?))?(?:\s+needs\s*\{([^}]*)\})?(?:\s+fails\s*\{([^}]*)\})?(?:\s*\/\s*\{([^}]*)\})?\s*\{/
    );
    if (fnMatch) {
      const isPub = Boolean(fnMatch[1]?.trim() === 'pub');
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

        // type_mismatch basic literal mismatch check
        const rawRhs = rawLine.slice(rawLine.indexOf('=') + 1).trim();
        if (/^(i8|i16|i32|i64|u8|u16|u32|u64|f32|f64)$/.test(declaredType) && rawRhs.startsWith('"')) {
          const col = rawLine.indexOf('"') + 1;
          addDiag({
            code: 'type_mismatch',
            severity: 'error',
            line: k + 1,
            col,
            endCol: rawLine.length + 1,
            message: `type_mismatch: expected '${declaredType}', found 'str'`,
            hint: `Pass a numeric literal or change '${varName}' to type 'str'.`,
            docId: 'errors',
          });
        } else if ((declaredType === 'str' || declaredType === 'String') && /^-?\d+(?:\.\d+)?$/.test(rhs)) {
          const col = rawLine.indexOf(rhs) + 1;
          addDiag({
            code: 'type_mismatch',
            severity: 'error',
            line: k + 1,
            col,
            endCol: col + rhs.length,
            message: `type_mismatch: expected '${declaredType}', found integer literal`,
            hint: `Wrap the value in double quotes ("${rhs}") or change type annotation.`,
            docId: 'errors',
          });
        }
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
                code: 'service_wiring',
                severity: 'error',
                line: k + 1,
                col,
                endCol: col + m[0].length,
                message: `this call needs \`${rule.cap}\``,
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
                    } else if (/\bfails\s*\{/.test(sig)) {
                      ls[fnLineIdx] = sig.replace(/\bfails\s*\{/, `needs { ${rule.cap} } fails {`);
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
              code: 'service_wiring',
              severity: 'error',
              line: k + 1,
              col,
              endCol: col + m[0].length,
              message: `unhandled failure \`${fc.errorType}\` from ${fc.name}`,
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
              code: 'service_wiring',
              severity: 'error',
              line: k + 1,
              col,
              endCol: col + calleeName.length,
              message: `this call to '${calleeName}' needs \`${req}\``,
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
                  } else if (/\bfails\s*\{/.test(sig)) {
                    ls[fnLineIdx] = sig.replace(/\bfails\s*\{/, `needs { ${req} } fails {`);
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
            code: 'service_wiring',
            severity: 'error',
            line: k + 1,
            col,
            endCol: col + calleeName.length,
            message: `call to '${calleeName}' may fail with { ${callee.fails.join(', ')} }`,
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
                code: 'match_exhaustive',
                severity: 'error',
                line: k + 1,
                col,
                endCol: col + matchStmt[0].length,
                message: `Non-exhaustive match on '${enumSym.name}': missing ${missing.map((v) => `.${v}`).join(', ')}`,
                hint: `Handle ${missing.map((v) => `.${v}`).join(', ')} or add a '_ =>' arm.`,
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

    // Unused mut variable list is intentionally empty (let mut is already rejected with old_syntax)
    void mutVars;

    // Basic return type literal mismatch on last expression
    if (sym.returnType && sym.returnType !== 'Unit') {
      for (let k = end - 1; k > start; k--) {
        const trimmed = lines[k].trim();
        if (!trimmed || trimmed.startsWith('//')) continue;
        const cleanTrim = stripCommentsAndStrings(trimmed);
        if (/^(i8|i16|i32|i64|u8|u16|u32|u64)$/.test(sym.returnType) && /^"[^"]*"$/.test(trimmed)) {
          addDiag({
            code: 'type_mismatch',
            severity: 'error',
            line: k + 1,
            col: lines[k].indexOf('"') + 1,
            endCol: lines[k].length + 1,
            message: `type_mismatch in '${sym.name}': expected '${sym.returnType}', found 'str'`,
            hint: `Return a numeric value or update '${sym.name}' signature to '-> str'.`,
            docId: 'errors',
          });
        } else if ((sym.returnType === 'str' || sym.returnType === 'String') && /^\d+$/.test(cleanTrim)) {
          addDiag({
            code: 'type_mismatch',
            severity: 'error',
            line: k + 1,
            col: lines[k].indexOf(cleanTrim) + 1,
            endCol: lines[k].indexOf(cleanTrim) + cleanTrim.length + 1,
            message: `type_mismatch in '${sym.name}': expected '${sym.returnType}', found integer`,
            hint: `Wrap the return value in quotes or update '${sym.name}' to return 'u64'.`,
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
                : req === 'std.sys.Clock'
                  ? 'std.sys.Clock.Fixed'
                  : req;
            const col = (cm.index ?? 0) + 1;
            addDiag({
              code: 'service_wiring',
              severity: 'error',
              line: k + 1,
              col,
              endCol: col + cm[1].length,
              message: `this call needs \`${req}\` (not provided in test "${sym.name}")`,
              hint: `Wrap the call in \`provide { ${suggestedProvider} } { ... }\` to test without real I/O.`,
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
  | { __kind: 'tuple'; items: BVal[] }
  | { __kind: 'map'; entries: Array<[string, BVal]> }
  | { __kind: 'set'; items: BVal[] }
  | { __kind: 'err'; error: string };

interface RuntimeEnv {
  vars: Map<string, BVal>;
  movedVars: Set<string>;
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

function cloneBVal(v: BVal): BVal {
  if (v === null || typeof v !== 'object') return v;
  if (Array.isArray(v)) return v.map(cloneBVal);
  if (v.__kind === 'tuple') return { __kind: 'tuple', items: v.items.map(cloneBVal) };
  if (v.__kind === 'map') return { __kind: 'map', entries: v.entries.map(([k, val]) => [k, cloneBVal(val)]) };
  if (v.__kind === 'set') return { __kind: 'set', items: v.items.map(cloneBVal) };
  if (v.__kind === 'struct') {
    const fields: Record<string, BVal> = {};
    for (const [k, val] of Object.entries(v.fields)) fields[k] = cloneBVal(val);
    return { __kind: 'struct', type: v.type, fields };
  }
  if (v.__kind === 'enum') {
    return {
      __kind: 'enum',
      variant: v.variant,
      payload: v.payload !== undefined ? cloneBVal(v.payload as BVal) : undefined,
    };
  }
  return { ...v };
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

class BreakSignal {
  constructor(public value: BVal = null, public label?: string) {}
}

class ContinueSignal {
  constructor(public args: BVal[] | null = null, public label?: string) {}
}

class FailSignal {
  constructor(public error: string, public payload?: BVal) {}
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
  if (v.__kind === 'tuple') return `(${v.items.map(formatBVal).join(', ')})`;
  if (v.__kind === 'map') {
    return `{${v.entries.map(([k, val]) => `${k}: ${formatBVal(val)}`).join(', ')}}`;
  }
  if (v.__kind === 'set') return `{${v.items.map(formatBVal).join(', ')}}`;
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

function isVarMoved(env: RuntimeEnv, name: string): boolean {
  let cur: RuntimeEnv | undefined = env;
  while (cur) {
    if (cur.movedVars.has(name)) return true;
    if (cur.vars.has(name)) return false;
    cur = cur.parent;
  }
  return false;
}

function markVarMoved(env: RuntimeEnv, name: string): void {
  let cur: RuntimeEnv | undefined = env;
  while (cur) {
    if (cur.vars.has(name)) {
      cur.movedVars.add(name);
      return;
    }
    cur = cur.parent;
  }
}

function isCopyVal(v: BVal | undefined): boolean {
  if (v === null || v === undefined) return true;
  if (typeof v === 'number' || typeof v === 'boolean') return true;
  return false;
}

function matchPattern(
  pattern: string,
  targetVal: BVal,
  env: RuntimeEnv,
  fns: Map<string, ParsedFn>,
  guardExpr?: string
): { matched: boolean; bindings: Map<string, BVal> } {
  const bindings = new Map<string, BVal>();
  const pat = pattern.trim();

  // OR-patterns: .A | .B
  const orAlts = splitTopLevel(pat, '|');
  if (orAlts.length > 1) {
    for (const alt of orAlts) {
      const res = matchPattern(alt, targetVal, env, fns, guardExpr);
      if (res.matched) return res;
    }
    return { matched: false, bindings };
  }

  let matched = false;
  if (pat === '_') {
    matched = true;
  } else {
    const enumPat = pat.match(/^\.([A-Z][A-Za-z0-9_]*)(?:\(([^)]*)\))?$/);
    const structPat = pat.match(/^([A-Z][A-Za-z0-9_]*)\s*\{([^}]*)\}$/);
    const numRange = pat.match(/^(-?\d+)\.\.(=?)(-?\d+)$/);

    if (enumPat && targetVal && typeof targetVal === 'object' && !Array.isArray(targetVal) && targetVal.__kind === 'enum') {
      if (targetVal.variant === enumPat[1]) {
        matched = true;
        if (enumPat[2] !== undefined) {
          const inner = enumPat[2].trim();
          if (inner && inner !== '_' && inner !== '..' && targetVal.payload !== undefined) {
            bindings.set(inner, targetVal.payload as BVal);
          }
        }
      }
    } else if (structPat) {
      const typeName = structPat[1];
      if (
        (targetVal && typeof targetVal === 'object' && !Array.isArray(targetVal) && targetVal.__kind === 'struct' && targetVal.type === typeName) ||
        (targetVal && typeof targetVal === 'object' && !Array.isArray(targetVal) && targetVal.__kind === 'err' && targetVal.error.startsWith(typeName))
      ) {
        matched = true;
        const fieldsSpec = structPat[2].trim();
        if (fieldsSpec && fieldsSpec !== '..' && targetVal.__kind === 'struct') {
          for (const part of splitTopLevel(fieldsSpec, ',')) {
            const p = part.trim();
            if (!p || p === '..') continue;
            const kv = p.match(/^([a-z_][A-Za-z0-9_]*)\s*:\s*(.+)$/);
            if (kv && kv[1] in targetVal.fields) {
              bindings.set(kv[2].trim(), targetVal.fields[kv[1]]);
            } else if (/^[a-z_][A-Za-z0-9_]*$/.test(p) && p in targetVal.fields) {
              bindings.set(p, targetVal.fields[p]);
            }
          }
        }
      }
    } else if (numRange && typeof targetVal === 'number') {
      const lo = Number(numRange[1]);
      const hi = Number(numRange[3]);
      matched = numRange[2] === '=' ? targetVal >= lo && targetVal <= hi : targetVal >= lo && targetVal < hi;
    } else if (/^"[^"]*"$/.test(pat)) {
      matched = typeof targetVal === 'string' && targetVal === pat.slice(1, -1);
    } else if (pat === 'true' || pat === 'false') {
      matched = targetVal === (pat === 'true');
    } else if (/^-?\d+(?:\.\d+)?$/.test(pat)) {
      matched = typeof targetVal === 'number' && targetVal === Number(pat);
    } else if (/^[a-z_][A-Za-z0-9_]*$/.test(pat)) {
      matched = true;
      bindings.set(pat, targetVal);
    } else {
      matched = formatBVal(targetVal) === pat.replace(/^"|"$/g, '');
    }
  }

  if (matched && guardExpr) {
    const guardEnv: RuntimeEnv = {
      ...env,
      vars: new Map([...env.vars, ...bindings]),
      movedVars: new Set(),
      parent: env,
    };
    matched = Boolean(evalExpr(guardExpr, guardEnv, fns));
  }

  return { matched, bindings };
}

function invokeParsedFn(fn: ParsedFn, args: BVal[], env: RuntimeEnv, fns: Map<string, ParsedFn>): BVal {
  if (env.depth > 32) throw new FailSignal('StackOverflow: recursion depth exceeded');
  const localEnv: RuntimeEnv = {
    vars: new Map(),
    movedVars: new Set(),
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

function parseInlineIfExpr(s: string): { cond: string; thenExpr: string; elseExpr: string } | null {
  if (!/^if\s+/.test(s)) return null;
  let inStr: string | null = null;
  let escaped = false;
  let parenDepth = 0;
  let braceDepth = 0;
  let thenOpen = -1;
  let thenClose = -1;
  let elseOpen = -1;
  let elseClose = -1;

  for (let i = 0; i < s.length; i++) {
    const ch = s[i];
    if (inStr) {
      if (escaped) {
        escaped = false;
      } else if (ch === '\\') {
        escaped = true;
      } else if (ch === inStr) {
        inStr = null;
      }
      continue;
    }
    if (ch === '"' || ch === "'") {
      inStr = ch;
      continue;
    }
    if (ch === '(') parenDepth++;
    else if (ch === ')' && parenDepth > 0) parenDepth--;
    else if (ch === '{' && parenDepth === 0) {
      if (thenOpen === -1) {
        thenOpen = i;
        braceDepth = 1;
      } else if (thenClose === -1) {
        braceDepth++;
      } else if (elseOpen === -1) {
        elseOpen = i;
        braceDepth = 1;
      } else {
        braceDepth++;
      }
    } else if (ch === '}' && parenDepth === 0 && braceDepth > 0) {
      braceDepth--;
      if (braceDepth === 0) {
        if (thenClose === -1) thenClose = i;
        else if (elseClose === -1) {
          elseClose = i;
          break;
        }
      }
    }
  }

  if (thenOpen === -1 || thenClose === -1 || elseOpen === -1 || elseClose === -1) return null;
  if (elseClose !== s.length - 1) return null;
  const between = s.slice(thenClose + 1, elseOpen).trim();
  if (between !== 'else') return null;

  const cond = s.slice(2, thenOpen).trim();
  const thenExpr = s.slice(thenOpen + 1, thenClose).trim();
  const elseExpr = s.slice(elseOpen + 1, elseClose).trim();
  if (!cond) return null;
  return { cond, thenExpr, elseExpr };
}

function evalExpr(raw: string, env: RuntimeEnv, fns: Map<string, ParsedFn>): BVal {
  const s = raw.trim();
  if (!s) return null;

  // Inline if / else expression with balanced braces: `if cond { a } else { b }`
  // Must run before `??`, `?`, logical, and comparison operators so conditions
  // like `if n > 100 { fail TooBig { n } } else { n }` aren't split at `>`.
  const inlineIf = parseInlineIfExpr(s);
  if (inlineIf) {
    const condStr = inlineIf.cond;
    const isCheck = condStr.match(/^(.+?)\s+is\s+(\.[A-Z][A-Za-z0-9_]*(?:\([^)]*\))?)$/);
    if (isCheck) {
      const target = evalExpr(isCheck[1], env, fns);
      const mp = matchPattern(isCheck[2], target, env, fns);
      if (mp.matched) {
        const subEnv: RuntimeEnv = { ...env, vars: new Map(mp.bindings), movedVars: new Set(), parent: env };
        return evalExpr(inlineIf.thenExpr, subEnv, fns);
      }
      return evalExpr(inlineIf.elseExpr, env, fns);
    }
    return Boolean(evalExpr(condStr, env, fns))
      ? evalExpr(inlineIf.thenExpr, env, fns)
      : evalExpr(inlineIf.elseExpr, env, fns);
  }

  // Inline `try { ... } catch { ... }` expression
  const inlineTry = s.match(/^try\s*\{([\s\S]*)\}\s*catch\s*\{([\s\S]*)\}$/);
  if (inlineTry) {
    try {
      const tryLines = inlineTry[1]
        .split(/\r?\n/)
        .map((l) => l.trim())
        .filter(Boolean);
      return execBlock(tryLines, env, fns, 1);
    } catch (sig) {
      if (sig instanceof FailSignal) {
        const errVal: BVal = sig.payload ?? { __kind: 'err', error: sig.error };
        const catchLines = inlineTry[2]
          .split(/\r?\n/)
          .map((l) => l.trim())
          .filter(Boolean);
        return evalMatchBlock(errVal, catchLines, env, fns, 1);
      }
      throw sig;
    }
  }

  // Inline `fail <expr>` expression (e.g. inside `if cond { fail Err { ... } } else { val }`)
  const failExprMatch = s.match(/^fail\s+([\s\S]+)$/);
  if (failExprMatch) {
    const errVal = evalExpr(failExprMatch[1], env, fns);
    throw new FailSignal(formatBVal(errVal), errVal);
  }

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

  // Equality / comparison (skip `<` / `>` inside generic calls like `Vec.new<u64>()`)
  for (const op of ['==', '!=', '<=', '>=', '<', '>']) {
    const parts = splitTopLevel(s, op);
    if (parts.length === 2 && parts[0] && parts[1]) {
      if (op === '<' && /[A-Za-z_][A-Za-z0-9_.]*$/.test(parts[0]) && /^[A-Za-z_][A-Za-z0-9_.,:\s]*>\s*\(/.test(parts[1])) {
        continue;
      }
      if (op === '>' && /[A-Za-z_][A-Za-z0-9_.]*<[^<>()=]+$/.test(parts[0]) && /^\s*\(/.test(parts[1])) {
        continue;
      }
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

  // Strip leading call-site `mut ` / `move ` markers when used as bare arg expression
  if (/^(?:mut|move)\s+/.test(s)) {
    const rest = s.replace(/^(?:mut|move)\s+/, '').trim();
    return evalExpr(rest, env, fns);
  }

  // `x is .Variant(v)` standalone boolean test
  const isExpr = s.match(/^(.+?)\s+is\s+(\.[A-Z][A-Za-z0-9_]*(?:\([^)]*\))?)$/);
  if (isExpr && !s.startsWith('if ')) {
    const target = evalExpr(isExpr[1], env, fns);
    return matchPattern(isExpr[2], target, env, fns).matched;
  }

  // Inline `as` cast: `x as i64`, `x as f64`, `x as u64`, `x as u8`
  const asMatch = s.match(/^(.+?)\s+as\s+(i8|i16|i32|i64|i128|isize|u8|u16|u32|u64|u128|usize|f32|f64)$/);
  if (asMatch) {
    const val = Number(evalExpr(asMatch[1], env, fns));
    const targetType = asMatch[2];
    if (targetType === 'f32' || targetType === 'f64') return val;
    if (targetType.startsWith('u')) return Math.max(0, Math.trunc(val));
    return Math.trunc(val);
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
    const denom = Number(evalExpr(modParts[1], env, fns));
    if (denom === 0) throw new FailSignal('DivisionByZero');
    return Number(evalExpr(modParts[0], env, fns)) % denom;
  }

  // Parenthesized expression OR Tuple literal `(a, b)`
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
    if (wrapsAll) {
      const inner = s.slice(1, -1).trim();
      if (!inner) return null;
      const tupParts = splitTopLevel(inner, ',');
      if (tupParts.length > 1) {
        return { __kind: 'tuple', items: tupParts.map((p) => evalExpr(p, env, fns)) };
      }
      return evalExpr(inner, env, fns);
    }
  }

  // Unary ! and unary -
  if (s.startsWith('!')) return !evalExpr(s.slice(1), env, fns);
  if (s.startsWith('-') && s.length > 1 && !/^-?\d+(?:\.\d+)?(?:u\d+|i\d+|f\d+)?$/.test(s)) {
    return -Number(evalExpr(s.slice(1), env, fns));
  }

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

  // Enum variant literal (.Queued, .Failed(code: 42), Option.Some(42), Option.None, Result.Ok(1))
  const enumCall = s.match(/^(?:Option\.(Some|None)|Result\.(Ok|Err)|\.([A-Z][A-Za-z0-9_]*))(?:\((.*)\))?$/);
  if (enumCall) {
    const variant = enumCall[1] || enumCall[2] || enumCall[3];
    if (enumCall[4] !== undefined) {
      const argStr = enumCall[4].trim();
      const named = argStr.match(/^[a-z_][A-Za-z0-9_]*\s*:\s*(.+)$/);
      const payload = evalExpr(named ? named[1] : argStr, env, fns);
      return { __kind: 'enum', variant, payload };
    }
    return { __kind: 'enum', variant };
  }

  // Struct instantiation with optional update syntax (`Point { x: 10, ..old }`)
  const structLit = s.match(/^([A-Z][A-Za-z0-9_]*)\s*\{([\s\S]*)\}$/);
  if (structLit) {
    const fields: Record<string, BVal> = {};
    const body = structLit[2].trim();
    if (body) {
      const entries = splitTopLevel(body, ',');
      // First apply any `..base` spread so explicit fields override cleanly
      for (const entry of entries) {
        if (entry.startsWith('..')) {
          const baseVal = evalExpr(entry.slice(2).trim(), env, fns);
          if (baseVal && typeof baseVal === 'object' && !Array.isArray(baseVal) && baseVal.__kind === 'struct') {
            for (const [k, v] of Object.entries(baseVal.fields)) fields[k] = cloneBVal(v);
          }
        }
      }
      for (const entry of entries) {
        if (entry.startsWith('..')) continue;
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
    if (methodName === 'len') return receiver.length;
    if (methodName === 'contains') return receiver.includes(String(args[0] ?? ''));
    if (methodName === 'starts_with') return receiver.startsWith(String(args[0] ?? ''));
    if (methodName === 'ends_with') return receiver.endsWith(String(args[0] ?? ''));
    if (methodName === 'split') return receiver.split(String(args[0] ?? ''));
    if (methodName === 'chars') return Array.from(receiver);
    if (methodName === 'clone') return receiver;
    if (methodName === 'replace') {
      const from = String(args[0] ?? '');
      const to = String(args[1] ?? '');
      return from ? receiver.split(from).join(to) : receiver;
    }
  }

  // Function call (allows optional generic args like `Vec.new<u64>()`)
  const callMatch = s.match(/^([A-Za-z_][A-Za-z0-9_.]*)(?:<[^>]*>)?\s*\(([\s\S]*)\)$/);
  if (callMatch) {
    const name = callMatch[1];
    const argsRaw = callMatch[2].trim();
    const rawArgList = argsRaw ? splitTopLevel(argsRaw, ',') : [];

    // `dbg(expr)` prints to stderr and returns the value (matches real Blood)
    if (name === 'dbg') {
      const exprText = rawArgList[0] ?? '';
      const val = evalExpr(exprText, env, fns);
      const line = `[dbg] ${exprText} = ${formatBVal(val)}`;
      env.stderr.push(line);
      env.stdout.push(line);
      return val;
    }

    // Track call-site `move x` ownership transfer on non-Copy values
    const args = rawArgList.map((a) => {
      const moveMatch = a.trim().match(/^move\s+([a-z_][A-Za-z0-9_]*)$/);
      const val = evalExpr(a, env, fns);
      if (moveMatch && !isCopyVal(val)) {
        markVarMoved(env, moveMatch[1]);
      }
      return val;
    });

    // Real Blood collection constructors (dot-paths, never ::)
    if (name === 'Vec.new' || name === 'Vec.new_linear') return [];
    if (name === 'Map.new') return { __kind: 'map', entries: [] };
    if (name === 'Set.new') return { __kind: 'set', items: [] };

    // Real std.text helpers
    if (name === 'std.text.show') return formatBVal(args[0] ?? null);
    if (name === 'std.text.join') {
      const arr = Array.isArray(args[0]) ? args[0] : [];
      const sep = String(args[1] ?? '');
      return arr.map(formatBVal).join(sep);
    }

    // Real Blood standard output function
    if (name === 'std.sys.Stdio.write_out') {
      const text = args.map(formatBVal).join('');
      const hasTrailingNewline = text.endsWith('\n');
      const parts = text.split('\n');
      if (hasTrailingNewline && parts.length > 1) {
        parts.pop();
      }
      const envAny = env as unknown as { __openStdoutLine?: boolean };
      parts.forEach((part, idx) => {
        if (idx === 0 && envAny.__openStdoutLine && env.stdout.length > 0) {
          env.stdout[env.stdout.length - 1] += part;
        } else {
          env.stdout.push(part);
        }
      });
      envAny.__openStdoutLine = !hasTrailingNewline && text.length > 0;
      return null;
    }
    if (name === 'println' || name === 'println_str' || name === 'println_int' || name === 'print') {
      throw new FailSignal(`unbound_name: ${name}`);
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
          result: 'std.sys.IoError (not found)',
          status: 'miss',
          provider,
          scope: env.scopeName,
        });
        throw new FailSignal(`std.sys.IoError: file not found '${path}'`);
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
    if (name === 'len') {
      const target = args[0];
      if (typeof target === 'string' || Array.isArray(target)) return target.length;
      if (target && typeof target === 'object' && target.__kind === 'map') return target.entries.length;
      if (target && typeof target === 'object' && target.__kind === 'set') return target.items.length;
      return 0;
    }

    // Method call on variable or receiver (e.g., text.trim(), vec.push(x), map.insert(k, v), user.greet())
    const dotIdx = name.lastIndexOf('.');
    if (dotIdx !== -1) {
      const receiverName = name.slice(0, dotIdx);
      const methodName = name.slice(dotIdx + 1);
      const receiver = evalExpr(receiverName, env, fns);

      if (methodName === 'clone') return cloneBVal(receiver);

      if (typeof receiver === 'string') {
        if (methodName === 'trim') return receiver.trim();
        if (methodName === 'len') return receiver.length;
        if (methodName === 'is_empty') return receiver.length === 0;
        if (methodName === 'contains') return receiver.includes(String(args[0] ?? ''));
        if (methodName === 'starts_with') return receiver.startsWith(String(args[0] ?? ''));
        if (methodName === 'ends_with') return receiver.endsWith(String(args[0] ?? ''));
        if (methodName === 'split') return receiver.split(String(args[0] ?? ''));
        if (methodName === 'chars') return Array.from(receiver);
        if (methodName === 'replace') {
          const from = String(args[0] ?? '');
          const to = String(args[1] ?? '');
          return from ? receiver.split(from).join(to) : receiver;
        }
      }
      if (Array.isArray(receiver)) {
        if (methodName === 'len') return receiver.length;
        if (methodName === 'is_empty') return receiver.length === 0;
        if (methodName === 'contains') return receiver.some((v) => formatBVal(v) === formatBVal(args[0]));
        if (methodName === 'push') {
          receiver.push(args[0]);
          return null;
        }
        if (methodName === 'pop') {
          return receiver.length > 0 ? { __kind: 'enum', variant: 'Some', payload: receiver.pop() } : { __kind: 'enum', variant: 'None' };
        }
        if (methodName === 'get' || methodName === 'get_cloned' || methodName === 'get_view') {
          const idx = Number(args[0] ?? -1);
          if (idx >= 0 && idx < receiver.length) {
            return { __kind: 'enum', variant: 'Some', payload: cloneBVal(receiver[idx]) };
          }
          return { __kind: 'enum', variant: 'None' };
        }
        if (methodName === 'clear') {
          receiver.length = 0;
          return null;
        }
        if (methodName === 'join') {
          return receiver.map(formatBVal).join(String(args[0] ?? ','));
        }
      }
      if (receiver && typeof receiver === 'object' && !Array.isArray(receiver) && receiver.__kind === 'map') {
        if (methodName === 'len') return receiver.entries.length;
        if (methodName === 'is_empty') return receiver.entries.length === 0;
        if (methodName === 'insert') {
          const k = formatBVal(args[0] ?? null);
          const idx = receiver.entries.findIndex(([ek]) => ek === k);
          if (idx >= 0) receiver.entries[idx][1] = args[1] ?? null;
          else receiver.entries.push([k, args[1] ?? null]);
          return null;
        }
        if (methodName === 'get' || methodName === 'get_cloned' || methodName === 'lookup') {
          const k = formatBVal(args[0] ?? null);
          const found = receiver.entries.find(([ek]) => ek === k);
          return found ? { __kind: 'enum', variant: 'Some', payload: cloneBVal(found[1]) } : { __kind: 'enum', variant: 'None' };
        }
        if (methodName === 'contains' || methodName === 'contains_key') {
          const k = formatBVal(args[0] ?? null);
          return receiver.entries.some(([ek]) => ek === k);
        }
        if (methodName === 'remove') {
          const k = formatBVal(args[0] ?? null);
          const idx = receiver.entries.findIndex(([ek]) => ek === k);
          if (idx >= 0) {
            const [removed] = receiver.entries.splice(idx, 1);
            return { __kind: 'enum', variant: 'Some', payload: removed[1] };
          }
          return { __kind: 'enum', variant: 'None' };
        }
        if (methodName === 'keys') return receiver.entries.map(([k]) => k);
        if (methodName === 'values') return receiver.entries.map(([, v]) => v);
      }
      if (receiver && typeof receiver === 'object' && !Array.isArray(receiver) && receiver.__kind === 'set') {
        if (methodName === 'len') return receiver.items.length;
        if (methodName === 'is_empty') return receiver.items.length === 0;
        if (methodName === 'insert') {
          const k = formatBVal(args[0] ?? null);
          if (!receiver.items.some((v) => formatBVal(v) === k)) {
            receiver.items.push(args[0] ?? null);
            return true;
          }
          return false;
        }
        if (methodName === 'contains') {
          const k = formatBVal(args[0] ?? null);
          return receiver.items.some((v) => formatBVal(v) === k);
        }
        if (methodName === 'remove') {
          const k = formatBVal(args[0] ?? null);
          const idx = receiver.items.findIndex((v) => formatBVal(v) === k);
          if (idx >= 0) {
            receiver.items.splice(idx, 1);
            return true;
          }
          return false;
        }
      }
      // User-defined method `fn Type.method(self, ...)`
      if (receiver && typeof receiver === 'object' && !Array.isArray(receiver) && receiver.__kind === 'struct') {
        const methodFn = fns.get(`${receiver.type}.${methodName}`);
        if (methodFn) {
          return invokeParsedFn(methodFn, [receiver, ...args], env, fns);
        }
      }
      if (receiver && typeof receiver === 'object' && !Array.isArray(receiver) && receiver.__kind === 'enum') {
        for (const [k, fnObj] of fns.entries()) {
          if (k.endsWith(`.${methodName}`)) {
            return invokeParsedFn(fnObj, [receiver, ...args], env, fns);
          }
        }
      }
    }

    // User-defined function (including associated `Type.func(...)`)
    const fn = fns.get(name);
    if (fn) {
      return invokeParsedFn(fn, args, env, fns);
    }
  }

  // Indexing (arr[0] or map[k])
  const idxMatch = s.match(/^([A-Za-z_][A-Za-z0-9_]*)\[(.+)\]$/);
  if (idxMatch) {
    const arr = getVar(env, idxMatch[1]);
    const idxVal = evalExpr(idxMatch[2], env, fns);
    if (Array.isArray(arr)) {
      const idx = Number(idxVal);
      if (idx < 0 || idx >= arr.length) throw new FailSignal(`bounds_check: index ${idx} out of range (len ${arr.length})`);
      return arr[idx] ?? null;
    }
    if (typeof arr === 'string') return arr[Number(idxVal)] ?? '';
    if (arr && typeof arr === 'object' && arr.__kind === 'map') {
      const k = formatBVal(idxVal);
      const found = arr.entries.find(([ek]) => ek === k);
      return found ? found[1] : null;
    }
  }

  // Field & tuple access (user.name, pair.0)
  if (s.includes('.') && /^[A-Za-z_][A-Za-z0-9_.]*$/.test(s)) {
    const parts = s.split('.');
    let cur: BVal | undefined = getVar(env, parts[0]);
    for (let i = 1; i < parts.length; i++) {
      if (cur && typeof cur === 'object' && !Array.isArray(cur) && cur.__kind === 'struct') {
        cur = cur.fields[parts[i]];
      } else if (cur && typeof cur === 'object' && !Array.isArray(cur) && cur.__kind === 'tuple' && /^\d+$/.test(parts[i])) {
        cur = cur.items[Number(parts[i])];
      } else {
        cur = undefined;
      }
    }
    if (cur !== undefined) return cur;
  }

  // Variable lookup (detects use_after_move for non-Copy values!)
  if (/^[A-Za-z_][A-Za-z0-9_]*$/.test(s)) {
    if (isVarMoved(env, s)) {
      throw new FailSignal(`use_after_move: '${s}' was moved by an earlier call`);
    }
    const val = getVar(env, s);
    if (val !== undefined) return val;
  }

  return null;
}

function evalMatchBlock(
  targetVal: BVal,
  blockLines: string[],
  env: RuntimeEnv,
  fns: Map<string, ParsedFn>,
  baseLine = 1
): BVal {
  let i = 0;
  while (i < blockLines.length) {
    const raw = blockLines[i];
    const line = raw.trim();
    if (!line || line.startsWith('//')) {
      i++;
      continue;
    }
    const arrowIdx = line.indexOf('=>');
    if (arrowIdx === -1) {
      i++;
      continue;
    }
    const leftSide = line.slice(0, arrowIdx).trim();
    const rhs = line.slice(arrowIdx + 2).trim();

    // Split optional match guard `pattern if cond`
    const guardMatch = leftSide.match(/^(.+?)\s+if\s+(.+)$/);
    const pattern = guardMatch ? guardMatch[1].trim() : leftSide;
    const guardExpr = guardMatch ? guardMatch[2].trim() : undefined;

    const isBlockArm = rhs === '{';
    const armEnd = isBlockArm ? findBlockEndLine(blockLines, i) : i;

    const res = matchPattern(pattern, targetVal, env, fns, guardExpr);
    if (res.matched) {
      const armEnv: RuntimeEnv = {
        ...env,
        vars: new Map([...env.vars, ...res.bindings]),
        movedVars: new Set(),
        parent: env,
      };
      if (isBlockArm) {
        return execBlock(blockLines.slice(i + 1, armEnd), armEnv, fns, baseLine + i + 1);
      }
      const cleaned = rhs.replace(/,$/, '').trim();
      return evalExpr(cleaned, armEnv, fns);
    }
    i = armEnd + 1;
  }
  return null;
}

function execBlock(lines: string[], env: RuntimeEnv, fns: Map<string, ParsedFn>, baseLine = 1): BVal {
  let lastVal: BVal = null;
  let i = 0;
  const defers: Array<{ stmt: string; onErrorOnly: boolean }> = [];
  let failed = false;

  const runDefers = () => {
    for (let d = defers.length - 1; d >= 0; d--) {
      if (defers[d].onErrorOnly && !failed) continue;
      evalExpr(defers[d].stmt, env, fns);
    }
  };

  try {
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

      // defer / errdefer statement (LIFO on scope exit)
      const deferMatch = line.match(/^(defer|errdefer)\s+(.+)$/);
      if (deferMatch) {
        defers.push({ stmt: deferMatch[2].replace(/;$/, '').trim(), onErrorOnly: deferMatch[1] === 'errdefer' });
        i++;
        continue;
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
          movedVars: new Set(),
          parent: env,
          provided: nextProvided,
        };
        lastVal = execBlock(lines.slice(i + 1, end), scopedEnv, fns, baseLine + i + 1);
        i = end + 1;
        continue;
      }

      // try { ... } catch { ... }
      if (/^try\s*\{$/.test(line)) {
        const tryEnd = findBlockEndLine(lines, i);
        const tryBody = lines.slice(i + 1, tryEnd);
        const catchHeader = (lines[tryEnd] || '').trim();
        const hasCatch = /^\}\s*catch\s*\{$/.test(catchHeader);
        const catchEnd = hasCatch ? findBlockEndLine(lines, tryEnd) : tryEnd;
        try {
          lastVal = execBlock(tryBody, env, fns, baseLine + i + 1);
        } catch (sig) {
          if (sig instanceof FailSignal && hasCatch) {
            const errVal: BVal = sig.payload ?? { __kind: 'err', error: sig.error };
            lastVal = evalMatchBlock(errVal, lines.slice(tryEnd + 1, catchEnd), env, fns, baseLine + tryEnd + 1);
          } else {
            throw sig;
          }
        }
        i = catchEnd + 1;
        continue;
      }

      // let x = try { ... } catch { ... }
      const letTryMatch = line.match(/^let\s+([a-z_][A-Za-z0-9_]*)(?:\s*:\s*[^=]+)?\s*=\s*try\s*\{$/);
      if (letTryMatch) {
        const tryEnd = findBlockEndLine(lines, i);
        const tryBody = lines.slice(i + 1, tryEnd);
        const catchHeader = (lines[tryEnd] || '').trim();
        const hasCatch = /^\}\s*catch\s*\{$/.test(catchHeader);
        const catchEnd = hasCatch ? findBlockEndLine(lines, tryEnd) : tryEnd;
        let val: BVal = null;
        try {
          val = execBlock(tryBody, env, fns, baseLine + i + 1);
        } catch (sig) {
          if (sig instanceof FailSignal && hasCatch) {
            const errVal: BVal = sig.payload ?? { __kind: 'err', error: sig.error };
            val = evalMatchBlock(errVal, lines.slice(tryEnd + 1, catchEnd), env, fns, baseLine + tryEnd + 1);
          } else {
            throw sig;
          }
        }
        env.vars.set(letTryMatch[1], val);
        i = catchEnd + 1;
        continue;
      }

      // let x = match expr { ... }
      const letMatchExpr = line.match(/^let\s+([a-z_][A-Za-z0-9_]*)(?:\s*:\s*[^=]+)?\s*=\s*match\s+([^{]+)\s*\{$/);
      if (letMatchExpr) {
        const end = findBlockEndLine(lines, i);
        const targetVal = evalExpr(letMatchExpr[2], env, fns);
        const val = evalMatchBlock(targetVal, lines.slice(i + 1, end), env, fns, baseLine + i + 1);
        env.vars.set(letMatchExpr[1], val);
        i = end + 1;
        continue;
      }

      // let .Variant(v) = expr else { ... }
      const letElseMatch = line.match(/^let\s+(\.[A-Z][A-Za-z0-9_]*(?:\([^)]*\))?)\s*=\s*(.+?)\s+else\s*\{$/);
      if (letElseMatch) {
        const end = findBlockEndLine(lines, i);
        const targetVal = evalExpr(letElseMatch[2], env, fns);
        const mp = matchPattern(letElseMatch[1], targetVal, env, fns);
        if (mp.matched) {
          mp.bindings.forEach((v, k) => env.vars.set(k, v));
        } else {
          execBlock(lines.slice(i + 1, end), env, fns, baseLine + i + 1);
        }
        i = end + 1;
        continue;
      }

      // Single-line `let .Variant(v) = expr else { return ... }`
      const letElseInline = line.match(/^let\s+(\.[A-Z][A-Za-z0-9_]*(?:\([^)]*\))?)\s*=\s*(.+?)\s+else\s*\{([^}]*)\}$/);
      if (letElseInline) {
        const targetVal = evalExpr(letElseInline[2], env, fns);
        const mp = matchPattern(letElseInline[1], targetVal, env, fns);
        if (mp.matched) {
          mp.bindings.forEach((v, k) => env.vars.set(k, v));
        } else {
          execBlock([letElseInline[3].trim()], env, fns, baseLine + i);
        }
        i++;
        continue;
      }

      // match expr { ... }
      const matchMatch = line.match(/^match\s+([^{]+)\s*\{$/);
      if (matchMatch) {
        const end = findBlockEndLine(lines, i);
        const targetVal = evalExpr(matchMatch[1], env, fns);
        lastVal = evalMatchBlock(targetVal, lines.slice(i + 1, end), env, fns, baseLine + i + 1);
        i = end + 1;
        continue;
      }

      // if x is .Variant(v) { ... } [else { ... }]
      const ifIsMatch = line.match(/^if\s+(.+?)\s+is\s+(\.[A-Z][A-Za-z0-9_]*(?:\([^)]*\))?)\s*\{$/);
      if (ifIsMatch) {
        const end = findBlockEndLine(lines, i);
        const tailLine = (lines[end] || '').trim();
        const hasElse = /^\}\s*else\s*\{$/.test(tailLine);
        const elseEnd = hasElse ? findBlockEndLine(lines, end) : end;
        const targetVal = evalExpr(ifIsMatch[1], env, fns);
        const mp = matchPattern(ifIsMatch[2], targetVal, env, fns);
        if (mp.matched) {
          const armEnv: RuntimeEnv = {
            ...env,
            vars: new Map([...env.vars, ...mp.bindings]),
            movedVars: new Set(),
            parent: env,
          };
          lastVal = execBlock(lines.slice(i + 1, end), armEnv, fns, baseLine + i + 1);
        } else if (hasElse) {
          lastVal = execBlock(lines.slice(end + 1, elseEnd), env, fns, baseLine + end + 1);
        }
        i = elseEnd + 1;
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

      // Stateful or plain loop (supports optional label `'outer: loop ...`)
      const loopMatch = line.match(/^(?:'([a-z_][A-Za-z0-9_]*):\s*)?loop(?:\s*\(([^)]*)\))?\s*\{$/);
      if (loopMatch) {
        const label = loopMatch[1];
        const stateSpec = loopMatch[2]?.trim();
        const end = findBlockEndLine(lines, i);
        const body = lines.slice(i + 1, end);
        const stateNames: string[] = [];
        const loopEnv: RuntimeEnv = { ...env, vars: new Map(), movedVars: new Set(), parent: env };

        if (stateSpec) {
          for (const item of splitTopLevel(stateSpec, ',')) {
            const sm = item.match(/^([a-z_][A-Za-z0-9_]*)(?:\s*:\s*[^=]+)?\s*=\s*(.+)$/);
            if (sm) {
              stateNames.push(sm[1]);
              loopEnv.vars.set(sm[1], evalExpr(sm[2], env, fns));
            }
          }
        }

        let guard = 0;
        let broken = false;
        while (!broken && guard < 200) {
          guard++;
          try {
            lastVal = execBlock(body, loopEnv, fns, baseLine + i + 1);
          } catch (sig) {
            if (sig instanceof BreakSignal) {
              if (!sig.label || sig.label === label) {
                lastVal = sig.value;
                broken = true;
                break;
              }
              throw sig;
            }
            if (sig instanceof ContinueSignal) {
              if (!sig.label || sig.label === label) {
                if (sig.args && stateNames.length > 0) {
                  stateNames.forEach((sn, idx) => {
                    loopEnv.vars.set(sn, sig.args![idx] ?? null);
                  });
                }
                continue;
              }
              throw sig;
            }
            throw sig;
          }
        }
        if (!broken && guard >= 200) {
          throw new FailSignal('LoopLimit: loop exceeded 200 iterations');
        }
        i = end + 1;
        continue;
      }

      // for x in start..end or start..=end { ... } (supports optional label `'outer: for ...`)
      const forMatch = line.match(/^(?:'([a-z_][A-Za-z0-9_]*):\s*)?for\s+([a-z_][A-Za-z0-9_]*)\s+in\s+([^{]+)\s*\{$/);
      if (forMatch) {
        const label = forMatch[1];
        const end = findBlockEndLine(lines, i);
        const varName = forMatch[2];
        const iterExpr = forMatch[3].trim();
        const rangeMatch = iterExpr.match(/^(.+)\.\.(=?)(.+)$/);
        const body = lines.slice(i + 1, end);
        let broken = false;
        if (rangeMatch) {
          const lo = Number(evalExpr(rangeMatch[1], env, fns));
          const inclusive = rangeMatch[2] === '=';
          const hi = Number(evalExpr(rangeMatch[3], env, fns));
          for (let k = lo; (inclusive ? k <= hi : k < hi) && k - lo < 200 && !broken; k++) {
            env.vars.set(varName, k);
            try {
              lastVal = execBlock(body, env, fns, baseLine + i + 1);
            } catch (sig) {
              if (sig instanceof BreakSignal) {
                if (!sig.label || sig.label === label) {
                  lastVal = sig.value;
                  broken = true;
                } else throw sig;
              } else if (sig instanceof ContinueSignal) {
                if (!sig.label || sig.label === label) continue;
                throw sig;
              } else throw sig;
            }
          }
        } else {
          const arr = evalExpr(iterExpr, env, fns);
          const list: BVal[] = Array.isArray(arr)
            ? arr
            : arr && typeof arr === 'object' && arr.__kind === 'set'
              ? arr.items
              : arr && typeof arr === 'object' && arr.__kind === 'map'
                ? arr.entries.map(([k, v]) => ({ __kind: 'tuple', items: [k, v] }))
                : [];
          for (const item of list) {
            if (broken) break;
            env.vars.set(varName, item);
            try {
              lastVal = execBlock(body, env, fns, baseLine + i + 1);
            } catch (sig) {
              if (sig instanceof BreakSignal) {
                if (!sig.label || sig.label === label) {
                  lastVal = sig.value;
                  broken = true;
                } else throw sig;
              } else if (sig instanceof ContinueSignal) {
                if (!sig.label || sig.label === label) continue;
                throw sig;
              } else throw sig;
            }
          }
        }
        i = end + 1;
        continue;
      }

      // while cond { ... } (supports optional label `'outer: while ...`)
      const whileMatch = line.match(/^(?:'([a-z_][A-Za-z0-9_]*):\s*)?while\s+([^{]+)\s*\{$/);
      if (whileMatch) {
        const label = whileMatch[1];
        const end = findBlockEndLine(lines, i);
        const condExpr = whileMatch[2].trim();
        const body = lines.slice(i + 1, end);
        let guard = 0;
        let broken = false;
        while (!broken && Boolean(evalExpr(condExpr, env, fns)) && guard < 200) {
          guard++;
          try {
            lastVal = execBlock(body, env, fns, baseLine + i + 1);
          } catch (sig) {
            if (sig instanceof BreakSignal) {
              if (!sig.label || sig.label === label) {
                lastVal = sig.value;
                broken = true;
              } else throw sig;
            } else if (sig instanceof ContinueSignal) {
              if (!sig.label || sig.label === label) continue;
              throw sig;
            } else throw sig;
          }
        }
        if (!broken && guard >= 200) {
          throw new FailSignal('LoopLimit: while loop exceeded 200 iterations');
        }
        i = end + 1;
        continue;
      }

      // let (a, b) = expr  (tuple destructuring)
      const letTuple = line.match(/^let\s+\(([^)]+)\)\s*=\s*(.+)$/);
      if (letTuple) {
        const val = evalExpr(letTuple[2].replace(/;$/, ''), env, fns);
        const names = splitTopLevel(letTuple[1], ',').map((n) => n.trim());
        if (val && typeof val === 'object' && !Array.isArray(val) && val.__kind === 'tuple') {
          names.forEach((n, idx) => env.vars.set(n, val.items[idx] ?? null));
        }
        lastVal = null;
        i++;
        continue;
      }

      // let name [: Type] = expr
      const letMatch = line.match(/^(?:let\s+(?:mut\s+)?|const\s+)([a-z_][A-Za-z0-9_]*)(?:\s*:\s*[^=]+)?\s*=\s*(.+)$/);
      if (letMatch) {
        const val = evalExpr(letMatch[2].replace(/;$/, ''), env, fns);
        env.vars.set(letMatch[1], val);
        env.movedVars.delete(letMatch[1]);
        lastVal = null;
        i++;
        continue;
      }

      // Struct field assignment `obj.field = expr`
      const fieldAssign = line.match(/^([a-z_][A-Za-z0-9_]*)\.([a-z_][A-Za-z0-9_]*)\s*(\+=|-=|\*=|=)\s*(.+)$/);
      if (fieldAssign) {
        const obj = getVar(env, fieldAssign[1]);
        const rhs = evalExpr(fieldAssign[4].replace(/;$/, ''), env, fns);
        if (obj && typeof obj === 'object' && !Array.isArray(obj) && obj.__kind === 'struct') {
          const cur = Number(obj.fields[fieldAssign[2]] ?? 0);
          const next =
            fieldAssign[3] === '+=' ? cur + Number(rhs)
            : fieldAssign[3] === '-=' ? cur - Number(rhs)
            : fieldAssign[3] === '*=' ? cur * Number(rhs)
            : rhs;
          obj.fields[fieldAssign[2]] = next;
        }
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
        env.movedVars.delete(assignMatch[1]);
        i++;
        continue;
      }

      // break ['label] [expr]
      const breakMatch = line.match(/^break(?:\s+'([a-z_][A-Za-z0-9_]*))?(?:\s+(.+))?$/);
      if (breakMatch) {
        const val = breakMatch[2] ? evalExpr(breakMatch[2].replace(/;$/, ''), env, fns) : null;
        throw new BreakSignal(val, breakMatch[1]);
      }

      // continue ['label] [(arg1, arg2)]
      const contMatch = line.match(/^continue(?:\s+'([a-z_][A-Za-z0-9_]*))?(?:\s*\(([^)]*)\))?$/);
      if (contMatch) {
        const args = contMatch[2] !== undefined
          ? splitTopLevel(contMatch[2], ',').filter(Boolean).map((a) => evalExpr(a, env, fns))
          : null;
        throw new ContinueSignal(args, contMatch[1]);
      }

      // fail expr
      const failMatch = line.match(/^fail\s+(.+)$/);
      if (failMatch) {
        const rawErr = failMatch[1].replace(/;$/, '').trim();
        const errVal = evalExpr(rawErr, env, fns);
        throw new FailSignal(formatBVal(errVal), errVal);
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
  } catch (err) {
    if (err instanceof FailSignal) failed = true;
    runDefers();
    throw err;
  }

  runDefers();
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
          ? [`simulator check: ok (${analysis.functions.length} fn, ${analysis.enums.length} enum, ${analysis.tests.length} test) in ${durationMs}ms — not the real Blood compiler`]
          : [],
      stderr: errors.map((e) => `${e.code}: ${e.message} (line ${e.line}:${e.col})`),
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
    const hasUnsupported = errors.some((e) => e.code === 'unsupported');
    return {
      ok: false,
      mode,
      stdout: [],
      stderr: [
        hasUnsupported
          ? `simulator stopped: ${errors.length} diagnostic(s) (unsupported syntax is not faked as pass)`
          : `aborting due to ${errors.length} error${errors.length === 1 ? '' : 's'}`,
        ...errors.map((e) => `${e.code}: ${e.message} (line ${e.line}:${e.col})`),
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

  // Parse top-level functions, methods (`fn Type.method`), and test blocks
  const lines = source.split('\n');
  const fns = new Map<string, ParsedFn>();
  const testBlocks: Array<{ name: string; body: string[]; bodyStartLine: number; provided: string[] }> = [];

  for (let i = 0; i < lines.length; i++) {
    const clean = stripCommentsAndStrings(lines[i]);
    const fnMatch = clean.match(
      /^\s*(?:pub\s+|priv\s+)?fn\s+((?:[A-Z][A-Za-z0-9_]*\.)?[a-z_][A-Za-z0-9_]*)(?:<[^>]*>)?\s*\(([^)]*)\)(?:\s*->\s*([A-Za-z0-9_<>,.\s\[\]()]+?))?(?:\s+needs\s*\{([^}]*)\})?(?:\s+fails\s*\{([^}]*)\})?\s*\{/
    );
    if (fnMatch) {
      const end = findBlockEndLine(lines, i);
      const paramNames = (fnMatch[2] || '')
        .split(',')
        .map((p) => p.trim().replace(/^(?:mut|move)\s+/, '').split(':')[0].trim())
        .filter(Boolean);
      let body: string[];
      if (end === i) {
        const cleanLine = stripCommentsAndStrings(lines[i]);
        const openIdx = cleanLine.lastIndexOf('{');
        const closeIdx = cleanLine.lastIndexOf('}');
        const inlineBody =
          openIdx !== -1 && closeIdx > openIdx
            ? lines[i].slice(openIdx + 1, closeIdx).trim()
            : '';
        body = inlineBody ? [inlineBody] : [];
      } else {
        body = lines.slice(i + 1, end);
      }
      fns.set(fnMatch[1], {
        name: fnMatch[1],
        params: paramNames,
        body,
        bodyStartLine: end === i ? i + 1 : i + 2,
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
    movedVars: new Set(),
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
          stderr.push(`blood failure: ${sig.error}`);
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
        movedVars: new Set(),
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
