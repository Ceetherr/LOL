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
    shortFa: 'زباله‌روب خودکار حافظه که وسط اجرای برنامه کار می‌کند',
    detailEn:
      'a garbage collector (GC) periodically pauses or scans your running program to find unused memory and free it. Blood skips GC and plans cleanup at compile time, avoiding surprise pauses.',
    detailFa:
      'زبان‌هایی مثل Python یا Java هنگام اجرا یک سیستم پس‌زمینه (GC) دارند که حافظه‌های بلااستفاده را جمع می‌کند؛ این کار گاهی باعث مکث‌های لحظه‌ای می‌شود. Blood بدون GC است و پاکسازی حافظه را همان موقع کامپایل مشخص می‌کند.',
    analogyEn: 'like a waiter clearing dishes every few minutes vs knowing ahead of time when each dish is done.',
    analogyFa: 'مثل این است که مهمانی وسطش برای جمع‌کردن ظرف‌ها متوقف شود در مقابل اینکه از قبل برنامه‌اش چیده شده باشد.',
  },
  {
    id: 'llvm',
    term: 'LLVM',
    aliases: ['LLVM IR'],
    category: 'tools',
    shortEn: 'compiler engine that turns code into fast machine instructions',
    shortFa: 'موتوری که کد شما را به برنامه سریع و قابل‌اجرا روی سیستم تبدیل می‌کند',
    detailEn:
      'LLVM is a widely used compiler backend (also used by Rust and Swift). Blood checks your code first, then hands it to LLVM to produce a fast native binary for your CPU.',
    detailFa:
      'LLVM یک موتور کامپایلر بسیار شناخته‌شده است (که زبان‌هایی مثل Rust و Swift هم از آن استفاده می‌کنند). Blood اول کد را بررسی می‌کند و بعد آن را به LLVM می‌دهد تا یک فایل اجرایی سریع بسازد.',
    analogyEn: 'like a master translator turning your blueprint directly into the exact language your processor speaks.',
    analogyFa: 'مثل یک مترجم حرفه‌ای که نقشه کد شما را مستقیم به زبان واقعی پردازنده ترجمه می‌کند.',
  },
  {
    id: 'llm',
    term: 'LLM',
    category: 'tools',
    shortEn: 'large language model (AI text model) — different from LLVM',
    shortFa: 'مدل زبانی هوش مصنوعی — با LLVM فرق دارد',
    detailEn:
      'beginners often mix up LLM and LLVM. LLM means an AI language model (like ChatGPT or Gemini). LLVM is a traditional compiler toolkit with zero AI inside — Blood compiles using LLVM, not an LLM.',
    detailFa:
      'خیلی‌ها این دو را اشتباه می‌گیرند! LLM یعنی مدل هوش مصنوعی متنی (مثل Gemini یا ChatGPT). اما LLVM یک ابزار کامپایلر کاملاً کلاسیک است و هیچ ربطی به هوش مصنوعی ندارد. خروجی Blood با LLVM ساخته می‌شود.',
    analogyEn: 'same letter look, totally different jobs: LLM writes text; LLVM builds fast software.',
    analogyFa: 'ظاهرشان شبیه است ولی کارشان کاملاً جداست: LLM متن تولید می‌کند؛ LLVM برنامه می‌سازد.',
  },
  {
    id: 'wasm',
    term: 'WASM',
    aliases: ['WebAssembly'],
    category: 'tools',
    shortEn: 'fast compact binary format that runs inside web browsers',
    shortFa: 'فرمت باینری سبک و سریع که داخل مرورگر اجرا می‌شود',
    detailEn:
      'WebAssembly (WASM) lets languages like Blood run near-native speed straight inside Chrome, Firefox, or Safari without installing anything on the user computer.',
    detailFa:
      'WebAssembly یا به اختصار WASM اجازه می‌دهد کدهایی مثل Blood با سرعت بسیار بالا مستقیماً داخل مرورگر اجرا شوند، بدون نیاز به نصب هیچ برنامه‌ای روی سیستم کاربر.',
    analogyEn: 'like shipping a pocket-sized arcade machine inside a web page.',
    analogyFa: 'مثل قرار دادن یک برنامه کامل و سریع درست وسط یک صفحه وب.',
  },
  {
    id: 'lifetime',
    term: 'lifetime',
    aliases: ['lifetimes'],
    category: 'memory',
    shortEn: 'label showing how long a piece of data stays valid in memory',
    shortFa: 'برچسبی که مشخص می‌کند یک داده تا کی در حافظه معتبر می‌ماند',
    detailEn:
      'some systems languages (like Rust) ask you to write extra lifetime annotations (such as `\'a`) to prove memory stays safe. Blood checks ownership automatically without forcing you to write those symbols.',
    detailFa:
      'در بعضی زبان‌های سیستمی (مثل Rust) باید کنار متغیرها علامت‌های خاصی مثل `\'a` بنویسید تا عمر داده مشخص شود. Blood این بررسی را خودکار انجام می‌دهد تا کد شلوغ نشود.',
    analogyEn: 'like an expiration date tracked automatically by the kitchen instead of hand-writing it on every jar.',
    analogyFa: 'مثل سیستم انبارداری که تاریخ انقضا را خودش ردیابی می‌کند و لازم نیست روی همه شیشه‌ها برچسب بزنید.',
  },
  {
    id: 'ownership',
    term: 'ownership',
    category: 'memory',
    shortEn: 'rule deciding which part of code is responsible for a value',
    shortFa: 'قانونی که مشخص می‌کند کدام بخش از کد مسئول نگهداری و آزادسازی یک داده است',
    detailEn:
      'every value in memory has one clear owner. When that owner finishes running, the value is released right away — safe memory without needing a GC.',
    detailFa:
      'هر داده در حافظه یک «مالک» مشخص دارد. به محض اینکه کار آن بخش تمام شود، حافظه‌اش فوراً آزاد می‌شود. این همان راز امنیت حافظه بدون GC است.',
    analogyEn: 'like lending a book to one friend at a time so nobody accidentally shreds or loses it.',
    analogyFa: 'مثل یک کتاب که همیشه دست یک نفر مشخص است؛ وقتی کارش تمام شد، همان لحظه برمی‌گردد سر جایش.',
  },
  {
    id: 'compiler',
    term: 'compiler',
    category: 'core',
    shortEn: 'checker and translator that runs before your program starts',
    shortFa: 'ابزاری که قبل از اجرا، کد شما را می‌خواند، خطاها را می‌گیرد و ترجمه‌اش می‌کند',
    detailEn:
      'the compiler reads your Blood code before anyone uses the app. It catches missing enum cases (E0204), undeclared file access (E0101), and type mistakes before runtime.',
    detailFa:
      'کامپایلر قبل از اینکه برنامه اجرا شود همه کد را بررسی می‌کند. اگر حالتی در match جا افتاده باشد (E0204) یا مجوز فایل نوشته نشده باشد (E0101)، همان لحظه خبر می‌دهد.',
    analogyEn: 'like a strict proofreader checking every sentence before a book goes to print.',
    analogyFa: 'مثل یک ویراستار دقیق که کل کتاب را قبل از چاپ می‌خواند تا هیچ اشتباهی به دست خواننده نرسد.',
  },
  {
    id: 'runtime',
    term: 'runtime',
    category: 'core',
    shortEn: 'the moment when your program is actually running',
    shortFa: 'زمانی که برنامه واقعاً در حال اجرا روی سیستم کاربر است',
    detailEn:
      'bugs found at compile time are free to fix while coding. Bugs that sneak into runtime crash real users — Blood moves as many checks as possible earlier to compile time.',
    detailFa:
      'خطایی که هنگام نوشتن کد پیدا شود راحت اصلاح می‌شود، اما خطای زمان اجرا (runtime) برنامه را جلوی کاربر خراب می‌کند. هدف Blood این است که بیشتر خطاها را قبل از runtime بگیرد.',
    analogyEn: 'rehearsal (compile time) vs live stage performance (runtime).',
    analogyFa: 'تفاوت تمرین پشت صحنه (کامپایل) با اجرای زنده روی صحنه (زمان اجرا).',
  },
  {
    id: 'binary',
    term: 'binary',
    aliases: ['native binary', 'باینری'],
    category: 'tools',
    shortEn: 'ready-to-run file built directly for your computer',
    shortFa: 'فایل نهایی آماده اجرا که مستقیم روی سیستم‌عامل کار می‌کند',
    detailEn:
      'instead of requiring users to install a separate interpreter, Blood compiles into a single self-contained native binary for x86_64 or ARM64 CPUs.',
    detailFa:
      'به‌جای اینکه کاربر مجبور باشد یک مفسر جداگانه نصب کند، Blood کد را به یک فایل نهایی مستقل (باینری) تبدیل می‌کند که روی پردازنده واقعی اجرا می‌شود.',
    analogyEn: 'like a finished baked cake instead of handing someone raw ingredients and a recipe.',
    analogyFa: 'مثل تحویل دادن یک کیک آماده به‌جای آرد و تخم‌مرغ و دستور پخت.',
  },
  {
    id: 'memfs',
    term: 'MemFs',
    aliases: ['std.sys.MemFs'],
    category: 'testing',
    shortEn: 'fake in-memory drive used for safe, fast tests',
    shortFa: 'یک فایل‌سیستم مجازی توی RAM برای تست‌های سریع و بی‌خطر',
    detailEn:
      '`std.sys.MemFs` behaves just like reading and writing real files on disk, except everything stays temporarily inside RAM and vanishes cleanly when the test ends.',
    detailFa:
      '`std.sys.MemFs` دقیقاً مثل دیسک واقعی فایل می‌خواند و می‌نویسد، ولی همه‌چیز فقط توی حافظه موقت (RAM) انجام می‌شود و به فایل‌های واقعی سیستم شما هیچ دستی نمی‌زند.',
    analogyEn: 'like practicing on a whiteboard instead of writing permanently on the wall.',
    analogyFa: 'مثل تمرین کردن روی وایت‌بورد به‌جای نوشتن دائمی روی دیوار.',
    example: `provide { std.sys.MemFs } {\n    std.sys.write_text("note.txt", "hi")?\n}`,
  },
  {
    id: 'loopback',
    term: 'Loopback',
    aliases: ['http.Call.Loopback'],
    category: 'testing',
    shortEn: 'local stand-in for HTTP calls with zero real internet needed',
    shortFa: 'جایگزین محلی برای درخواست‌های اینترنتی بدون وصل شدن به شبکه واقعی',
    detailEn:
      'wrapping a test in `provide { http.Call.Loopback }` intercepts outbound HTTP requests and returns predictable local JSON responses instantly.',
    detailFa:
      'وقتی تست را توی `provide { http.Call.Loopback }` می‌گذارید، هیچ درخواستی به اینترنت واقعی فرستاده نمی‌شود و یک پاسخ JSON محلی و قابل‌پیش‌بینی برمی‌گردد.',
    analogyEn: 'like calling an internal extension phone at your own desk instead of dialing an international number.',
    analogyFa: 'مثل تست کردن تلفن روی خط داخلی به‌جای تماس واقعی با بیرون.',
    example: `provide { http.Call.Loopback } {\n    let body = std.http.get("http://local/health") ?? "{}"\n}`,
  },
  {
    id: 'fakeclock',
    term: 'FakeClock',
    aliases: ['std.clock.Fake', 'Fake Clock'],
    category: 'testing',
    shortEn: 'controllable stopwatch for testing time-based code',
    shortFa: 'یک ساعت قابل‌کنترل برای تست کردن کدهای وابسته به زمان',
    detailEn:
      'real clocks tick unpredictably, making tests flaky. `std.clock.Fake` freezes time so your test can jump from `500ms` to `1250ms` and always assert `750ms`.',
    detailFa:
      'ساعت واقعی سیستم همیشه در حال جلو رفتن است و تست را ناپایدار می‌کند. با `std.clock.Fake` می‌توانید زمان را ثابت نگه دارید و دقیقاً خودتان جلو ببریدش.',
    analogyEn: 'like pausing a video game clock so you can check the exact score at 10 seconds.',
    analogyFa: 'مثل متوقف کردن کرنومتر و تنظیم دستی آن روی عدد دلخواه.',
    example: `provide { std.clock.Fake } {\n    std.clock.Fake.set(500)\n    let t0 = std.clock.now_ms()\n}`,
  },
  {
    id: 'mock',
    term: 'Mock',
    aliases: ['mocks', 'mock-free'],
    category: 'testing',
    shortEn: 'pretend replacement object used to isolate tests',
    shortFa: 'جایگزین ساختگی برای بخش‌های بیرونی مثل دیسک یا اینترنت در تست‌ها',
    detailEn:
      'in many languages, testing disk or HTTP code requires fragile third-party mocking libraries. Blood builds safe stand-ins (`MemFs`, `Loopback`, `FakeClock`) straight into `provide { ... }`.',
    detailFa:
      'در خیلی از زبان‌ها برای تست کردن کدهایی که با فایل یا اینترنت کار دارند باید ابزارهای پیچیده Mock نصب کنید. Blood جایگزین‌های آماده را مستقیم درون خودش دارد.',
    analogyEn: 'like a stunt double standing in for an actor during a risky scene.',
    analogyFa: 'مثل بدلکار که در صحنه آزمایشی جای بازیگر واقعی بازی می‌کند.',
  },
  {
    id: 'i64',
    term: 'i64',
    category: 'types',
    shortEn: '64-bit whole number (positive, zero, or negative)',
    shortFa: 'عدد صحیح ۶۴ بیتی (مثبت، صفر یا منفی بدون اعشار)',
    detailEn:
      '`i` stands for signed integer (allows negatives like `-5`), and `64` is how many bits of space it gets — plenty for scores, counters, ports, and timestamps.',
    detailFa:
      'حرف `i` یعنی عدد صحیح علامت‌دار (منفی و مثبت) و `64` یعنی ۶۴ بیت فضا دارد که برای امتیاز، شمارنده، پورت و زمان کاملاً کافی است.',
    analogyEn: 'a roomy whole-number box — no decimals allowed.',
    analogyFa: 'یک جعبه بزرگ فقط برای عددهای کامل و بدون اعشار.',
    example: 'let score: i64 = 42',
  },
  {
    id: 'str',
    term: 'str',
    category: 'types',
    shortEn: 'piece of text written inside double quotes',
    shortFa: 'یک تکه متن که بین گیومه دوتایی نوشته می‌شود',
    detailEn:
      'short for string. In Blood you can drop variables inside a `str` with `$name` or `${svc.name}`.',
    detailFa:
      'مخفف string به معنی رشته متنی. داخل متن می‌توانید با `$name` یا `${svc.name}` مقدار متغیر را جایگزین کنید.',
    analogyEn: 'like beads of letters strung together on a thread.',
    analogyFa: 'مثل رشته‌ای از حروف کنار هم داخل گیومه `"..."`.',
    example: 'let city: str = "Tehran"',
  },
  {
    id: 'bool',
    term: 'bool',
    category: 'types',
    shortEn: 'simple true or false value',
    shortFa: 'مقدار منطقی که فقط درست (`true`) یا غلط (`false`) است',
    detailEn:
      'short for boolean. Comparisons like `score >= 50` evaluate to a `bool` that drives `if`, `while`, and `assert`.',
    detailFa:
      'مخفف boolean. شرط‌هایی مثل `score >= 50` یک مقدار `bool` تولید می‌کنند که `if`، `while` و `assert` بر اساس آن تصمیم می‌گیرند.',
    analogyEn: 'like a light switch: either on (`true`) or off (`false`).',
    analogyFa: 'مثل کلید چراغ: یا روشن است (`true`) یا خاموش (`false`).',
  },
  {
    id: 'signature',
    term: 'signature',
    aliases: ['function signature'],
    category: 'core',
    shortEn: 'first line of a function describing inputs, output, and permissions',
    shortFa: 'خط اول تعریف تابع که ورودی، خروجی، مجوز و خطای آن را نشان می‌دهد',
    detailEn:
      'reading one Blood signature tells you everything the function accepts, returns (`->`), accesses (`needs`), and might fail with (`fails`).',
    detailFa:
      'فقط با خواندن خط اول یک تابع در Blood می‌فهمید چه ورودی می‌گیرد، چه خروجی می‌دهد (`->`)، به چه منبعی نیاز دارد (`needs`) و ممکن است چه خطایی بدهد (`fails`).',
    analogyEn: 'like the nutrition label on the outside of a package.',
    analogyFa: 'مثل برچسب مشخصات روی بسته که قبل از باز کردنش همه‌چیز را می‌گوید.',
    example: 'fn read_cfg() -> str needs { std.sys.Fs } fails { FsError }',
  },
  {
    id: 'error-union',
    term: 'error union',
    aliases: ['fails'],
    category: 'types',
    shortEn: 'explicit list of errors a function may return',
    shortFa: 'فهرست شفاف خطاهایی که ممکن است از یک تابع بیرون بیاید',
    detailEn:
      'written with `fails { FsError, ParseError }`. The compiler refuses to let you ignore any error in that list unless you handle it with `??` or propagate it with `?`.',
    detailFa:
      'با `fails { FsError, ParseError }` نوشته می‌شود. کامپایلر اجازه نمی‌دهد این خطاها را فراموش کنید؛ باید یا با `??` مقدار جایگزین بدهید یا با `?` به تابع بالایی منتقلش کنید.',
    analogyEn: 'like a weather warning printed right on the trailhead sign.',
    analogyFa: 'مثل تابلو هشدار ابتدای مسیر که دقیقاً می‌گوید چه خطراتی ممکن است پیش بیاید.',
  },
  {
    id: 'exhaustive',
    term: 'exhaustive',
    aliases: ['exhaustive match'],
    category: 'core',
    shortEn: 'checking every single possible option with none forgotten',
    shortFa: 'بررسی کامل همه حالت‌های ممکن بدون جا انداختن حتی یکی',
    detailEn:
      'in Blood, a `match` on an `enum` must cover every variant. If someone adds a new variant later, `E0204` shows every place that needs an update.',
    detailFa:
      'در Blood وقتی روی یک `enum` دستور `match` می‌نویسید، باید تکلیف همه حالت‌ها روشن شود. اگر بعدها حالت جدیدی اضافه کنید، خطای `E0204` دقیقاً جاهایی که باید آپدیت شوند را نشان می‌دهد.',
    analogyEn: 'like a checklist that refuses to let a plane take off if even one item is unchecked.',
    analogyFa: 'مثل چک‌لیست خلبان که اگر یک مورد هم تیک نخورده باشد اجازه پرواز نمی‌دهد.',
  },
  {
    id: 'deterministic',
    term: 'deterministic',
    aliases: ['deterministically'],
    category: 'testing',
    shortEn: 'always produces the exact same result every time it runs',
    shortFa: 'هر بار اجرا شود، دقیقاً همان نتیجه قبلی را می‌دهد',
    detailEn:
      'flaky tests pass once and fail randomly later because of real time or internet delays. Swapping in `MemFs`, `Loopback`, and `FakeClock` makes tests deterministic.',
    detailFa:
      'تست‌هایی که به ساعت یا اینترنت واقعی وصلند گاهی پاس می‌شوند و گاهی نه. با `MemFs`، `Loopback` و `FakeClock` خروجی همیشه قابل پیش‌بینی و تکرارپذیر است.',
    analogyEn: 'like a calculator where 2 + 2 is always 4, never 5 on a rainy day.',
    analogyFa: 'مثل ماشین‌حساب که ۲ + ۲ همیشه می‌شود ۴، نه بسته به سرعت اینترنت!',
  },
  {
    id: 'incremental',
    term: 'incremental',
    category: 'tools',
    shortEn: 're-checking only the parts of code that actually changed',
    shortFa: 'بررسی دوباره فقط همان بخش‌هایی که تغییر کرده‌اند',
    detailEn:
      'instead of recompiling an entire huge project after editing one line, an incremental checker skips untouched code so feedback stays nearly instant.',
    detailFa:
      'به‌جای اینکه بعد از تغییر یک خط کل پروژه از صفر کامپایل شود، بخش‌های دست‌نخورده را رد می‌کند تا نتیجه چک کردن خیلی سریع برگردد.',
    analogyEn: 'like re-grading only the one page you edited instead of the whole textbook.',
    analogyFa: 'مثل بررسی دوباره فقط همان صفحه‌ای که ویرایش کرده‌اید، نه کل کتاب.',
  },
  {
    id: 'cli',
    term: 'CLI',
    category: 'tools',
    shortEn: 'command-line interface — typing short commands in a terminal',
    shortFa: 'رابط خط فرمان — اجرای دستورهای متنی کوتاه در ترمینال',
    detailEn:
      'commands like `blood check`, `blood test`, and `blood run` are CLI commands you type into a terminal window instead of clicking menus.',
    detailFa:
      'دستورهایی مثل `blood check`، `blood test` و `blood run` از طریق ترمینال اجرا می‌شوند و به این سبک کار کردن می‌گویند CLI.',
    analogyEn: 'texting the computer directly instead of clicking buttons.',
    analogyFa: 'گفت‌وگوی مستقیم متنی با کامپیوتر به‌جای کلیک کردن روی منوها.',
  },
  {
    id: 'json',
    term: 'JSON',
    category: 'types',
    shortEn: 'lightweight text format for sharing structured data',
    shortFa: 'فرمت متنی ساده و رایج برای جابه‌جایی داده‌های ساختاریافته',
    detailEn:
      'looks like `{ "status": 200, "name": "Ada" }`. Used heavily by web APIs, backups, and compiler outputs (`blood check --json`).',
    detailFa:
      'شبیه `{ "status": 200, "name": "Ada" }` است و در پاسخ‌های اینترنتی، فایل‌های بکاپ و خروجی ابزارها زیاد استفاده می‌شود.',
    analogyEn: 'a labeled shipping label written in plain text that almost every language can read.',
    analogyFa: 'یک برچسب متنی استاندارد که تقریباً همه زبان‌های برنامه‌نویسی می‌فهمندش.',
  },
  {
    id: 'http',
    term: 'HTTP',
    category: 'core',
    shortEn: 'standard language browsers and servers use to talk over the web',
    shortFa: 'روش استاندارد برای ارسال و دریافت اطلاعات بین برنامه و سرورهای اینترنتی',
    detailEn:
      'when Blood calls `std.http.get("...")`, it sends an HTTP request to fetch data. In Blood, that requires declaring `needs { std.http }`.',
    detailFa:
      'وقتی `std.http.get("...")` صدا زده می‌شود، یک درخواست HTTP برای گرفتن اطلاعات ارسال می‌شود. در Blood برای این کار باید مجوز `needs { std.http }` اعلام شود.',
    analogyEn: 'like mailing a standard request postcard and getting a reply postcard back.',
    analogyFa: 'مثل فرستادن یک نامه درخواست استاندارد و گرفتن جواب از سرور.',
  },
  {
    id: 'memenv',
    term: 'MemEnv',
    aliases: ['std.env.MemEnv'],
    category: 'testing',
    shortEn: 'in-memory environment variables isolated for each test',
    shortFa: 'متغیرهای محیطی مجازی درون حافظه که هر تست را جدا نگه می‌دارد',
    detailEn:
      'passed inside `provide { std.env.MemEnv }`, it satisfies `needs { std.env }` without modifying your real operating system variables.',
    detailFa:
      'با نوشتن `provide { std.env.MemEnv }` نیاز `needs { std.env }` داخل تست بدون دست زدن به متغیرهای واقعی سیستم‌عامل برطرف می‌شود.',
    analogyEn: 'like sticky notes on your practice desk instead of changing the office whiteboard.',
    analogyFa: 'مثل یادداشت چسبان روی میز تمرین به‌جای تغییر تابلوی اصلی شرکت.',
    example: 'provide { std.env.MemEnv } { std.env.set("APP_MODE", "prod") }',
  },
  {
    id: 'algebraic-enum',
    term: 'algebraic enum',
    aliases: ['payload enum', 'sum type'],
    category: 'types',
    shortEn: 'an enum where each variant can carry its own typed data',
    shortFa: 'یک enum که هر حالتش می‌تواند داده مخصوص به خودش را حمل کند',
    detailEn:
      'for example `.Loaded(port: i64)` carries a port while `.Fallback(reason: str)` carries text — making impossible combinations unrepresentable.',
    detailFa:
      'مثلاً `.Loaded(port: i64)` عدد پورت را نگه می‌دارد و `.Fallback(reason: str)` دلیل خطا را؛ اینطوری حالت‌های بی‌معنا اصلاً ساخته نمی‌شوند.',
    analogyEn: 'like labeled envelopes where a receipt envelope holds a price and an error envelope holds a note.',
    analogyFa: 'مثل پاکت‌های برچسب‌دار که یکی داخلش قبض دارد و یکی داخلش توضیح خطا.',
  },
  {
    id: 'recursion',
    term: 'recursion',
    aliases: ['recursive', 'base case'],
    category: 'core',
    shortEn: 'a function solving a problem by calling itself on a smaller input',
    shortFa: 'تابعی که مسئله را با صدا زدن خودش روی ورودی کوچک‌تر حل می‌کند',
    detailEn:
      'every safe recursive function needs a base case that stops immediately (like `if b == 0 { return a }`) and a step that shrinks toward it.',
    detailFa:
      'هر تابع بازگشتی امن یک «حالت پایه» برای توقف دارد (مثل `if b == 0`) و یک گام که هر بار به آن نزدیک‌تر می‌شود.',
    analogyEn: 'like opening nested Russian dolls until you reach the smallest solid one.',
    analogyFa: 'مثل باز کردن عروسک‌های تو در تو تا به کوچک‌ترین عروسک آخر برسید.',
  },
  {
    id: 'guard-clause',
    term: 'guard clause',
    aliases: ['early return'],
    category: 'core',
    shortEn: 'an early `if ... { return ... }` check that rejects invalid cases right away',
    shortFa: 'یک بررسی زودهنگام در ابتدای تابع که حالت‌های نامعتبر را سریع رد می‌کند',
    detailEn:
      'keeps validation functions flat and readable instead of burying the happy path inside deep nested `if/else` blocks.',
    detailFa:
      'جلوی `if/else`های تو در تو و گیج‌کننده را می‌گیرد و باعث می‌شود مسیر اصلی کد صاف و خوانا بماند.',
    analogyEn: 'like a ticket checker at the door turning away expired tickets before you walk inside.',
    analogyFa: 'مثل کنترل بلیت دم در که بلیت نامعتبر را همان اول متوقف می‌کند.',
  },
  {
    id: 'transitive',
    term: 'transitive',
    aliases: ['propagation'],
    category: 'core',
    shortEn: 'a requirement that automatically passes upward to every caller',
    shortFa: 'ویژگی یا نیازی که خودکار به توابع صداکننده منتقل می‌شود',
    detailEn:
      'if function `A` calls `B`, and `B` declares `needs { std.clock }`, then `A` must also declare `needs { std.clock }` or wrap the call in `provide`.',
    detailFa:
      'اگر تابع `A` تابع `B` را صدا بزند و `B` نیاز به ساعت داشته باشد، `A` هم باید همان مجوز را اعلام کند یا `provide` بگذارد.',
    analogyEn: 'if you borrow a tool from someone who needs a keycard, you need that keycard too.',
    analogyFa: 'اگر از کسی کمک بگیرید که برای ورود کارت لازم دارد، شما هم باید آن کارت را داشته باشید.',
  },
  {
    id: 'hermetic',
    term: 'hermetic test',
    aliases: ['isolated test'],
    category: 'testing',
    shortEn: 'a test completely sealed off from real disk, network, clock, and env vars',
    shortFa: 'تستی کاملاً مستقل که به دیسک، اینترنت، ساعت و محیط واقعی سیستم وابسته نیست',
    detailEn:
      'combining `MemFs`, `Loopback`, `FakeClock`, and `MemEnv` makes your test suite run identically offline on any machine.',
    detailFa:
      'با ترکیب `MemFs`، `Loopback`، `FakeClock` و `MemEnv` تست‌ها همیشه کاملاً آفلاین و با نتیجه یکسان اجرا می‌شوند.',
    analogyEn: 'like a sealed laboratory chamber where outside weather can never spoil an experiment.',
    analogyFa: 'مثل آزمایشگاه ایزوله که آب‌وهوای بیرون هیچ اثری روی نتیجه آزمایش نمی‌گذارد.',
  },
  {
    id: 'seeded-rng',
    term: 'std.rand.Seeded',
    aliases: ['seeded', 'std.rand'],
    category: 'testing',
    shortEn: 'deterministic random number generator controlled by a seed',
    shortFa: 'تولیدکننده عدد تصادفی قابل تکرار که با یک مقدار seed کنترل می‌شود',
    detailEn:
      'giving the same `seed` inside `provide { std.rand.Seeded }` produces the exact same sequence of `std.rand.int` and `std.rand.next` values on every test run.',
    detailFa:
      'دادن یک `seed` ثابت داخل `provide { std.rand.Seeded }` باعث می‌شود هر بار تست اجرا شود دقیقاً همان دنباله عدد تولید شود.',
    analogyEn: 'like shuffling a deck with the exact same machine motion every time so a test can replay it.',
    analogyFa: 'مثل بُر زدن کارت‌ها با یک الگوی ثابت که هر بار دقیقاً همان ترتیب دربیاید.',
    example: 'provide { std.rand.Seeded } { std.rand.Seeded.seed(42); let n = std.rand.int(1, 7) }',
  },
];

export function lookupGlossaryTerm(query: string): GlossaryEntry | undefined {
  const norm = query.trim().toLowerCase();
  return BLOOD_GLOSSARY.find(
    (entry) =>
      entry.id === norm ||
      entry.term.toLowerCase() === norm ||
      entry.aliases?.some((a) => a.toLowerCase() === norm)
  );
}
