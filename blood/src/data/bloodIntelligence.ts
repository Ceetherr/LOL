import type { EnumSymbol, FunctionSymbol, StructSymbol } from '../lib/bloodEngine';

export type CompletionKind = 'keyword' | 'effect' | 'type' | 'fn' | 'api' | 'snippet' | 'variant';

export interface BloodCompletionItem {
  label: string;
  insertText: string;
  kind: CompletionKind;
  detail: string;
  docEn: string;
  docFa: string;
  /** Cursor offset from end of inserted text (negative moves cursor left) */
  cursorBack?: number;
}

export interface BloodHoverDoc {
  title: string;
  signature: string;
  kind: CompletionKind;
  docEn: string;
  docFa: string;
}

export const BLOOD_COMPLETIONS: BloodCompletionItem[] = [
  // Effect & capability keywords
  {
    label: 'needs',
    insertText: 'needs { std.sys.Fs }',
    kind: 'effect',
    detail: 'Capability clause',
    docEn: 'Declares external capabilities (Fs, HTTP, Clock, Env) a function requires.',
    docFa: 'می‌گه این تابع قراره بره سراغ چه منابع بیرونی (فایل، اینترنت، ساعت یا env).',
    cursorBack: 2,
  },
  {
    label: 'fails',
    insertText: 'fails { FsError }',
    kind: 'effect',
    detail: 'Error union clause',
    docEn: 'Lists typed error values a function may return instead of panicking.',
    docFa: 'خطاهای احتمالی تابع رو لیست می‌کنه تا به‌جای کرش یه‌هویی، بشه مدیریتشون کرد.',
    cursorBack: 2,
  },
  {
    label: 'provide',
    insertText: 'provide { std.sys.MemFs } {\n    \n}',
    kind: 'effect',
    detail: 'Swap capability provider',
    docEn: 'Injects an in-memory or loopback capability provider inside this scope.',
    docFa: 'برای کدهای داخل این بلوک یه جایگزین تستی (مثل MemFs یا Loopback) وصل می‌کنه.',
    cursorBack: 2,
  },
  {
    label: 'fn',
    insertText: 'fn name(x: i64) -> i64 {\n    return x\n}',
    kind: 'snippet',
    detail: 'Function definition',
    docEn: 'Declares a typed function with optional needs/fails capability clauses.',
    docFa: 'یه تابع با ورودی و خروجی معلوم می‌سازه؛ اگه خواستید needs و fails هم می‌گیره.',
  },
  {
    label: 'let',
    insertText: 'let name = ',
    kind: 'keyword',
    detail: 'Immutable binding',
    docEn: 'Creates an immutable variable. Prefer let over let mut by default.',
    docFa: 'یه متغیر ثابت می‌سازه که ناخواسته عوض نشه. حالت پیش‌فرض توی Blood همینه.',
  },
  {
    label: 'let mut',
    insertText: 'let mut count = 0',
    kind: 'keyword',
    detail: 'Mutable binding',
    docEn: 'Creates a variable that can be reassigned. Unused mut triggers W0104.',
    docFa: 'یه متغیر قابل تغییر می‌سازه. اگه هیچ‌جا عوضش نکنید، هشدار `W0104` می‌ده.',
  },
  {
    label: 'match',
    insertText: 'match state {\n    .Queued => "queued",\n    _ => "other",\n}',
    kind: 'snippet',
    detail: 'Exhaustive match',
    docEn: 'Pattern-matches an enum or value. The compiler enforces exhaustive arms (E0204).',
    docFa: 'همه حالت‌ها رو چک می‌کنه؛ اگه یکی جا بیفته کامپایلر خطای `E0204` می‌ده.',
  },
  {
    label: 'enum',
    insertText: 'enum Status {\n    .Queued,\n    .Running,\n    .Done,\n}',
    kind: 'keyword',
    detail: 'Sum type with dot variants',
    docEn: 'Defines a closed set of variants prefixed with a dot (.Queued, .Done).',
    docFa: 'یه لیست بسته از حالت‌ها می‌سازه که همه‌شون با نقطه شروع می‌شن (مثل .Done).',
  },
  {
    label: 'struct',
    insertText: 'struct User {\n    id: i64,\n    name: str,\n}',
    kind: 'keyword',
    detail: 'Product record type',
    docEn: 'Groups named typed fields into a value record without lifetime clutter.',
    docFa: 'چند تا فیلد مرتبط رو یک‌جا توی یه قالب ساده جمع می‌کنه.',
  },
  {
    label: 'test',
    insertText: 'test "describes behavior" {\n    provide { std.sys.MemFs } {\n        assert true\n    }\n}',
    kind: 'snippet',
    detail: 'Isolated test block',
    docEn: 'Runs deterministic tests with swappable MemFs, Loopback, or Fake Clock providers.',
    docFa: 'یه بلوک تست می‌سازه که با MemFs یا Loopback بدون فایل و شبکه واقعی اجرا می‌شه.',
  },
  {
    label: 'assert',
    insertText: 'assert ',
    kind: 'keyword',
    detail: 'Test assertion',
    docEn: 'Verifies a boolean condition inside a test block.',
    docFa: 'توی تست چک می‌کنه یه شرط درست (true) باشه.',
  },
  {
    label: 'return',
    insertText: 'return ',
    kind: 'keyword',
    detail: 'Return value',
    docEn: 'Returns a value matching the function signature return type.',
    docFa: 'جواب نهایی تابع رو برمی‌گردونه.',
  },
  {
    label: 'println',
    insertText: 'println("")',
    kind: 'fn',
    detail: 'fn println(value)',
    docEn: 'Prints a value or interpolated string ("$var" or "${expr}") to stdout.',
    docFa: 'یه خط توی خروجی چاپ می‌کنه؛ با $var هم متغیر رو مستقیم می‌ندازه وسط متن.',
    cursorBack: 2,
  },
  // Standard library capability APIs
  {
    label: 'std.sys.Fs.read_text',
    insertText: 'std.sys.Fs.read_text("path.txt") ?? ""',
    kind: 'api',
    detail: 'needs { std.sys.Fs } fails { FsError }',
    docEn: 'Reads UTF-8 text from real disk or MemFs. Handle failure with ? or ??.',
    docFa: 'متن یه فایل رو از دیسک یا `MemFs` می‌خونه. خطاش رو هم با `?` یا `??` مدیریت کنید.',
  },
  {
    label: 'std.sys.Fs.write_text',
    insertText: 'std.sys.Fs.write_text("path.txt", "hello") ?? ""',
    kind: 'api',
    detail: 'needs { std.sys.Fs } fails { FsError }',
    docEn: 'Writes UTF-8 text to disk or the active MemFs provider.',
    docFa: 'متن رو می‌نویسه روی دیسک واقعی یا حافظه مجازی MemFs.',
  },
  {
    label: 'std.sys.Fs.exists',
    insertText: 'std.sys.Fs.exists("path.txt")',
    kind: 'api',
    detail: '-> bool needs { std.sys.Fs }',
    docEn: 'Returns true if the path exists in disk or MemFs.',
    docFa: 'چک می‌کنه این فایل روی دیسک یا توی MemFs هست یا نه.',
  },
  {
    label: 'std.sys.MemFs',
    insertText: 'std.sys.MemFs',
    kind: 'effect',
    detail: 'In-memory Fs provider',
    docEn: 'Virtual in-memory filesystem provider used inside provide { ... } blocks.',
    docFa: 'یه دیسک موقت توی حافظه برای تست، بدون دست زدن به فایل‌های واقعی.',
  },
  {
    label: 'std.http.get',
    insertText: 'std.http.get("http://local/api") ?? "{}"',
    kind: 'api',
    detail: 'needs { std.http } fails { HttpError }',
    docEn: 'Performs an HTTP GET request (or hits http.Call.Loopback in tests).',
    docFa: 'درخواست GET می‌فرسته؛ توی تست‌ها هم می‌ره سراغ Loopback محلی.',
  },
  {
    label: 'http.Call.Loopback',
    insertText: 'http.Call.Loopback',
    kind: 'effect',
    detail: 'Loopback HTTP provider',
    docEn: 'Replaces real outbound HTTP calls with deterministic local JSON responses.',
    docFa: 'توی تست‌ها می‌شینه جای شبکه واقعی و جواب آماده محلی برمی‌گردونه.',
  },
  {
    label: 'std.clock.now_ms',
    insertText: 'std.clock.now_ms()',
    kind: 'api',
    detail: '-> i64 needs { std.clock }',
    docEn: 'Reads current timestamp in milliseconds from real clock or std.clock.Fake.',
    docFa: 'زمان الان رو به میلی‌ثانیه از ساعت سیستم یا Fake Clock می‌گیره.',
  },
  {
    label: 'std.clock.Fake',
    insertText: 'std.clock.Fake',
    kind: 'effect',
    detail: 'Deterministic clock provider',
    docEn: 'Provides a deterministic controllable clock inside tests.',
    docFa: 'یه ساعت کنترل‌شده برای تست کدهایی که به زمان وابسته‌ان.',
  },
  {
    label: 'std.num.parse_u64',
    insertText: 'std.num.parse_u64("42") ?? 0',
    kind: 'api',
    detail: '-> u64 fails { ParseError }',
    docEn: 'Parses a string into an unsigned 64-bit integer. Always handle ParseError.',
    docFa: 'متن عددی رو تبدیل می‌کنه به u64؛ خطای ParseError رو با ?? یا ? بگیرید.',
  },
  {
    label: 'std.num.parse_i64',
    insertText: 'std.num.parse_i64("42") ?? 0',
    kind: 'api',
    detail: '-> i64 fails { ParseError }',
    docEn: 'Parses a string into a signed 64-bit integer.',
    docFa: 'متن عددی رو تبدیل می‌کنه به عدد صحیح علامت‌دار (i64).',
  },
  {
    label: 'std.json.decode',
    insertText: 'std.json.decode(body) ?? "{}"',
    kind: 'api',
    detail: 'fails { JsonError }',
    docEn: 'Decodes JSON text safely; requires error handling via ? or ??.',
    docFa: 'متن `JSON` رو باز می‌کنه؛ اگه نامعتبر باشه خطای `JsonError` می‌ده.',
  },
  // Types
  { label: 'i64', insertText: 'i64', kind: 'type', detail: '64-bit signed int', docEn: 'Default signed integer type.', docFa: 'عدد صحیح ۶۴ بیتی (مثبت یا منفی).' },
  { label: 'u64', insertText: 'u64', kind: 'type', detail: '64-bit unsigned int', docEn: 'Non-negative 64-bit integer type.', docFa: 'عدد صحیح نامنفی ۶۴ بیتی.' },
  { label: 'f64', insertText: 'f64', kind: 'type', detail: '64-bit float', docEn: 'Double-precision floating-point number.', docFa: 'عدد اعشاری ۶۴ بیتی.' },
  { label: 'str', insertText: 'str', kind: 'type', detail: 'UTF-8 string', docEn: 'Immutable UTF-8 string slice.', docFa: 'متن (رشته) UTF-8 ثابت.' },
  { label: 'bool', insertText: 'bool', kind: 'type', detail: 'Boolean', docEn: 'Logical true or false.', docFa: 'درست (true) یا نادرست (false).' },
];

export const BLOOD_HOVER_DOCS: Record<string, BloodHoverDoc> = {
  needs: {
    title: 'needs',
    signature: 'fn name(...) needs { Cap1, Cap2 }',
    kind: 'effect',
    docEn: 'Declares every external side effect (filesystem, HTTP, clock, env) the function can access. Checked statically (E0101).',
    docFa: 'می‌گه این تابع با چه منابع بیرونی (فایل، اینترنت، ساعت یا env) کار داره. یادتون بره خطای E0101 می‌گیرید.',
  },
  fails: {
    title: 'fails',
    signature: 'fn name(...) fails { ErrType }',
    kind: 'effect',
    docEn: 'Declares typed errors this function may emit. Callers must propagate with ? or handle with ?? (E0312).',
    docFa: 'خطاهای احتمالی تابع رو می‌گه. هر جا صداش زدید یا با ? ردش کنید یا با ?? یه جواب پیش‌فرض بدید (E0312).',
  },
  provide: {
    title: 'provide',
    signature: 'provide { Provider } { ... }',
    kind: 'effect',
    docEn: 'Supplies a concrete or test-safe capability handler (MemFs, Loopback, Fake Clock) for everything inside the block (E0408).',
    docFa: 'برای کدهای داخل این بلوک یه جایگزین واقعی یا تستی (مثل MemFs یا Loopback) وصل می‌کنه که E0408 نگیرید.',
  },
  match: {
    title: 'match',
    signature: 'match value { .Variant => expr, ... }',
    kind: 'keyword',
    docEn: 'Branches on an enum or value. The compiler rejects missing enum variants with E0204 unless every variant or _ => is handled.',
    docFa: 'به ازای هر حالت تصمیم می‌گیره. یه حالت هم جا بیفته کامپایلر خطای E0204 می‌ده.',
  },
  let: {
    title: 'let',
    signature: 'let name: Type = value',
    kind: 'keyword',
    docEn: 'Binds an immutable value by default. Type annotations are optional when inferred.',
    docFa: 'یه متغیر ثابت می‌سازه. اگه نوعش معلوم باشه لازم نیست بنویسیدش.',
  },
  mut: {
    title: 'mut',
    signature: 'let mut name = value',
    kind: 'keyword',
    docEn: 'Allows reassigning a variable. If it is never reassigned, the checker emits warning W0104.',
    docFa: 'اجازه می‌ده مقدارش بعداً عوض شه. اگه هیچ‌جا عوضش نکنید W0104 می‌ده.',
  },
  fn: {
    title: 'fn',
    signature: 'fn name(params) -> Ret needs { ... } fails { ... }',
    kind: 'keyword',
    docEn: 'Defines a function. Pure functions omit needs; infallible functions omit fails.',
    docFa: 'یه تابع تعریف می‌کنه. اگه با بیرون کاری نداره needs نمی‌خواد، اگه خطا نداره fails نمی‌خواد.',
  },
  enum: {
    title: 'enum',
    signature: 'enum Name { .A, .B }',
    kind: 'keyword',
    docEn: 'Closed union of dot-prefixed variants that work with exhaustive match checking.',
    docFa: 'یه لیست مشخص از حالت‌های مجاز تا توی match خیالتون راحت باشه چیزی جا نمونده.',
  },
  struct: {
    title: 'struct',
    signature: 'struct Name { field: Type }',
    kind: 'keyword',
    docEn: 'Record type grouping named fields with compile-time ownership safety.',
    docFa: 'یه قالب ساده برای کنار هم گذاشتن چند تا فیلد مرتبط.',
  },
  test: {
    title: 'test',
    signature: 'test "name" { ... }',
    kind: 'keyword',
    docEn: 'Executable test block run via `blood test`. Requires explicit provide blocks for any I/O capabilities.',
    docFa: 'بلوک تست که با `blood test` اجرا می‌شه. برای فایل و شبکه توی تست باید `provide` بذارید.',
  },
  assert: {
    title: 'assert',
    signature: 'assert condition',
    kind: 'keyword',
    docEn: 'Fails the current test if the boolean condition evaluates to false.',
    docFa: 'توی تست چک می‌کنه شرط درست باشه؛ اگه نه، تست رد می‌شه.',
  },
  println: {
    title: 'println',
    signature: 'fn println(value)',
    kind: 'fn',
    docEn: 'Writes a formatted line to stdout. Supports string interpolation with $name and ${expr}.',
    docFa: 'یه خط توی خروجی چاپ می‌کنه؛ با $name و ${expr} هم متغیر می‌ذاره وسط متن.',
  },
  '??': {
    title: '?? (Fallback)',
    signature: 'fallible_expr ?? fallback_value',
    kind: 'effect',
    docEn: 'Recovers from a failed expression by substituting a safe default value inline.',
    docFa: 'اگه عبارت سمت چپ به خطا خورد، همونجا مقدار سمت راست رو می‌ذاره جاش.',
  },
  'std.sys.Fs.read_text': {
    title: 'std.sys.Fs.read_text',
    signature: 'fn read_text(path: str) -> str needs { std.sys.Fs } fails { FsError }',
    kind: 'api',
    docEn: 'Reads UTF-8 text from disk or the active MemFs provider. Must satisfy both Fs capability and FsError handling.',
    docFa: 'متن فایل رو از دیسک یا MemFs می‌خونه. هم `std.sys.Fs` می‌خواد هم حواستون به `FsError` باشه.',
  },
  'std.sys.Fs.write_text': {
    title: 'std.sys.Fs.write_text',
    signature: 'fn write_text(path: str, content: str) needs { std.sys.Fs } fails { FsError }',
    kind: 'api',
    docEn: 'Writes UTF-8 text to disk or the active MemFs virtual store.',
    docFa: 'متن رو می‌نویسه روی دیسک یا حافظه مجازی MemFs.',
  },
  'std.sys.Fs.exists': {
    title: 'std.sys.Fs.exists',
    signature: 'fn exists(path: str) -> bool needs { std.sys.Fs }',
    kind: 'api',
    docEn: 'Checks whether a file exists in the active filesystem provider.',
    docFa: 'می‌بینه فایل روی دیسک یا توی حافظه مجازی هست یا نه.',
  },
  'std.sys.MemFs': {
    title: 'std.sys.MemFs',
    signature: 'provider std.sys.MemFs satisfies std.sys.Fs',
    kind: 'effect',
    docEn: 'Zero-I/O in-memory filesystem provider for fast, deterministic tests.',
    docFa: 'یه فایل‌سیستم موقت توی RAM برای تست‌های سریع و بدون دست زدن به دیسک.',
  },
  'std.http.get': {
    title: 'std.http.get',
    signature: 'fn get(url: str) -> str needs { std.http } fails { HttpError }',
    kind: 'api',
    docEn: 'Fetches an HTTP URL using the active HTTP provider (or http.Call.Loopback in tests).',
    docFa: 'درخواست HTTP GET می‌فرسته یا توی تست وصل می‌شه به Loopback محلی.',
  },
  'http.Call.Loopback': {
    title: 'http.Call.Loopback',
    signature: 'provider http.Call.Loopback satisfies std.http',
    kind: 'effect',
    docEn: 'Deterministic loopback provider returning mocked JSON responses without network access.',
    docFa: 'توی تست می‌شینه جای اینترنت و جواب آماده برمی‌گردونه.',
  },
  'std.clock.now_ms': {
    title: 'std.clock.now_ms',
    signature: 'fn now_ms() -> i64 needs { std.clock }',
    kind: 'api',
    docEn: 'Returns current epoch time in milliseconds from real clock or std.clock.Fake.',
    docFa: 'زمان الان رو به میلی‌ثانیه از ساعت سیستم یا Fake Clock می‌ده.',
  },
  'std.clock.Fake': {
    title: 'std.clock.Fake',
    signature: 'provider std.clock.Fake satisfies std.clock',
    kind: 'effect',
    docEn: 'Deterministic fake clock provider for repeatable time-dependent tests.',
    docFa: 'یه ساعت دستی برای این‌که تست‌های وابسته به زمان همیشه یه جواب بدن.',
  },
  'std.num.parse_u64': {
    title: 'std.num.parse_u64',
    signature: 'fn parse_u64(text: str) -> u64 fails { ParseError }',
    kind: 'api',
    docEn: 'Parses digits into an unsigned 64-bit integer. Fails cleanly with ParseError on invalid text.',
    docFa: 'متن عددی رو تبدیل می‌کنه به u64؛ اگه عدد درست نباشه ParseError می‌ده.',
  },
  'std.num.parse_i64': {
    title: 'std.num.parse_i64',
    signature: 'fn parse_i64(text: str) -> i64 fails { ParseError }',
    kind: 'api',
    docEn: 'Parses a string into a signed 64-bit integer.',
    docFa: 'متن عددی رو تبدیل می‌کنه به عدد صحیح علامت‌دار (i64).',
  },
  'std.json.decode': {
    title: 'std.json.decode',
    signature: 'fn decode(body: str) fails { JsonError }',
    kind: 'api',
    docEn: 'Parses a JSON payload and surfaces invalid input via JsonError.',
    docFa: 'متن `JSON` رو می‌خونه و اگه نامعتبر بود `JsonError` می‌ده.',
  },
};

export interface WorkspaceSymbolBundle {
  functions: FunctionSymbol[];
  enums: EnumSymbol[];
  structs: StructSymbol[];
}

/**
 * Builds context-aware autocomplete suggestions combining the Blood standard
 * catalog with functions, structs, enums, variants, and local bindings from
 * the learner's current code or workspace.
 */
export function buildDynamicCompletions(
  source: string,
  symbols?: WorkspaceSymbolBundle
): BloodCompletionItem[] {
  const seen = new Set<string>();
  const dynamic: BloodCompletionItem[] = [];

  const pushUnique = (item: BloodCompletionItem) => {
    if (seen.has(item.label)) return;
    seen.add(item.label);
    dynamic.push(item);
  };

  if (symbols) {
    for (const fn of symbols.functions) {
      const needsPart = fn.needs.length ? ` needs { ${fn.needs.join(', ')} }` : '';
      const failsPart = fn.fails.length ? ` fails { ${fn.fails.join(', ')} }` : '';
      pushUnique({
        label: fn.name,
        insertText: `${fn.name}()`,
        kind: 'fn',
        detail: `fn (${fn.params}) -> ${fn.returnType}${needsPart}${failsPart}`,
        docEn: `Workspace function declared at line ${fn.line}.`,
        docFa: `تابعی که توی همین کد (خط ${fn.line}) تعریف شده.`,
        cursorBack: fn.params.trim() ? 1 : 0,
      });
    }
    for (const st of symbols.structs) {
      pushUnique({
        label: st.name,
        insertText: st.name,
        kind: 'type',
        detail: `struct { ${st.fields.join(', ')} }`,
        docEn: `Struct defined at line ${st.line}.`,
        docFa: `یه struct که خط ${st.line} تعریف شده.`,
      });
    }
    for (const en of symbols.enums) {
      pushUnique({
        label: en.name,
        insertText: en.name,
        kind: 'type',
        detail: `enum { ${en.variants.map((v) => `.${v}`).join(', ')} }`,
        docEn: `Enum defined at line ${en.line}.`,
        docFa: `یه enum که خط ${en.line} تعریف شده.`,
      });
      for (const v of en.variants) {
        pushUnique({
          label: `.${v}`,
          insertText: `.${v}`,
          kind: 'variant',
          detail: `variant of ${en.name}`,
          docEn: `Variant .${v} belonging to enum ${en.name}.`,
          docFa: `یکی از حالت‌های ${en.name}.`,
        });
      }
    }
  }

  // Also grab local `let` variable bindings in the current file
  const letRegex = /\blet\s+(?:mut\s+)?([a-z_][A-Za-z0-9_]*)\b/g;
  let m: RegExpExecArray | null;
  while ((m = letRegex.exec(source)) !== null) {
    const varName = m[1];
    if (varName.length < 2) continue;
    pushUnique({
      label: varName,
      insertText: varName,
      kind: 'fn',
      detail: 'local variable',
      docEn: `Local variable '${varName}' in this file.`,
      docFa: `متغیر '${varName}' توی همین فایل.`,
    });
  }

  for (const item of BLOOD_COMPLETIONS) {
    pushUnique(item);
  }

  return dynamic;
}

/**
 * Resolves hover documentation for a word/dotted path under the pointer.
 */
export function lookupHoverDoc(
  word: string,
  symbols?: WorkspaceSymbolBundle
): BloodHoverDoc | null {
  if (!word) return null;
  if (BLOOD_HOVER_DOCS[word]) return BLOOD_HOVER_DOCS[word];

  // Try matching tail or dotted prefixes like Fs.read_text
  const bare = word.replace(/^\./, '');
  if (symbols) {
    const fn = symbols.functions.find((f) => f.name === word);
    if (fn) {
      const clauses = [
        fn.needs.length ? `needs { ${fn.needs.join(', ')} }` : '',
        fn.fails.length ? `fails { ${fn.fails.join(', ')} }` : '',
      ]
        .filter(Boolean)
        .join(' ');
      return {
        title: fn.name,
        signature: `fn ${fn.name}(${fn.params}) -> ${fn.returnType}${clauses ? ' ' + clauses : ''}`,
        kind: 'fn',
        docEn: fn.needs.length
          ? `Workspace function requiring ${fn.needs.join(', ')}.`
          : 'Pure workspace function with no declared external capabilities.',
        docFa: fn.needs.length
          ? `این تابع از ${fn.needs.join(', ')} استفاده می‌کنه.`
          : 'تابع ساده و خالص؛ با هیچ منبع بیرونی کاری نداره.',
      };
    }

    const st = symbols.structs.find((s) => s.name === word);
    if (st) {
      return {
        title: st.name,
        signature: `struct ${st.name} { ${st.fields.join(', ')} }`,
        kind: 'type',
        docEn: `Workspace struct declared at line ${st.line}.`,
        docFa: `یه struct که خط ${st.line} تعریف شده.`,
      };
    }

    const en = symbols.enums.find((e) => e.name === word);
    if (en) {
      return {
        title: en.name,
        signature: `enum ${en.name} { ${en.variants.map((v) => `.${v}`).join(', ')} }`,
        kind: 'type',
        docEn: `Workspace enum with ${en.variants.length} variant(s). Match must cover all of them.`,
        docFa: `این enum شامل ${en.variants.length} حالته و توی match باید همه‌شون باشن.`,
      };
    }

    for (const e of symbols.enums) {
      if (word.startsWith('.') && e.variants.includes(bare)) {
        return {
          title: `.${bare}`,
          signature: `${e.name}.${bare}`,
          kind: 'variant',
          docEn: `Variant of enum ${e.name}.`,
          docFa: `یکی از حالت‌های ${e.name}.`,
        };
      }
    }
  }

  return null;
}
