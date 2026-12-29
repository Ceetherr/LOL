import type { GlossaryItem, LineWalkthrough, QuickQuiz } from './lessons';

export interface LessonFaTranslation {
  chapterTitle: string;
  title: string;
  shortTitle: string;
  duration: string;
  concept: string;
  explanation: string[];
  glossary: GlossaryItem[];
  walkthrough: LineWalkthrough[];
  quiz: QuickQuiz;
  keyTakeaway: string;
  task: string;
  hint: string;
}

export const CHAPTERS_FA = [
  { id: 1 as const, title: 'فصل ۱: شروع از صفر', subtitle: 'اولین برنامه، متغیرها، شرط‌ها و حلقه‌ها' },
  { id: 2 as const, title: 'فصل ۲: ساختاردهی به کد', subtitle: 'توابع، `struct` و `match`' },
  { id: 3 as const, title: 'فصل ۳: ویژگی‌های کلیدی Blood', subtitle: 'مجوز دسترسی، خطاها و تست توی حافظه' },
  { id: 4 as const, title: 'فصل ۴: ساخت کد واقعی', subtitle: 'لیست‌ها، حلقه while، ساختارهای کاربردی و حافظه بدون GC' },
  { id: 5 as const, title: 'فصل ۵: تسلط عمیق بر زبان', subtitle: 'enumهای داده‌دار، قرارداد خطا، اعتبارسنجی، بازگشت و داده‌های تو در تو' },
  { id: 6 as const, title: 'فصل ۶: معماری واقعی و تست‌پذیری', subtitle: 'FakeClock، HTTP محلی، MemEnv، ترکیب مجوزها و پروژه نهایی' },
];

export const PLAIN_ERROR_TRANSLATOR_FA: Record<string, string> = {
  E0101: 'این تابع داره از یه منبع بیرونی (فایل، اینترنت یا ساعت) استفاده می‌کنه. توی Blood باید همون خط اول با `needs { ... }` اعلامش کنید.',
  E0204: 'توی `match` یکی از حالت‌های `enum` نوشته نشده. اضافه‌ش کنید تا همه حالت‌ها پوشش داده بشن.',
  E0312: 'این دستور ممکنه خطا بده (مثلاً اگه فایل وجود نداشته باشه). با `??` یه مقدار پیش‌فرض بدید یا با `fails { ... }` خطا رو اعلام کنید.',
  E0408: 'این تست تابعی رو صدا می‌زنه که فایل، شبکه یا ساعت می‌خواد، ولی نسخه تستیش توی `provide { ... }` گذاشته نشده.',
  E0501: 'یه پرانتز یا آکولاد مثل `(` یا `{` باز شده ولی بسته نشده (یا برعکس).',
  E0502: 'یه متن با `"` شروع شده ولی آخر خط بسته نشده.',
  E0602: 'نوع مقداری که نوشتید با نوع مورد انتظار یکی نیست (مثلاً به‌جای عدد، متن گذاشتید).',
  W0104: 'این متغیر رو `mut` گذاشتید ولی هیچ‌جا مقدارش عوض نشده. اگه لازم نیست، `mut` رو بردارید.',
};

export const LESSONS_FA: Record<string, LessonFaTranslation> = {
  'first-line': {
    chapterTitle: 'شروع از صفر',
    title: 'اولین برنامه‌تون',
    shortTitle: 'شروع',
    duration: '۲ دقیقه',
    concept: 'اجرای کد',
    explanation: [
      'برنامه‌نویسی یعنی یه لیست از دستورهای ساده بدید دست کامپیوتر تا از بالا تا پایین اجراشون کنه. اصلاً هم لازم نیست از قبل چیزی بلد باشید.',
      'توی Blood همه‌چیز از `fn main()` شروع می‌شه؛ هر چی هم بذارید توی `println("...")`، همونجا براتون چاپش می‌کنه.',
    ],
    glossary: [
      { term: 'fn main()', meaning: 'نقطه شروع برنامه؛ کامپیوتر همیشه اول از اینجا شروع می‌کنه.' },
      { term: 'println("...")', meaning: 'متن داخل گیومه رو توی خروجی چاپ می‌کنه.' },
      { term: 'return 0', meaning: 'یعنی برنامه بدون خطا تموم شده.' },
    ],
    walkthrough: [
      { line: 'fn main() -> i64 {', meaning: 'شروع برنامه؛ آخرش هم یه عدد برمی‌گردونه.' },
      { line: '    println("Hello, world!")', meaning: 'این جمله رو توی خروجی چاپ می‌کنه.' },
      { line: '    return 0', meaning: 'برنامه با موفقیت تموم می‌شه.' },
      { line: '}', meaning: 'پایان کدهای `main`.' },
    ],
    quiz: {
      question: 'کدوم خط باعث می‌شه یه متن توی خروجی چاپ شه؟',
      options: ['fn main() -> i64 {', 'println("Hello, world!")', 'return 0'],
      correctIndex: 1,
      explanation: 'کار `println(...)` دقیقاً همینه: هر چی بذارید توش نشون می‌ده.',
    },
    keyTakeaway: 'هر برنامه از `fn main()` شروع می‌شه و خط‌به‌خط می‌ره پایین.',
    task: 'متن توی `println("...")` رو عوض کنید تا `I am learning Blood!` چاپ شه.',
    hint: 'جای `Hello, world!` بنویسید `I am learning Blood!` و حواستون باشه گیومه‌ها سر جاشون بمونن.',
  },
  'storing-values': {
    chapterTitle: 'شروع از صفر',
    title: 'نگه داشتن مقدارها با متغیر',
    shortTitle: 'متغیرها',
    duration: '۳ دقیقه',
    concept: 'ساختن متغیر با let',
    explanation: [
      'هر وقت می‌خواید برنامه یه چیزی مثل اسم کاربر یا امتیازش رو یادش بمونه، با `let` می‌ذاریدش توی یه متغیر.',
      'اگه خواستید مقدارش رو وسط متن بیارید، یه `$` بذارید قبل اسمش؛ مثلاً `"Hi, $name"`.',
    ],
    glossary: [
      { term: 'let', meaning: 'یه اسم می‌ذاره روی یه مقدار تا برنامه یادش بمونه.' },
      { term: 'str', meaning: 'مخفف `string` — همون متن معمولی داخل گیومه.' },
      { term: '$name', meaning: 'موقع اجرا، مقدار واقعی `name` رو می‌ذاره همینجا.' },
    ],
    walkthrough: [
      { line: 'let name = "Ada"', meaning: 'متن `"Ada"` رو می‌ذاره توی `name`.' },
      { line: 'let score = 10', meaning: 'عدد `10` رو نگه می‌داره توی `score`.' },
      { line: 'println("$name scored $score")', meaning: 'جفتشون رو توی یه جمله می‌ذاره و چاپ می‌کنه.' },
    ],
    quiz: {
      question: 'اگه `let name = "Sam"` باشه، `println("Hi, $name")` چی چاپ می‌کنه؟',
      options: ['Hi, $name', 'Hi, Sam', 'Sam'],
      correctIndex: 1,
      explanation: 'اون `$` باعث می‌شه به‌جای اسم متغیر، مقدار داخلش چاپ شه.',
    },
    keyTakeaway: 'با `let` مقدار نگه می‌دارید، با `$` هم راحت می‌ذاریدش توی متن.',
    task: 'مقدار `city` رو عوض کنید به `"Tehran"` تا خروجی `Welcome to Tehran` شه.',
    hint: 'توی خط دوم جای `"London"` بنویسید `"Tehran"`.',
  },
  'changing-values': {
    chapterTitle: 'شروع از صفر',
    title: 'تغییر متغیر با mut',
    shortTitle: 'let mut',
    duration: '۳ دقیقه',
    concept: 'تغییر فقط وقتی لازمه',
    explanation: [
      'توی Blood متغیرهای `let` به‌صورت پیش‌فرض ثابتن تا وسط برنامه اشتباهی عوض نشن.',
      'اگه واقعاً یه چیزی مثل امتیاز قراره تغییر کنه، یه `mut` بذارید کنارش تا اجازه تغییر داشته باشه.',
    ],
    glossary: [
      { term: 'mut', meaning: 'مجوز می‌ده این متغیر بعداً مقدار جدید بگیره.' },
      { term: 'score += 5', meaning: 'پنج تا اضافه می‌کنه روی مقدار فعلی `score`.' },
      { term: 'W0104', meaning: 'یه یادآوری وقتی `mut` گذاشتید ولی هیچ‌جا عوضش نکردید.' },
    ],
    walkthrough: [
      { line: 'let mut score = 10', meaning: 'یه متغیر قابل تغییر می‌سازه که اولش `10` هست.' },
      { line: 'score += 5', meaning: 'امتیاز رو از `10` می‌کنه `15`.' },
      { line: 'println("Score: $score")', meaning: 'مقدار جدید رو چاپ می‌کنه.' },
    ],
    quiz: {
      question: 'کی باید `mut` بذاریم؟',
      options: ['برای همه متغیرها', 'فقط وقتی واقعاً قراره مقدارش عوض شه', 'فقط برای متن‌ها'],
      correctIndex: 1,
      explanation: 'ثابت بودن پیش‌فرض باعث می‌شه خیلی از خطاهای ناخواسته اصلاً پیش نیان.',
    },
    keyTakeaway: 'همیشه `let` بنویسید؛ فقط اگه واقعاً لازم شد عوض شه، `mut` بذارید.',
    task: 'عددی که به `score` اضافه می‌شه رو عوض کنید تا خروجی `Score: 25` شه.',
    hint: 'خط `score += 5` رو بکنید `score += 15`.',
  },
  'making-decisions': {
    chapterTitle: 'شروع از صفر',
    title: 'تصمیم‌گیری با if و else',
    shortTitle: 'if / else',
    duration: '۳ دقیقه',
    concept: 'شرط گذاشتن توی کد',
    explanation: [
      'برنامه‌ها بسته به شرایط کارهای مختلفی انجام می‌دن. با `if` یه شرط می‌ذارید، و اگه برقرار نبود برنامه می‌ره سراغ `else`.',
      'اینجوری می‌تونید خیلی ساده بین دو تا مسیر تصمیم بگیرید.',
    ],
    glossary: [
      { term: 'if', meaning: 'چک می‌کنه یه شرطی مثل `score >= 50` درسته یا نه.' },
      { term: 'else', meaning: 'اگه شرط بالایی درست نبود، این بخش اجرا می‌شه.' },
      { term: '>=', meaning: 'یعنی بزرگ‌تر یا مساوی.' },
    ],
    walkthrough: [
      { line: 'let score = 40', meaning: 'نمره رو نگه می‌داره.' },
      { line: 'if score >= 50 {', meaning: 'بررسی می‌کنه که نمره حداقل `50` هست یا نه.' },
      { line: '    println("passed")', meaning: 'اگه شرط درست بود، این چاپ می‌شه.' },
      { line: '} else {', meaning: 'در غیر این صورت...' },
      { line: '    println("keep going")', meaning: 'این پیام رو نشون می‌ده.' },
    ],
    quiz: {
      question: 'اگه `score` برابر `40` باشه کدوم بخش اجرا می‌شه؟',
      options: ['بخش `if`', 'بخش `else`', 'هر دو تاشون'],
      correctIndex: 1,
      explanation: 'چون `40` کمتر از `50` هست، شرط رد می‌شه و می‌ره توی `else`.',
    },
    keyTakeaway: 'هر جا خواستید برنامه بین دو تا مسیر یکی رو انتخاب کنه، از `if / else` استفاده کنید.',
    task: 'مقدار `score` رو یه جوری عوض کنید که قبول شه و `passed` چاپ کنه.',
    hint: 'عدد `score` رو بذارید `50` یا بیشتر (مثلاً `75`).',
  },
  'repeating-work': {
    chapterTitle: 'شروع از صفر',
    title: 'کارهای تکراری با حلقه for',
    shortTitle: 'حلقه‌ها',
    duration: '۳ دقیقه',
    concept: 'حلقه for',
    explanation: [
      'اگه یه کار قراره چند بار تکرار شه، به‌جای کپی‌پیست کردن خط‌ها از حلقه `for` استفاده می‌کنید.',
      'فقط حواستون باشه بازه `1..4` از `1` شروع می‌شه و قبل از `4` تموم می‌شه؛ یعنی فقط `1`، `2` و `3`.',
    ],
    glossary: [
      { term: 'for', meaning: 'کد داخل آکولاد رو چند بار پشت سر هم اجرا می‌کنه.' },
      { term: '1..4', meaning: 'بازه `1` تا `3` (خود `4` دیگه توش نیست).' },
      { term: 'step', meaning: 'توی هر دور حلقه، عدد الان رو نگه می‌داره.' },
    ],
    walkthrough: [
      { line: 'for step in 1..4 {', meaning: 'یه دور برای `1`، یه دور برای `2`، یه دور برای `3`.' },
      { line: '    println("round $step")', meaning: 'شماره دور رو چاپ می‌کنه.' },
      { line: '}', meaning: 'برمی‌گرده بالا تا بازه تموم شه.' },
    ],
    quiz: {
      question: 'حلقه `for i in 1..4` چند بار اجرا می‌شه؟',
      options: ['۳ بار (۱، ۲، ۳)', '۴ بار (۱، ۲، ۳، ۴)', '۱ بار'],
      correctIndex: 0,
      explanation: 'توی Blood عدد آخری حساب نمی‌شه، پس دقیقاً ۳ بار اجرا می‌شه.',
    },
    keyTakeaway: 'با `for x in start..end` بدون تکرار کد، یه کار رو چند بار انجام می‌دید.',
    task: 'بازه رو عوض کنید تا علاوه بر دور ۱ تا ۳، خط `round 4` هم چاپ شه.',
    hint: 'چون عدد آخر حساب نمی‌شه، `1..4` رو بکنید `1..5`.',
  },
  'functions-types': {
    chapterTitle: 'ساختاردهی به کد',
    title: 'ساختن تابع (fn)',
    shortTitle: 'توابع',
    duration: '۳ دقیقه',
    concept: 'تکه‌تکه کردن کد',
    explanation: [
      'تابع یه ابزار کوچیک و بااسمه: یه ورودی می‌گیره، کارش رو انجام می‌ده و نتیجه رو با `->` برمی‌گردونه.',
      'خوبیش اینه که نوع ورودی و خروجی همون خط اول مشخصه؛ لازم نیست کل بدنه تابع رو بخونید تا متوجه شید چه کاری انجام می‌ده.',
    ],
    glossary: [
      { term: 'name: str', meaning: 'یه ورودی به اسم `name` که باید متن باشه.' },
      { term: '-> str', meaning: 'یعنی این تابع آخرش یه متن برمی‌گردونه.' },
      { term: 'return', meaning: 'جواب نهایی رو برمی‌گردونه.' },
    ],
    walkthrough: [
      { line: 'fn greet(name: str) -> str {', meaning: 'یه تابع می‌سازه که اسم می‌گیره و پیام برمی‌گردونه.' },
      { line: '    return "Welcome, $name"', meaning: 'متن خوشامدگویی رو می‌سازه و برمی‌گردونه.' },
      { line: 'println(greet("Ada"))', meaning: 'تابع رو با `"Ada"` صدا می‌زنه و نتیجه‌ش رو چاپ می‌کنه.' },
    ],
    quiz: {
      question: 'عبارت `-> str` توی تعریف `greet` چی می‌گه؟',
      options: ['تابع خودش متن چاپ می‌کنه', 'تابع آخرش یه متن برمی‌گردونه', 'تابع ورودی نمی‌گیره'],
      correctIndex: 1,
      explanation: 'فلش `->` همیشه نوع جوابی که تابع برمی‌گردونه رو نشون می‌ده.',
    },
    keyTakeaway: 'تابع‌ها کدتون رو کوتاه، مرتب و قابل استفاده دوباره می‌کنن.',
    task: 'تابع `greet(name)` رو تغییر بدید تا خروجی `Welcome, Ada` چاپ شه.',
    hint: 'متن `"Hello, $name"` رو عوض کنید به `"Welcome, $name"`.',
  },
  'structs-enums': {
    chapterTitle: 'ساختاردهی به کد',
    title: 'گروه‌بندی داده‌ها با struct',
    shortTitle: 'struct',
    duration: '۴ دقیقه',
    concept: 'گروه‌بندی اطلاعات مرتبط',
    explanation: [
      'وقتی چند تا داده همیشه مال یه چیزن — مثلاً اسم یه سرویس و پورتش — می‌تونید همه رو توی یه `struct` جمع کنید.',
      'بعدش با یه نقطه ساده به هر کدومشون دسترسی دارید: `svc.name` یا `svc.port`.',
    ],
    glossary: [
      { term: 'struct', meaning: 'یه قالب که چند تا فیلد مرتبط رو یک‌جا جمع می‌کنه.' },
      { term: 'svc.name', meaning: 'فیلد `name` رو از توی `svc` می‌خونه.' },
      { term: '${svc.name}', meaning: 'وقتی وسط متن نقطه داریم، کل عبارت رو می‌ذاریم توی `${...}`.' },
    ],
    walkthrough: [
      { line: 'struct Service {', meaning: 'یه ساختار جدید می‌سازه به اسم `Service`.' },
      { line: '    name: str,', meaning: 'فیلد اسم (متن).' },
      { line: '    port: i64', meaning: 'فیلد پورت (عدد صحیح).' },
      { line: 'let svc = Service { name: "api", port: 8080 }', meaning: 'یه نمونه واقعی از `Service` می‌سازه.' },
    ],
    quiz: {
      question: 'چرا اینجا به‌جای `$svc.name` می‌نویسیم `${svc.name}`؟',
      options: ['چون نقطه داره و باید داخل آکولاد باشه', 'چون `struct` با متن جور نیست', 'برای بزرگ کردن حروف'],
      correctIndex: 0,
      explanation: 'برای متغیر تنها `$name` کافیه، ولی وقتی نقطه میاد وسط باید بذاریدش توی `${...}`.',
    },
    keyTakeaway: 'هر جا چند تا داده مربوط به یه موضوع هستن، براشون یه `struct` بسازید.',
    task: 'پورت `svc` رو بذارید `8080` تا خروجی `api:8080` شه.',
    hint: 'توی تعریف `svc` عبارت `port: 3000` رو بکنید `port: 8080`.',
  },
  'pattern-matching': {
    chapterTitle: 'ساختاردهی به کد',
    title: 'چک کردن همه حالت‌ها با enum و match',
    shortTitle: 'enum و match',
    duration: '۴ دقیقه',
    concept: 'پوشش کامل حالت‌ها',
    explanation: [
      'با `enum` می‌گید یه مقدار فقط می‌تونه یکی از همین چند تا حالت باشه — مثلاً `.Queued`، `.Done` یا `.Cancelled`.',
      'بعدش هر جا `match` بنویسید، اگه حتی یکی رو جا بندازید، کامپایلر قبل از اجرا با خطای `E0204` دقیقاً اسمش رو بهتون می‌گه.',
    ],
    glossary: [
      { term: 'enum', meaning: 'یه لیست بسته از حالت‌های مجاز که با نقطه شروع می‌شن.' },
      { term: 'match', meaning: 'بر اساس حالت فعلی، جواب مناسبش رو برمی‌گردونه.' },
      { term: 'E0204', meaning: 'یعنی یه حالت `enum` توی `match` جا مونده.' },
    ],
    walkthrough: [
      { line: 'enum TaskState { .Queued, .Done, .Cancelled }', meaning: 'سه تا حالت ممکن برای یه تسک.' },
      { line: 'match state {', meaning: 'شروع چک کردن حالت فعلی.' },
      { line: '    .Queued => "waiting",', meaning: 'اگه `Queued` بود، `"waiting"` برمی‌گرده.' },
    ],
    quiz: {
      question: 'دلیل خطای `E0204` توی این کد چیه؟',
      options: ['نمی‌شه متن برگردوند', 'حالت `.Cancelled` توی `match` نوشته نشده', '`enum` بیشتر از ۲ تا حالت نمی‌گیره'],
      correctIndex: 1,
      explanation: 'توی Blood تکلیف همه حالت‌های `enum` باید توی `match` روشن شه.',
    },
    keyTakeaway: 'با `match` مطمئن می‌شید هیچ حالت خاصی از قلم نیفتاده.',
    task: 'خط `.Cancelled => "cancelled",` رو اضافه کنید تا `E0204` برطرف شه.',
    hint: 'دقیقاً زیر `.Done => "complete",` بنویسید `.Cancelled => "cancelled",`.',
  },
  'capabilities-needs': {
    chapterTitle: 'ویژگی‌های کلیدی Blood',
    title: 'مجوز دسترسی (needs) و مقدار پیش‌فرض (??)',
    shortTitle: 'needs و ??',
    duration: '۵ دقیقه',
    concept: 'دسترسی‌های شفاف',
    explanation: [
      'توی خیلی از زبان‌ها هر تابعی ممکنه بدون اعلان قبلی سراغ فایل یا اینترنت بره. توی Blood باید همون خط اول با `needs { std.sys.Fs }` مشخص کنید چی لازم داره.',
      'اگه خوندن فایل به هر دلیلی خطا داد، با `??` یه مقدار پیش‌فرض امن می‌ذارید تا برنامه متوقف نشه.',
    ],
    glossary: [
      { term: 'needs { std.sys.Fs }', meaning: 'نشون می‌ده این تابع با فایل‌ها کار داره.' },
      { term: 'fails { FsError }', meaning: 'یعنی این کار ممکنه خطای فایل برگردونه.' },
      { term: '?? "default"', meaning: 'اگه خطا داد، به‌جاش مقدار `"default"` رو برمی‌گردونه.' },
    ],
    walkthrough: [
      { line: 'fn read_banner() -> str needs { std.sys.Fs } fails { FsError } {', meaning: 'هم نیاز به فایل و هم خطای احتمالی رو همون بالا می‌نویسه.' },
      { line: 'let text = std.sys.Fs.read_text("banner.txt") ?? "default"', meaning: 'فایل رو می‌خونه؛ اگه نبود `"default"` می‌ذاره.' },
    ],
    quiz: {
      question: 'اگه فایل `banner.txt` نباشه، `?? "default"` چه کار می‌کنه؟',
      options: ['برنامه رو متوقف می‌کنه', 'مقدار `"default"` رو برمی‌گردونه', 'یه فایل خالی می‌سازه'],
      correctIndex: 1,
      explanation: 'عملگر `??` خطا رو می‌گیره و همونجا مقدار جایگزین رو می‌ذاره جاش.',
    },
    keyTakeaway: 'با خوندن خط اول هر تابع، دسترسی‌ها و خطاهای احتمالیش مشخص می‌شه.',
    task: 'عبارت `needs { std.sys.Fs }` رو بذارید روی `read_banner` تا `E0101` رفع شه.',
    hint: 'خط اول رو بکنید `fn read_banner() -> str needs { std.sys.Fs } fails { FsError } {`.',
  },
  'provide-testing': {
    chapterTitle: 'ویژگی‌های کلیدی Blood',
    title: 'تست توی حافظه با provide و MemFs',
    shortTitle: 'تست با provide',
    duration: '۵ دقیقه',
    concept: 'دست نزدن به فایل‌های واقعی',
    explanation: [
      'موقع تست نوشتن بهتره به فایل‌های واقعی سیستم دست نزنید. با `provide { std.sys.MemFs }` یه حافظه موقت می‌شینه جای دیسک.',
      'توی این بلوک همه‌چیز مثل واقعی کار می‌کنه، فقط سریع‌تره و هیچ تغییری روی دیسک سیستم نمی‌مونه.',
    ],
    glossary: [
      { term: 'test "..." { }', meaning: 'یه تست خودکار برای این‌که مطمئن شید کد درست کار می‌کنه.' },
      { term: 'provide { std.sys.MemFs }', meaning: 'یه فایل‌سیستم مجازی توی RAM فقط برای همین بلوک.' },
      { term: 'assert', meaning: 'چک می‌کنه شرط درست باشه؛ اگه نباشه تست رد می‌شه.' },
    ],
    walkthrough: [
      { line: 'provide { std.sys.MemFs } {', meaning: 'فایل‌سیستم مجازی توی حافظه رو فعال می‌کنه.' },
      { line: '    std.sys.write_text("mode.txt", "release")?', meaning: 'یه فایل تستی توی حافظه می‌سازه.' },
      { line: '    assert load_mode() == "release"', meaning: 'چک می‌کنه `load_mode()` همون مقدار رو بخونه.' },
    ],
    quiz: {
      question: 'فایده `provide { std.sys.MemFs }` توی تست چیه؟',
      options: ['سریع‌تره و به فایل‌های واقعی دست نمی‌زنه', 'توی Blood کار با فایل ممنوعه', 'رنگ خروجی رو عوض می‌کنه'],
      correctIndex: 0,
      explanation: '`MemFs` همه‌چیز رو توی حافظه نگه می‌داره تا تست‌ها سریع و مستقل باشن.',
    },
    keyTakeaway: 'حالا نوشتن تست ایزوله توی حافظه را کامل بلدید.',
    task: 'دو خط داخل `test "reads config"` رو بذارید توی `provide { std.sys.MemFs } { ... }`.',
    hint: 'قبل از `std.sys.write_text` بنویسید `provide { std.sys.MemFs } {` و آخرش یه `}` بذارید.',
  },
  'collections-lists': {
    chapterTitle: 'ساخت کد واقعی',
    title: 'لیست‌ها، اضافه کردن آیتم و جمع زدن مقدارها',
    shortTitle: 'لیست‌ها',
    duration: '۴ دقیقه',
    concept: 'آرایه و .len()',
    explanation: [
      'وقتی چند مقدار هم‌نوع دارید — مثل امتیازها یا اسم کاربران — همه را داخل یک لیست با براکت نگه می‌دارید: `[10, 20, 30]`.',
      'با `for s in scores` یکی‌یکی رویشان حرکت می‌کنید، با `.push(val)` آیتم جدید اضافه می‌کنید و با `.len()` تعدادشان را می‌گیرید.',
    ],
    glossary: [
      { term: '[10, 20, 30]', meaning: 'یک لیست مرتب از سه عدد صحیح.' },
      { term: '.push(40)', meaning: 'عدد `40` را به انتهای لیست اضافه می‌کند.' },
      { term: '.len()', meaning: 'تعداد آیتم‌های فعلی لیست را برمی‌گرداند.' },
    ],
    walkthrough: [
      { line: 'let scores = [10, 20, 30]', meaning: 'یک لیست با سه امتیاز اولیه می‌سازد.' },
      { line: 'scores.push(40)', meaning: 'امتیاز چهارم (`40`) را به آخر لیست اضافه می‌کند.' },
      { line: 'for s in scores {', meaning: 'یکی‌یکی روی همه آیتم‌های لیست می‌چرخد.' },
      { line: '    total += s', meaning: 'هر امتیاز را با مجموع قبلی جمع می‌زند.' },
    ],
    quiz: {
      question: 'بعد از `let nums = [5, 10]` و `nums.push(15)`، خروجی `nums.len()` چیست؟',
      options: ['2', '3', '30'],
      correctIndex: 1,
      explanation: 'با اضافه کردن یک عدد، لیست ۳ عضو دارد: `[5, 10, 15]`.',
    },
    keyTakeaway: 'هر جا با چند داده هم‌نوع کار دارید، از لیست `[...]` و حلقه `for` استفاده کنید.',
    task: 'عدد `40` را با `.push(40)` اضافه کنید تا خروجی `Count: 4, Total: 100` چاپ شود.',
    hint: 'درست زیر `let scores = [10, 20, 30]` بنویسید `scores.push(40)`.',
  },
  'while-loops': {
    chapterTitle: 'ساخت کد واقعی',
    title: 'تکرار بر اساس شرط با حلقه while',
    shortTitle: 'حلقه while',
    duration: '۴ دقیقه',
    concept: 'حلقه while',
    explanation: [
      'وقتی تعداد دورها مشخص است از `for` استفاده می‌کنید، ولی وقتی می‌خواهید کاری «تا زمانی که یک شرط برقرار است» تکرار شود، `while` بهترین انتخاب است.',
      'حواستان باشد داخل `while` حتماً متغیر شرط را تغییر دهید تا حلقه یک جا متوقف شود.',
    ],
    glossary: [
      { term: 'while count <= 3', meaning: 'تا وقتی `count` از ۳ کوچک‌تر یا مساوی است تکرار می‌شود.' },
      { term: 'count += 1', meaning: 'شمارنده را یکی جلو می‌برد تا حلقه پایان داشته باشد.' },
    ],
    walkthrough: [
      { line: 'let mut count = 1', meaning: 'شمارنده قابل تغییر که از `1` شروع می‌شود.' },
      { line: 'while count <= 3 {', meaning: 'قبل از هر دور شرط ادامه را بررسی می‌کند.' },
      { line: '    println("tick $count")', meaning: 'شماره فعلی را چاپ می‌کند.' },
      { line: '    count += 1', meaning: 'یک واحد به شمارنده اضافه می‌کند.' },
    ],
    quiz: {
      question: 'اگر `count += 1` را داخل حلقه `while count <= 3` فراموش کنیم چه می‌شود؟',
      options: ['۳ بار اجرا می‌شود', 'شرط همیشه درست می‌ماند (حلقه بی‌نهایت)', 'اصلاً اجرا نمی‌شود'],
      correctIndex: 1,
      explanation: 'چون `count` عوض نمی‌شود، شرط هیچ‌وقت غلط نمی‌شود.',
    },
    keyTakeaway: 'با `while` تکرارهای شرطی بسازید و همیشه متغیر شرط را جلو ببرید.',
    task: 'شرط را عوض کنید تا از `tick 1` تا `tick 4` چاپ شود.',
    hint: 'خط `while count <= 2 {` را بکنید `while count <= 4 {`.',
  },
  'struct-functions': {
    chapterTitle: 'ساخت کد واقعی',
    title: 'دادن struct به تابع و نوشتن تست خودکار',
    shortTitle: 'منطق struct',
    duration: '۵ دقیقه',
    concept: 'جداسازی داده و منطق',
    explanation: [
      'در برنامه‌های واقعی، `struct` را به یک تابع کمکی می‌دهیم تا خروجی بسازد و بعد با `test` و `assert` درستی کارش را چک می‌کنیم.',
      'این الگو (ساختار داده + تابع خالص + تست) باعث می‌شود کدتان حتی در پروژه‌های بزرگ هم خوانا بماند.',
    ],
    glossary: [
      { term: 'bool', meaning: 'مقدار منطقی که فقط `true` یا `false` است.' },
      { term: 't: Task', meaning: 'یک نمونه از ساختار `Task` را به عنوان ورودی می‌گیرد.' },
      { term: 'assert', meaning: 'اگر شرط برقرار نباشد، تست را با خطا رد می‌کند.' },
    ],
    walkthrough: [
      { line: 'fn format_task(t: Task) -> str {', meaning: 'یک `Task` می‌گیرد و متن مرتب برمی‌گرداند.' },
      { line: '    if t.done {', meaning: 'فیلد `bool` داخل ساختار را بررسی می‌کند.' },
      { line: '        return "[x] \${t.title}"', meaning: 'برای کار تمام‌شده `[x]` می‌گذارد.' },
      { line: '    } else { return "[ ] \${t.title}" }', meaning: 'برای کار باز `[ ]` می‌گذارد.' },
    ],
    quiz: {
      question: 'چرا بهتر است تابع به‌جای `println` متن را با `return` برگرداند؟',
      options: ['چون `struct` قابل چاپ نیست', 'تا هم قابل استفاده دوباره باشد و هم با `assert` تست شود', 'برای سرعت کمتر'],
      correctIndex: 1,
      explanation: 'برگرداندن مقدار باعث می‌شود بتوانید خروجی را در هر جای برنامه یا تست چک کنید.',
    },
    keyTakeaway: 'ترکیب `struct`، تابع خالص و `assert` پایه کدنویسی تمیز در Blood است.',
    task: 'بخش `else` را طوری اصلاح کنید که کارهای تمام‌نشده با `[ ] ` شروع شوند و تست پاس شود.',
    hint: 'در بخش `else` بنویسید `return "[ ] ${t.title}"`.',
  },
  'ownership-no-gc': {
    chapterTitle: 'ساخت کد واقعی',
    title: 'امنیت حافظه بدون GC (در عمل)',
    shortTitle: 'بدون GC',
    duration: '۵ دقیقه',
    concept: 'مالکیت و محدوده',
    explanation: [
      'در زبان‌هایی که GC دارند، یک سیستم پس‌زمینه گاهی برنامه را متوقف می‌کند تا حافظه اضافی را جمع کند. در Blood هر متغیر متعلق به بلوک `{ ... }` خودش است و به محض پایان آن بلوک آزاد می‌شود.',
      'همچنین توابعی که `needs { ... }` ندارند کاملاً خالص هستند؛ یعنی نه فایلی را تغییر می‌دهند، نه به اینترنت وصل می‌شوند و نه از `lifetime` های شلوغ خبری هست.',
    ],
    glossary: [
      { term: 'GC', meaning: 'زباله‌روب حافظه در پس‌زمینه که می‌تواند مکث لحظه‌ای بسازد.' },
      { term: 'ownership', meaning: 'هر داده متعلق به یک محدوده مشخص است و همان موقع آزاد می‌شود.' },
      { term: 'تابع خالص', meaning: 'تابعی بدون `needs` که با ورودی یکسان همیشه خروجی یکسان می‌دهد.' },
    ],
    walkthrough: [
      { line: 'fn apply_discount(price: i64, off: i64) -> i64 {', meaning: 'بدون `needs`؛ محاسبه خالص و امن.' },
      { line: '    let final_price = price - off', meaning: 'توی همین تابع ساخته می‌شود و آخرش آزاد می‌شود.' },
      { line: '    if final_price < 0 { return 0 }', meaning: 'نمی‌گذارد قیمت منفی شود.' },
      { line: '    return final_price', meaning: 'نتیجه نهایی را برمی‌گرداند.' },
    ],
    quiz: {
      question: 'Blood چه زمانی حافظه یک متغیر داخل تابع را آزاد می‌کند؟',
      options: ['فقط با ری‌استارت کردن سیستم', 'خودکار به محض پایان بلوک `{ ... }` و بدون مکث GC', 'هیچ‌وقت'],
      correctIndex: 1,
      explanation: 'مدیریت مالکیت مبتنی بر محدوده، حافظه را همان لحظه پایان بلوک آزاد می‌کند.',
    },
    keyTakeaway: 'متغیر ثابت پیش‌فرض + تابع خالص + مالکیت محدوده‌ای = سرعت و امنیت بدون GC.',
    task: 'کاری کنید اگر `result` منفی شد عدد `0` برگردانده شود تا هر دو تست پاس شوند.',
    hint: 'قبل از `return result` این شرط را بگذارید: `if result < 0 { return 0 }`.',
  },
  'payload-enums': {
    chapterTitle: 'تسلط عمیق بر زبان',
    title: 'enumهای داده‌دار و استخراج مقدار در match',
    shortTitle: 'enum داده‌دار',
    duration: '۵ دقیقه',
    concept: 'انواع داده جبری',
    explanation: [
      'یه `enum` ساده فقط اسم حالت رو نگه می‌داره (مثل `.Pending`). اما توی برنامه‌های واقعی هر حالت معمولاً یه داده همراه خودش داره؛ مثلاً حالت خطا کد خروج رو با خودش می‌آره: `.Failed(code: i32)`.',
      'توی `match` با نوشتن `.Failed(code) => ...` همون مقدار رو امن بیرون می‌کشید. چون کامپایلر همه حالت‌ها رو چک می‌کنه، هیچ‌وقت سراغ داده‌ای نمی‌رید که وجود نداره.',
    ],
    glossary: [
      { term: '.Failed(code: i32)', meaning: 'حالتی از enum که یک عدد صحیح کد خطا داخل خودش حمل می‌کند.' },
      { term: '.Failed(code) =>', meaning: 'کد خطا را برای استفاده داخل همین شاخه در متغیر `code` می‌ریزد.' },
      { term: 'enum جبری', meaning: 'نوع داده‌ای که چند شکل مجزا دارد و هر شکل می‌تواند داده مخصوص به خودش را داشته باشد.' },
    ],
    walkthrough: [
      { line: 'enum Build {', meaning: 'همه نتیجه‌های ممکن یک بیلد را تعریف می‌کند.' },
      { line: '    .Failed(code: i32)', meaning: 'فقط حالت خطا کد خروج دارد؛ خبری از فیلد خالی و null نیست.' },
      { line: 'match b {', meaning: 'بررسی می‌کند `b` الان در کدام حالت است.' },
      { line: '    .Failed(code) => "exit $code",', meaning: 'مقدار `code` را بیرون می‌کشد و توی متن می‌گذارد.' },
    ],
    quiz: {
      question: 'چرا بهتره `code: i32` رو فقط روی حالت `.Failed` بذاریم تا اینکه توی یه `struct` برای همه حالت‌ها فیلد تعریف کنیم؟',
      options: ['struct نمی‌تونه عدد نگه داره', 'چون کد خطا فقط وقتی معنا داره که واقعاً خطا رخ داده باشه', 'فقط چون تایپش کمتره'],
      correctIndex: 1,
      explanation: 'اینطوری حالت‌های غیرممکن (مثل بیلد موفق همراه با کد خطا) اصلاً توی برنامه قابل ساخت نیستن.',
    },
    keyTakeaway: 'داده‌های مخصوص هر حالت رو بذارید توی خود enum و با `match` کامل و امن استخراجشون کنید.',
    task: 'شاخه `.Failed(code)` رو طوری کامل کنید که `"exit $code"` برگردونه و هر سه تست پاس بشن.',
    hint: 'خط `.Failed(code) => "error",` رو تبدیل کنید به `.Failed(code) => "exit $code",`.',
  },
  'error-contracts': {
    chapterTitle: 'تسلط عمیق بر زبان',
    title: 'قراردادهای صریح خطا با fails، ? و ??',
    shortTitle: 'مدیریت خطا',
    duration: '۶ دقیقه',
    concept: 'خطای صریح',
    explanation: [
      'خیلی از زبان‌ها خطاها رو با exceptionهای پنهان رد می‌کنن و یه جای دیگه برنامه ناگهانی کرش می‌کنه. Blood همه خطاهای ممکن رو همون اول توی امضای تابع با `fails { ParseError }` اعلام می‌کنه.',
      'موقع صدا زدن تابع دو انتخاب شفاف دارید: یا با `?` خطا رو بفرستید بالاتر، یا با `??` همونجا یه مقدار پیش‌فرض امن برگردونید.',
    ],
    glossary: [
      { term: 'fails { ParseError }', meaning: 'توی امضای تابع اعلام می‌کند ممکن است خطای تبدیل متن به عدد رخ دهد.' },
      { term: 'std.num.parse_i64', meaning: 'متنی مثل `"42"` را به عدد `i64` تبدیل می‌کند یا خطای `ParseError` می‌دهد.' },
      { term: '??', meaning: 'اگر دستور سمت چپ خطا داد، مقدار امن سمت راست را جایگزین می‌کند.' },
    ],
    walkthrough: [
      { line: 'fn parse_timeout(raw: str) -> i64 fails { ParseError } {', meaning: 'اعلام می‌کند ورودی نامعتبر ممکن است خطا دهد.' },
      { line: '    let secs = std.num.parse_i64(raw.trim()) ?? 30', meaning: 'فاصله‌ها را می‌برد، عدد را می‌خواند و در صورت خطا `30` می‌گذارد.' },
      { line: '    if secs < 1 { return 30 }', meaning: 'عدد صفر یا منفی را قبول نمی‌کند.' },
      { line: '    return secs', meaning: 'یک مقدار مثبت و مطمئن برمی‌گرداند.' },
    ],
    quiz: {
      question: 'اگر تابعی با `fails { ParseError }` را صدا بزنید و خطایش را هیچ‌طور مدیریت نکنید چه می‌شود؟',
      options: ['بی‌صدا 0 برمی‌گرداند', 'کامپایلر خطای E0312 می‌دهد و `?` یا `??` می‌خواهد', 'فقط روی سرور کرش می‌کند'],
      correctIndex: 1,
      explanation: 'Blood اجازه نمی‌دهد خطاها بی‌صدا گم شوند؛ باید یا ردشان کنید (`?`) یا جایگزین بدهید (`??`).',
    },
    keyTakeaway: 'تمام مسیرهای خطا توی Blood شفافند: اعلام با `fails`، انتقال با `?`، بازیابی با `??`.',
    task: 'از `std.num.parse_i64(raw.trim()) ?? 30` استفاده کنید و مقادیر کمتر از `1` را هم به `30` برگردانید تا همه تست‌ها پاس شوند.',
    hint: '`?? 0` را به `?? 30` تغییر دهید و قبل از `return secs` شرط `if secs < 1 { return 30 }` را اضافه کنید.',
  },
  'strings-validation': {
    chapterTitle: 'تسلط عمیق بر زبان',
    title: 'متدهای متن، منطق بولی و شرط‌های نگهبان',
    shortTitle: 'اعتبارسنجی',
    duration: '۵ دقیقه',
    concept: 'اعتبارسنجی تمیز',
    explanation: [
      'کد اعتبارسنجی خوب مثل یک چک‌لیست ساده از بالا به پایین خوانده می‌شود. به‌جای `if`های تو در تو، هر قانون را همان اول چک کنید و اگر رد شد سریع `return false` بزنید.',
      'متدهای متنی Blood (مثل `.trim()`، `.to_lower()`، `.contains()` و `.len()`) را با `&&` (و)، `||` (یا) و `!` (نه) ترکیب کنید.',
    ],
    glossary: [
      { term: '.trim()', meaning: 'فاصله‌های اضافی اول و آخر متن را حذف می‌کند.' },
      { term: '.contains("@")', meaning: 'اگر کاراکتر یا متن داخل پرانتز وجود داشته باشد `true` برمی‌گرداند.' },
      { term: '&& / || / !', meaning: 'عملگرهای منطقی «و»، «یا» و «نقیض» برای ترکیب شرط‌ها.' },
    ],
    walkthrough: [
      { line: 'let clean = raw.trim().to_lower()', meaning: 'ورودی را قبل از بررسی تمیز و یکدست می‌کند.' },
      { line: 'if clean.len() < 5 { return false }', meaning: 'شرط نگهبان: متن‌های خیلی کوتاه را همان اول رد می‌کند.' },
      { line: 'if clean.contains(" ") { return false }', meaning: 'وجود فاصله داخل ایمیل را رد می‌کند.' },
      { line: 'return clean.contains("@") && clean.contains(".")', meaning: 'فقط وقتی هر دو کاراکتر ضروری وجود داشته باشند قبول می‌کند.' },
    ],
    quiz: {
      question: 'چرا شرط‌های زودهنگام `return false` بهتر از `if`های تو در تو هستند؟',
      options: ['۱۰۰ برابر سریع‌ترند', 'کد را صاف، خوانا و ساده برای تغییر نگه می‌دارند', 'Blood بیشتر از یک `if` اجازه نمی‌دهد'],
      correctIndex: 1,
      explanation: 'با رد کردن سریع حالت‌های نامعتبر، مسیر اصلی برنامه بدون تورفتگی اضافی می‌ماند.',
    },
    keyTakeaway: 'اول متن را تمیز کنید، خطاها را زود رد کنید و شرط‌ها را با `&&` و `||` ترکیب کنید.',
    task: 'ایمیل‌های دارای فاصله یا بدون `"."` را رد کنید تا هر چهار تست `is_valid_email` پاس شوند.',
    hint: 'خط `if clean.contains(" ") { return false }` را اضافه کنید و خروجی را بکنید `clean.contains("@") && clean.contains(".")`.',
  },
  'recursion-algorithms': {
    chapterTitle: 'تسلط عمیق بر زبان',
    title: 'توابع بازگشتی، حالت پایه و باقیمانده',
    shortTitle: 'بازگشتی',
    duration: '۶ دقیقه',
    concept: 'الگوریتم بازگشتی',
    explanation: [
      'یک تابع می‌تواند خودش را روی نسخه کوچک‌تری از همان مسئله صدا بزند؛ به این روش «بازگشت» می‌گویند. هر تابع بازگشتی امن دو بخش دارد: حالت پایه که فوراً تمام می‌شود و گام بازگشتی که به سمت حالت پایه نزدیک می‌شود.',
      'با ترکیب بازگشت و عملگر باقیمانده (`%`) می‌توانید الگوریتم معروف اقلیدس برای بزرگ‌ترین مقسوم‌علیه مشترک (`gcd`) را بنویسید.',
    ],
    glossary: [
      { term: 'حالت پایه', meaning: 'شرط توقف (مثل `if b == 0`) که جلوی ادامه بی‌نهایت را می‌گیرد.' },
      { term: 'a % b', meaning: 'باقیمانده تقسیم `a` بر `b`.' },
      { term: 'سرریز پشته', meaning: 'خطایی که وقتی بازگشت هیچ‌وقت متوقف نشود حافظه فراخوانی را پر می‌کند.' },
    ],
    walkthrough: [
      { line: 'fn gcd(a: i64, b: i64) -> i64 {', meaning: 'بزرگ‌ترین مقسوم‌علیه مشترک دو عدد را محاسبه می‌کند.' },
      { line: '    if b == 0 { return a }', meaning: 'حالت پایه: وقتی باقیمانده صفر شد جواب `a` است.' },
      { line: '    return gcd(b, a % b)', meaning: 'گام بازگشتی: مسئله را با باقیمانده کوچک‌تر می‌کند.' },
    ],
    quiz: {
      question: 'اگر `if b == 0 { return a }` را از `gcd` حذف کنیم چه اتفاقی می‌افتد؟',
      options: ['خودکار `a` را برمی‌گرداند', 'وارد بازگشت بی‌پایان یا تقسیم بر صفر می‌شود', 'برعکس اجرا می‌شود'],
      correctIndex: 1,
      explanation: 'بدون حالت پایه، تابع هیچ‌وقت متوقف نمی‌شود و بالاخره به `a % 0` می‌رسد.',
    },
    keyTakeaway: 'هر تابع بازگشتی باید یک حالت پایه دست‌یافتنی و یک گام کوچک‌شونده داشته باشد.',
    task: 'تابع `gcd(a, b)` را با فراخوانی بازگشتی `gcd(b, a % b)` کامل کنید.',
    hint: 'خط آخر `return a` را به `return gcd(b, a % b)` تغییر دهید.',
  },
  'nested-data': {
    chapterTitle: 'تسلط عمیق بر زبان',
    title: 'structهای تو در تو و دسترسی با اندیس',
    shortTitle: 'داده‌های تو در تو',
    duration: '۵ دقیقه',
    concept: 'ترکیب مدل‌های داده',
    explanation: [
      'در برنامه‌های واقعی می‌توانید یک `struct` را داخل `struct` دیگری بگذارید؛ مثلاً `Service` یک `Endpoint` نگه دارد تا با `svc.endpoint.host` و `svc.endpoint.port` به آن دسترسی پیدا کنید.',
      'همچنین برای خواندن یک عضو مشخص از لیست از اندیس (`hosts[0]`) استفاده می‌کنید که شمارش آن همیشه از `0` شروع می‌شود.',
    ],
    glossary: [
      { term: 'svc.endpoint.host', meaning: 'دسترسی زنجیره‌ای به فیلد `host` داخل `endpoint` داخل `svc`.' },
      { term: 'hosts[0]', meaning: 'اولین عضو لیست را می‌خواند (اندیس از صفر شروع می‌شود).' },
      { term: 'ترکیب‌پذیری', meaning: 'ساخت مدل‌های داده بزرگ از ترکیب چند `struct` کوچک و خوانا.' },
    ],
    walkthrough: [
      { line: 'struct Endpoint { host: str, port: i64 }', meaning: 'ساختار کوچک و قابل استفاده مجدد برای آدرس شبکه.' },
      { line: 'struct Service { name: str, endpoint: Endpoint }', meaning: '`Endpoint` را داخل `Service` قرار می‌دهد.' },
      { line: 'return "${s.name} -> ${s.endpoint.host}:${s.endpoint.port}"', meaning: 'فیلدهای تو در تو را مستقیم داخل متن قرار می‌دهد.' },
    ],
    quiz: {
      question: 'اگر `let ports = [80, 443, 8080]` باشد، `ports[1]` چه عددی برمی‌گرداند؟',
      options: ['80', '443', '8080'],
      correctIndex: 1,
      explanation: 'اندیس لیست از `0` شروع می‌شود؛ پس اندیس `0` برابر `80` و اندیس `1` برابر `443` است.',
    },
    keyTakeaway: 'مدل‌های بزرگ را از ترکیب `struct`های کوچک بسازید تا کد خوانا و مرتب بماند.',
    task: 'در `format_service` رشته `"${s.name} -> ${s.endpoint.host}:${s.endpoint.port}"` را برگردانید تا تست پاس شود.',
    hint: 'خط `return` را تغییر دهید به `return "${s.name} -> ${s.endpoint.host}:${s.endpoint.port}"`.',
  },
  'deterministic-clock': {
    chapterTitle: 'معماری واقعی و تست‌پذیری',
    title: 'تست زمان بدون خطای تصادفی (std.clock.Fake)',
    shortTitle: 'FakeClock',
    duration: '۵ دقیقه',
    concept: 'زمان کنترل‌پذیر',
    explanation: [
      'کدی که مستقیم به ساعت واقعی سیستم وصل می‌شود باعث تست‌های ناپایدار می‌شود؛ ممکن است الان پاس شود و فردا روی سرور خطا بدهد. Blood زمان را به‌عنوان یک مجوز صریح تعریف می‌کند: `needs { std.clock }`.',
      'در تست‌ها با `provide { std.clock.Fake }` ساعت را متوقف می‌کنید و با `std.clock.Fake.set(ms)` زمان را در یک لحظه جلو می‌برید — بدون هیچ `sleep` و با نتیجه کاملاً تکرارپذیر.',
    ],
    glossary: [
      { term: 'std.clock.now_ms()', meaning: 'زمان فعلی را بر حسب میلی‌ثانیه از ساعت فعال برمی‌گرداند.' },
      { term: 'std.clock.Fake', meaning: 'ساعت مجازی مخصوص تست که فقط با `Fake.set(...)` جلو می‌رود.' },
      { term: 'تست ناپایدار', meaning: 'تستی که بدون تغییر کد، گاهی پاس و گاهی رد می‌شود.' },
    ],
    walkthrough: [
      { line: 'fn is_expired(expires_at: i64) -> bool needs { std.clock } {', meaning: 'اعلام می‌کند این تابع به ساعت سیستم نیاز دارد.' },
      { line: '    return std.clock.now_ms() >= expires_at', meaning: 'زمان فعلی را با زمان انقضا مقایسه می‌کند.' },
      { line: 'provide { std.clock.Fake } {', meaning: 'ساعت واقعی را با ساعت تستی جایگزین می‌کند.' },
      { line: '    std.clock.Fake.set(5000)', meaning: 'زمان را فوراً روی ۵۰۰۰ میلی‌ثانیه می‌گذارد.' },
    ],
    quiz: {
      question: 'بزرگ‌ترین مزیت `provide { std.clock.Fake }` نسبت به `sleep(5000)` در تست چیست؟',
      options: ['رم بیشتری مصرف می‌کند', 'تست آنی اجرا می‌شود و هیچ‌وقت به‌خاطر زمان سیستم خطا نمی‌دهد', 'به اینترنت وصل می‌شود'],
      correctIndex: 1,
      explanation: 'تغییر ساعت مجازی در چند میکروثانیه انجام می‌شود و روی همه کامپیوترها یک نتیجه دقیق می‌دهد.',
    },
    keyTakeaway: 'هیچ‌وقت بی‌صدا ساعت سیستم را نخوانید؛ با `needs { std.clock }` زمان را قابل کنترل و تست‌پذیر کنید.',
    task: 'تابع `is_expired` را طوری بنویسید که `now >= expires_at` برگرداند و هر سه بررسی ساعت پاس شوند.',
    hint: 'خط `return now > expires_at + 1000` را تبدیل کنید به `return now >= expires_at`.',
  },
  'http-loopback': {
    chapterTitle: 'معماری واقعی و تست‌پذیری',
    title: 'سرویس HTTP ایزوله (http.Call.Loopback)',
    shortTitle: 'HTTP محلی',
    duration: '۵ دقیقه',
    concept: 'تست آفلاین شبکه',
    explanation: [
      'درخواست زدن به یک آدرس اینترنتی هم نیاز به مجوز دارد (`needs { std.http }`) و هم احتمال خطا (`fails { HttpError }`).',
      'در تست‌ها با `provide { http.Call.Loopback }` همه درخواست‌های `std.http.get(...)` درون حافظه پاسخ داده می‌شوند — بدون نیاز به اینترنت و بدون کتابخانه mock.',
    ],
    glossary: [
      { term: 'std.http.get(url)', meaning: 'پاسخ متنی یک URL را می‌گیرد و اگر شبکه خطا دهد `HttpError` برمی‌گرداند.' },
      { term: 'http.Call.Loopback', meaning: 'سرویس HTTP مجازی درون حافظه برای اجرای تست‌ها به‌صورت آفلاین.' },
      { term: 'HttpError', meaning: 'نوع خطا وقتی درخواست شبکه ناموفق باشد یا سرویسی فراهم نشده باشد.' },
    ],
    walkthrough: [
      { line: 'fn check_health(url: str) -> str needs { std.http } fails { HttpError } {', meaning: 'هم مجوز شبکه و هم خطای احتمالی در امضا مشخص است.' },
      { line: '    let body = std.http.get(url) ?? ""', meaning: 'در صورت خطای شبکه مقدار خالی برمی‌گرداند.' },
      { line: '    if body.contains("200") { return "healthy" }', meaning: 'اگر پاسخ شامل `200` باشد وضعیت سالم است.' },
      { line: '    return "down"', meaning: 'در غیر این صورت `"down"` گزارش می‌دهد.' },
    ],
    quiz: {
      question: 'کدام سرویس مجازی اجازه می‌دهد تابعی با `needs { std.http }` را کاملاً آفلاین تست کنید؟',
      options: ['std.sys.MemFs', 'http.Call.Loopback', 'std.clock.Fake'],
      correctIndex: 1,
      explanation: '`http.Call.Loopback` درخواست‌ها را محلی و درون حافظه داخل بلوک `provide` جواب می‌دهد.',
    },
    keyTakeaway: 'با `needs { std.http } fails { HttpError }` منطق شبکه را صریح بنویسید و با `Loopback` آفلاین تست کنید.',
    task: 'اگر `body.contains("200")` بود `"healthy"` وگرنه `"down"` برگردانید تا تست آفلاین پاس شود.',
    hint: 'قبل از `return "down"` خط `if body.contains("200") { return "healthy" }` را اضافه کنید.',
  },
  'env-configuration': {
    chapterTitle: 'معماری واقعی و تست‌پذیری',
    title: 'تنظیمات محیطی با std.env و MemEnv',
    shortTitle: 'MemEnv',
    duration: '۵ دقیقه',
    concept: 'پیکربندی ایزوله',
    explanation: [
      'برنامه‌های واقعی تنظیمات مهم مثل `APP_MODE` را از متغیرهای محیطی می‌خوانند. خواندن مستقیم متغیرهای سراسری باعث می‌شود تست‌ها روی هم اثر بگذارند.',
      'در Blood دسترسی به محیط با `needs { std.env }` اعلام می‌شود و `std.env.get` ممکن است `EnvError` بدهد. توی تست‌ها `provide { std.env.MemEnv }` به هر تست یک محیط مستقل در حافظه می‌دهد.',
    ],
    glossary: [
      { term: 'std.env.get(key)', meaning: 'مقدار یک متغیر محیطی را می‌خواند؛ اگر وجود نداشته باشد `EnvError` می‌دهد.' },
      { term: 'std.env.set(key, val)', meaning: 'مقدار یک متغیر را در محیط فعال ثبت می‌کند.' },
      { term: 'std.env.MemEnv', meaning: 'محیط تستی درون حافظه که با متغیرهای واقعی سیستم‌عامل کاری ندارد.' },
    ],
    walkthrough: [
      { line: 'fn app_mode() -> str needs { std.env } fails { EnvError } {', meaning: 'اعلام می‌کند تابع به متغیر محیطی نیاز دارد.' },
      { line: '    return std.env.get("APP_MODE") ?? "dev"', meaning: 'اگر `APP_MODE` تنظیم نشده بود `"dev"` برمی‌گرداند.' },
      { line: 'provide { std.env.MemEnv } {', meaning: 'یک محیط تازه و جدا برای همین تست می‌سازد.' },
      { line: '    std.env.set("APP_MODE", "prod")', meaning: 'اصلاً به محیط ترمینال واقعی دست نمی‌زند.' },
    ],
    quiz: {
      question: 'اگر دو تست از `provide { std.env.MemEnv }` استفاده کنند، آیا `std.env.set` تست اول روی تست دوم اثر می‌گذارد؟',
      options: ['بله، همیشه سراسری است', 'نه، هر تست یک `MemEnv` کاملاً جدا دارد', 'فقط روی لینوکس'],
      correctIndex: 1,
      explanation: 'هر تست با یک محیط خالی و تازه شروع می‌شود و وابستگی به ترتیب اجرای تست‌ها از بین می‌رود.',
    },
    keyTakeaway: 'تنظیمات محیطی را هم مثل یک مجوز (`std.env`) ببینید و تست‌ها را با `MemEnv` ایزوله کنید.',
    task: 'مقدار `"APP_MODE"` را با `std.env.get("APP_MODE") ?? "dev"` بخوانید تا هر دو تست پاس شوند.',
    hint: 'خط `return "dev"` را جایگزین کنید با `return std.env.get("APP_MODE") ?? "dev"`.',
  },
  'composing-capabilities': {
    chapterTitle: 'معماری واقعی و تست‌پذیری',
    title: 'ترکیب چند مجوز با هم',
    shortTitle: 'ترکیب مجوزها',
    duration: '۶ دقیقه',
    concept: 'انتقال خودکار مجوز',
    explanation: [
      'یک کار واقعی معمولاً چند ابزار هم‌زمان می‌خواهد — مثلاً ثبت لاگ هم ساعت می‌خواهد و هم فایل. در Blood همه‌شان را کنار هم می‌نویسید: `needs { std.sys.Fs, std.clock }`.',
      'مجوزها خودکار به توابع بالادستی منتقل می‌شوند؛ پس هر تابعی که `stamp_note` را صدا می‌زند باید آن‌ها را اعلام کند یا داخل `provide { std.sys.MemFs, std.clock.Fake }` قرار دهد.',
    ],
    glossary: [
      { term: 'needs { A, B }', meaning: 'چند مجوز مورد نیاز را هم‌زمان در امضای تابع فهرست می‌کند.' },
      { term: 'provide { A, B }', meaning: 'نسخه تستی چند ابزار را یک‌جا درون تست تأمین می‌کند.' },
      { term: 'انتقال مجوز', meaning: 'نیازهای یک تابع کمکی خودکار در تابع صداکننده هم دیده و بررسی می‌شود.' },
    ],
    walkthrough: [
      { line: 'fn format_entry(ts: i64, msg: str) -> str {', meaning: 'تابع خالص بدون `needs`؛ ساده و قابل اعتماد.' },
      { line: '    return "[$ts] $msg"', meaning: 'خط لاگ را بدون هیچ اثر جانبی می‌سازد.' },
      { line: 'fn stamp_note(path: str, msg: str) needs { std.sys.Fs, std.clock } fails { FsError } {', meaning: 'پوسته باریک که ساعت و فایل را ترکیب می‌کند.' },
      { line: '    provide { std.sys.MemFs, std.clock.Fake } {', meaning: 'هر دو ابزار مجازی را هم‌زمان داخل تست تزریق می‌کند.' },
    ],
    quiz: {
      question: 'چرا خوب است `format_entry` (خالص) را از `stamp_note` (دارای `needs`) جدا نگه داریم؟',
      options: ['Blood در توابع دارای `needs` اجازه متن نمی‌دهد', 'منطق قالب‌بندی بدون اثر جانبی می‌ماند و قابل استفاده مجدد و تست آسان‌تر می‌شود', 'تا فایل بزرگ‌تر شود'],
      correctIndex: 1,
      explanation: 'الگوی «هسته خالص + پوسته دارای مجوز» تمیزترین معماری برای پروژه‌های بزرگ است.',
    },
    keyTakeaway: 'منطق اصلی را خالص نگه دارید و چند مجوز را در مرز برنامه با `needs` و `provide` ترکیب کنید.',
    task: 'در `stamp_note` از `format_entry(now, msg)` استفاده کنید و خروجی را در `path` ذخیره کنید تا تست پاس شود.',
    hint: 'خط `let entry = msg` را تغییر دهید به `let entry = format_entry(now, msg)`.',
  },
  'capstone-service': {
    chapterTitle: 'معماری واقعی و تست‌پذیری',
    title: 'پروژه پایانی: بارگذار مقاوم تنظیمات',
    shortTitle: 'پروژه پایانی',
    duration: '۸ دقیقه',
    concept: 'معماری کامل Blood',
    explanation: [
      'این درس پایانی تمام ابزارهای Blood را کنار هم می‌آورد: `enum` داده‌دار (`LoadResult`)، پارسر خالص، مجوز `std.sys.Fs`، خطای صریح `fails { FsError, ParseError }`، مقدار جایگزین `??`، `match` کامل و تست‌های ایزوله با `MemFs`.',
      'بعد از تمام کردن این درس می‌توانید کدهای واقعی Blood را با درک عمیق بخوانید، طراحی کنید، دیباگ کنید و بدون وابستگی بیرونی تست کنید.',
    ],
    glossary: [
      { term: 'LoadResult', meaning: 'نوع داده‌ای که `.Loaded(port: i64)` را از `.Fallback(reason: str)` جدا می‌کند.' },
      { term: 'پارسر خالص', meaning: 'متن را بدون دسترسی به فایل تحلیل می‌کند و همه‌جا قابل تست است.' },
      { term: 'تست خودکفا', meaning: 'تستی که کاملاً آفلاین و مستقل روی هر دستگاهی نتیجه یکسان می‌دهد.' },
    ],
    walkthrough: [
      { line: 'fn parse_port(raw: str) -> LoadResult {', meaning: 'تابع خالص که به‌جای عدد مبهم، یک enum معنادار برمی‌گرداند.' },
      { line: '    let port = std.num.parse_i64(raw.trim()) ?? -1', meaning: 'در صورت خطای تبدیل مقدار داخلی `-1` می‌گذارد.' },
      { line: '    if port < 1 { return .Fallback(reason: "invalid") }', meaning: 'مقادیر نامعتبر یا منفی را برمی‌گرداند.' },
      { line: '    return .Loaded(port: port)', meaning: 'پورت معتبر را داخل `.Loaded` قرار می‌دهد.' },
    ],
    quiz: {
      question: 'چرا برگرداندن `LoadResult` (`.Loaded` یا `.Fallback`) از برگرداندن یک عدد ساده مثل `8080` بهتر است؟',
      options: ['اعداد نمی‌توانند 8080 باشند', 'صداکننده دقیق می‌فهمد مقدار از فایل خوانده شده یا از مقدار جایگزین', 'بررسی نوع را خاموش می‌کند'],
      correctIndex: 1,
      explanation: 'انواع داده‌ای ترکیبی دلیل و منشأ نتیجه را حفظ می‌کنند و باعث می‌شوند `match` همه حالت‌ها را پوشش دهد.',
    },
    keyTakeaway: 'نتایج را با enum مدل کنید، منطق را خالص نگه دارید، `needs`/`fails` را صریح بنویسید و همه‌چیز را ایزوله تست کنید.',
    task: 'تابع `load_port` را کامل کنید تا فایل `path` را با `std.sys.Fs.read_text(path) ?? ""` بخواند و به `parse_port(raw)` بدهد تا هر ۳ تست پاس شوند.',
    hint: 'داخل `load_port` بنویسید `let raw = std.sys.Fs.read_text(path) ?? ""` و بعد `return parse_port(raw)`.',
  },
};

export interface ChallengeFaTranslation {
  title: string;
  brief: string;
  checklist: string[];
  hint: string;
}

export const CHALLENGES_FA: Record<string, ChallengeFaTranslation> = {
  'dbg-fs-cap': {
    title: 'برگردوندن مجوز فایل و مدیریت خطا',
    brief:
      'موقع بازنویسی کد، مجوز فایل و مدیریت خطا از `read_port()` حذف شده. برشون گردونید تا دوباره کامپایل شه و تست‌ها پاس شن.',
    checklist: [
      'اضافه کردن `needs { std.sys.Fs }` به `read_port`',
      'مدیریت خطای `FsError` و `ParseError` با `??`',
      'پاس شدن هر دو تست `MemFs`',
    ],
    hint: 'به `read_port()` عبارت `needs { std.sys.Fs } fails { FsError, ParseError }` رو بدید و دو خط داخلش رو با `?? "8080"` و `?? 8080` امن کنید.',
  },
  'dbg-enum-refactor': {
    title: 'تکمیل match بعد از اضافه شدن دو حالت جدید',
    brief:
      'دو حالت تازه (`.Retrying` و `.Aborted`) به `DeployState` اضافه شده. تابع `describe()` رو کامل کنید و `mut` اضافه رو هم بردارید.',
    checklist: [
      'اضافه کردن حالت `.Retrying => "retrying"` توی `match`',
      'اضافه کردن حالت `.Aborted => "aborted"` توی `match`',
      'برداشتن `mut` از متغیر `attempts`',
    ],
    hint: 'خط‌های `.Retrying => "retrying",` و `.Aborted => "aborted",` رو بذارید توی `match` و `let mut attempts` رو بکنید `let attempts`.',
  },
  'dbg-flaky-clock': {
    title: 'اتصال ساعت تستی توی بلوک test',
    brief:
      'تابع `duration_since()` نیاز به ساعت سیستم رو درست اعلام کرده، ولی توی تست `std.clock.Fake` وصل نشده.',
    checklist: [
      'رفع خطای `E0408` با `provide { std.clock.Fake }`',
      'تنظیم ساعت روی `500` بعد `1250` و بررسی اختلاف `750`',
      'پاس شدن همیشگی و پایدار تست',
    ],
    hint: 'خطوط داخل تست رو بذارید توی `provide { std.clock.Fake } { ... }`.',
  },
  'dbg-http-service': {
    title: 'اصلاح سرویس HTTP و تست محلی',
    brief:
      'تابع `fetch_status()` مجوز `std.http` رو اعلام نکرده، خطای `HttpError` رو هم مدیریت نکرده و تست هم `http.Call.Loopback` نداره. همه رو اصلاح کنید.',
    checklist: [
      'اضافه کردن `needs { std.http } fails { HttpError }` به `fetch_status`',
      'گذاشتن `?? "{}"` برای `std.http.get`',
      'استفاده از `provide { http.Call.Loopback }` توی تست',
    ],
    hint: 'بالای تابع `needs { std.http } fails { HttpError }` بذارید، `?? "{}"` اضافه کنید و تست رو بذارید توی `provide { http.Call.Loopback }`.',
  },
  'dbg-memenv-config': {
    title: 'ایزوله‌سازی تنظیمات محیطی با MemEnv',
    brief:
      'تابع `read_region()` بدون اعلام `std.env` و بدون مدیریت `EnvError` متغیر محیطی می‌خواند و تست‌ها هم `std.env.MemEnv` ندارند.',
    checklist: [
      'اضافه کردن `needs { std.env } fails { EnvError }` به `read_region`',
      'گذاشتن مقدار پیش‌فرض `?? "us-east-1"` روی `std.env.get`',
      'قرار دادن هر دو تست داخل `provide { std.env.MemEnv }`',
    ],
    hint: 'امضای تابع را با `needs { std.env } fails { EnvError }` کامل کنید، `?? "us-east-1"` بگذارید و هر دو تست را داخل `provide { std.env.MemEnv } { ... }` بنویسید.',
  },
  'dbg-multi-cap': {
    title: 'ترکیب مجوز فایل و ساعت در یک تابع',
    brief:
      'تابع `write_audit()` زمان فعلی را با `std.clock.now_ms()` می‌گیرد ولی فقط `std.sys.Fs` را اعلام کرده است. تست هم `std.clock.Fake` را ندارد.',
    checklist: [
      'اعلام هر دو مجوز `std.sys.Fs` و `std.clock` در `needs`',
      'تأمین هر دو ابزار `std.sys.MemFs` و `std.clock.Fake` در تست',
      'تأیید متن ذخیره‌شده `[1700] deploy`',
    ],
    hint: 'امضا را به `needs { std.sys.Fs, std.clock }` و تست را به `provide { std.sys.MemFs, std.clock.Fake }` تغییر دهید.',
  },
  'dbg-seeded-rand': {
    title: 'تکرارپذیر کردن عدد تصادفی با Seeded',
    brief:
      'تابع `roll_die()` از `std.rand.int` بدون اعلام مجوز استفاده می‌کند و تست بدون `std.rand.Seeded` اجرا می‌شود.',
    checklist: [
      'اضافه کردن `needs { std.rand }` به `roll_die`',
      'قرار دادن تست داخل `provide { std.rand.Seeded }`',
      'تأیید برابر بودن دو پرتاب با seed عدد 42',
    ],
    hint: 'به `roll_die()` مجوز `needs { std.rand }` بدهید و بدنه تست را داخل `provide { std.rand.Seeded } { ... }` بگذارید.',
  },
  'dbg-payload-enum': {
    title: 'رفع خطای match روی enum داده‌دار و ParseError',
    brief:
      'تابع `parse_port_status()` خطای `ParseError` را مدیریت نکرده و `format_status()` شاخه `.Invalid(raw)` را جا انداخته است.',
    checklist: [
      'اضافه کردن `fails { ParseError }` و مقدار جایگزین `?? -1`',
      'پوشش کامل شاخه `.Invalid(raw) => "bad: $raw"` در `match`',
      'پاس شدن هر دو حالت معتبر و نامعتبر در تست',
    ],
    hint: 'روی `std.num.parse_i64(...)` عبارت `?? -1` بگذارید و شاخه `.Invalid(raw) => "bad: $raw",` را به `match` اضافه کنید.',
  },
};

export function getLessonFeedbackFa(
  lessonId: string,
  stdout: string[],
  ok: boolean,
  code: string
): string {
  switch (lessonId) {
    case 'first-line':
      if (!ok) return 'چک کنید که هر دو گیومه دور متنتون بسته باشن.';
      return stdout.some((l) => l.trim() === 'I am learning Blood!')
        ? 'درسته. اولین برنامه Blood خودتون رو ویرایش و اجرا کردید.'
        : 'خروجی باید دقیقاً این باشه: `I am learning Blood!`';
    case 'storing-values':
      if (!ok) return 'مطمئن شید گیومه‌های دور اسم شهر بسته باشن.';
      return stdout.some((l) => l.trim() === 'Welcome to Tehran')
        ? 'درسته. `$city` دقیقاً مقدار جدید رو گذاشت وسط جمله.'
        : 'خروجی باید این باشه: `Welcome to Tehran`';
    case 'changing-values':
      if (!ok) return 'خط تغییر `score` رو یه بار دیگه چک کنید.';
      return stdout.some((l) => l.trim() === 'Score: 25')
        ? 'درسته. با `mut` امتیاز رو از `10` رسوندید به `25`.'
        : 'خروجی باید این باشه: `Score: 25`';
    case 'making-decisions':
      if (!ok) return 'چک کنید آکولادهای `{ }` جفت باشن.';
      return stdout.some((l) => l.trim() === 'passed')
        ? 'درسته. شرط برقرار شد و برنامه رفت توی شاخه `if`.'
        : 'هنوز شرط پاس نشده — کاری کنید `passed` چاپ شه.';
    case 'repeating-work':
      if (!ok) return 'خط حلقه `for` رو یه بار دیگه چک کنید.';
      return ['round 1', 'round 2', 'round 3', 'round 4'].every((line) =>
        stdout.some((s) => s.trim() === line)
      )
        ? 'درسته. با `1..5` هر چهار دور چاپ شدن.'
        : 'باید هر چهار خط از `round 1` تا `round 4` توی خروجی باشن.';
    case 'functions-types':
      if (!ok) return 'اول خطای نوشتاری رو برطرف کنید، بعد دوباره امتحان کنید.';
      return stdout.some((l) => l.includes('Welcome, Ada'))
        ? 'درسته. تابعتون دقیقاً `"Welcome, Ada"` رو برگردوند.'
        : 'توی خروجی باید عبارت `Welcome, Ada` چاپ شه.';
    case 'structs-enums':
      if (!ok) return 'ساختار تعریف `struct` رو یه بار دیگه چک کنید.';
      return stdout.some((l) => l.trim() === 'api:8080')
        ? 'درسته. اطلاعات رو توی `struct` گروه‌بندی و چاپ کردید.'
        : 'خروجی باید دقیقاً این باشه: `api:8080`';
    case 'pattern-matching':
      if (!ok) return 'هنوز یه حالت توی `match` جا مونده — `.Cancelled` رو اضافه کنید.';
      return code.includes('.Cancelled =>') && stdout.length > 0
        ? 'درسته. خطای `E0204` برطرف شد و همه‌ی حالت‌ها پوشش داده شدن.'
        : 'شاخه `.Cancelled` رو بذارید توی `match` و دوباره اجرا کنید.';
    case 'capabilities-needs':
      if (!ok) return 'عبارت `needs { std.sys.Fs }` رو بذارید روی `read_banner` تا `E0101` رفع شه.';
      return code.includes('std.sys.Fs') && code.includes('needs')
        ? 'درسته. مجوز دسترسی ثبت شد و تست هم پاس شد.'
        : 'توی امضای `read_banner` عبارت `needs { std.sys.Fs }` رو اضافه کنید.';
    case 'provide-testing':
      if (!ok) return 'بدنه تست رو بذارید توی `provide { std.sys.MemFs } { ... }` تا `E0408` رفع شه.';
      return code.includes('provide') && code.includes('MemFs')
        ? 'درسته. تست فایل را کامل توی حافظه ایزوله کردید.'
        : 'توی بلوک تست از `provide { std.sys.MemFs }` استفاده کنید.';
    case 'collections-lists':
      if (!ok) return 'خط لیست یا `scores.push(40)` را دوباره چک کنید.';
      return stdout.some((l) => l.trim() === 'Count: 4, Total: 100')
        ? 'درسته. آیتم جدید اضافه شد و مجموع هر ۴ عدد شد ۱۰۰.'
        : 'خروجی باید دقیقاً `Count: 4, Total: 100` باشد.';
    case 'while-loops':
      if (!ok) return 'شرط `while` و آکولادها را بررسی کنید.';
      return ['tick 1', 'tick 2', 'tick 3', 'tick 4'].every((l) => stdout.some((s) => s.trim() === l))
        ? 'درسته. حلقه `while` دقیقاً تا ۴ شمرد و متوقف شد.'
        : 'باید خط‌های `tick 1` تا `tick 4` چاپ شوند.';
    case 'struct-functions':
      if (!ok) return 'بخش `else` را طوری عوض کنید که `[ ] ` ابتدای عنوان بیاید.';
      return code.includes('[ ]')
        ? 'درسته. هر دو تست `struct` با موفقیت پاس شدند.'
        : 'برای کارهای تمام‌نشده عبارت `[ ] ` را قبل از عنوان بگذارید.';
    case 'ownership-no-gc':
      return ok
        ? 'عالی! فصل ۴ تمام شد — حالا برای تسلط عمیق به فصل ۵ بروید.'
        : 'وقتی `result < 0` است عدد `0` برگردانید تا تست دوم هم پاس شود.';
    case 'payload-enums':
      if (!ok) return 'مطمئن شوید شاخه `.Failed(code)` دقیقاً `"exit $code"` برگرداند.';
      return code.includes('$code')
        ? 'درسته. مقدار داخل enum با `match` کامل و امن استخراج شد.'
        : 'در شاخه `.Failed(code)` از `$code` استفاده کنید.';
    case 'error-contracts':
      return ok
        ? 'درسته. تابع هم خطای تبدیل را و هم عدد منفی یا صفر را امن مدیریت کرد.'
        : 'هم `?? 30` و هم شرط `if secs < 1 { return 30 }` را بررسی کنید.';
    case 'strings-validation':
      return ok
        ? 'درسته. شرط‌های نگهبان تمیز عمل کردند و همه حالت‌های ایمیل پاس شدند.'
        : 'مطمئن شوید وجود فاصله `false` برگرداند و هم `@` و هم `.` بررسی شوند.';
    case 'recursion-algorithms':
      if (!ok) return 'فراخوانی بازگشتی `gcd(b, a % b)` را چک کنید.';
      return code.includes('gcd(') && code.includes('%')
        ? 'درسته. الگوریتم بازگشتی اقلیدس همه تست‌ها را پاس کرد.'
        : 'از بازگشت با `gcd(b, a % b)` استفاده کنید.';
    case 'nested-data':
      return ok
        ? 'درسته! فصل ۵ تمام شد — حالا وقت معماری واقعی و تست‌پذیری در فصل ۶ است.'
        : 'هر دو فیلد `s.endpoint.host` و `s.endpoint.port` را با `:` جدا کنید.';
    case 'deterministic-clock':
      return ok
        ? 'درسته. تست زمان با `FakeClock` بدون هیچ ناپایداری پاس شد.'
        : 'توکن وقتی `now >= expires_at` باشد منقضی شده است.';
    case 'http-loopback':
      return ok
        ? 'درسته. بررسی سلامت سرویس با `http.Call.Loopback` کاملاً آفلاین پاس شد.'
        : 'بررسی کنید اگر `body.contains("200")` بود `"healthy"` برگرداند.';
    case 'env-configuration':
      if (!ok) return 'هر دو تست `MemEnv` را بررسی کنید.';
      return code.includes('std.env.get')
        ? 'درسته. هر دو تست ایزوله `MemEnv` با موفقیت پاس شدند.'
        : 'به‌جای مقدار ثابت از `std.env.get("APP_MODE") ?? "dev"` استفاده کنید.';
    case 'composing-capabilities':
      return ok
        ? 'درسته. هسته خالص و پوسته دارای دو مجوز با `MemFs` و `FakeClock` تایید شدند.'
        : 'قبل از نوشتن فایل، `format_entry(now, msg)` را صدا بزنید.';
    case 'capstone-service':
      return ok
        ? 'تبریک! هر ۲۴ درس در ۶ فصل کامل را با موفقیت گذراندید.'
        : 'فایل `path` را با `std.sys.Fs.read_text(path) ?? ""` بخوانید و به `parse_port(raw)` بدهید.';
    default:
      return ok ? 'درسته. این درس کامل شد.' : 'یه مقدار دیگه مونده — کد رو چک کنید و دوباره بزنید.';
  }
}

export function getChallengeFeedbackFa(
  challengeId: string,
  opts: {
    ok: boolean;
    errorCount: number;
    testsPassed: number;
    testsTotal: number;
    code: string;
  }
): string {
  const { ok, errorCount, testsPassed, testsTotal, code } = opts;
  switch (challengeId) {
    case 'dbg-fs-cap':
      if (errorCount > 0) return `هنوز ${errorCount} خطای کامپایلر مونده — \`needs\` و \`??\` رو چک کنید.`;
      if (!ok || testsPassed < testsTotal || testsTotal < 2) {
        return `فعلاً ${testsPassed} از ${testsTotal} تست پاس شده. مطمئن شید وقتی فایل نیست عدد \`8080\` برگرده.`;
      }
      return 'درسته. هم `E0101` و هم `E0312` رفع شدن و هر دو تست `MemFs` پاس شدن.';
    case 'dbg-enum-refactor':
      if (errorCount > 0) return `هنوز ${errorCount} خطای حالت‌های جاافتاده توی \`match\` مونده.`;
      if (/let\s+mut\s+attempts/.test(code)) {
        return 'اون `mut` اضافه رو از `attempts` بردارید تا هشدار `W0104` هم برطرف شه.';
      }
      if (!ok || testsPassed < testsTotal) return 'هنوز یکی یا چند تا از چک‌های حالت `DeployState` رد می‌شن.';
      return 'درسته. `match` کامل شد، هیچ هشداری نمونده و همه تست‌ها پاس شدن.';
    case 'dbg-flaky-clock':
      if (errorCount > 0) return 'بدنه تست رو بذارید توی `provide { std.clock.Fake } { ... }` تا `E0408` برطرف شه.';
      if (!code.includes('std.clock.Fake')) return 'توی `provide` حتماً از `std.clock.Fake` استفاده کنید.';
      return ok && testsPassed === testsTotal
        ? 'درسته. ساعت تستی وصل شد و تست دقیق و پایدار پاس می‌شه.'
        : 'مقادیر تست یا شرط `assert` هنوز برقرار نیست.';
    case 'dbg-http-service':
      if (errorCount > 0) return `هنوز ${errorCount} خطا مونده — \`needs\`، \`??\` و \`provide\` رو دوباره چک کنید.`;
      if (!code.includes('http.Call.Loopback')) {
        return 'توی تست، `provide { http.Call.Loopback }` رو بذارید تا درخواست به شبکه واقعی نره.';
      }
      return ok && testsPassed === testsTotal
        ? 'درسته. مجوز شبکه، مدیریت خطا و تست محلی همه‌شون اصلاح شدن.'
        : 'تست هنوز پاس نشده — خروجی `fetch_status` رو چک کنید.';
    case 'dbg-memenv-config':
      if (errorCount > 0) return `هنوز ${errorCount} خطا مونده — \`needs { std.env }\`، \`??\` و \`MemEnv\` را بررسی کنید.`;
      if (!code.includes('std.env.MemEnv')) return 'توی تست‌ها از `provide { std.env.MemEnv }` استفاده کنید.';
      return ok && testsPassed >= 2 && testsPassed === testsTotal
        ? 'درسته. دسترسی به متغیر محیطی اعلام و با `MemEnv` ایزوله شد.'
        : `فعلاً ${testsPassed} از ${testsTotal} تست پاس شده. مقدار پیش‌فرض را بررسی کنید.`;
    case 'dbg-multi-cap':
      if (errorCount > 0) return `هنوز ${errorCount} خطا مونده — هر دو مجوز فایل و ساعت را اعلام و تأمین کنید.`;
      if (!code.includes('std.clock.Fake') || !code.includes('std.sys.MemFs')) {
        return 'هر دو `std.sys.MemFs` و `std.clock.Fake` باید داخل `provide` باشند.';
      }
      return ok && testsPassed === testsTotal
        ? 'درسته. قرارداد دو مجوزه اصلاح و تست با موفقیت پاس شد.'
        : 'محتوای ذخیره‌شده در فایل `audit.log` هنوز با مقدار انتظار مطابقت ندارد.';
    case 'dbg-seeded-rand':
      if (errorCount > 0) return `هنوز ${errorCount} خطا مونده — \`needs { std.rand }\` و \`provide { std.rand.Seeded }\` را چک کنید.`;
      if (!code.includes('std.rand.Seeded')) return 'داخل تست حتماً `std.rand.Seeded` را تأمین کنید.';
      return ok && testsPassed === testsTotal
        ? 'درسته. عدد تصادفی کاملاً صریح و قابل تکرار شد.'
        : 'تست‌های تکرارپذیری پرتاب تاس هنوز پاس نشده‌اند.';
    case 'dbg-payload-enum':
      if (errorCount > 0) return `هنوز ${errorCount} خطا مونده — مدیریت \`ParseError\` و شاخه \`.Invalid(raw)\` را چک کنید.`;
      if (!code.includes('.Invalid(raw)')) return 'شاخه `.Invalid(raw)` را صریح در `match` پوشش دهید.';
      return ok && testsPassed === testsTotal
        ? 'درسته. `enum` داده‌دار کامل شد و `ParseError` امن مدیریت شد.'
        : 'خروجی ورودی نامعتبر باید `"bad: nope"` باشد.';
    default:
      return ok ? 'درسته. خطا برطرف شد.' : 'هنوز چند تا خطا مونده — دوباره چک کنید.';
  }
}

