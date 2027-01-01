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
  // Namespace & module basics
  {
    label: 'namespace',
    insertText: 'namespace t\n\n',
    kind: 'keyword',
    detail: 'File namespace declaration',
    docEn: 'Declares the namespace for the file. Blood does not use separate import statements.',
    docFa: 'نام فضای‌نام فایل رو مشخص می‌کنه. Blood دستور `import` جداگانه نداره.',
  },
  {
    label: 'pub fn main',
    insertText:
      'pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {\n    std.sys.Stdio.write_out("Hello, world!\\n")?\n}',
    kind: 'snippet',
    detail: 'Verified v0.0.30 entry point',
    docEn: 'Standard entry point that can write to stdout and propagate IoError with ?.',
    docFa: 'نقطه شروع استاندارد برنامه در `v0.0.30` که می‌تونه توی خروجی متن چاپ کنه.',
  },
  {
    label: 'std.sys.Stdio.write_out',
    insertText: 'std.sys.Stdio.write_out("")?',
    kind: 'api',
    detail: 'needs { std.sys.Stdio } fails { std.sys.IoError }',
    docEn: 'Writes text to standard output. Supports "$var" and "${expr}" interpolation. Use \\n for a newline.',
    docFa: 'متن رو توی خروجی چاپ می‌کنه. با `$var` و `${expr}` متغیر می‌ذاره وسط متن و با `\\n` می‌ره خط بعد.',
    cursorBack: 3,
  },
  // Effect & capability keywords
  {
    label: 'needs',
    insertText: 'needs { std.sys.Stdio }',
    kind: 'effect',
    detail: 'Capability clause (after -> T)',
    docEn: 'Declares external services a function needs. Placed after -> T in the signature.',
    docFa: 'مشخص می‌کنه تابع به چه سرویس بیرونی نیاز داره. بعد از `-> T` نوشته می‌شه.',
    cursorBack: 2,
  },
  {
    label: 'fails',
    insertText: 'fails { std.sys.IoError }',
    kind: 'effect',
    detail: 'Error clause (after -> T)',
    docEn: 'Declares typed errors a function may fail with. Callers handle them with ?, ??, or catch.',
    docFa: 'خطاهای احتمالی تابع رو اعلام می‌کنه. فراخواننده با `?`، `??` یا `catch` مدیریتش می‌کنه.',
    cursorBack: 2,
  },
  {
    label: 'provide',
    insertText: 'provide { std.sys.MemFs } {\n    \n}',
    kind: 'effect',
    detail: 'Swap service layer',
    docEn: 'Provides a test-safe layer such as std.sys.MemFs or std.sys.Clock.Fixed inside a block.',
    docFa: 'برای کدهای داخل بلوک یه لایه جایگزین مثل `std.sys.MemFs` یا `std.sys.Clock.Fixed` وصل می‌کنه.',
    cursorBack: 2,
  },
  {
    label: 'fn',
    insertText: 'pub fn name(n: u64) -> u64 {\n    n * 2\n}',
    kind: 'snippet',
    detail: 'Function definition',
    docEn: 'Defines a typed function. The last expression is returned automatically.',
    docFa: 'یه تابع تایپ‌دار می‌سازه؛ آخرین عبارت بدون نیاز به `return` برمی‌گرده.',
  },
  {
    label: 'let',
    insertText: 'let name = ',
    kind: 'keyword',
    detail: 'Mutable local binding',
    docEn: 'Creates a local variable. In Blood v0.0.30, let is mutable by default; do not write let mut (old_syntax).',
    docFa: 'یه متغیر محلی می‌سازه که پیش‌فرض قابل تغییره. `let mut` ننویسید چون `old_syntax` می‌ده.',
  },
  {
    label: 'match',
    insertText: 'match d {\n    .Open => "open",\n    .Closed => "closed",\n}',
    kind: 'snippet',
    detail: 'Exhaustive match',
    docEn: 'Matches every enum variant using dot-prefixed arms (.Open, .Closed).',
    docFa: 'همه حالت‌های یک `enum` رو با نقطه اولشون (`.Open`، `.Closed`) بررسی می‌کنه.',
  },
  {
    label: 'enum',
    insertText: 'enum Door {\n    Open\n    Closed\n}',
    kind: 'keyword',
    detail: 'Closed sum type (no dots in decl)',
    docEn: 'Declares variants WITHOUT leading dots. Use leading dots (.Open) when constructing or matching.',
    docFa: 'حالت‌ها رو بدون نقطه تعریف می‌کنه؛ موقع استفاده و `match` با نقطه (`.Open`) نوشته می‌شن.',
  },
  {
    label: 'struct',
    insertText: 'struct Player {\n    name: str\n    points: u64\n}',
    kind: 'keyword',
    detail: 'Product record type',
    docEn: 'Groups named typed fields (newline-separated) into a record.',
    docFa: 'چند تا فیلد نام‌دار و تایپ‌دار رو کنار هم توی یک ساختار جمع می‌کنه.',
  },
  {
    label: 'for',
    insertText: 'for step in 1..4 {\n    std.sys.Stdio.write_out("step $step\\n")?\n}',
    kind: 'snippet',
    detail: 'Range loop (end exclusive)',
    docEn: 'Loops over a range such as 1..4 (prints 1, 2, 3 — the upper bound is excluded).',
    docFa: 'روی یک بازه مثل `1..4` حلقه می‌زنه (۱، ۲ و ۳ چاپ می‌شه و ۴ شامل نیست).',
  },
  {
    label: 'test',
    insertText: 'test "checks behavior" {\n    assert true\n}',
    kind: 'snippet',
    detail: 'Unit test block',
    docEn: 'Runs with `blood test`. Checks conditions using `assert`.',
    docFa: 'با `blood test` اجرا می‌شه و شرط‌ها رو با `assert` چک می‌کنه.',
  },
  {
    label: 'assert',
    insertText: 'assert ',
    kind: 'keyword',
    detail: 'Test assertion',
    docEn: 'Checks that a boolean condition is true inside a test block.',
    docFa: 'توی بلوک `test` چک می‌کنه یه شرط درست (`true`) باشه.',
  },
  {
    label: 'return',
    insertText: 'return ',
    kind: 'keyword',
    detail: 'Early return',
    docEn: 'Exits a function early with a value. Optional on the final expression.',
    docFa: 'زودتر از تابع برمی‌گرده؛ برای خط آخر تابع اجباری نیست.',
  },
  {
    label: '.Some',
    insertText: '.Some()',
    kind: 'variant',
    detail: 'Option present variant',
    docEn: 'Wraps a present value in Option. Use the leading dot (bare Some fails unbound_name).',
    docFa: 'مقدار موجود توی `Option` رو می‌سازه؛ حتماً با نقطه اول (`.Some`).',
    cursorBack: 1,
  },
  {
    label: '.None',
    insertText: '.None',
    kind: 'variant',
    detail: 'Option empty variant',
    docEn: 'Represents an absent Option value. Use the leading dot (bare None fails unbound_name).',
    docFa: 'حالت خالی `Option` رو نشون می‌ده؛ حتماً با نقطه اول (`.None`).',
  },
  {
    label: 'Map.new',
    insertText: 'Map.new()',
    kind: 'api',
    detail: 'Create prelude Map',
    docEn: 'Creates a new Map from @prelude. Supports .insert(), .lookup(), and .contains().',
    docFa: 'یه `Map` جدید از `@prelude` می‌سازه؛ متدهای `.insert()`، `.lookup()` و `.contains()` داره.',
  },
  // Standard library services (v0.0.30 official reference)
  {
    label: 'std.sys.Stdio',
    insertText: 'std.sys.Stdio',
    kind: 'effect',
    detail: 'Standard I/O service',
    docEn: 'Service required by std.sys.Stdio.write_out. Missing it triggers service_wiring.',
    docFa: 'سرویس لازم برای چاپ با `write_out`. اگه توی `needs` نباشه خطای `service_wiring` می‌گیرید.',
  },
  {
    label: 'std.sys.IoError',
    insertText: 'std.sys.IoError',
    kind: 'type',
    detail: 'Standard I/O error',
    docEn: 'Error type declared in fails { std.sys.IoError } for Stdio and Fs operations.',
    docFa: 'نوع خطای واقعی برای کارهای ورودی/خروجی و فایل توی `fails { std.sys.IoError }`.',
  },
  {
    label: 'std.sys.Fs.read_text',
    insertText: 'std.sys.Fs.read_text("path.txt")?',
    kind: 'api',
    detail: 'needs { std.sys.Fs } fails { std.sys.IoError }',
    docEn: 'Reads UTF-8 text from the active filesystem or std.sys.MemFs.',
    docFa: 'متن UTF-8 رو از فایل‌سیستم واقعی یا `std.sys.MemFs` می‌خونه.',
  },
  {
    label: 'std.sys.Fs.exists',
    insertText: 'std.sys.Fs.exists("path.txt")',
    kind: 'api',
    detail: '-> bool needs { std.sys.Fs }',
    docEn: 'Checks whether a path exists in the active filesystem or MemFs.',
    docFa: 'چک می‌کنه یه مسیر توی دیسک یا `MemFs` وجود داره یا نه.',
  },
  {
    label: 'std.sys.write_text',
    insertText: 'std.sys.write_text("path.txt", "hello")?',
    kind: 'api',
    detail: 'needs { std.sys.Fs } fails { std.sys.IoError }',
    docEn: 'Convenience helper to write UTF-8 text to disk or MemFs.',
    docFa: 'راه سریع برای نوشتن متن توی فایل یا `MemFs`.',
  },
  {
    label: 'std.sys.MemFs',
    insertText: 'std.sys.MemFs',
    kind: 'effect',
    detail: 'In-memory filesystem layer',
    docEn: 'In-memory Fs layer passed bare inside provide { std.sys.MemFs } { ... }.',
    docFa: 'لایه فایل‌سیستم توی حافظه برای تست، داخل `provide { std.sys.MemFs }`.',
  },
  {
    label: 'std.sys.Clock.Fixed',
    insertText: 'std.sys.Clock.Fixed',
    kind: 'effect',
    detail: 'Fixed clock test layer',
    docEn: 'Real v0.0.30 fixed clock layer passed inside provide { std.sys.Clock.Fixed }.',
    docFa: 'لایه ساعت ثابت واقعی توی `v0.0.30` برای تست‌های وابسته به زمان.',
  },
  {
    label: 'std.text.ascii_lower_str',
    insertText: 'std.text.ascii_lower_str("")',
    kind: 'api',
    detail: 'ASCII lowercase helper',
    docEn: 'Converts ASCII text to lowercase. Note: str does not have a .to_lower() method.',
    docFa: 'متن انگلیسی رو به حروف کوچک تبدیل می‌کنه؛ روی `str` متد `.to_lower()` نداریم.',
    cursorBack: 2,
  },
  // Types
  { label: 'u64', insertText: 'u64', kind: 'type', detail: '64-bit unsigned int', docEn: 'Non-negative 64-bit integer type used in verified v0.0.30 examples.', docFa: 'عدد صحیح نامنفی ۶۴ بیتی (مثل نمونه‌های تأییدشده `v0.0.30`).' },
  { label: 'i64', insertText: 'i64', kind: 'type', detail: '64-bit signed int', docEn: 'Signed 64-bit integer type.', docFa: 'عدد صحیح علامت‌دار ۶۴ بیتی.' },
  { label: 'f64', insertText: 'f64', kind: 'type', detail: '64-bit float', docEn: 'Double-precision floating-point number.', docFa: 'عدد اعشاری ۶۴ بیتی.' },
  { label: 'str', insertText: 'str', kind: 'type', detail: 'UTF-8 string', docEn: 'UTF-8 string type. No + operator on str; use interpolation or .push().', docFa: 'رشته UTF-8. عملگر `+` روی `str` نیست؛ از interpolation یا `.push()` استفاده کنید.' },
  { label: 'bool', insertText: 'bool', kind: 'type', detail: 'Boolean', docEn: 'Logical true or false.', docFa: 'درست (`true`) یا نادرست (`false`).' },
  { label: 'Option', insertText: 'Option<u64>', kind: 'type', detail: '@prelude optional type', docEn: 'Holds .Some(value) or .None.', docFa: 'مقدار `.Some(value)` یا `.None` رو نگه می‌داره.' },
  { label: 'Vec', insertText: 'Vec<u64>', kind: 'type', detail: '@prelude growable list', docEn: 'Growable list with [], .push(), .len(), and .get_cloned(i).', docFa: 'لیست قابل رشد با `[]`، `.push()`، `.len()` و `.get_cloned(i)`.' },
  { label: 'Map', insertText: 'Map<str, u64>', kind: 'type', detail: '@prelude key-value map', docEn: 'Key-value map created with Map.new().', docFa: 'دیکشنری کلید-مقدار که با `Map.new()` ساخته می‌شه.' },
];

export const BLOOD_HOVER_DOCS: Record<string, BloodHoverDoc> = {
  namespace: {
    title: 'namespace',
    signature: 'namespace t',
    kind: 'keyword',
    docEn: 'Declares the dotted namespace of this file. Blood has no import statements.',
    docFa: 'فضای‌نام فایل رو مشخص می‌کنه. Blood دستور `import` نداره.',
  },
  write_out: {
    title: 'std.sys.Stdio.write_out',
    signature: 'write_out(text: str) needs { std.sys.Stdio } fails { std.sys.IoError }',
    kind: 'api',
    docEn: 'Prints text to stdout. Remember \\n at the end for a newline, and ? to propagate IoError.',
    docFa: 'متن رو چاپ می‌کنه. برای رفتن به خط بعد `\\n` بذارید و آخرش `?` برای `IoError`.',
  },
  needs: {
    title: 'needs',
    signature: 'fn name(...) -> T needs { std.sys.Stdio }',
    kind: 'effect',
    docEn: 'Lists external services a function uses. Goes after -> T. Missing it causes service_wiring.',
    docFa: 'سرویس‌های بیرونی لازم تابع رو نشون می‌ده و بعد از `-> T` میاد. نبودش خطای `service_wiring` می‌ده.',
  },
  fails: {
    title: 'fails',
    signature: 'fn name(...) -> T fails { std.sys.IoError }',
    kind: 'effect',
    docEn: 'Lists typed errors this function may emit. Goes after -> T. Handle with ?, ??, or catch.',
    docFa: 'خطاهای احتمالی تابع رو می‌گه و بعد از `-> T` میاد. با `?`، `??` یا `catch` مدیریتش کنید.',
  },
  provide: {
    title: 'provide',
    signature: 'provide { std.sys.MemFs } { ... }',
    kind: 'effect',
    docEn: 'Swaps a service layer (like MemFs or Clock.Fixed) for everything inside the block.',
    docFa: 'یه لایه جایگزین مثل `std.sys.MemFs` یا `std.sys.Clock.Fixed` رو برای داخل این بلوک وصل می‌کنه.',
  },
  match: {
    title: 'match',
    signature: 'match d { .Open => "open", .Closed => "closed", }',
    kind: 'keyword',
    docEn: 'Branches on an enum or Option. Every variant must be covered using dot prefixes.',
    docFa: 'به ازای هر حالت تصمیم می‌گیره. همه حالت‌های `enum` باید با نقطه اول نوشته بشن.',
  },
  let: {
    title: 'let',
    signature: 'let score: u64 = 10',
    kind: 'keyword',
    docEn: 'Creates a local variable. In v0.0.30, let is mutable by default (you can write score += 5).',
    docFa: 'متغیر محلی می‌سازه. توی `v0.0.30` پیش‌فرض قابل تغییره (مثل `score += 5`).',
  },
  mut: {
    title: 'mut (rejected in v0.0.30)',
    signature: 'let x = 10   // not let mut x = 10',
    kind: 'keyword',
    docEn: 'Writing `let mut` is rejected with old_syntax in v0.0.30. Use plain `let` instead.',
    docFa: 'نوشتن `let mut` توی `v0.0.30` با خطای `old_syntax` رد می‌شه. فقط `let` بنویسید.',
  },
  fn: {
    title: 'fn',
    signature: 'pub fn name(params) -> T needs { ... } fails { ... }',
    kind: 'keyword',
    docEn: 'Defines a function. Pure functions omit needs; infallible functions omit fails.',
    docFa: 'یه تابع تعریف می‌کنه. اگه سرویس بیرونی نخواد `needs` لازم نیست، اگه خطا نداره `fails` لازم نیست.',
  },
  enum: {
    title: 'enum',
    signature: 'enum Door { Open \\n Closed }',
    kind: 'keyword',
    docEn: 'Declares variants WITHOUT leading dots. Prefix them with a dot (.Open) when matching or constructing.',
    docFa: 'حالت‌ها رو بدون نقطه تعریف کنید؛ موقع استفاده و `match` با نقطه (`.Open`) بنویسید.',
  },
  struct: {
    title: 'struct',
    signature: 'struct Player { name: str \\n points: u64 }',
    kind: 'keyword',
    docEn: 'Record type grouping named typed fields separated by newlines.',
    docFa: 'یه قالب ساده برای کنار هم گذاشتن چند تا فیلد نام‌دار.',
  },
  test: {
    title: 'test',
    signature: 'test "name" { assert ... }',
    kind: 'keyword',
    docEn: 'Executable test block run via `blood test`.',
    docFa: 'بلوک تست که با دستور `blood test` اجرا می‌شه.',
  },
  assert: {
    title: 'assert',
    signature: 'assert add(2, 3) == 5',
    kind: 'keyword',
    docEn: 'Fails the current test if the boolean condition is false.',
    docFa: 'توی تست چک می‌کنه شرط درست باشه؛ وگرنه تست رد می‌شه.',
  },
  '??': {
    title: '?? (Fallback)',
    signature: 'fallible_expr ?? fallback_value',
    kind: 'effect',
    docEn: 'Recovers from a failed expression by substituting a fallback value inline.',
    docFa: 'اگه عبارت سمت چپ خطا بده، همونجا مقدار سمت راست رو می‌ذاره جاش.',
  },
  'std.sys.Stdio': {
    title: 'std.sys.Stdio',
    signature: 'service std.sys.Stdio',
    kind: 'effect',
    docEn: 'Standard I/O capability required by write_out.',
    docFa: 'سرویس ورودی/خروجی استاندارد که برای `write_out` لازمه.',
  },
  'std.sys.IoError': {
    title: 'std.sys.IoError',
    signature: 'error std.sys.IoError',
    kind: 'type',
    docEn: 'Real I/O error type declared in fails { std.sys.IoError }.',
    docFa: 'نوع خطای واقعی برای کارهای فایل و خروجی توی `v0.0.30`.',
  },
  'std.sys.Fs.read_text': {
    title: 'std.sys.Fs.read_text',
    signature: 'fn read_text(path: str) -> str needs { std.sys.Fs } fails { std.sys.IoError }',
    kind: 'api',
    docEn: 'Reads UTF-8 text from disk or the active std.sys.MemFs layer.',
    docFa: 'متن فایل رو از دیسک یا `std.sys.MemFs` می‌خونه.',
  },
  'std.sys.write_text': {
    title: 'std.sys.write_text',
    signature: 'fn write_text(path: str, content: str) needs { std.sys.Fs } fails { std.sys.IoError }',
    kind: 'api',
    docEn: 'Writes UTF-8 text to disk or the active std.sys.MemFs layer.',
    docFa: 'متن رو توی فایل یا `std.sys.MemFs` می‌نویسه.',
  },
  'std.sys.Fs.exists': {
    title: 'std.sys.Fs.exists',
    signature: 'fn exists(path: str) -> bool needs { std.sys.Fs }',
    kind: 'api',
    docEn: 'Checks whether a file exists in the active filesystem layer.',
    docFa: 'می‌بینه فایل توی دیسک یا `MemFs` هست یا نه.',
  },
  'std.sys.MemFs': {
    title: 'std.sys.MemFs',
    signature: 'layer std.sys.MemFs for std.sys.Fs',
    kind: 'effect',
    docEn: 'In-memory filesystem layer for deterministic tests without touching disk.',
    docFa: 'یه فایل‌سیستم موقت توی حافظه برای تست بدون دست زدن به دیسک.',
  },
  'std.sys.Clock.Fixed': {
    title: 'std.sys.Clock.Fixed',
    signature: 'layer std.sys.Clock.Fixed for std.sys.Clock',
    kind: 'effect',
    docEn: 'Real v0.0.30 fixed clock layer for repeatable time-dependent tests.',
    docFa: 'لایه ساعت ثابت واقعی توی `v0.0.30` برای تست‌های وابسته به زمان.',
  },
};

export interface WorkspaceSymbolBundle {
  functions: FunctionSymbol[];
  enums: EnumSymbol[];
  structs: StructSymbol[];
}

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
        detail: `enum { ${en.variants.join(', ')} }`,
        docEn: `Enum defined at line ${en.line}. Prefix variants with a dot when matching.`,
        docFa: `یه enum که خط ${en.line} تعریف شده. موقع استفاده نقطه بذارید قبل حالت‌هاش.`,
      });
      for (const v of en.variants) {
        const clean = v.replace(/^\./, '');
        pushUnique({
          label: `.${clean}`,
          insertText: `.${clean}`,
          kind: 'variant',
          detail: `variant of ${en.name}`,
          docEn: `Variant .${clean} belonging to enum ${en.name}.`,
          docFa: `یکی از حالت‌های ${en.name}.`,
        });
      }
    }
  }

  const letRegex = /\blet\s+([a-z_][A-Za-z0-9_]*)\b/g;
  let m: RegExpExecArray | null;
  while ((m = letRegex.exec(source)) !== null) {
    const varName = m[1];
    if (varName.length < 2 || varName === 'mut') continue;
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

export function lookupHoverDoc(
  word: string,
  symbols?: WorkspaceSymbolBundle
): BloodHoverDoc | null {
  if (!word) return null;
  if (BLOOD_HOVER_DOCS[word]) return BLOOD_HOVER_DOCS[word];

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
          : 'Pure workspace function with no declared external services.',
        docFa: fn.needs.length
          ? `این تابع به ${fn.needs.join(', ')} نیاز داره.`
          : 'تابع ساده و خالص؛ با هیچ سرویس بیرونی کاری نداره.',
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
        signature: `enum ${en.name} { ${en.variants.join(', ')} }`,
        kind: 'type',
        docEn: `Workspace enum with ${en.variants.length} variant(s). Match must cover all of them.`,
        docFa: `این enum شامل ${en.variants.length} حالته و توی match باید همه‌شون باشن.`,
      };
    }

    for (const e of symbols.enums) {
      if (word.startsWith('.') && e.variants.map((v) => v.replace(/^\./, '')).includes(bare)) {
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
