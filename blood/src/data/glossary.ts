export type GlossaryCategory = 'core' | 'memory' | 'testing' | 'types' | 'tools';

export interface GlossaryEntry {
  id: string;
  term: string;
  aliases?: string[];
  category: GlossaryCategory;
  shortEn: string;
  shortFa: string;
  detailEn: string;
  detailFa: string;
  analogyEn: string;
  analogyFa: string;
  example?: string;
}

export const GLOSSARY_CATEGORY_LABELS: Record<
  GlossaryCategory | 'all',
  { en: string; fa: string }
> = {
  all: { en: 'ALL', fa: 'همه' },
  core: { en: 'CORE', fa: 'مفاهیم پایه' },
  memory: { en: 'MEMORY', fa: 'حافظه' },
  testing: { en: 'TESTING', fa: 'تست' },
  types: { en: 'TYPES', fa: 'نوع داده' },
  tools: { en: 'TOOLS', fa: 'ابزارها' },
};

export const BLOOD_GLOSSARY: GlossaryEntry[] = [
  {
    id: 'gc',
    term: 'GC',
    aliases: ['Garbage Collector', 'NO GC', 'zero GC'],
    category: 'memory',
    shortEn: 'automatic memory cleaner that runs in the background',
    shortFa: 'زباله‌روب خودکار حافظه که وسط اجرا کار می‌کنه',
    detailEn:
      'a garbage collector periodically pauses or scans a running program to free unused memory. Blood uses Zero-RC ownership instead of a GC.',
    detailFa:
      'توی خیلی از زبان‌ها یه سیستم پس‌زمینه (GC) وسط اجرا حافظه‌های بلااستفاده رو جمع می‌کنه. Blood بدون GC هست و مالکیت رو دقیق مدیریت می‌کنه.',
    analogyEn: 'like cleaning each dish right when you finish instead of stopping the dinner party.',
    analogyFa: 'مثل اینکه هر بشقاب رو همون موقع جمع کنی، نه اینکه وسط مهمونی همه‌چی متوقف شه.',
  },
  {
    id: 'namespace',
    term: 'namespace',
    category: 'core',
    shortEn: 'dotted label grouping definitions in a .blood file',
    shortFa: 'برچسبی که تعریف‌های یه فایل `.blood` رو دسته‌بندی می‌کنه',
    detailEn:
      'Blood has no import statements. Every file declares a dotted `namespace` (like `namespace t`) and references other public items by qualified path.',
    detailFa:
      'توی Blood دستور `import` نداریم. هر فایل با یه `namespace` (مثل `namespace t`) شروع می‌شه.',
    analogyEn: 'like writing the folder name right at the top of a page.',
    analogyFa: 'مثل نوشتن اسم پوشه بالای هر برگه.',
    example: 'namespace t',
  },
  {
    id: 'write-out',
    term: 'write_out',
    aliases: ['std.sys.Stdio.write_out', 'std.sys.Stdio'],
    category: 'core',
    shortEn: 'prints text to standard output',
    shortFa: 'متن رو توی خروجی استاندارد چاپ می‌کنه',
    detailEn:
      'Blood does not have `println(...)` (that fails with `unbound_name: println`). Use `std.sys.Stdio.write_out("...\\n")?` with `needs { std.sys.Stdio } fails { std.sys.IoError }`.',
    detailFa:
      'توی Blood دستور `println` وجود نداره (`unbound_name: println`). برای چاپ متن بنویسید `std.sys.Stdio.write_out("...\\n")?`.',
    analogyEn: 'like passing a note directly to the terminal window.',
    analogyFa: 'مثل دادن مستقیم یه یادداشت به صفحه ترمینال.',
    example: 'std.sys.Stdio.write_out("Hello, world!\\n")?',
  },
  {
    id: 'let',
    term: 'let',
    aliases: ['mutable', 'let mut'],
    category: 'core',
    shortEn: 'creates a local variable (mutable by default in Blood)',
    shortFa: 'یه متغیر محلی می‌سازه که پیش‌فرض قابل تغییره',
    detailEn:
      'In Blood v0.0.30, local `let` variables can be reassigned or updated with `+=` until borrowed. Writing `let mut` is rejected (`old_syntax`).',
    detailFa:
      'توی Blood نسخه v0.0.30 متغیر `let` پیش‌فرض قابل تغییره. نوشتن `let mut` با خطای `old_syntax` رد می‌شه.',
    analogyEn: 'like a whiteboard box you can write over until you lend it out.',
    analogyFa: 'مثل یه جعبه برچسب‌دار که تا قرضش ندادی می‌تونی عوضش کنی.',
    example: 'let score: u64 = 10\nscore += 5',
  },
  {
    id: 'needs',
    term: 'needs',
    aliases: ['service', 'capabilities'],
    category: 'core',
    shortEn: 'declares which external services a function uses',
    shortFa: 'نشون می‌ده تابع به چه سرویس‌های بیرونی نیاز داره',
    detailEn:
      'Placed after `-> T` on a function signature. Calling `std.sys.Stdio.write_out` without `needs { std.sys.Stdio }` fails with `service_wiring`.',
    detailFa:
      'بعد از `-> T` نوشته می‌شه. اگه سرویسی مثل `std.sys.Stdio` رو توی `needs` نذارید، خطای `service_wiring` می‌گیرید.',
    analogyEn: 'like a permission list printed on the front door of a function.',
    analogyFa: 'مثل لیست مجوزهایی که روی درِ ورودی هر تابع نوشته شده.',
    example: 'pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError }',
  },
  {
    id: 'provide',
    term: 'provide',
    aliases: ['layer'],
    category: 'testing',
    shortEn: 'supplies a service implementation (or test layer) for a block',
    shortFa: 'مشخص می‌کنه کدوم پیاده‌سازی سرویس توی این بلوک اجرا شه',
    detailEn:
      'Single-service layers are written bare: `provide { std.sys.Clock.Fixed }`, `provide { std.sys.MemFs }`, `provide { std.sys.Stdio.Null }`.',
    detailFa:
      'لایه‌های تک‌سرویسی مستقیم نوشته می‌شن: `provide { std.sys.Clock.Fixed }` یا `provide { std.sys.MemFs }`.',
    analogyEn: 'like plugging in a training clock during practice.',
    analogyFa: 'مثل وصل کردن یه ساعت تمرینی موقع تست.',
    example: 'provide { std.sys.Clock.Fixed } { ... }',
  },
  {
    id: 'fails',
    term: 'fails',
    aliases: ['fail', 'catch', 'std.sys.IoError'],
    category: 'core',
    shortEn: 'declares typed failures a function can raise',
    shortFa: 'خطاهای ممکنی که یه تابع ممکنه پرتاب کنه رو مشخص می‌کنه',
    detailEn:
      'Placed after `-> T` (and `needs`). Use `fail` to raise, `?` to propagate, `??` for a default fallback, and `catch` to match specific error types.',
    detailFa:
      'بعد از `-> T` میاد. با `fail` خطا پرتاب می‌شه، با `?` می‌ره بالا، با `??` مقدار پیش‌فرض می‌گیره و با `catch` مدیریت می‌شه.',
    analogyEn: 'like warning labels on a box before you open it.',
    analogyFa: 'مثل برچسب هشدار روی جعبه قبل از باز کردنش.',
    example: 'fn checked(n: u64) -> u64 fails { TooBig }',
  },
  {
    id: 'option',
    term: 'Option',
    aliases: ['.Some', '.None'],
    category: 'types',
    shortEn: 'represents an optional value (.Some(v) or .None)',
    shortFa: 'مقداری که یا هست (`.Some(v)`) یا خالیه (`.None`)',
    detailEn:
      '`Option` is in `@prelude`. Write `.Some(v)` / `.None` in expressions — bare `Some(v)` / `None` fail with `unbound_name`.',
    detailFa:
      'توی عبارت‌ها حتماً با نقطه بنویسید (`.Some(v)` و `.None`)؛ بدون نقطه خطای `unbound_name` می‌ده.',
    analogyEn: 'like a mailbox that either holds a letter or is empty.',
    analogyFa: 'مثل صندوق پستی که یا نامه توشه یا خالیه.',
    example: 'let q: Option<u64> = .Some(42)',
  },
  {
    id: 'memfs',
    term: 'MemFs',
    aliases: ['std.sys.MemFs'],
    category: 'testing',
    shortEn: 'in-memory filesystem layer for fast isolated tests',
    shortFa: 'فایل‌سیستم توی حافظه برای تست‌های سریع و ایزوله',
    detailEn:
      'Swaps real `std.sys.Fs` disk access for memory inside `provide { std.sys.MemFs } { ... }` so tests never clutter your real disk.',
    detailFa:
      'توی `provide { std.sys.MemFs }` جای دیسک واقعی رو توی حافظه می‌گیره تا تست‌ها فایلی روی سیستم نسازن.',
    analogyEn: 'like practicing on scratch paper before writing in the real notebook.',
    analogyFa: 'مثل تمرین روی چرک‌نویس قبل از نوشتن توی دفتر اصلی.',
    example: 'provide { std.sys.MemFs } { ... }',
  },
  {
    id: 'clock-fixed',
    term: 'Clock.Fixed',
    aliases: ['std.sys.Clock.Fixed'],
    category: 'testing',
    shortEn: 'deterministic fixed clock layer starting at 0',
    shortFa: 'ساعت ثابت حافظه‌ای برای تست (شروع از `0`)',
    detailEn:
      'The real v0.0.30 fixed clock layer is `std.sys.Clock.Fixed` (do not use invented `std.clock.Fake`).',
    detailFa:
      'اسم واقعی ساعت ثابت توی `v0.0.30` برابر `std.sys.Clock.Fixed` هست (نه `std.clock.Fake`).',
    analogyEn: 'like a paused stopwatch you control during a test.',
    analogyFa: 'مثل یه کرنومتر متوقف که دست خودته.',
    example: 'provide { std.sys.Clock.Fixed } { assert std.sys.Clock.now() == 0 }',
  },
  {
    id: 'mock',
    term: 'Mock',
    aliases: ['mocks'],
    category: 'testing',
    shortEn: 'stand-in replacement used in tests instead of real services',
    shortFa: 'جایگزین آزمایشی به جای سرویس واقعی توی تست',
    detailEn:
      'Instead of heavy mock frameworks, Blood swaps real services using `provide` and layers like `std.sys.MemFs` and `std.sys.Clock.Fixed`.',
    detailFa:
      'توی Blood به جای کتابخانه‌های پیچیده Mock، با `provide` مستقیم لایه‌هایی مثل `MemFs` و `Clock.Fixed` رو جایگزین می‌کنید.',
    analogyEn: 'like rehearsing with a cardboard prop before going live on stage.',
    analogyFa: 'مثل تمرین با ماکت قبل از اجرای اصلی.',
  },
  {
    id: 'wasm',
    term: 'WASM',
    aliases: ['wasm32', 'WebAssembly'],
    category: 'tools',
    shortEn: 'portable binary target that runs in browsers and WASI',
    shortFa: 'فرمت اجرایی سبک برای مرورگر و محیط‌های WASI',
    detailEn:
      'Blood v0.0.30 supports single-threaded `--target wasm32-unknown-unknown` and `wasm32-wasip1` (with `std.sys.Stdio`).',
    detailFa:
      'توی Blood نسخه v0.0.30 می‌تونید خروجی `wasm32-unknown-unknown` و `wasm32-wasip1` بسازید.',
    analogyEn: 'like a universal travel adapter for compiled code.',
    analogyFa: 'مثل یه مبدل همه‌کاره که همه‌جا اجرا می‌شه.',
  },
  {
    id: 'unbound-name',
    term: 'unbound_name',
    category: 'tools',
    shortEn: 'real Blood diagnostic when a name does not exist in scope',
    shortFa: 'خطای واقعی وقتی یه اسم توی کد تعریف نشده',
    detailEn:
      'Examples: calling `println` (`unbound_name: println`) or writing bare `Some(42)` / `None` in expressions.',
    detailFa:
      'مثلاً صدا زدن `println` (`unbound_name: println`) یا نوشتن `Some(42)` بدون نقطه.',
    analogyEn: 'like calling a phone contact that is not saved in your list.',
    analogyFa: 'مثل زنگ زدن به یه اسم که توی مخاطب‌ها نیست.',
  },
  {
    id: 'service-wiring',
    term: 'service_wiring',
    category: 'tools',
    shortEn: 'real Blood diagnostic when a required service is missing',
    shortFa: 'خطای واقعی وقتی سرویس لازم توی `needs` یا `provide` نیست',
    detailEn:
      'Verified v0.0.30 message when omitting `needs { std.sys.Stdio }`: `service_wiring: this call needs \\`std.sys.Stdio\\``.',
    detailFa:
      'پیام واقعی `v0.0.30` وقتی `needs { std.sys.Stdio }` جا می‌افته: `service_wiring: this call needs \\`std.sys.Stdio\\``.',
    analogyEn: 'like turning on a lamp that is not plugged into an outlet yet.',
    analogyFa: 'مثل زدن کلید چراغی که هنوز به برق وصل نشده.',
  },
  {
    id: 'ownership',
    term: 'Ownership',
    aliases: ['Zero-RC', 'linear'],
    category: 'memory',
    shortEn: 'every heap value has one clear owner without GC',
    shortFa: 'هر داده توی حافظه دقیقاً یه مالک مشخص داره (بدون GC)',
    detailEn:
      'Blood tracks ownership at compile time: read borrow (default), `mut` (exclusive edit), `move` (transfer ownership), and `.clone()` (deep copy).',
    detailFa:
      'Blood مالکیت رو موقع کامپایل چک می‌کنه: قرض خوندن (پیش‌فرض)، `mut` (ویرایش)، `move` (انتقال مالکیت) و `.clone()` (کپی).',
    analogyEn: 'like one key to a locker — you can show it, lend it, or hand it over.',
    analogyFa: 'مثل یه کلید کمد — یا نشونش می‌دی، یا امانت می‌دی، یا تحویلش می‌دی.',
  },
];

export function lookupGlossaryTerm(query: string): GlossaryEntry | undefined {
  const key = query.trim().toLowerCase();
  if (!key) return undefined;
  return BLOOD_GLOSSARY.find(
    (entry) =>
      entry.id.toLowerCase() === key ||
      entry.term.toLowerCase() === key ||
      (entry.aliases ?? []).some((a) => a.toLowerCase() === key)
  );
}

