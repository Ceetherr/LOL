import type {
  AssertionResult,
  ConsoleEntry,
  ExecutionResult,
  TraceFrame,
  TranslatedError,
} from '../types';

const EXECUTION_TIMEOUT_MS = 2600;

/**
 * Prevents user JS containing `</script>` or `<!--` from breaking out of an
 * inline `<script>` element inside an iframe `srcDoc`.
 */
export function escapeScriptContent(js: string): string {
  return js
    .replace(/<\/(script)/gi, '<\\/$1')
    .replace(/<!--/g, '<\\!--');
}

/**
 * Prevents CSS containing `</style>` from breaking out of an inline `<style>`.
 */
export function escapeStyleContent(css: string): string {
  return css.replace(/<\/(style)/gi, '<\\/$1');
}

function translateError(
  name: string,
  rawMessage: string,
  line?: number,
  column?: number
): TranslatedError {
  const lower = rawMessage.toLowerCase();

  if (name === 'ReferenceError') {
    if (lower.includes('before initialization')) {
      return {
        name,
        rawMessage,
        line,
        column,
        message: {
          fa: 'این متغیر رو قبل از خطی که تعریف شده (توی ناحیه TDZ) خوندی.',
          en: 'This variable was accessed before its declaration line (Temporal Dead Zone).',
        },
        tip: {
          fa: 'خط `let` یا `const` رو بیار بالاتر، قبل از جایی که ازش استفاده می‌کنی.',
          en: 'Move the `let` or `const` declaration above where it is first used.',
        },
      };
    }
    const idMatch = rawMessage.match(/([A-Za-z_$][\w$]*)\s+is not defined/);
    const sym = idMatch ? idMatch[1] : 'identifier';
    return {
      name,
      rawMessage,
      line,
      column,
      message: {
        fa: `اسم \`${sym}\` تعریف نشده یا توی این اسکوپ بهش دسترسی نداری.`,
        en: `\`${sym}\` is not defined or is out of scope here.`,
      },
      tip: {
        fa: 'املای اسم متغیر رو چک کن و ببین با `let`/`const` یا پارامتر تابع تعریفش کردی یا نه.',
        en: 'Check spelling and verify the variable is declared in the current or outer scope.',
      },
    };
  }

  if (name === 'TypeError') {
    if (lower.includes('assignment to constant')) {
      return {
        name,
        rawMessage,
        line,
        column,
        message: {
          fa: 'نمی‌تونی به متغیر `const` دوباره یه مقدار جدید بدی.',
          en: 'You cannot reassign a variable declared with `const`.',
        },
        tip: {
          fa: 'اگه قراره مقدارش عوض بشه، به جای `const` از `let` استفاده کن.',
          en: 'Use `let` instead of `const` if the binding needs to change.',
        },
      };
    }
    if (
      lower.includes('cannot read properties of undefined') ||
      lower.includes('cannot read properties of null')
    ) {
      return {
        name,
        rawMessage,
        line,
        column,
        message: {
          fa: 'داری یه ویژگی رو از `undefined` یا `null` می‌خونی.',
          en: 'Attempted to read a property on `undefined` or `null`.',
        },
        tip: {
          fa: 'قبل از خوندن مطمئن شو مقدارش خالی نیست، یا از `?.` استفاده کن.',
          en: 'Guard against missing values or use optional chaining (`?.`).',
        },
      };
    }
    if (lower.includes('is not a function')) {
      return {
        name,
        rawMessage,
        line,
        column,
        message: {
          fa: 'یه چیزی رو مثل تابع صدا زدی، ولی در واقع تابع نیست.',
          en: 'You tried to call a value as a function, but it is not callable.',
        },
        tip: {
          fa: 'نوع مقدار و اسم متد رو چک کن (مثلاً `map` فقط روی آرایه کار می‌کنه).',
          en: 'Verify the variable type and method name before calling it.',
        },
      };
    }
    return {
      name,
      rawMessage,
      line,
      column,
      message: {
        fa: 'نوع داده برای این کار درست نیست.',
        en: 'Invalid value type for this operation.',
      },
      tip: {
        fa: 'مقدارها رو با `typeof` یا `console.log` ببین که نوع واقعیشون چیه.',
        en: 'Inspect values with `typeof` or `console.log` to confirm their runtime type.',
      },
    };
  }

  if (name === 'SyntaxError') {
    if (lower.includes('json')) {
      return {
        name,
        rawMessage,
        line,
        column,
        message: {
          fa: 'متنی که دادی به `JSON.parse` قالب درست JSON رو نداره.',
          en: 'The string passed to `JSON.parse` is not valid JSON.',
        },
        tip: {
          fa: 'کلیدها و رشته‌ها باید داخل دابل کوتیشن `"` باشن و کامای اضافه آخرشون نباشه. خوبه توی `try/catch` بذاریش.',
          en: 'Keys and strings require double quotes with no trailing commas. Wrap parsing in `try/catch`.',
        },
      };
    }
    return {
      name,
      rawMessage,
      line,
      column,
      message: {
        fa: 'خطای نوشتاری: جاوااسکریپت نتونست این کد رو بخونه.',
        en: 'Syntax error: JavaScript could not parse this code.',
      },
      tip: {
        fa: 'پرانتزها `()`، آکولادها `{}`، براکت‌ها `[]` و کوتیشن‌ها رو دوتا دوتا چک کن که باز نمونده باشن.',
        en: 'Check matching parentheses `()`, braces `{}`, brackets `[]`, and quotes.',
      },
    };
  }

  if (name === 'RangeError') {
    return {
      name,
      rawMessage,
      line,
      column,
      message: {
        fa: 'این عدد از بازه مجاز زده بیرون (یا یه تابع بازگشتی بی‌نهایت صدا زده شده).',
        en: 'A numeric value is out of range (or infinite recursion occurred).',
      },
      tip: {
        fa: 'شرط توقف تابع بازگشتی یا طول آرایه رو چک کن.',
        en: 'Verify recursion base cases and array lengths.',
      },
    };
  }

  return {
    name: name || 'Error',
    rawMessage,
    line,
    column,
    message: {
      fa: rawMessage || 'یه خطای زمان اجرا اتفاق افتاد.',
      en: rawMessage || 'A runtime error occurred.',
    },
    tip: {
      fa: 'به خطی که مشخص شده نگاه کن و با `console.log` مقدارهای وسط راه رو ببین.',
      en: 'Inspect the highlighted line and log intermediate values with `console.log`.',
    },
  };
}

/**
 * Lightweight line-level instrumenter for synchronous beginner code.
 * Records line hits and shallow variable snapshots without altering user line numbers.
 */
function instrumentForTrace(code: string): string | null {
  if (/\b(class|import|export)\b/.test(code)) return null;

  const varNames = new Set<string>();
  const declRegex = /\b(?:let|const|var)\s+([A-Za-z_$][\w$]*)/g;
  let m: RegExpExecArray | null;
  while ((m = declRegex.exec(code)) !== null) {
    varNames.add(m[1]);
  }
  const fnParamRegex = /\bfunction\s*[A-Za-z_$]*\s*\(([^)]*)\)/g;
  while ((m = fnParamRegex.exec(code)) !== null) {
    m[1].split(',').forEach((part) => {
      const clean = part.split('=')[0].replace(/^\.\.\./, '').trim();
      if (/^[A-Za-z_$][\w$]*$/.test(clean)) varNames.add(clean);
    });
  }
  const forOfRegex = /\bfor\s*\(\s*(?:let|const|var)\s+([A-Za-z_$][\w$]*)/g;
  while ((m = forOfRegex.exec(code)) !== null) {
    varNames.add(m[1]);
  }

  const tracked = Array.from(varNames).slice(0, 12);
  const snapshotExpr =
    tracked.length > 0
      ? `{${tracked
          .map(
            (v) =>
              `${JSON.stringify(v)}:(typeof ${v}!=='undefined'?__safeFmt(${v}):'<TDZ/undef>')`
          )
          .join(',')}}`
      : '{}';

  const lines = code.split('\n');
  let parenDepth = 0;
  let bracketDepth = 0;
  let inBlockComment = false;
  let inTemplate = false;
  const instrumented: string[] = [];

  for (let i = 0; i < lines.length; i += 1) {
    const raw = lines[i];
    const trimmed = raw.trim();
    const lineNum = i + 1;

    const safeToPrefix =
      !inBlockComment &&
      !inTemplate &&
      parenDepth === 0 &&
      bracketDepth === 0 &&
      trimmed.length > 0 &&
      !trimmed.startsWith('//') &&
      !trimmed.startsWith('/*') &&
      !trimmed.startsWith('*') &&
      !trimmed.startsWith('}') &&
      !trimmed.startsWith(']') &&
      !trimmed.startsWith(')') &&
      !trimmed.startsWith('.') &&
      !trimmed.startsWith('else') &&
      !trimmed.startsWith('catch') &&
      !trimmed.startsWith('finally') &&
      !trimmed.startsWith('case ') &&
      !trimmed.startsWith('default:') &&
      !trimmed.startsWith('return') &&
      /^(let |const |var |console\.|if\s*\(|for\s*\(|while\s*\(|switch\s*\(|[A-Za-z_$][\w$]*\s*[=+(])/.test(
        trimmed
      );

    if (safeToPrefix) {
      instrumented.push(`__trace(${lineNum},()=>${snapshotExpr}); ${raw}`);
    } else {
      instrumented.push(raw);
    }

    let quote: string | null = inTemplate ? '`' : null;
    for (let j = 0; j < raw.length; j += 1) {
      const ch = raw[j];
      const next = raw[j + 1];
      if (inBlockComment) {
        if (ch === '*' && next === '/') {
          inBlockComment = false;
          j += 1;
        }
        continue;
      }
      if (!quote && ch === '/' && next === '/') break;
      if (!quote && ch === '/' && next === '*') {
        inBlockComment = true;
        j += 1;
        continue;
      }
      if (quote) {
        if (ch === '\\') {
          j += 1;
        } else if (ch === quote) {
          if (quote === '`') inTemplate = false;
          quote = null;
        }
        continue;
      }
      if (ch === '`') {
        quote = '`';
        inTemplate = true;
        continue;
      }
      if (ch === '"' || ch === "'") {
        quote = ch;
        continue;
      }
      if (ch === '(') parenDepth += 1;
      else if (ch === ')') parenDepth = Math.max(0, parenDepth - 1);
      else if (ch === '[') bracketDepth += 1;
      else if (ch === ']') bracketDepth = Math.max(0, bracketDepth - 1);
    }
  }

  const joined = instrumented.join('\n');
  try {
    new Function('__trace', '__safeFmt', `return (async () => {\n${joined}\n});`);
    return joined;
  } catch {
    return null;
  }
}

/**
 * Shared console formatter source embedded inside both Worker and sandboxed DOM iframe.
 * Formats Map, Set, Date, RegExp, Error, BigInt, Symbol, undefined, NaN, Infinity, -0,
 * sparse arrays, circular references, and DOM nodes like a real browser console.
 */
export const SAFE_FMT_SOURCE = `
function __safeFmt(val, seen, inContainer, depth) {
  const d = depth || 0;
  if (val === undefined) return 'undefined';
  if (val === null) return 'null';
  const t = typeof val;
  if (t === 'string') {
    if (!inContainer) return val;
    return JSON.stringify(val);
  }
  if (t === 'number') {
    if (Object.is(val, -0)) return '-0';
    return String(val); // handles NaN, Infinity, -Infinity
  }
  if (t === 'boolean') return String(val);
  if (t === 'bigint') return String(val) + 'n';
  if (t === 'symbol') return val.toString();
  if (t === 'function') return val.name ? '[Function: ' + val.name + ']' : '[Function (anonymous)]';

  if (val instanceof Date) {
    return Number.isNaN(val.getTime()) ? 'Invalid Date' : val.toISOString();
  }
  if (val instanceof RegExp) return val.toString();
  if (val instanceof Error) return (val.name || 'Error') + ': ' + (val.message || '');

  if (typeof Node !== 'undefined' && val instanceof Node) {
    if (val.nodeType === 1) {
      const tag = val.tagName ? val.tagName.toLowerCase() : 'node';
      const id = val.id ? '#' + val.id : '';
      const cls = val.className && typeof val.className === 'string' && val.className.trim()
        ? '.' + val.className.trim().split(/\\s+/).join('.')
        : '';
      return '<' + tag + id + cls + '>';
    }
    return '#text("' + String(val.nodeValue || '').slice(0, 30) + '")';
  }

  const visited = seen || new WeakSet();
  if (visited.has(val)) return '[Circular]';
  if (d >= 5) return Array.isArray(val) ? '[Array]' : '[Object]';

  visited.add(val);
  try {
    if (val instanceof Map) {
      const entries = [];
      let count = 0;
      for (const [k, v] of val.entries()) {
        if (count >= 40) { entries.push('...'); break; }
        entries.push(__safeFmt(k, visited, true, d + 1) + ' => ' + __safeFmt(v, visited, true, d + 1));
        count += 1;
      }
      return entries.length ? 'Map(' + val.size + ') { ' + entries.join(', ') + ' }' : 'Map(0) {}';
    }
    if (val instanceof Set) {
      const items = [];
      let count = 0;
      for (const item of val.values()) {
        if (count >= 40) { items.push('...'); break; }
        items.push(__safeFmt(item, visited, true, d + 1));
        count += 1;
      }
      return items.length ? 'Set(' + val.size + ') { ' + items.join(', ') + ' }' : 'Set(0) {}';
    }
    if (Array.isArray(val)) {
      const parts = [];
      const limit = Math.min(val.length, 60);
      for (let i = 0; i < limit; i += 1) {
        if (!Object.prototype.hasOwnProperty.call(val, i)) {
          parts.push('<empty>');
        } else {
          parts.push(__safeFmt(val[i], visited, true, d + 1));
        }
      }
      if (val.length > limit) parts.push('... ' + (val.length - limit) + ' more');
      return parts.length ? '[ ' + parts.join(', ') + ' ]' : '[]';
    }
    const keys = Object.keys(val);
    const limit = Math.min(keys.length, 40);
    const pairs = [];
    for (let i = 0; i < limit; i += 1) {
      const k = keys[i];
      const safeKey = /^[A-Za-z_$][\\w$]*$/.test(k) ? k : JSON.stringify(k);
      pairs.push(safeKey + ': ' + __safeFmt(val[k], visited, true, d + 1));
    }
    if (keys.length > limit) pairs.push('...');
    const ctor = val.constructor && val.constructor.name && val.constructor.name !== 'Object'
      ? val.constructor.name + ' '
      : '';
    return pairs.length ? ctor + '{ ' + pairs.join(', ') + ' }' : ctor + '{}';
  } catch {
    return Object.prototype.toString.call(val);
  } finally {
    visited.delete(val);
  }
}
`;

export function createRunnerScript(
  userCode: string,
  testCode: string,
  enableTrace: boolean,
  options: { isDomIframe?: boolean; runId?: string; maxWaitMs?: number } = {}
): { script: string; lineOffset: number } {
  const { isDomIframe = false, runId = 'worker', maxWaitMs = 2200 } = options;
  const instrumented = enableTrace ? instrumentForTrace(userCode) : null;
  const codeToRun = instrumented ?? userCode;

  const postExpr = isDomIframe
    ? `window.parent.postMessage(Object.assign({ __jsLolRunner: true, runId: ${JSON.stringify(runId)} }, payload), '*')`
    : `self.postMessage(payload)`;

  const storageSetup = isDomIframe
    ? `
// Opaque-origin sandboxed iframes block native localStorage with SecurityError
const __memStore = {};
let __hasNativeStorage = false;
try {
  window.localStorage.setItem('__t', '1');
  window.localStorage.removeItem('__t');
  __hasNativeStorage = true;
} catch { __hasNativeStorage = false; }
if (!__hasNativeStorage) {
  try {
    Object.defineProperty(window, 'localStorage', {
      configurable: true,
      value: {
        getItem: (k) => (Object.prototype.hasOwnProperty.call(__memStore, String(k)) ? __memStore[String(k)] : null),
        setItem: (k, v) => { __memStore[String(k)] = String(v); },
        removeItem: (k) => { delete __memStore[String(k)]; },
        clear: () => { Object.keys(__memStore).forEach((k) => delete __memStore[k]); }
      }
    });
  } catch {}
}
`
    : `
const __memStore = {};
const localStorage = {
  getItem: (k) => (Object.prototype.hasOwnProperty.call(__memStore, String(k)) ? __memStore[String(k)] : null),
  setItem: (k, v) => { __memStore[String(k)] = String(v); },
  removeItem: (k) => { delete __memStore[String(k)]; },
  clear: () => { Object.keys(__memStore).forEach((k) => delete __memStore[k]); }
};
`;

  const preamble = `
const __post = (payload) => { try { ${postExpr}; } catch {} };
const __rawSetTimeout = globalThis.setTimeout.bind(globalThis);
const __rawClearTimeout = globalThis.clearTimeout.bind(globalThis);
const __rawSetInterval = globalThis.setInterval.bind(globalThis);
const __rawClearInterval = globalThis.clearInterval.bind(globalThis);

const __logs = [];
const __assertions = [];
const __traceFrames = [];
let __logCounter = 0;
let __logCapped = false;
const __MAX_LOGS = 200;
const __MAX_WAIT_MS = ${Math.max(400, Math.round(maxWaitMs))};
const __activeTimeouts = new Set();
const __activeIntervals = new Set();
let __uncaughtAsyncError = null;
let __settled = false;
const __start = performance.now();

${SAFE_FMT_SOURCE}

function __trace(line, getVars) {
  if (__traceFrames.length >= 250) return;
  let vars = {};
  try { vars = getVars() || {}; } catch { vars = {}; }
  __traceFrames.push({ step: __traceFrames.length + 1, line, vars });
}

function __pushLog(level, args, tableData) {
  if (__logs.length >= __MAX_LOGS) {
    if (!__logCapped) {
      __logCapped = true;
      const truncEntry = {
        id: 'l-trunc',
        level: 'info',
        args: ['// output truncated after ' + __MAX_LOGS + ' entries']
      };
      __logs.push(truncEntry);
      __post({ type: 'log', entry: truncEntry });
    }
    return;
  }
  __logCounter += 1;
  const entry = {
    id: 'l-' + __logCounter,
    level,
    args: args.map((a) => __safeFmt(a, undefined, false, 0)),
    tableData
  };
  __logs.push(entry);
  __post({ type: 'log', entry });
}

const __lolConsole = {
  log: (...args) => __pushLog('log', args),
  info: (...args) => __pushLog('info', args),
  warn: (...args) => __pushLog('warn', args),
  error: (...args) => __pushLog('error', args),
  clear: () => { __logs.length = 0; },
  table: (data) => {
    if (Array.isArray(data)) {
      const normalized = data.slice(0, 25).map((row, idx) =>
        row && typeof row === 'object'
          ? Object.assign({ '#': idx }, Object.fromEntries(Object.entries(row).map(([k, v]) => [k, __safeFmt(v, undefined, true, 1)])))
          : { '#': idx, value: __safeFmt(row, undefined, true, 1) }
      );
      __pushLog('table', [__safeFmt(data, undefined, false, 0)], normalized);
    } else if (data instanceof Map) {
      const normalized = Array.from(data.entries()).slice(0, 25).map(([k, v]) => ({
        key: __safeFmt(k, undefined, true, 1),
        value: __safeFmt(v, undefined, true, 1)
      }));
      __pushLog('table', [__safeFmt(data, undefined, false, 0)], normalized);
    } else if (data instanceof Set) {
      const normalized = Array.from(data.values()).slice(0, 25).map((v, idx) => ({
        '#': idx,
        value: __safeFmt(v, undefined, true, 1)
      }));
      __pushLog('table', [__safeFmt(data, undefined, false, 0)], normalized);
    } else if (data && typeof data === 'object') {
      const normalized = Object.entries(data).slice(0, 25).map(([k, v]) => ({
        key: k,
        value: __safeFmt(v, undefined, true, 1)
      }));
      __pushLog('table', [__safeFmt(data, undefined, false, 0)], normalized);
    } else {
      __pushLog('log', [data]);
    }
  }
};
const console = __lolConsole;

function __recordAsyncError(err) {
  if (!__uncaughtAsyncError) {
    const pos = __extractLine(err);
    __uncaughtAsyncError = {
      name: err && err.name ? String(err.name) : 'Error',
      message: err && err.message ? String(err.message) : String(err),
      rawLine: pos.rawLine,
      col: pos.col
    };
  }
}

// Wrap timers so the runner waits for pending setTimeout/setInterval callbacks
const setTimeout = (fn, delay = 0, ...args) => {
  let id;
  id = __rawSetTimeout(() => {
    __activeTimeouts.delete(id);
    try {
      if (typeof fn === 'function') fn(...args);
    } catch (err) {
      __recordAsyncError(err);
    }
  }, Math.max(0, Number(delay) || 0));
  __activeTimeouts.add(id);
  return id;
};

const clearTimeout = (id) => {
  __activeTimeouts.delete(id);
  __rawClearTimeout(id);
};

const setInterval = (fn, delay = 0, ...args) => {
  const safeDelay = Math.max(10, Number(delay) || 10);
  const id = __rawSetInterval(() => {
    if (__settled) {
      __rawClearInterval(id);
      __activeIntervals.delete(id);
      return;
    }
    try {
      if (typeof fn === 'function') fn(...args);
    } catch (err) {
      __recordAsyncError(err);
      __rawClearInterval(id);
      __activeIntervals.delete(id);
    }
  }, safeDelay);
  __activeIntervals.add(id);
  return id;
};

const clearInterval = (id) => {
  __activeIntervals.delete(id);
  __rawClearInterval(id);
};

globalThis.addEventListener?.('unhandledrejection', (ev) => {
  ev.preventDefault?.();
  __recordAsyncError(ev.reason || new Error('Unhandled promise rejection'));
});

function assert(cond, message) {
  const passed = Boolean(cond);
  __assertions.push({ passed, message: message || (passed ? 'Assertion passed' : 'Assertion failed') });
}

function __deepEq(a, b, depth = 0) {
  if (Object.is(a, b)) return true;
  if (depth > 10) return false;
  if (typeof a !== typeof b || a === null || b === null) return false;
  if (typeof a !== 'object') return false;
  if (a instanceof Date && b instanceof Date) return Object.is(a.getTime(), b.getTime());
  if (a instanceof RegExp && b instanceof RegExp) return a.toString() === b.toString();
  if (a instanceof Map && b instanceof Map) {
    if (a.size !== b.size) return false;
    for (const [k, v] of a.entries()) {
      if (!b.has(k) || !__deepEq(v, b.get(k), depth + 1)) return false;
    }
    return true;
  }
  if (a instanceof Set && b instanceof Set) {
    if (a.size !== b.size) return false;
    for (const v of a.values()) {
      if (!b.has(v)) return false;
    }
    return true;
  }
  if (Array.isArray(a) !== Array.isArray(b)) return false;
  const ka = Object.keys(a);
  const kb = Object.keys(b);
  if (ka.length !== kb.length) return false;
  for (const k of ka) {
    if (!Object.prototype.hasOwnProperty.call(b, k)) return false;
    if (!__deepEq(a[k], b[k], depth + 1)) return false;
  }
  return true;
}

function expect(actual) {
  return {
    toBe(expected) {
      const ok = Object.is(actual, expected);
      __assertions.push({
        passed: ok,
        message: ok
          ? '✓ expected ' + __safeFmt(actual, undefined, true, 0) + ' to be ' + __safeFmt(expected, undefined, true, 0)
          : 'Expected ' + __safeFmt(expected, undefined, true, 0) + ', received ' + __safeFmt(actual, undefined, true, 0)
      });
    },
    toEqual(expected) {
      const ok = __deepEq(actual, expected);
      __assertions.push({
        passed: ok,
        message: ok
          ? '✓ values match ' + __safeFmt(expected, undefined, true, 0)
          : 'Expected ' + __safeFmt(expected, undefined, true, 0) + ', received ' + __safeFmt(actual, undefined, true, 0)
      });
    },
    toContain(item) {
      const ok = (Array.isArray(actual) || typeof actual === 'string') && actual.includes(item);
      __assertions.push({
        passed: ok,
        message: ok
          ? '✓ contains ' + __safeFmt(item, undefined, true, 0)
          : 'Expected ' + __safeFmt(actual, undefined, true, 0) + ' to contain ' + __safeFmt(item, undefined, true, 0)
      });
    },
    toHaveLength(len) {
      const actualLen = actual && typeof actual.length === 'number' ? actual.length : -1;
      const ok = actualLen === len;
      __assertions.push({
        passed: ok,
        message: ok ? '✓ length is ' + len : 'Expected length ' + len + ', received ' + actualLen
      });
    },
    toBeTruthy() {
      const ok = Boolean(actual);
      __assertions.push({
        passed: ok,
        message: ok ? '✓ truthy (' + __safeFmt(actual, undefined, true, 0) + ')' : 'Expected truthy value, received ' + __safeFmt(actual, undefined, true, 0)
      });
    },
    toBeFalsy() {
      const ok = !Boolean(actual);
      __assertions.push({
        passed: ok,
        message: ok ? '✓ falsy (' + __safeFmt(actual, undefined, true, 0) + ')' : 'Expected falsy value, received ' + __safeFmt(actual, undefined, true, 0)
      });
    },
    toBeGreaterThan(n) {
      const ok = typeof actual === 'number' && actual > n;
      __assertions.push({
        passed: ok,
        message: ok ? '✓ ' + actual + ' > ' + n : 'Expected ' + __safeFmt(actual, undefined, true, 0) + ' > ' + n
      });
    },
    toBeLessThan(n) {
      const ok = typeof actual === 'number' && actual < n;
      __assertions.push({
        passed: ok,
        message: ok ? '✓ ' + actual + ' < ' + n : 'Expected ' + __safeFmt(actual, undefined, true, 0) + ' < ' + n
      });
    },
    toThrow() {
      let threw = false;
      try {
        if (typeof actual === 'function') actual();
      } catch {
        threw = true;
      }
      __assertions.push({
        passed: threw,
        message: threw ? '✓ threw as expected' : 'Expected function to throw an error'
      });
    }
  };
}

${storageSetup}

const __MOCK_API = {
  '/api/notes': [
    { id: 1, title: 'Variables & let/const', minutes: 8 },
    { id: 2, title: 'Arrow Functions', minutes: 10 },
    { id: 3, title: 'Async / Await', minutes: 12 }
  ],
  '/api/profile': { name: 'Sara', level: 'Intermediate', streakDays: 14, city: 'Tehran' },
  '/api/weather': { city: 'Shiraz', tempC: 24, condition: 'Clear' },
  '/api/tasks': [
    { id: 1, text: 'Practice map/filter', done: true },
    { id: 2, text: 'Build form validator', done: false }
  ]
};

async function fetch(url) {
  await new Promise((r) => __rawSetTimeout(r, 40));
  const key = String(url).replace(/^https?:\\/\\/[^/]+/, '');
  if (Object.prototype.hasOwnProperty.call(__MOCK_API, key)) {
    const body = __MOCK_API[key];
    return {
      ok: true,
      status: 200,
      statusText: 'OK',
      json: async () => JSON.parse(JSON.stringify(body)),
      text: async () => JSON.stringify(body)
    };
  }
  return {
    ok: false,
    status: 404,
    statusText: 'Not Found',
    json: async () => ({ error: 'Mock endpoint not found: ' + key }),
    text: async () => 'Not Found'
  };
}

function __extractLine(err) {
  if (!err || !err.stack) return {};
  const lines = String(err.stack).split('\\n');
  for (const l of lines) {
    const m = l.match(/<anonymous>:(\\d+):(\\d+)/) || l.match(/blob:[^:]+:(\\d+):(\\d+)/) || l.match(/about:srcdoc:(\\d+):(\\d+)/) || l.match(/:(\\d+):(\\d+)\\)?$/);
    if (m) {
      return { rawLine: parseInt(m[1], 10), col: parseInt(m[2], 10) };
    }
  }
  return {};
}

async function __waitForTimers() {
  const deadline = __start + __MAX_WAIT_MS;
  let quietSince = null;
  while (performance.now() < deadline) {
    if (__uncaughtAsyncError) break;
    if (__activeTimeouts.size === 0 && __activeIntervals.size === 0) {
      if (quietSince === null) quietSince = performance.now();
      if (performance.now() - quietSince >= 35) break;
    } else {
      quietSince = null;
    }
    await new Promise((r) => __rawSetTimeout(r, 20));
  }
  const hadActiveIntervals = __activeIntervals.size > 0;
  for (const id of Array.from(__activeTimeouts)) __rawClearTimeout(id);
  for (const id of Array.from(__activeIntervals)) __rawClearInterval(id);
  __activeTimeouts.clear();
  __activeIntervals.clear();
  if (hadActiveIntervals && !__uncaughtAsyncError) {
    __pushLog('info', ['// stopped active interval after ' + __MAX_WAIT_MS + 'ms']);
  }
}
`;
  const strictHeader = /^\s*(?:\/\/[^\n]*\n|\/\*[\s\S]*?\*\/\s*)*(['"])use strict\1\s*;?/.test(codeToRun)
    ? "'use strict'; "
    : '';
  const preambleWithWrapper = `${preamble}(async () => { ${strictHeader}try {\n`;

  const lineOffset = preambleWithWrapper.split('\n').length - 1;

  const epilogue = `
    await __waitForTimers();
${testCode ? `\n    // --- Automated Tests ---\n${testCode}\n` : ''}
    if (__uncaughtAsyncError) {
      __settled = true;
      __post({
        type: 'done',
        ok: false,
        durationMs: Math.round(performance.now() - __start),
        logs: __logs,
        assertions: __assertions,
        trace: __traceFrames,
        error: __uncaughtAsyncError
      });
      return;
    }
    __settled = true;
    __post({
      type: 'done',
      ok: true,
      durationMs: Math.round(performance.now() - __start),
      logs: __logs,
      assertions: __assertions,
      trace: __traceFrames
    });
  } catch (err) {
    __settled = true;
    for (const id of Array.from(__activeTimeouts)) __rawClearTimeout(id);
    for (const id of Array.from(__activeIntervals)) __rawClearInterval(id);
    const pos = __extractLine(err);
    __post({
      type: 'done',
      ok: false,
      durationMs: Math.round(performance.now() - __start),
      logs: __logs,
      assertions: __assertions,
      trace: __traceFrames,
      error: {
        name: err && err.name ? String(err.name) : 'Error',
        message: err && err.message ? String(err.message) : String(err),
        rawLine: pos.rawLine,
        col: pos.col
      }
    });
  }
})();
`;

  return { script: `${preambleWithWrapper}${codeToRun}\n${epilogue}`, lineOffset };
}

export interface RunJavaScriptOptions {
  testCode?: string;
  enableTrace?: boolean;
  timeoutMs?: number;
  useDom?: boolean;
  html?: string;
  css?: string;
  onLog?: (entry: ConsoleEntry) => void;
}

function mapResult(
  code: string,
  lineOffset: number,
  data: {
    ok: boolean;
    durationMs: number;
    logs: ConsoleEntry[];
    assertions: AssertionResult[];
    trace: TraceFrame[];
    error?: { name: string; message: string; rawLine?: number; col?: number };
  }
): ExecutionResult {
  const testsTotal = data.assertions.length;
  const testsSucceeded = data.assertions.filter((a) => a.passed).length;
  const testsPassed = data.ok && testsTotal > 0 && testsSucceeded === testsTotal;

  let translatedError: TranslatedError | undefined;
  if (!data.ok && data.error) {
    const userLineCount = code.split('\n').length;
    let mappedLine: number | undefined;
    if (typeof data.error.rawLine === 'number') {
      const candidate = data.error.rawLine - lineOffset;
      if (candidate >= 1 && candidate <= userLineCount) {
        mappedLine = candidate;
      }
    }
    translatedError = translateError(
      data.error.name,
      data.error.message,
      mappedLine,
      data.error.col
    );
  }

  return {
    ok: data.ok,
    durationMs: data.durationMs,
    logs: data.logs,
    assertions: data.assertions,
    trace: data.trace,
    error: translatedError,
    testsPassed,
    testsTotal,
    testsSucceeded,
  };
}

function makeTimeoutResult(
  startTime: number,
  timeoutMs: number,
  streamedLogs: ConsoleEntry[]
): ExecutionResult {
  return {
    ok: false,
    timedOut: true,
    durationMs: Math.round(performance.now() - startTime),
    logs: streamedLogs,
    assertions: [],
    trace: [],
    testsPassed: false,
    testsTotal: 0,
    testsSucceeded: 0,
    error: {
      name: 'TimeoutError',
      rawMessage: `Execution stopped after ${timeoutMs}ms (possible infinite loop).`,
      message: {
        fa: `اجرای کد بعد از ${timeoutMs} میلی‌ثانیه متوقف شد (احتمالاً افتاده توی حلقه بی‌نهایت).`,
        en: `Execution halted after ${timeoutMs}ms (possible infinite loop).`,
      },
      tip: {
        fa: 'شرط خروج حلقه‌های `while` و `for` رو چک کن که یه جایی بالاخره تموم بشن.',
        en: 'Check your `while`/`for` loop conditions to ensure they terminate.',
      },
    },
  };
}

function runInDomIframe(
  code: string,
  options: RunJavaScriptOptions
): Promise<ExecutionResult> {
  const {
    testCode = '',
    enableTrace = false,
    timeoutMs = EXECUTION_TIMEOUT_MS,
    html = '',
    css = '',
    onLog,
  } = options;

  return new Promise((resolve) => {
    const startTime = performance.now();
    const runId = `dom-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    const maxWaitMs = Math.max(400, timeoutMs - 300);
    const { script, lineOffset } = createRunnerScript(code, testCode, enableTrace, {
      isDomIframe: true,
      runId,
      maxWaitMs,
    });
    const streamedLogs: ConsoleEntry[] = [];
    let settled = false;

    const iframe = document.createElement('iframe');
    iframe.setAttribute('sandbox', 'allow-scripts');
    iframe.setAttribute('aria-hidden', 'true');
    iframe.style.cssText =
      'position:fixed;width:320px;height:240px;left:-9999px;top:-9999px;border:0;visibility:hidden;pointer-events:none;';

    const cleanup = () => {
      window.removeEventListener('message', onMessage);
      if (iframe.parentNode) {
        iframe.parentNode.removeChild(iframe);
      }
    };

    const timer = window.setTimeout(() => {
      if (settled) return;
      settled = true;
      cleanup();
      resolve(makeTimeoutResult(startTime, timeoutMs, streamedLogs));
    }, timeoutMs);

    const onMessage = (event: MessageEvent) => {
      if (settled) return;
      if (event.source !== iframe.contentWindow) return;
      const msg = event.data as
        | { __jsLolRunner?: boolean; runId?: string; type?: string; entry?: ConsoleEntry }
        | undefined;
      if (!msg || !msg.__jsLolRunner || msg.runId !== runId) return;

      if (msg.type === 'log' && msg.entry) {
        streamedLogs.push(msg.entry);
        onLog?.(msg.entry);
        return;
      }

      if (msg.type === 'done') {
        settled = true;
        window.clearTimeout(timer);
        cleanup();
        resolve(
          mapResult(code, lineOffset, {
            ok: Boolean((msg as { ok?: boolean }).ok),
            durationMs: (msg as { durationMs?: number }).durationMs ?? Math.round(performance.now() - startTime),
            logs: (msg as { logs?: ConsoleEntry[] }).logs ?? streamedLogs,
            assertions: (msg as { assertions?: AssertionResult[] }).assertions ?? [],
            trace: (msg as { trace?: TraceFrame[] }).trace ?? [],
            error: (msg as { error?: { name: string; message: string; rawLine?: number; col?: number } }).error,
          })
        );
      }
    };

    window.addEventListener('message', onMessage);

    const safeCss = escapeStyleContent(css);
    const safeScript = escapeScriptContent(script);
    const preUserPrefix = `<!doctype html><html><head><meta charset="utf-8" /><style>${safeCss}</style></head><body>${html}<script>
window.addEventListener('error', function (ev) {
  window.parent.postMessage({
    __jsLolRunner: true,
    runId: ${JSON.stringify(runId)},
    type: 'done',
    ok: false,
    durationMs: 0,
    logs: [],
    assertions: [],
    trace: [],
    error: {
      name: (ev.error && ev.error.name) || 'SyntaxError',
      message: ev.message || 'Syntax error',
      rawLine: ev.lineno ? Math.max(1, ev.lineno - __LINE_BASE__) : undefined,
      col: ev.colno || undefined
    }
  }, '*');
});
</script><script>\n`;
    const baseLineOffset = preUserPrefix.split('\n').length - 1;
    const guardedSrcDoc = `${preUserPrefix.replace('__LINE_BASE__', String(baseLineOffset))}${safeScript}\n</script></body></html>`;

    iframe.srcdoc = guardedSrcDoc;
    document.body.appendChild(iframe);
  });
}

export function runJavaScript(
  code: string,
  options: RunJavaScriptOptions = {}
): Promise<ExecutionResult> {
  if (options.useDom && typeof document !== 'undefined') {
    return runInDomIframe(code, options);
  }

  const {
    testCode = '',
    enableTrace = true,
    timeoutMs = EXECUTION_TIMEOUT_MS,
    onLog,
  } = options;

  return new Promise((resolve) => {
    const startTime = performance.now();
    const maxWaitMs = Math.max(400, timeoutMs - 300);
    const { script, lineOffset } = createRunnerScript(code, testCode, enableTrace, {
      isDomIframe: false,
      maxWaitMs,
    });
    const streamedLogs: ConsoleEntry[] = [];
    let blobUrl = '';
    let worker: Worker | null = null;
    let settled = false;

    const cleanup = () => {
      if (worker) {
        worker.terminate();
        worker = null;
      }
      if (blobUrl) {
        URL.revokeObjectURL(blobUrl);
        blobUrl = '';
      }
    };

    const timer = window.setTimeout(() => {
      if (settled) return;
      settled = true;
      cleanup();
      resolve(makeTimeoutResult(startTime, timeoutMs, streamedLogs));
    }, timeoutMs);

    try {
      const blob = new Blob([script], { type: 'application/javascript' });
      blobUrl = URL.createObjectURL(blob);
      worker = new Worker(blobUrl);

      worker.onmessage = (event: MessageEvent) => {
        if (settled) return;
        const data = event.data as {
          type?: string;
          entry?: ConsoleEntry;
          ok?: boolean;
          durationMs?: number;
          logs?: ConsoleEntry[];
          assertions?: AssertionResult[];
          trace?: TraceFrame[];
          error?: { name: string; message: string; rawLine?: number; col?: number };
        };

        if (data?.type === 'log' && data.entry) {
          streamedLogs.push(data.entry);
          onLog?.(data.entry);
          return;
        }

        settled = true;
        window.clearTimeout(timer);
        cleanup();

        resolve(
          mapResult(code, lineOffset, {
            ok: Boolean(data?.ok),
            durationMs: data?.durationMs ?? Math.round(performance.now() - startTime),
            logs: data?.logs ?? streamedLogs,
            assertions: data?.assertions ?? [],
            trace: data?.trace ?? [],
            error: data?.error,
          })
        );
      };

      worker.onerror = (event: ErrorEvent) => {
        if (settled) return;
        settled = true;
        window.clearTimeout(timer);
        cleanup();

        const msg = event.message || 'SyntaxError: Unexpected token';
        const nameMatch = msg.match(
          /^(SyntaxError|ReferenceError|TypeError|RangeError|URIError|Error):/
        );
        const name = nameMatch ? nameMatch[1] : 'SyntaxError';
        const cleanMsg = msg.replace(/^(Uncaught\s+)?[A-Za-z]+:\s*/, '');
        const userLineCount = code.split('\n').length;
        const mappedLine =
          typeof event.lineno === 'number' && event.lineno > lineOffset
            ? Math.min(userLineCount, Math.max(1, event.lineno - lineOffset))
            : undefined;

        resolve({
          ok: false,
          durationMs: Math.round(performance.now() - startTime),
          logs: streamedLogs,
          assertions: [],
          trace: [],
          testsPassed: false,
          testsTotal: 0,
          testsSucceeded: 0,
          error: translateError(name, cleanMsg, mappedLine, event.colno || undefined),
        });
      };
    } catch (err) {
      if (settled) return;
      settled = true;
      window.clearTimeout(timer);
      cleanup();
      resolve({
        ok: false,
        durationMs: Math.round(performance.now() - startTime),
        logs: streamedLogs,
        assertions: [],
        trace: [],
        testsPassed: false,
        testsTotal: 0,
        testsSucceeded: 0,
        error: translateError(
          err instanceof Error ? err.name : 'Error',
          err instanceof Error ? err.message : String(err)
        ),
      });
    }
  });
}
