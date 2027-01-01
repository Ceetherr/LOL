import { makeBloodLesson, type FullBloodLesson } from './types';

export const CH07_LESSONS: FullBloodLesson[] = [
  makeBloodLesson({
    id: 'needs-basics',
    num: 50,
    chapter: 7,
    title: {
      en: 'Capabilities in signatures: needs { ... }',
      fa: 'توانایی‌ها توی امضای تابع: needs { ... }',
    },
    short: { en: 'needs { ... }', fa: 'needs { ... }' },
    summary: {
      en: 'Every side effect in Blood—printing, files, clock, network—is declared right after the return type with `needs { ... }`.',
      fa: 'توی Blood هر کار بیرونی مثل چاپ متن، خوندن فایل، ساعت یا شبکه، دقیقاً بعد از نوع خروجی توی `needs { ... }` اعلام می‌شه.',
    },
    concept: { en: 'needs capability clause', fa: 'قرارداد needs' },
    minutes: 9,
    opening: [
      {
        en: 'In most languages, any function can quietly write to the terminal, delete a file, or make a network request. Reading the function signature tells you nothing about what it touches.',
        fa: 'توی بیشتر زبان‌ها هر تابعی می‌تونه یواشکی روی صفحه چاپ کنه، فایل پاک کنه یا درخواست شبکه بفرسته. با نگاه کردن به امضای تابع هیچ‌وقت نمی‌فهمی واقعاً به چه چیزهایی دست می‌زنه.',
      },
      {
        en: 'Blood tracks side effects explicitly. A helper with no `needs { ... }` clause is guaranteed pure—it only computes from its inputs. If a function needs terminal output, it declares `needs { std.sys.Stdio }`.',
        fa: 'Blood اثرهای جانبی رو صریح نگه می‌داره. یه تابع بدون `needs { ... }` حتماً خالصه و فقط با ورودی‌هاش حساب‌وکتاب می‌کنه. اگه قرار باشه روی ترمینال چیزی چاپ کنه، باید `needs { std.sys.Stdio }` رو اعلام کنه.',
      },
      {
        en: 'If a caller invokes a function with `needs { X }`, the caller must either also declare `needs { X }` or supply a concrete handler using `provide { ... }`.',
        fa: 'هر کی تابعی با `needs { X }` رو صدا می‌زنه، دو راه داره: یا خودش هم `needs { X }` بنویسه، یا با `provide { ... }` براش یه پیاده‌سازی واقعی یا تستی فراهم کنه.',
      },
    ],
    subtopics: [
      {
        heading: { en: 'Pure helper vs effectful function', fa: 'تابع خالص در برابر تابع دارای اثر' },
        body: [
          {
            en: 'Keeping math and formatting pure makes them effortless to read and test. Push `needs { std.sys.Stdio }` to the outer shell (`main`).',
            fa: 'اگه محاسبه و قالب‌بندی رو خالص نگه داری، هم خوندنش راحت‌تره هم تستش. `needs { std.sys.Stdio }` رو تا جای ممکن بذار فقط روی لایهٔ بیرونی (`main`).',
          },
        ],
        code: `namespace t

fn greet_text(name: str) -> str {
    "Hello, " + name + "\\n"
}

fn say_hi(name: str) needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out(greet_text(name))?
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    say_hi("Blood")?
}`,
      },
      {
        heading: { en: 'What the compiler catches', fa: 'کامپایلر جلوی چی رو می‌گیره؟' },
        body: [
          {
            en: 'Forget `needs { std.sys.Stdio }` and the checker emits `service_wiring: this call needs std.sys.Stdio`. There is no silent escape hatch.',
            fa: 'اگه `needs { std.sys.Stdio }` رو جا بندازی، کامپایلر خطای `service_wiring` می‌ده و دقیقاً می‌گه چه توانایی‌ای کمه. هیچ راه فرار پنهانی وجود نداره.',
          },
        ],
      },
    ],
    syntax: 'fn name(x: T) -> R needs { Service } fails { Error } {\n    ...\n}',
    syntaxParts: [
      { token: '-> R', en: 'Return type always comes first.', fa: 'نوع خروجی همیشه اول میاد.' },
      { token: 'needs { Service }', en: 'Required capabilities / effects.', fa: 'توانایی‌ها و اثرهای جانبی موردنیاز.' },
      { token: 'fails { Error }', en: 'Typed failures the function can raise.', fa: 'خطاهای تایپ‌شده‌ای که ممکنه رخ بده.' },
    ],
    examples: [
      {
        title: { en: 'Passing a capability upward', fa: 'بالا فرستادن نیاز به توانایی' },
        code: `namespace t

fn label(score: u64) -> str {
    "score=" + std.text.show(score) + "\\n"
}

fn print_score(score: u64) needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out(label(score))?
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    print_score(42)?
}`,
        desc: {
          en: '`label` stays pure; `print_score` and `main` both declare `needs { std.sys.Stdio }`.',
          fa: '`label` خالص می‌مونه؛ `print_score` و `main` هر دو `needs { std.sys.Stdio }` دارن.',
        },
        expectedOutput: ['score=42'],
      },
    ],
    ref: [
      { syntax: 'needs { std.sys.Stdio }', en: 'Terminal output/input access.', fa: 'دسترسی به ورودی/خروجی ترمینال.', example: 'fn log(s: str) needs { std.sys.Stdio }' },
      { syntax: 'needs { std.sys.Fs }', en: 'Filesystem access.', fa: 'دسترسی به فایل‌سیستم.', example: 'fn save(p: str, d: str) needs { std.sys.Fs }' },
    ],
    mistake: {
      title: { en: 'Calling Stdio without declaring needs', fa: 'صدا زدن Stdio بدون اعلام needs' },
      wrong: 'fn say() fails { std.sys.IoError } {\n    std.sys.Stdio.write_out("hi\\n")?\n}',
      right: 'fn say() needs { std.sys.Stdio } fails { std.sys.IoError } {\n    std.sys.Stdio.write_out("hi\\n")?\n}',
      en: 'Every caller of `std.sys.Stdio.write_out` must declare `needs { std.sys.Stdio }` or wrap the call in `provide { ... }`.',
      fa: 'هر تابعی که `std.sys.Stdio.write_out` صدا می‌زنه باید یا `needs { std.sys.Stdio }` بنویسه یا با `provide { ... }` تأمینش کنه.',
    },
    walkthrough: [
      { line: 3, en: '`label` has no `needs` clause, so it is pure.', fa: '`label` هیچ `needs` نداره، پس یه تابع خالصه.' },
      { line: 7, en: '`print_score` declares both `needs` and `fails`.', fa: '`print_score` هم `needs` رو اعلام می‌کنه هم `fails` رو.' },
      { line: 11, en: '`main` forwards the capability down to `print_score`.', fa: '`main` این توانایی رو برای `print_score` فراهم می‌کنه.' },
    ],
    glossary: [
      { term: 'needs', en: 'Function clause listing required capabilities/services.', fa: 'بخشی از امضای تابع که توانایی‌های موردنیاز رو لیست می‌کنه.' },
      { term: 'pure function', en: 'A function with no `needs` clause that cannot perform side effects.', fa: 'تابعی بدون `needs` که هیچ اثر جانبی روی دنیای بیرون نداره.' },
    ],
    quiz: [
      {
        q: { en: 'What can you tell immediately about a function with no `needs { ... }` clause?', fa: 'دربارهٔ تابعی که هیچ `needs { ... }` نداره چی رو می‌شه فوری فهمید؟' },
        options: [
          { en: 'It cannot touch files, stdio, clock, or network directly', fa: 'مستقیماً به فایل، ترمینال، ساعت یا شبکه دست نمی‌زنه' },
          { en: 'It cannot accept parameters', fa: 'نمی‌تونه پارامتر بگیره' },
        ],
        correct: 0,
        why: { en: 'Effects must be listed in `needs { ... }`.', fa: 'همهٔ اثرهای جانبی باید صریح توی `needs { ... }` بیان.' },
      },
      {
        q: { en: 'Which diagnostic fires when a needed capability is missing?', fa: 'وقتی یه توانایی لازم توی `needs` جا مونده باشه چه خطایی میاد؟' },
        options: [{ en: 'service_wiring', fa: 'service_wiring' }, { en: 'division_by_zero', fa: 'division_by_zero' }],
        correct: 0,
        why: { en: 'The compiler reports `service_wiring` with the missing capability name.', fa: 'کامپایلر خطای `service_wiring` رو همراه با اسم سرویس گم‌شده می‌ده.' },
      },
    ],
    breakFix: {
      prompt: { en: 'Add the missing `needs { std.sys.Stdio }` clause to `announce`.', fa: '`needs { std.sys.Stdio }` رو به امضای `announce` اضافه کن.' },
      broken: `namespace t

fn announce(msg: str) fails { std.sys.IoError } {
    std.sys.Stdio.write_out(msg + "\\n")?
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    announce("ready")?
}`,
      fixed: `namespace t

fn announce(msg: str) needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out(msg + "\\n")?
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    announce("ready")?
}`,
      code: 'service_wiring',
      why: { en: 'Calling `write_out` requires `needs { std.sys.Stdio }`.', fa: 'برای صدا زدن `write_out` حتماً `needs { std.sys.Stdio }` لازمه.' },
    },
    task: {
      prompt: { en: 'Write `fn show_tag() needs { std.sys.Stdio } fails { std.sys.IoError }` that prints `ok`.', fa: 'تابع `show_tag` رو با `needs { std.sys.Stdio }` و `fails { std.sys.IoError }` بنویس که `ok` چاپ کنه.' },
      starter: `namespace t

fn show_tag() fails { std.sys.IoError } {
    std.sys.Stdio.write_out("ok\\n")?
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    show_tag()?
}`,
      solution: `namespace t

fn show_tag() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("ok\\n")?
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    show_tag()?
}`,
      hints: [
        { en: 'Add `needs { std.sys.Stdio }` right before `fails { std.sys.IoError }`.', fa: '`needs { std.sys.Stdio }` رو دقیقاً قبل از `fails { std.sys.IoError }` بذار.' },
      ],
      expectedOutput: ['ok'],
      requiredTokens: ['needs { std.sys.Stdio }'],
      keyTakeaway: { en: 'Every capability belongs in `needs { ... }` right after `-> ReturnType`.', fa: 'هر توانایی باید صریح توی `needs { ... }` بعد از نوع خروجی اعلام بشه.' },
    },
  }),

  makeBloodLesson({
    id: 'stdio-and-null',
    num: 51,
    chapter: 7,
    title: { en: 'Swapping providers: Stdio.Null', fa: 'عوض کردن پیاده‌سازی: Stdio.Null' },
    short: { en: 'Stdio.Null', fa: 'Stdio.Null' },
    summary: {
      en: 'Use `provide { std.sys.Stdio.Null } { ... }` to silence terminal output during tests or quiet runs.',
      fa: 'با `provide { std.sys.Stdio.Null } { ... }` می‌تونی توی تست‌ها یا اجرای بی‌صدا، خروجی ترمینال رو بدون دست زدن به تابع خاموش کنی.',
    },
    concept: { en: 'provide + Null handler', fa: 'provide و Stdio.Null' },
    minutes: 8,
    opening: [
      {
        en: 'Declaring `needs { std.sys.Stdio }` is not just bookkeeping—it lets any caller swap what `Stdio` means inside a block using `provide { ... } { ... }`.',
        fa: 'نوشتن `needs { std.sys.Stdio }` فقط برای نظم نیست؛ باعث می‌شه هر صدا‌زننده‌ای بتونه با `provide { ... } { ... }` معنی `Stdio` رو داخل یه بلوک عوض کنه.',
      },
      {
        en: '`std.sys.Stdio.Null` is a built-in provider that accepts writes and drops them safely. Your function does not change a single line.',
        fa: '`std.sys.Stdio.Null` یه پیاده‌سازی آماده است که خروجی‌ها رو می‌گیره و بی‌صدا دور می‌ریزه. لازم نیست حتی یک خط از خود تابع رو عوض کنی.',
      },
    ],
    subtopics: [
      {
        heading: { en: 'Silencing noisy helper calls', fa: 'ساکت کردن چاپ‌های اضافی' },
        body: [
          {
            en: 'Wrap only the call you want silenced inside `provide { std.sys.Stdio.Null } { ... }`. Code outside the block still prints normally.',
            fa: 'فقط همون قسمتی رو که نمی‌خوای چاپ کنه بذار داخل `provide { std.sys.Stdio.Null } { ... }`. بقیهٔ کد بیرون بلوک هنوز عادی چاپ می‌کنه.',
          },
        ],
        code: `namespace t

fn banner() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("NOISY\\n")?
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    provide { std.sys.Stdio.Null } {
        banner()?
    }
    std.sys.Stdio.write_out("quiet done\\n")?
}`,
      },
    ],
    syntax: 'provide { std.sys.Stdio.Null } {\n    noisy_fn()?\n}',
    syntaxParts: [
      { token: 'provide { ... }', en: 'Supplies a concrete handler for a scope.', fa: 'یه پیاده‌سازی مشخص برای اون محدوده تأمین می‌کنه.' },
      { token: 'std.sys.Stdio.Null', en: 'Built-in provider that discards output.', fa: 'ارائه‌دهندهٔ آماده که خروجی رو نادیده می‌گیره.' },
    ],
    examples: [
      {
        title: { en: 'Real output vs Null output', fa: 'خروجی واقعی در کنار Null' },
        code: `namespace t

fn log_step(name: str) needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out(name + "\\n")?
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    log_step("start")?
    provide { std.sys.Stdio.Null } {
        log_step("hidden")?
    }
    log_step("end")?
}`,
        desc: { en: 'Only `start` and `end` appear; `hidden` is discarded by `Stdio.Null`.', fa: 'فقط `start` و `end` چاپ می‌شن و `hidden` توسط `Stdio.Null` بی‌صدا رد می‌شه.' },
        expectedOutput: ['start', 'end'],
      },
    ],
    ref: [
      { syntax: 'provide { std.sys.Stdio.Null } { ... }', en: 'Swaps Stdio with a silent sink for the block.', fa: 'Stdio رو توی اون بلوک بی‌صدا می‌کنه.', example: 'provide { std.sys.Stdio.Null } { f()? }' },
    ],
    mistake: {
      title: { en: 'Forgetting braces around the scoped body', fa: 'فراموش کردن آکولاد بدنهٔ provide' },
      wrong: 'provide { std.sys.Stdio.Null } banner()?',
      right: 'provide { std.sys.Stdio.Null } {\n    banner()?\n}',
      en: '`provide` always takes two brace groups: the providers `{ ... }` and the body `{ ... }`.',
      fa: '`provide` همیشه دو تا بلوک `{ ... }` می‌گیره: اولی لیست ارائه‌دهنده‌ها، دومی بدنهٔ کد.',
    },
    walkthrough: [
      { line: 8, en: '`log_step("start")` uses the outer `Stdio`.', fa: '`log_step("start")` از `Stdio` بیرونی استفاده می‌کنه.' },
      { line: 9, en: '`provide` swaps in `Stdio.Null` for one block.', fa: '`provide` برای همین یه بلوک `Stdio.Null` رو جایگزین می‌کنه.' },
      { line: 12, en: 'Outside the block, real `Stdio` is back.', fa: 'بیرون بلوک دوباره `Stdio` واقعی فعاله.' },
    ],
    quiz: [
      {
        q: { en: 'What does `std.sys.Stdio.Null` do with text passed to `write_out`?', fa: '`std.sys.Stdio.Null` با متنی که به `write_out` داده می‌شه چیکار می‌کنه؟' },
        options: [
          { en: 'Accepts it and prints nothing', fa: 'قبولش می‌کنه و چیزی چاپ نمی‌کنه' },
          { en: 'Crashes with an IoError', fa: 'با IoError متوقف می‌شه' },
        ],
        correct: 0,
        why: { en: '`Stdio.Null` is a safe silent handler.', fa: '`Stdio.Null` یه پیاده‌سازی امن و بی‌صداست.' },
      },
      {
        q: { en: 'Do you need to edit `log_step` to silence it inside a caller?', fa: 'برای بی‌صدا کردن `log_step` باید خود بدنهٔ تابع رو عوض کنی؟' },
        options: [
          { en: 'No—the caller wraps the call in `provide`', fa: 'نه—فقط صدا‌زننده دورش `provide` می‌ذاره' },
          { en: 'Yes—add an `if silent` flag everywhere', fa: 'آره—باید همه‌جا یه پرچم `if silent` اضافه کنی' },
        ],
        correct: 0,
        why: { en: 'Capabilities decouple what a function needs from how the caller provides it.', fa: 'توانایی‌ها نیاز تابع رو از نحوهٔ تأمین کردنش جدا می‌کنن.' },
      },
    ],
    breakFix: {
      prompt: { en: 'Use `provide { std.sys.Stdio.Null } { ... }` so `noise()` is silenced.', fa: 'دور `noise()` رو با `provide { std.sys.Stdio.Null } { ... }` ببند تا چاپ نشه.' },
      broken: `namespace t

fn noise() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("spam\\n")?
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    noise()?
    std.sys.Stdio.write_out("clean\\n")?
}`,
      fixed: `namespace t

fn noise() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("spam\\n")?
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    provide { std.sys.Stdio.Null } {
        noise()?
    }
    std.sys.Stdio.write_out("clean\\n")?
}`,
      code: 'unexpected_output',
      why: { en: 'Wrap the noisy call in `provide { std.sys.Stdio.Null } { ... }`.', fa: 'فراخوانی پرسرصدا رو بذار داخل `provide { std.sys.Stdio.Null } { ... }`.' },
    },
    task: {
      prompt: { en: 'Silence `warn()` using `provide { std.sys.Stdio.Null } { ... }` so only `ok` prints.', fa: 'با `provide { std.sys.Stdio.Null } { ... }` جلوی چاپ `warn()` رو بگیر تا فقط `ok` چاپ شه.' },
      starter: `namespace t

fn warn() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("WARN\\n")?
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    warn()?
    std.sys.Stdio.write_out("ok\\n")?
}`,
      solution: `namespace t

fn warn() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("WARN\\n")?
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    provide { std.sys.Stdio.Null } {
        warn()?
    }
    std.sys.Stdio.write_out("ok\\n")?
}`,
      hints: [
        { en: 'Wrap `warn()?` inside `provide { std.sys.Stdio.Null } { ... }`.', fa: '`warn()?` رو بذار داخل `provide { std.sys.Stdio.Null } { ... }`.' },
      ],
      expectedOutput: ['ok'],
      requiredTokens: ['provide', 'Stdio.Null'],
      keyTakeaway: { en: '`provide` lets you swap real I/O for a silent or test handler without rewriting logic.', fa: '`provide` می‌ذاره بدون تغییر منطق برنامه، خروجی واقعی رو با نسخهٔ بی‌صدا یا تستی عوض کنی.' },
    },
  }),

  makeBloodLesson({
    id: 'memfs-testing',
    num: 52,
    chapter: 7,
    title: { en: 'In-memory files with std.sys.MemFs', fa: 'فایل در حافظه با std.sys.MemFs' },
    short: { en: 'MemFs', fa: 'MemFs' },
    summary: {
      en: 'Test file-reading and file-writing functions cleanly inside memory with `provide { std.sys.MemFs } { ... }`—no disk clutter.',
      fa: 'توابع فایل‌خون و فایل‌نویس رو با `provide { std.sys.MemFs } { ... }` کامل توی حافظه تست کن، بدون اینکه دیسک رو شلوغ کنی.',
    },
    concept: { en: 'std.sys.Fs + MemFs provider', fa: 'std.sys.Fs و MemFs' },
    minutes: 10,
    opening: [
      {
        en: 'Functions that read or write files declare `needs { std.sys.Fs } fails { std.sys.IoError }`. In production (`main`), the runtime wires real disk access.',
        fa: 'توابعی که فایل می‌خونن یا می‌نویسن توی امضاشون `needs { std.sys.Fs } fails { std.sys.IoError }` می‌ذارن. توی اجرای واقعی، دیسک اصلی بهشون وصل می‌شه.',
      },
      {
        en: 'Inside tests or sandboxes, wrap the call in `provide { std.sys.MemFs } { ... }`. Every write stays inside a fast in-memory map and disappears when the block finishes.',
        fa: 'توی تست‌ها کافیه دورش `provide { std.sys.MemFs } { ... }` بذاری. همهٔ فایل‌ها داخل یه حافظهٔ موقت ساخته می‌شن و بعد از تموم شدن بلوک پاک می‌شن.',
      },
    ],
    subtopics: [
      {
        heading: { en: 'Write, check, and read inside MemFs', fa: 'نوشتن، بررسی و خوندن توی MemFs' },
        body: [
          {
            en: 'Because your function asks for `std.sys.Fs` rather than hardcoding a disk driver, the exact same code runs against both real files and `MemFs`.',
            fa: 'چون تابعت فقط `std.sys.Fs` رو درخواست می‌کنه نه یه درایور خاص دیسک، دقیقاً همون کد هم روی فایل واقعی اجرا می‌شه هم روی `MemFs`.',
          },
        ],
        code: `namespace t

fn roundtrip() -> str needs { std.sys.Fs } fails { std.sys.IoError } {
    std.sys.Fs.write_text("note.txt", "hello memfs")?
    std.sys.Fs.read_text("note.txt")?
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    provide { std.sys.MemFs } {
        let body = roundtrip()?
        std.sys.Stdio.write_out(body + "\\n")?
    }
}`,
      },
    ],
    syntax: 'provide { std.sys.MemFs } {\n    std.sys.Fs.write_text("a.txt", "hi")?\n    let s = std.sys.Fs.read_text("a.txt")?\n}',
    syntaxParts: [
      { token: 'std.sys.MemFs', en: 'In-memory filesystem provider.', fa: 'فایل‌سیستم موقت داخل حافظه.' },
      { token: 'std.sys.Fs.write_text', en: 'Writes UTF-8 text to a path.', fa: 'متن رو توی مسیر فایل ذخیره می‌کنه.' },
      { token: 'std.sys.Fs.read_text', en: 'Reads UTF-8 text from a path.', fa: 'محتوای متنی فایل رو می‌خونه.' },
    ],
    examples: [
      {
        title: { en: 'Saving and loading a note in MemFs', fa: 'ذخیره و خوندن یادداشت توی MemFs' },
        code: `namespace t

fn save_and_load(name: str, body: str) -> str needs { std.sys.Fs } fails { std.sys.IoError } {
    std.sys.Fs.write_text(name, body)?
    if std.sys.Fs.exists(name) {
        std.sys.Fs.read_text(name)?
    } else {
        "missing"
    }
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    provide { std.sys.MemFs } {
        let text = save_and_load("memo.txt", "buy milk")?
        std.sys.Stdio.write_out(text + "\\n")?
    }
}`,
        desc: { en: 'Everything stays inside `MemFs`—nothing touches your real filesystem.', fa: 'همه‌چیز داخل `MemFs` می‌مونه و هیچ فایلی روی دیسک واقعی ساخته نمی‌شه.' },
        expectedOutput: ['buy milk'],
      },
    ],
    ref: [
      { syntax: 'std.sys.MemFs', en: 'Real Blood in-memory filesystem provider.', fa: 'فایل‌سیستم حافظه‌ای واقعی در Blood.', example: 'provide { std.sys.MemFs } { ... }' },
      { syntax: 'std.sys.Fs.exists(path)', en: 'Checks whether a file exists.', fa: 'بررسی می‌کنه فایل وجود داره یا نه.', example: 'std.sys.Fs.exists("a.txt")' },
    ],
    mistake: {
      title: { en: 'Using an invented FsError type', fa: 'نوشتن خطای خیالی FsError' },
      wrong: 'fn read_cfg() -> str needs { std.sys.Fs } fails { FsError } { ... }',
      right: 'fn read_cfg() -> str needs { std.sys.Fs } fails { std.sys.IoError } { ... }',
      en: 'Real Blood uses `std.sys.IoError` for filesystem and stdio failures.',
      fa: 'توی Blood واقعی برای خطاهای فایل و ترمینال از `std.sys.IoError` استفاده می‌شه.',
    },
    walkthrough: [
      { line: 3, en: '`save_and_load` declares `needs { std.sys.Fs } fails { std.sys.IoError }`.', fa: '`save_and_load` نیاز به `std.sys.Fs` و احتمال `std.sys.IoError` رو اعلام می‌کنه.' },
      { line: 13, en: '`provide { std.sys.MemFs }` satisfies `std.sys.Fs` in memory.', fa: '`provide { std.sys.MemFs }` نیاز فایل رو توی حافظه برطرف می‌کنه.' },
      { line: 15, en: 'The returned text prints to `Stdio`.', fa: 'متن خونده‌شده روی `Stdio` چاپ می‌شه.' },
    ],
    quiz: [
      {
        q: { en: 'Which error type does `std.sys.Fs` use in real Blood?', fa: '`std.sys.Fs` توی Blood واقعی با چه نوع خطایی برمی‌گرده؟' },
        options: [{ en: 'std.sys.IoError', fa: 'std.sys.IoError' }, { en: 'FsError', fa: 'FsError' }],
        correct: 0,
        why: { en: 'There is no `FsError`—filesystem operations fail with `std.sys.IoError`.', fa: '`FsError` وجود نداره؛ خطای عملیات فایل `std.sys.IoError` هست.' },
      },
      {
        q: { en: 'Why is `std.sys.MemFs` great for tests?', fa: 'چرا `std.sys.MemFs` برای تست عالیه؟' },
        options: [
          { en: 'It is fast, isolated, and leaves zero files on disk', fa: 'سریع و ایزوله‌ست و هیچ فایلی روی دیسک جا نمی‌ذاره' },
          { en: 'It bypasses type checking', fa: 'بررسی نوع رو غیرفعال می‌کنه' },
        ],
        correct: 0,
        why: { en: 'Full type and error checking still runs, only storage is in RAM.', fa: 'چک نوع و خطا کامل انجام می‌شه، فقط ذخیره‌سازی توی حافظه‌ست.' },
      },
    ],
    breakFix: {
      prompt: { en: 'Replace the invalid `FsError` with `std.sys.IoError`.', fa: '`FsError` نامعتبر رو با `std.sys.IoError` جایگزین کن.' },
      broken: `namespace t

fn save() needs { std.sys.Fs } fails { FsError } {
    std.sys.Fs.write_text("a.txt", "ok")?
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    provide { std.sys.MemFs } {
        save()?
        std.sys.Stdio.write_out("saved\\n")?
    }
}`,
      fixed: `namespace t

fn save() needs { std.sys.Fs } fails { std.sys.IoError } {
    std.sys.Fs.write_text("a.txt", "ok")?
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    provide { std.sys.MemFs } {
        save()?
        std.sys.Stdio.write_out("saved\\n")?
    }
}`,
      code: 'legacy_error_type',
      why: { en: 'Use `std.sys.IoError`, not `FsError`.', fa: 'به‌جای `FsError` از `std.sys.IoError` استفاده کن.' },
    },
    task: {
      prompt: { en: 'Write `"ready"` to `"status.txt"` inside `provide { std.sys.MemFs }`, read it back, and print it.', fa: 'داخل `provide { std.sys.MemFs }` متن `"ready"` رو توی `"status.txt"` بنویس، دوباره بخونش و چاپ کن.' },
      starter: `namespace t

fn check_note() -> str needs { std.sys.Fs } fails { std.sys.IoError } {
    std.sys.Fs.write_text("status.txt", "todo")?
    std.sys.Fs.read_text("status.txt")?
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    provide { std.sys.MemFs } {
        let out = check_note()?
        std.sys.Stdio.write_out(out + "\\n")?
    }
}`,
      solution: `namespace t

fn check_note() -> str needs { std.sys.Fs } fails { std.sys.IoError } {
    std.sys.Fs.write_text("status.txt", "ready")?
    std.sys.Fs.read_text("status.txt")?
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    provide { std.sys.MemFs } {
        let out = check_note()?
        std.sys.Stdio.write_out(out + "\\n")?
    }
}`,
      hints: [
        { en: 'Change `"todo"` to `"ready"`.', fa: 'متن `"todo"` رو عوض کن به `"ready"`.' },
      ],
      expectedOutput: ['ready'],
      requiredTokens: ['MemFs'],
      keyTakeaway: { en: '`MemFs` lets you exercise real `std.sys.Fs` logic with zero disk side effects.', fa: '`MemFs` می‌ذاره منطق واقعی `std.sys.Fs` رو بدون دست زدن به دیسک تست کنی.' },
    },
  }),

  makeBloodLesson({
    id: 'unit-tests',
    num: 53,
    chapter: 7,
    mode: 'test',
    cliCommand: 'blood test',
    title: { en: 'Writing unit tests with test "..."', fa: 'نوشتن تست واحد با test "..."' },
    short: { en: 'Unit tests', fa: 'تست واحد' },
    summary: {
      en: 'Put `test "description" { ... }` blocks right beside your functions and verify conditions with `assert`.',
      fa: 'بلوک‌های `test "توضیح" { ... }` رو دقیقاً کنار توابعت بنویس و نتیجه رو با `assert` بررسی کن.',
    },
    concept: { en: 'test blocks & assert', fa: 'بلوک test و assert' },
    minutes: 9,
    opening: [
      {
        en: 'You do not need an external test framework in Blood. Write `test "name" { ... }` directly in your file and run `blood test`.',
        fa: 'توی Blood نیاز به کتابخونهٔ بیرونی برای تست نداری. مستقیم توی همون فایل `test "name" { ... }` می‌نویسی و با `blood test` اجراش می‌کنی.',
      },
      {
        en: 'Inside a test, check facts with `assert condition, "message"`. Tests can even wrap calls in `provide { std.sys.MemFs }` to test I/O safely.',
        fa: 'داخل تست با `assert شرط, "پیام"` درستی نتیجه رو چک می‌کنی. حتی می‌تونی از `provide { std.sys.MemFs }` استفاده کنی تا توابع فایل‌محور رو هم راحت تست کنی.',
      },
    ],
    subtopics: [
      {
        heading: { en: 'Pure tests and MemFs tests', fa: 'تست خالص و تست با MemFs' },
        body: [
          {
            en: 'Give each test a plain sentence name describing the behavior you expect.',
            fa: 'برای هر تست یه جملهٔ ساده بنویس که بگه چه رفتاری رو داری بررسی می‌کنی.',
          },
        ],
        code: `namespace t

fn double(n: u64) -> u64 {
    n * 2
}

test "double multiplies by two" {
    assert double(5) == 10, "expected 10"
}`,
      },
    ],
    syntax: 'test "adds two numbers" {\n    assert add(2, 3) == 5, "should equal 5"\n}',
    syntaxParts: [
      { token: 'test "..."', en: 'Declares a runnable unit test block.', fa: 'یه بلوک تست واحد تعریف می‌کنه.' },
      { token: 'assert cond, msg', en: 'Fails the test if `cond` is false.', fa: 'اگه شرط غلط باشه، تست رو رد می‌کنه.' },
    ],
    examples: [
      {
        title: { en: 'Testing a pure function and MemFs helper', fa: 'تست یک تابع خالص' },
        code: `namespace t

fn clamp_score(n: u64) -> u64 {
    if n > 100 { 100 } else { n }
}

test "caps values above 100" {
    assert clamp_score(150) == 100, "should cap at 100"
}

test "keeps values under 100" {
    assert clamp_score(42) == 42, "should keep 42"
}`,
        desc: { en: 'Click Run to execute both test blocks in test mode.', fa: 'روی اجرا بزن تا هر دو بلوک تست بررسی بشن.' },
      },
    ],
    ref: [
      { syntax: 'test "..." { ... }', en: 'Defines a unit test.', fa: 'تعریف یک تست واحد.', example: 'test "ok" { assert true }' },
      { syntax: 'assert cond, "msg"', en: 'Verifies an invariant.', fa: 'درستی یه شرط رو می‌سنجه.', example: 'assert x == 4, "bad x"' },
    ],
    mistake: {
      title: { en: 'Forgetting the test name string', fa: 'نداشتن نام رشته‌ای برای تست' },
      wrong: 'test { assert 1 + 1 == 2 }',
      right: 'test "basic math" {\n    assert 1 + 1 == 2, "math works"\n}',
      en: 'Every `test` block requires a quoted string name before `{`.',
      fa: 'هر بلوک `test` قبل از `{` یه اسم متنی داخل گیومه می‌خواد.',
    },
    walkthrough: [
      { line: 3, en: '`clamp_score` is a pure function with a tail `if` expression.', fa: '`clamp_score` یه تابع خالص با عبارت شرطی `if` هست.' },
      { line: 7, en: 'First test checks the upper boundary.', fa: 'تست اول سقف ۱۰۰ رو چک می‌کنه.' },
      { line: 11, en: 'Second test checks a normal value.', fa: 'تست دوم یه مقدار عادی رو چک می‌کنه.' },
    ],
    quiz: [
      {
        q: { en: 'Which CLI command runs `test "..."` blocks in real Blood?', fa: 'توی Blood واقعی با کدوم دستور بلوک‌های `test "..."` اجرا می‌شن؟' },
        options: [{ en: 'blood test', fa: 'blood test' }, { en: 'blood run-only', fa: 'blood run-only' }],
        correct: 0,
        why: { en: '`blood test` discovers and executes all `test` blocks.', fa: '`blood test` همهٔ بلوک‌های تست رو پیدا و اجرا می‌کنه.' },
      },
      {
        q: { en: 'What happens when an `assert` condition evaluates to `false`?', fa: 'اگه شرط داخل `assert` برابر `false` بشه چی می‌شه؟' },
        options: [
          { en: 'The test fails with the assertion message', fa: 'تست با پیام خطا رد می‌شه' },
          { en: 'It is silently ignored', fa: 'بی‌صدا نادیده گرفته می‌شه' },
        ],
        correct: 0,
        why: { en: 'Failed assertions mark the test as failed immediately.', fa: 'خطای assert همون لحظه تست رو ناموفق اعلام می‌کنه.' },
      },
    ],
    breakFix: {
      prompt: { en: 'Fix the failing assertion expectation so `square(4)` equals `16`.', fa: 'مقدار موردانتظار توی `assert` رو درست کن تا `square(4)` با `16` مقایسه بشه.' },
      broken: `namespace t

fn square(n: u64) -> u64 {
    n * n
}

test "square works" {
    assert square(4) == 12, "expected 16"
}`,
      fixed: `namespace t

fn square(n: u64) -> u64 {
    n * n
}

test "square works" {
    assert square(4) == 16, "expected 16"
}`,
      code: 'assertion_failed',
      why: { en: '`4 * 4` is `16`, not `12`.', fa: 'حاصل `4 * 4` می‌شه `16` نه `12`.' },
    },
    task: {
      prompt: { en: 'Finish `add(a, b)` so both unit tests pass.', fa: 'بدنهٔ `add(a, b)` رو کامل کن تا هر دو تست قبول بشن.' },
      starter: `namespace t

fn add(a: u64, b: u64) -> u64 {
    a
}

test "adds small numbers" {
    assert add(2, 3) == 5, "2 + 3 should be 5"
}

test "adds zero" {
    assert add(7, 0) == 7, "7 + 0 should be 7"
}`,
      solution: `namespace t

fn add(a: u64, b: u64) -> u64 {
    a + b
}

test "adds small numbers" {
    assert add(2, 3) == 5, "2 + 3 should be 5"
}

test "adds zero" {
    assert add(7, 0) == 7, "7 + 0 should be 7"
}`,
      hints: [
        { en: 'Return `a + b` as the tail expression.', fa: 'عبارت `a + b` رو به عنوان نتیجهٔ تابع برگردون.' },
      ],
      requiredTokens: ['test ', 'assert '],
      keyTakeaway: { en: 'Keep unit tests right next to the functions they verify.', fa: 'تست‌های واحد رو همون کنار توابعی بذار که قراره صحت‌شون رو تضمین کنن.' },
    },
  }),

  makeBloodLesson({
    id: 'tempdir-and-clock',
    num: 54,
    chapter: 7,
    simulatorRunnable: false,
    cliCommand: 'blood test',
    title: { en: 'Real Blood: TempDir & Clock.Fixed', fa: 'Blood واقعی: TempDir و Clock.Fixed' },
    short: { en: 'TempDir & Clock', fa: 'TempDir و Clock' },
    summary: {
      en: 'Test real filesystem behavior in isolated temp folders (`std.r#test.TempDir`) and freeze time (`std.sys.Clock.Fixed`).',
      fa: 'رفتار واقعی فایل‌سیستم رو توی پوشهٔ موقت (`std.r#test.TempDir`) و ساعت رو به‌صورت ثابت (`std.sys.Clock.Fixed`) تست کن.',
    },
    concept: { en: 'TempDir & fixed clock providers', fa: 'TempDir و ساعت ثابت' },
    minutes: 10,
    opening: [
      {
        en: 'When `MemFs` is not enough—for instance when testing OS path rules or external tools—real Blood provides `std.r#test.TempDir`. Notice `r#test`, because `test` is a keyword escaped as a raw identifier.',
        fa: 'وقتی `MemFs` کافی نیست (مثلاً موقع تست قوانین واقعی مسیرها روی سیستم‌عامل)، Blood واقعی `std.r#test.TempDir` رو می‌ده. دلیل نوشتن `r#test` اینه که `test` کلیدواژهٔ زبانه.',
      },
      {
        en: 'For code that checks the clock, avoid invented APIs like `std.clock.Fake` or `now_ms`. Real Blood uses `std.sys.Clock` with test providers such as `std.sys.Clock.Fixed`.',
        fa: 'برای کدهایی که ساعت سیستم رو می‌خونن، از نام‌های جعلی مثل `std.clock.Fake` استفاده نکن. Blood واقعی `std.sys.Clock` و ارائه‌دهندهٔ تستی مثل `std.sys.Clock.Fixed` داره.',
      },
    ],
    subtopics: [
      {
        heading: { en: 'Inspect exact signatures locally', fa: 'بررسی امضای دقیق در CLI' },
        body: [
          {
            en: 'Because this lesson depends on real `v0.0.30` stdlib providers, run `blood map --sig \'std.sys.Clock.*\'` locally to confirm the exact method names on your installed snapshot.',
            fa: 'چون این درس از سرویس‌های استاندارد نسخهٔ واقعی `v0.0.30` استفاده می‌کنه، می‌تونی با دستور `blood map --sig \'std.sys.Clock.*\'` امضای دقیق متدها رو ببینی.',
          },
        ],
        code: `// Run locally with Blood v0.0.30: blood test
// Check exact signatures:
//   blood map --sig 'std.r#test.TempDir*'
//   blood map --sig 'std.sys.Clock*'
namespace clock_demo

fn stamp() needs { std.sys.Clock } -> u64 {
    std.sys.Clock.now()
}`,
      },
    ],
    syntax: 'blood map --sig \'std.sys.Clock.*\'',
    syntaxParts: [
      { token: 'std.r#test.TempDir', en: 'Isolated real temp directory for tests (escaped keyword `r#test`).', fa: 'پوشهٔ موقت واقعی و ایزوله برای تست‌ها.' },
      { token: 'std.sys.Clock.Fixed', en: 'Deterministic frozen clock provider.', fa: 'ساعت ثابت برای تست‌های قابل تکرار.' },
    ],
    examples: [
      {
        title: { en: 'Checking TempDir and Clock in real Blood CLI', fa: 'بررسی TempDir و Clock در CLI واقعی' },
        realOnly: true,
        cliCommand: 'blood map --sig \'std.sys.Clock.*\'',
        code: `// Real Blood v0.0.30 only (CLI: blood test)
// Provides an isolated OS directory that cleans up after the test:
//   std.r#test.TempDir
//
// Provides deterministic time instead of wall-clock drift:
//   std.sys.Clock.Fixed`,
        desc: { en: 'This topic uses host/test-runtime providers not executed by the browser simulator.', fa: 'این مبحث از ارائه‌دهنده‌های زمان اجرای واقعی استفاده می‌کنه و توی شبیه‌ساز مرورگر اجرا نمی‌شه.' },
      },
    ],
    ref: [
      { syntax: 'std.r#test.TempDir', en: 'Real temporary directory provider.', fa: 'پوشهٔ موقت واقعی برای تست.', example: 'std.r#test.TempDir' },
      { syntax: 'std.sys.Clock.Fixed', en: 'Fixed deterministic clock provider.', fa: 'ساعت ثابت و قابل تکرار.', example: 'std.sys.Clock.Fixed' },
    ],
    mistake: {
      title: { en: 'Writing unescaped std.test or fake std.clock.Fake', fa: 'نوشتن std.test یا نام خیالی std.clock.Fake' },
      wrong: 'provide { std.clock.Fake } { ... }',
      right: 'provide { std.sys.Clock.Fixed } { ... }',
      en: 'Always use real `v0.0.30` names: `std.r#test.TempDir` and `std.sys.Clock.Fixed`.',
      fa: 'همیشه از نام‌های واقعی `v0.0.30` استفاده کن: `std.r#test.TempDir` و `std.sys.Clock.Fixed`.',
    },
    walkthrough: [
      { line: 1, en: 'Use `blood map --sig` whenever you want exact local stdlib signatures.', fa: 'هر وقت امضای دقیق کتابخانه استاندارد رو خواستی، از `blood map --sig` کمک بگیر.' },
      { line: 6, en: '`r#test` escapes the reserved keyword `test` in the path.', fa: '`r#test` کلیدواژهٔ `test` رو توی مسیر ماژول مجاز می‌کنه.' },
    ],
    quiz: [
      {
        q: { en: 'Why does `std.r#test.TempDir` contain `r#`?', fa: 'چرا توی `std.r#test.TempDir` علامت `r#` هست؟' },
        options: [
          { en: '`test` is a keyword, so `r#test` escapes it as an identifier', fa: 'چون `test` کلیدواژه‌ست و با `r#test` به عنوان اسم استفاده می‌شه' },
          { en: 'It enables Rust compilation mode', fa: 'حالت کامپایل Rust رو روشن می‌کنه' },
        ],
        correct: 0,
        why: { en: 'Blood uses `r#keyword` for raw identifiers.', fa: 'توی Blood برای استفاده از یک کلیدواژه به عنوان اسم، `r#` می‌ذارن.' },
      },
      {
        q: { en: 'Which name is real in Blood v0.0.30?', fa: 'کدوم اسم توی Blood v0.0.30 واقعیه؟' },
        options: [{ en: 'std.sys.Clock.Fixed', fa: 'std.sys.Clock.Fixed' }, { en: 'std.clock.Fake', fa: 'std.clock.Fake' }],
        correct: 0,
        why: { en: '`std.clock.Fake` does not exist in real Blood.', fa: '`std.clock.Fake` توی Blood واقعی وجود نداره.' },
      },
    ],
    breakFix: {
      prompt: { en: 'Replace `std.clock.Fake` with `std.sys.Clock.Fixed`.', fa: '`std.clock.Fake` رو با `std.sys.Clock.Fixed` عوض کن.' },
      broken: 'std.clock.Fake',
      fixed: 'std.sys.Clock.Fixed',
      code: 'legacy_api',
      why: { en: 'Use the real `std.sys.Clock.Fixed` provider name.', fa: 'نام واقعی `std.sys.Clock.Fixed` هست.' },
    },
    task: {
      prompt: { en: 'Practice locally: run `blood map --sig \'std.sys.Clock.*\'` and note the real clock provider.', fa: 'روی سیستم خودت `blood map --sig \'std.sys.Clock.*\'` رو اجرا کن و اسم ارائه‌دهنده واقعی ساعت رو یادداشت کن.' },
      starter: '// Real Blood only — run locally: blood test',
      solution: '// std.r#test.TempDir and std.sys.Clock.Fixed',
      hints: [
        { en: 'Use `blood map --sig` in your terminal to browse exact signatures.', fa: 'از `blood map --sig` توی ترمینال برای دیدن امضاهای دقیق استفاده کن.' },
      ],
      keyTakeaway: { en: 'Verify real stdlib provider names with `blood map --sig` instead of guessing.', fa: 'به‌جای حدس زدن، اسم واقعی سرویس‌ها رو با `blood map --sig` چک کن.' },
    },
  }),

  makeBloodLesson({
    id: 'simclock-tasks',
    num: 55,
    chapter: 7,
    simulatorRunnable: false,
    cliCommand: 'blood test',
    title: { en: 'Real Blood: std.tasks.SimClock', fa: 'Blood واقعی: std.tasks.SimClock' },
    short: { en: 'SimClock', fa: 'SimClock' },
    summary: {
      en: 'Test timers, retries, and timeouts deterministically in milliseconds without actually sleeping.',
      fa: 'تایمرها، تلاش‌های مجدد و timeoutها رو در چند میلی‌ثانیه و کاملاً قابل تکرار تست کن، بدون اینکه برنامه واقعاً بخوابه.',
    },
    concept: { en: 'Deterministic simulation clock', fa: 'ساعت شبیه‌سازی قطعی' },
    minutes: 9,
    opening: [
      {
        en: 'Sleeping for 30 seconds in a unit test makes suites slow and flaky. Real Blood ships `std.tasks.SimClock` (and `std.sim`) to simulate time jumps instantly inside tests.',
        fa: 'صبر کردن ۳۰ ثانیه‌ای داخل یه تست واحد، اجرای تست‌ها رو کند و بی‌ثبات می‌کنه. Blood واقعی `std.tasks.SimClock` و `std.sim` رو داره تا پرش زمان رو آنی شبیه‌سازی کنی.',
      },
      {
        en: 'Because the clock is simulated rather than wall time, every run follows the exact same schedule and produces the exact same result.',
        fa: 'چون زمان شبیه‌سازی می‌شه نه زمان واقعی دیوار، هر بار اجرای تست دقیقاً همون ترتیب و همون نتیجه رو می‌ده.',
      },
    ],
    subtopics: [
      {
        heading: { en: 'Inspect SimClock in your local toolchain', fa: 'بررسی SimClock در ابزار محلی' },
        body: [
          {
            en: 'Run `blood map --sig \'std.tasks.SimClock*\'` in your terminal to inspect its exact methods on `v0.0.30`.',
            fa: 'توی ترمینال دستور `blood map --sig \'std.tasks.SimClock*\'` رو بزن تا متدهای دقیق نسخهٔ `v0.0.30` رو ببینی.',
          },
        ],
        code: `// Real Blood v0.0.30 CLI inspection:
//   blood map --sig 'std.tasks.SimClock*'
//   blood map --sig 'std.sim*'`,
      },
    ],
    syntax: 'blood map --sig \'std.tasks.SimClock*\'',
    syntaxParts: [
      { token: 'std.tasks.SimClock', en: 'Virtual task clock for instant timeout/retry tests.', fa: 'ساعت مجازی برای تست فوری تایمر و retry.' },
    ],
    examples: [
      {
        title: { en: 'Simulated time workflow', fa: 'روند کار با زمان شبیه‌سازی‌شده' },
        realOnly: true,
        cliCommand: 'blood test',
        code: `// Real Blood v0.0.30 only (CLI: blood test)
// 1. Write async/retry logic needing std.tasks / clock capability.
// 2. Supply std.tasks.SimClock in your test.
// 3. Advance virtual time instead of sleeping.`,
        desc: { en: 'Task scheduling and `SimClock` run in the real Blood toolchain, not the browser simulator.', fa: 'زمان‌بندی task و `SimClock` روی کامپایلر واقعی Blood اجرا می‌شه، نه شبیه‌ساز مرورگر.' },
      },
    ],
    ref: [
      { syntax: 'std.tasks.SimClock', en: 'Deterministic virtual clock for async tests.', fa: 'ساعت مجازی قطعی برای تست همزمانی.', example: 'std.tasks.SimClock' },
    ],
    mistake: {
      title: { en: 'Using real sleeps in unit tests', fa: 'خوابوندن واقعی برنامه داخل تست واحد' },
      wrong: '// Wait 10 real seconds inside every test run',
      right: '// Advance virtual time with std.tasks.SimClock',
      en: 'Virtual clocks keep retry and timeout tests instant and reproducible.',
      fa: 'ساعت مجازی باعث می‌شه تست‌های retry و timeout فوری و کاملاً تکرارپذیر باشن.',
    },
    walkthrough: [
      { line: 2, en: 'Use `blood map --sig` to confirm exact `SimClock` methods.', fa: 'با `blood map --sig` متدهای دقیق `SimClock` رو چک کن.' },
    ],
    quiz: [
      {
        q: { en: 'Why use `std.tasks.SimClock` instead of sleeping in tests?', fa: 'چرا توی تست‌ها به‌جای sleep واقعی از `std.tasks.SimClock` استفاده می‌کنیم؟' },
        options: [
          { en: 'Tests run instantly and deterministically', fa: 'تست‌ها فوری و کاملاً قابل تکرار اجرا می‌شن' },
          { en: 'It makes CPU clock speed faster', fa: 'سرعت پردازنده رو زیاد می‌کنه' },
        ],
        correct: 0,
        why: { en: 'Simulated time eliminates flaky timing waits.', fa: 'زمان شبیه‌سازی‌شده خطاهای تصادفی مربوط به زمان‌بندی رو حذف می‌کنه.' },
      },
    ],
    breakFix: {
      prompt: { en: 'Choose the real Blood simulation clock path.', fa: 'مسیر واقعی ساعت شبیه‌سازی Blood رو بنویس.' },
      broken: 'std.clock.Fake',
      fixed: 'std.tasks.SimClock',
      code: 'legacy_api',
      why: { en: 'Blood provides `std.tasks.SimClock`, not `std.clock.Fake`.', fa: 'نام واقعی توی Blood هست `std.tasks.SimClock`.' },
    },
    task: {
      prompt: { en: 'Run `blood map --sig \'std.tasks.*\'` locally to browse task & clock helpers.', fa: 'روی سیستم خودت `blood map --sig \'std.tasks.*\'` رو اجرا کن تا ابزارهای تسک و ساعت رو ببینی.' },
      starter: '// Real Blood only — run locally: blood test',
      solution: '// std.tasks.SimClock',
      hints: [{ en: 'Check the official Blood docs or `blood map` output.', fa: 'مستندات رسمی یا خروجی `blood map` رو نگاه کن.' }],
      keyTakeaway: { en: 'Deterministic clocks turn slow flaky tests into instant checks.', fa: 'ساعت قطعی تست‌های کند و شانسی رو به بررسی‌های آنی تبدیل می‌کنه.' },
    },
  }),

  makeBloodLesson({
    id: 'log-sim',
    num: 56,
    chapter: 7,
    simulatorRunnable: false,
    cliCommand: 'blood test',
    title: { en: 'Real Blood: std.Log.Sim', fa: 'Blood واقعی: std.Log.Sim' },
    short: { en: 'Log.Sim', fa: 'Log.Sim' },
    summary: {
      en: 'Capture structured log entries in tests using `std.Log.Sim` instead of scraping terminal text.',
      fa: 'توی تست‌ها به‌جای تجزیه کردن متن ترمینال، لاگ‌های ساختاریافته رو با `std.Log.Sim` مستقیم جمع‌آوری و بررسی کن.',
    },
    concept: { en: 'In-memory log sink', fa: 'ثبت‌کنندهٔ لاگ در حافظه' },
    minutes: 8,
    opening: [
      {
        en: 'When a function emits logs as a capability, tests can swap the logger for `std.Log.Sim` and inspect the recorded log messages cleanly.',
        fa: 'وقتی یه تابع لاگ زدن رو به عنوان یه توانایی اعلام می‌کنه، تست‌ها می‌تونن لاگر رو با `std.Log.Sim` عوض کنن و پیام‌های ثبت‌شده رو راحت چک کنن.',
      },
    ],
    subtopics: [
      {
        heading: { en: 'Discovering exact Log.Sim API', fa: 'دیدن API دقیق Log.Sim' },
        body: [
          {
            en: 'Use `blood map --sig \'std.Log.*\'` locally to view exact method signatures on `v0.0.30`.',
            fa: 'با دستور `blood map --sig \'std.Log.*\'` امضای دقیق متدهای `Log` رو توی نسخهٔ `v0.0.30` ببین.',
          },
        ],
        code: `// Real Blood v0.0.30 CLI inspection:
//   blood map --sig 'std.Log.*'`,
      },
    ],
    syntax: 'blood map --sig \'std.Log.*\'',
    syntaxParts: [{ token: 'std.Log.Sim', en: 'Simulated in-memory logger provider.', fa: 'لاگر شبیه‌سازی‌شده داخل حافظه.' }],
    examples: [
      {
        title: { en: 'Real Blood log capture pattern', fa: 'الگوی ثبت لاگ در Blood واقعی' },
        realOnly: true,
        cliCommand: 'blood test',
        code: `// Real Blood v0.0.30 only (CLI: blood test)
// Supply std.Log.Sim inside tests to assert on structured log events.`,
        desc: { en: 'Log capability simulation is available in the real Blood toolchain.', fa: 'شبیه‌سازی قابلیت لاگ فقط توی ابزار واقعی Blood موجوده.' },
      },
    ],
    ref: [{ syntax: 'std.Log.Sim', en: 'Test logger that records events in memory.', fa: 'لاگر تستی که رویدادها رو در حافظه نگه می‌داره.', example: 'std.Log.Sim' }],
    mistake: {
      title: { en: 'Testing logs by printing to Stdout and regex-parsing', fa: 'تست لاگ با خوندن خروجی متنی ترمینال' },
      wrong: '// Print raw text logs to Stdio and grep output',
      right: '// Declare Log capability and supply std.Log.Sim in tests',
      en: 'Dedicated log providers keep tests structured and resilient to formatting tweaks.',
      fa: 'سرویس جداگانهٔ لاگ باعث می‌شه تست‌ها ساختاریافته بمونن و با تغییر کوچک متن خراب نشن.',
    },
    walkthrough: [{ line: 2, en: 'Check `std.Log.*` signatures directly via the CLI.', fa: 'امضاهای دقیق `std.Log.*` رو مستقیم با CLI چک کن.' }],
    quiz: [
      {
        q: { en: 'What problem does `std.Log.Sim` solve?', fa: '`std.Log.Sim` چه مشکلی رو حل می‌کنه؟' },
        options: [
          { en: 'Lets tests capture and inspect log entries in memory', fa: 'می‌ذاره تست‌ها لاگ‌ها رو توی حافظه جمع و بررسی کنن' },
          { en: 'Compresses video files', fa: 'فایل‌های ویدیویی رو فشرده می‌کنه' },
        ],
        correct: 0,
        why: { en: '`std.Log.Sim` replaces real log output during tests.', fa: '`std.Log.Sim` موقع تست جای لاگر واقعی می‌شینه.' },
      },
    ],
    breakFix: {
      prompt: { en: 'Write the real Blood simulated logger name.', fa: 'نام واقعی لاگر شبیه‌سازی‌شده در Blood رو بنویس.' },
      broken: 'std.log.Fake',
      fixed: 'std.Log.Sim',
      code: 'legacy_api',
      why: { en: 'Use `std.Log.Sim` (capital `L`, capital `S`).', fa: 'نام واقعی `std.Log.Sim` هست (با `L` و `S` بزرگ).' },
    },
    task: {
      prompt: { en: 'Inspect `blood map --sig \'std.Log.*\'` locally before writing log assertions.', fa: 'قبل از نوشتن تست لاگ، روی سیستم خودت `blood map --sig \'std.Log.*\'` رو چک کن.' },
      starter: '// Real Blood only — run locally: blood test',
      solution: '// std.Log.Sim',
      hints: [{ en: 'Remember casing: `std.Log.Sim`.', fa: 'حروف بزرگ رو یادت نره: `std.Log.Sim`.' }],
      keyTakeaway: { en: 'Treat logging as a swappable capability just like files and clocks.', fa: 'با لاگ‌گیری هم مثل فایل و ساعت به عنوان یه توانایی قابل تعویض برخورد کن.' },
    },
  }),

  makeBloodLesson({
    id: 'verify-reach',
    num: 57,
    chapter: 7,
    simulatorRunnable: false,
    cliCommand: 'blood verify',
    title: { en: 'Real Blood: pkg/verify & reachability', fa: 'Blood واقعی: pkg/verify و بررسی دسترس‌پذیری' },
    short: { en: 'pkg/verify', fa: 'pkg/verify' },
    summary: {
      en: 'See how Blood checks contracts, reachability, and proofs across packages using `blood verify`.',
      fa: 'ببین Blood چطور با `blood verify` قراردادها، دسترس‌پذیری و اثبات‌ها رو در سطح پکیج‌ها بررسی می‌کنه.',
    },
    concept: { en: 'Verification & reachability', fa: 'راستی‌آزمایی و دسترس‌پذیری' },
    minutes: 9,
    opening: [
      {
        en: 'Beyond unit tests, Blood includes verification tooling (`blood verify` and `pkg/verify`) to check that declared invariants and unreachable error branches hold across inputs.',
        fa: 'فراتر از تست واحد، Blood ابزار راستی‌آزمایی (`blood verify` و `pkg/verify`) داره تا مطمئن شی شرط‌ها و شاخه‌های غیرقابل دسترس برای همهٔ ورودی‌ها برقرارن.',
      },
    ],
    subtopics: [
      {
        heading: { en: 'Running verification locally', fa: 'اجرای راستی‌آزمایی روی سیستم' },
        body: [
          {
            en: 'Use `blood check`, `blood test`, and `blood verify` as your three-step confidence pipeline before shipping real code.',
            fa: 'از سه دستور `blood check`، `blood test` و `blood verify` به عنوان خط بررسی اصلی قبل از تحویل کد واقعی استفاده کن.',
          },
        ],
        code: `// Local Blood v0.0.30 commands:
//   blood check
//   blood test
//   blood verify`,
      },
    ],
    syntax: 'blood verify',
    syntaxParts: [{ token: 'blood verify', en: 'Runs formal verification checks in the real toolchain.', fa: 'بررسی‌های رسمی و قراردادها رو در کامپایلر واقعی اجرا می‌کنه.' }],
    examples: [
      {
        title: { en: 'Three-step verification workflow', fa: 'گردش کار سه‌مرحله‌ای بررسی' },
        realOnly: true,
        cliCommand: 'blood verify',
        code: `// 1. blood check   — types, ownership, needs, fails
// 2. blood test    — unit tests & MemFs/SimClock providers
// 3. blood verify  — package contracts & reachability (pkg/verify)`,
        desc: { en: 'Formal verification requires the real Blood compiler binary.', fa: 'راستی‌آزمایی رسمی فقط روی باینری واقعی کامپایلر Blood انجام می‌شه.' },
      },
    ],
    ref: [{ syntax: 'blood verify', en: 'CLI verification entry point.', fa: 'دستور اجرای راستی‌آزمایی.', example: 'blood verify' }],
    mistake: {
      title: { en: 'Treating simulator checks as formal verification', fa: 'اشتباه گرفتن شبیه‌ساز با راستی‌آزمایی واقعی' },
      wrong: '// Assuming browser simulator runs pkg/verify',
      right: '// Always run `blood verify` with the real v0.0.30 CLI',
      en: 'The browser simulator is a learning sandbox; formal verification lives only in the real toolchain.',
      fa: 'شبیه‌ساز مرورگر فقط برای یادگیریه؛ راستی‌آزمایی واقعی فقط توی CLI اصلی انجام می‌شه.',
    },
    walkthrough: [{ line: 3, en: '`blood verify` complements `check` and `test`.', fa: '`blood verify` مکمل `check` و `test` هست.' }],
    quiz: [
      {
        q: { en: 'Which command runs verification checks in real Blood?', fa: 'کدوم دستور توی Blood واقعی راستی‌آزمایی رو اجرا می‌کنه؟' },
        options: [{ en: 'blood verify', fa: 'blood verify' }, { en: 'blood lint-js', fa: 'blood lint-js' }],
        correct: 0,
        why: { en: '`blood verify` invokes Blood verification tooling.', fa: '`blood verify` ابزار راستی‌آزمایی Blood رو اجرا می‌کنه.' },
      },
    ],
    breakFix: {
      prompt: { en: 'Fix the CLI command name.', fa: 'اسم دستور CLI رو اصلاح کن.' },
      broken: 'blood check-verify-all',
      fixed: 'blood verify',
      code: 'cli_usage',
      why: { en: 'The command is `blood verify`.', fa: 'دستور درست `blood verify` هست.' },
    },
    task: {
      prompt: { en: 'On your machine, run `blood verify --help` to see all available flags.', fa: 'روی سیستم خودت `blood verify --help` رو بزن تا آپشن‌هاش رو ببینی.' },
      starter: '// Real Blood only — run locally: blood verify',
      solution: '// blood check && blood test && blood verify',
      hints: [{ en: 'Combine `blood check`, `blood test`, and `blood verify`.', fa: 'ترکیب `blood check` و `blood test` و `blood verify` بهترین روال کاریه.' }],
      keyTakeaway: { en: 'Pair fast browser practice with real `blood check` / `blood test` / `blood verify`.', fa: 'تمرین سریع توی مرورگر رو کنار `blood check` / `blood test` / `blood verify` واقعی بذار.' },
    },
  }),
];
