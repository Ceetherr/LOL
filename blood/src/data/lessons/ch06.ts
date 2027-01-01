import { makeBloodLesson, type FullBloodLesson } from './types';

export const CH06_LESSONS: FullBloodLesson[] = [
  makeBloodLesson({
    id: 'fails-and-fail',
    num: 43,
    chapter: 6,
    title: { en: 'Typed errors: fails { E } & fail', fa: 'خطاهای تایپ‌شده: fails { E } و fail' },
    short: { en: 'fails & fail', fa: 'fails و fail' },
    summary: {
      en: 'Declare every possible failure right in the function signature with `fails { ... }` and raise it with `fail`.',
      fa: 'هر خطای ممکن رو همون اول توی امضای تابع با `fails { ... }` بنویس و با `fail` پرتابش کن.',
    },
    concept: { en: 'fails / fail', fa: 'fails و fail' },
    minutes: 9,
    opening: [
      {
        en: 'In Blood, functions do not throw hidden exceptions. If a function can fail, its signature announces the exact error type after `-> Type` using `fails { ErrorType }`.',
        fa: 'توی Blood هیچ استثنای پنهانی پرتاب نمی‌شه. اگه تابعی ممکنه خطا بده، توی امضاش بعد از `-> Type` با `fails { ErrorType }` دقیقاً می‌گه چه خطایی.',
      },
      {
        en: 'Inside the body, trigger that error explicitly with `fail TooBig { n }`.',
        fa: 'داخل بدنهٔ تابع هم با `fail TooBig { n }` اون خطا رو صریح ایجاد می‌کنی.',
      },
    ],
    subtopics: [
      {
        heading: { en: 'Signature order matters', fa: 'ترتیب امضای تابع مهمه' },
        body: [{ en: 'Write `fn checked(n: u64) -> u64 fails { TooBig }` (`->` before `fails`).', fa: 'بنویس `fn checked(n: u64) -> u64 fails { TooBig }` (`->` قبل از `fails`).' }],
        code: `namespace t

struct TooBig { n: u64 }

fn checked(n: u64) -> u64 fails { TooBig } {
    if n > 100 { fail TooBig { n } } else { n }
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let val = checked(50) ?? 0
    std.sys.Stdio.write_out(std.text.show(val) + "\\n")?
}`,
      },
    ],
    syntax: 'fn f(n: u64) -> u64 fails { TooBig } {\n    if n > 100 { fail TooBig { n } } else { n }\n}',
    syntaxParts: [
      { token: 'fails { TooBig }', en: 'Declares typed failure contract.', fa: 'قرارداد خطای تایپ‌شده رو اعلام می‌کنه.' },
      { token: 'fail TooBig { n }', en: 'Raises the declared error.', fa: 'خطای اعلام‌شده رو برمی‌گردونه.' },
    ],
    examples: [
      {
        title: { en: 'Rejecting values above 100', fa: 'رد کردن عددهای بزرگ‌تر از ۱۰۰' },
        code: `namespace t

struct TooBig { n: u64 }
fn checked(n: u64) -> u64 fails { TooBig } {
    if n > 100 { fail TooBig { n } } else { n }
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let val = checked(120) ?? 100
    std.sys.Stdio.write_out(std.text.show(val) + "\\n")?
}`,
        desc: { en: '`checked(120)` fails, so `??` falls back to `100`.', fa: '`checked(120)` خطا می‌ده، پس `??` برمی‌گرده به `100`.' },
        expectedOutput: ['100'],
      },
    ],
    ref: [{ syntax: 'fails { E }', en: 'Typed error clause.', fa: 'بخش خطای تایپ‌شده.', example: 'fails { TooBig }' }, { syntax: 'fail E { ... }', en: 'Raise failure value.', fa: 'ایجاد خطا.', example: 'fail TooBig { n }' }],
    mistake: {
      title: { en: 'Putting fails { ... } before -> Type', fa: 'گذاشتن fails قبل از -> Type' },
      wrong: 'fn checked(n: u64) fails { TooBig } -> u64 { ... }',
      right: 'fn checked(n: u64) -> u64 fails { TooBig } { ... }',
      en: 'Always write the return type (`-> u64`) before `needs` and `fails`.',
      fa: 'همیشه `-> u64` رو قبل از `needs` و `fails` بنویس.',
    },
    walkthrough: [{ line: 4, en: 'Signature promises `u64` or fails with `TooBig`.', fa: 'امضای تابع قول `u64` یا خطای `TooBig` می‌ده.' }, { line: 9, en: '`?? 100` catches the failure with a safe default.', fa: '`?? 100` خطا رو با یه پیش‌فرض امن می‌گیره.' }],
    quiz: [
      {
        q: { en: 'Where does `fails { E }` go in a Blood function signature?', fa: '`fails { E }` کجای امضای تابع Blood میاد؟' },
        options: [{ en: 'After `-> ReturnType`', fa: 'بعد از `-> ReturnType`' }, { en: 'Before `fn`', fa: 'قبل از `fn`' }],
        correct: 0,
        why: { en: '`fn name(...) -> R needs { ... } fails { ... }`.', fa: 'ترتیب درست: `fn name(...) -> R needs { ... } fails { ... }`.' },
      },
      {
        q: { en: 'Which keyword triggers a declared error?', fa: 'کدوم کلیدواژه خطا رو صادر می‌کنه؟' },
        options: [{ en: 'fail', fa: 'fail' }, { en: 'throw', fa: 'throw' }],
        correct: 0,
        why: { en: 'Blood uses `fail`, not `throw`.', fa: 'Blood از `fail` استفاده می‌کنه، نه `throw`.' },
      },
    ],
    breakFix: {
      prompt: { en: 'Move `-> u64` before `fails { TooBig }`.', fa: '`-> u64` رو بیار قبل از `fails { TooBig }`.' },
      broken: 'fn checked(n: u64) fails { TooBig } -> u64 { n }',
      fixed: 'fn checked(n: u64) -> u64 fails { TooBig } { n }',
      code: 'syntax_error',
      why: { en: 'Return type always precedes `fails { ... }`.', fa: 'نوع خروجی همیشه قبل از `fails { ... }` میاد.' },
    },
    task: {
      prompt: { en: 'Make `checked(250) ?? 100` fail on `> 100` and print `100`.', fa: 'کاری کن `checked(250) ?? 100` برای `> 100` خطا بده و `100` چاپ شه.' },
      starter: `namespace t

struct TooBig { n: u64 }
fn checked(n: u64) -> u64 fails { TooBig } {
    n
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let val = checked(250) ?? 100
    std.sys.Stdio.write_out(std.text.show(val) + "\\n")?
}`,
      solution: `namespace t

struct TooBig { n: u64 }
fn checked(n: u64) -> u64 fails { TooBig } {
    if n > 100 { fail TooBig { n } } else { n }
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let val = checked(250) ?? 100
    std.sys.Stdio.write_out(std.text.show(val) + "\\n")?
}`,
      hints: [{ en: 'Write `if n > 100 { fail TooBig { n } } else { n }`.', fa: 'بنویس `if n > 100 { fail TooBig { n } } else { n }`.' }],
      expectedOutput: ['100'],
      requiredTokens: ['fails {', 'fail TooBig'],
      keyTakeaway: { en: 'Errors are explicit types declared in `fails { ... }`.', fa: 'خطاها نوع‌های شفاف داخل `fails { ... }` هستن.' },
    },
  }),

  makeBloodLesson({
    id: 'question-mark',
    num: 44,
    chapter: 6,
    title: { en: 'Propagating errors with ?', fa: 'انتقال خطا به بالا با ?' },
    short: { en: 'Operator ?', fa: 'عملگر ?' },
    summary: {
      en: 'Forward a failure cleanly to the caller by appending `?` — no nested `if err` boilerplate.',
      fa: 'با گذاشتن `?` آخر فراخوانی، خطا رو تمیز بفرست برای صداکننده — بدون شرط‌های تودرتو.',
    },
    concept: { en: 'expr?', fa: 'expr?' },
    minutes: 8,
    opening: [
      {
        en: 'Whenever you write `std.sys.Stdio.write_out("hi\\n")?`, that little `?` means: "if this call fails, immediately pass its error up to my caller; otherwise keep going."',
        fa: 'هر وقت می‌نویسی `std.sys.Stdio.write_out("hi\\n")?`، اون `?` یعنی: «اگه این کار خطا داد همون لحظه خطا رو بفرست بالا؛ وگرنه ادامه بده.»',
      },
    ],
    subtopics: [
      {
        heading: { en: 'Chaining fallible calls', fa: 'پشت سر هم گذاشتن کارهای خطاپذیر' },
        body: [{ en: 'The enclosing function must declare the matching error in `fails { ... }`.', fa: 'تابع بیرونی باید همون نوع خطا رو توی `fails { ... }` اعلام کرده باشه.' }],
        code: `namespace t

struct TooBig { n: u64 }
fn check(n: u64) -> u64 fails { TooBig } {
    if n > 10 { fail TooBig { n } } else { n }
}
fn add_checked(a: u64, b: u64) -> u64 fails { TooBig } {
    check(a)? + check(b)?
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let out = add_checked(4, 5) ?? 0
    std.sys.Stdio.write_out(std.text.show(out) + "\\n")?
}`,
      },
    ],
    syntax: 'let v = parse(line)?',
    syntaxParts: [{ token: '?', en: 'Unwraps success or propagates failure upward.', fa: 'موفقیت رو برمی‌داره یا خطا رو می‌فرسته بالا.' }],
    examples: [
      {
        title: { en: 'Propagating through a helper', fa: 'انتقال خطا از طریق تابع کمکی' },
        code: `namespace t

struct TooBig { n: u64 }
fn check(n: u64) -> u64 fails { TooBig } {
    if n > 10 { fail TooBig { n } } else { n }
}
fn sum_pair(a: u64, b: u64) -> u64 fails { TooBig } {
    check(a)? + check(b)?
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let out = sum_pair(3, 6) ?? 0
    std.sys.Stdio.write_out(std.text.show(out) + "\\n")?
}`,
        desc: { en: 'Prints `9`.', fa: 'خروجی `9` می‌ده.' },
        expectedOutput: ['9'],
      },
    ],
    ref: [{ syntax: 'expr?', en: 'Propagate error to caller.', fa: 'ارسال خطا به صداکننده.', example: 'write_out("hi\\n")?' }],
    mistake: {
      title: { en: 'Using ? inside a function without fails', fa: 'گذاشتن ? توی تابعی که fails نداره' },
      wrong: 'fn bad() { std.sys.Stdio.write_out("hi\\n")? }',
      right: 'fn ok() needs { std.sys.Stdio } fails { std.sys.IoError } { std.sys.Stdio.write_out("hi\\n")? }',
      en: 'Only propagate errors that appear in your own `fails` list.',
      fa: 'فقط خطاهایی رو با `?` بالا بفرست که توی `fails` خودت هستن.',
    },
    walkthrough: [{ line: 8, en: 'Propagates `TooBig` from either `check` call.', fa: 'خطای `TooBig` رو از هر دو `check` می‌فرسته بالا.' }],
    quiz: [
      {
        q: { en: 'What does `?` do when a call succeeds?', fa: 'وقتی فراخوانی موفق بشه `?` چیکار می‌کنه؟' },
        options: [{ en: 'Unwraps the value and continues', fa: 'مقدار رو برمی‌داره و ادامه می‌ده' }, { en: 'Exits main', fa: 'از main خارج می‌شه' }],
        correct: 0,
        why: { en: 'It only exits early on failure.', fa: 'فقط موقع خطا زود خارج می‌شه.' },
      },
      {
        q: { en: 'Why does `write_out(...)` end with `?` in `main`?', fa: 'چرا `write_out(...)` توی `main` با `?` تموم می‌شه؟' },
        options: [{ en: 'It can fail with `std.sys.IoError`', fa: 'ممکنه خطای `std.sys.IoError` بده' }, { en: 'Decoration', fa: 'تزیین' }],
        correct: 0,
        why: { en: '`main` forwards `std.sys.IoError` cleanly.', fa: '`main` خطای `std.sys.IoError` رو شفاف فوروارد می‌کنه.' },
      },
    ],
    breakFix: {
      prompt: { en: 'Add `fails { TooBig }` to `wrap` so `?` is valid.', fa: '`fails { TooBig }` رو به `wrap` اضافه کن.' },
      broken: `fn wrap(n: u64) -> u64 { check(n)? }`,
      fixed: `fn wrap(n: u64) -> u64 fails { TooBig } { check(n)? }`,
      code: 'error_wiring',
      why: { en: 'Propagating `TooBig` requires `fails { TooBig }`.', fa: 'بالا فرستادن `TooBig` نیاز به `fails { TooBig }` داره.' },
    },
    task: {
      prompt: { en: 'Chain `check(4)? + check(6)?` in `sum_ok` and print `10`.', fa: '`check(4)? + check(6)?` رو توی `sum_ok` بنویس و `10` چاپ کن.' },
      starter: `namespace t

struct TooBig { n: u64 }
fn check(n: u64) -> u64 fails { TooBig } {
    if n > 10 { fail TooBig { n } } else { n }
}
fn sum_ok(a: u64, b: u64) -> u64 fails { TooBig } {
    0
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let out = sum_ok(4, 6) ?? 0
    std.sys.Stdio.write_out(std.text.show(out) + "\\n")?
}`,
      solution: `namespace t

struct TooBig { n: u64 }
fn check(n: u64) -> u64 fails { TooBig } {
    if n > 10 { fail TooBig { n } } else { n }
}
fn sum_ok(a: u64, b: u64) -> u64 fails { TooBig } {
    check(a)? + check(b)?
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let out = sum_ok(4, 6) ?? 0
    std.sys.Stdio.write_out(std.text.show(out) + "\\n")?
}`,
      hints: [{ en: 'Replace `0` with `check(a)? + check(b)?`.', fa: '`0` رو با `check(a)? + check(b)?` عوض کن.' }],
      expectedOutput: ['10'],
      requiredTokens: ['?'],
      keyTakeaway: { en: '`?` keeps the happy path flat and readable.', fa: '`?` مسیر اصلی کد رو صاف و خوانا نگه می‌داره.' },
    },
  }),

  makeBloodLesson({
    id: 'fallback-nullish',
    num: 45,
    chapter: 6,
    title: { en: 'Quick defaults with ??', fa: 'مقدار پیش‌فرض سریع با ??' },
    short: { en: 'Operator ??', fa: 'عملگر ??' },
    summary: {
      en: 'Supply an instant fallback value whenever a fallible call fails using `expr ?? default`.',
      fa: 'هر وقت یه فراخوانی خطاپذیر شکست خورد، با `expr ?? default` فوری مقدار جایگزین بده.',
    },
    concept: { en: 'a ?? b', fa: 'a ?? b' },
    minutes: 7,
    opening: [
      {
        en: 'When you do not care *why* something failed and simply want a safe default, write `checked(n) ?? 100`.',
        fa: 'وقتی برات مهم نیست *چرا* خطا داده و فقط یه مقدار پیش‌فرض امن می‌خوای، بنویس `checked(n) ?? 100`.',
      },
    ],
    subtopics: [
      {
        heading: { en: 'Short-circuit fallback', fa: 'جایگزینی سریع' },
        body: [{ en: 'The right side runs only when the left side fails.', fa: 'سمت راست فقط وقتی سمت چپ خطا بده اجرا می‌شه.' }],
        code: `namespace t

struct TooBig { n: u64 }
fn cap(n: u64) -> u64 fails { TooBig } {
    if n > 50 { fail TooBig { n } } else { n }
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let a = cap(20) ?? 50
    let b = cap(90) ?? 50
    std.sys.Stdio.write_out(std.text.show(a) + "-" + std.text.show(b) + "\\n")?
}`,
      },
    ],
    syntax: 'let safe = risky(x) ?? fallback',
    syntaxParts: [{ token: '??', en: 'Returns left value on success, right value on failure.', fa: 'موفقیت←سمت چپ، خطا←سمت راست.' }],
    examples: [
      {
        title: { en: 'Safe cap fallback', fa: 'سقف مقدار با پیش‌فرض' },
        code: `namespace t

struct TooBig { n: u64 }
fn cap(n: u64) -> u64 fails { TooBig } {
    if n > 50 { fail TooBig { n } } else { n }
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let a = cap(20) ?? 50
    let b = cap(90) ?? 50
    std.sys.Stdio.write_out(std.text.show(a) + "-" + std.text.show(b) + "\\n")?
}`,
        desc: { en: 'Prints `20-50`.', fa: 'خروجی `20-50` می‌ده.' },
        expectedOutput: ['20-50'],
      },
    ],
    ref: [{ syntax: 'expr ?? val', en: 'Fallback on error.', fa: 'پیش‌فرض هنگام خطا.', example: 'cap(90) ?? 50' }],
    mistake: {
      title: { en: 'Using ?? when you need to inspect the error payload', fa: 'استفاده از ?? وقتی خود خطا برات مهمه' },
      wrong: '// ignores TooBig { n } when you wanted to log n',
      right: '// use try { ... } catch { TooBig { n } => ... }',
      en: 'Reach for `try / catch` whenever the error details matter.',
      fa: 'وقتی جزئیات خطا مهمه، از `try / catch` استفاده کن.',
    },
    walkthrough: [{ line: 9, en: '`cap(20)` succeeds -> `20`.', fa: '`cap(20)` موفق می‌شه ← `20`.' }, { line: 10, en: '`cap(90)` fails -> `50`.', fa: '`cap(90)` خطا می‌ده ← `50`.' }],
    quiz: [
      {
        q: { en: 'In `cap(20) ?? 50`, what is returned?', fa: 'توی `cap(20) ?? 50` چی برمی‌گرده؟' },
        options: [{ en: '20', fa: '20' }, { en: '50', fa: '50' }],
        correct: 0,
        why: { en: 'The fallback only runs on failure.', fa: 'سمت راست فقط وقتی خطا بیاد اجرا می‌شه.' },
      },
      {
        q: { en: 'In `cap(90) ?? 50`, what is returned?', fa: 'توی `cap(90) ?? 50` چی برمی‌گرده؟' },
        options: [{ en: '50', fa: '50' }, { en: '90', fa: '90' }],
        correct: 0,
        why: { en: '`cap(90)` fails so `50` wins.', fa: '`cap(90)` خطا می‌ده پس `50` برمی‌گرده.' },
      },
    ],
    breakFix: {
      prompt: { en: 'Replace `?` with `?? 50` so `main` stays safe.', fa: '`?` رو با `?? 50` عوض کن تا `main` خطا نده.' },
      broken: `let b = cap(90)?`,
      fixed: `let b = cap(90) ?? 50`,
      code: 'error_wiring',
      why: { en: '`?? 50` handles the failure locally.', fa: '`?? 50` خطا رو همون‌جا هندل می‌کنه.' },
    },
    task: {
      prompt: { en: 'Use `cap(120) ?? 50` to print `50`.', fa: 'از `cap(120) ?? 50` استفاده کن و `50` چاپ کن.' },
      starter: `namespace t

struct TooBig { n: u64 }
fn cap(n: u64) -> u64 fails { TooBig } {
    if n > 50 { fail TooBig { n } } else { n }
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let b = 0
    std.sys.Stdio.write_out(std.text.show(b) + "\\n")?
}`,
      solution: `namespace t

struct TooBig { n: u64 }
fn cap(n: u64) -> u64 fails { TooBig } {
    if n > 50 { fail TooBig { n } } else { n }
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let b = cap(120) ?? 50
    std.sys.Stdio.write_out(std.text.show(b) + "\\n")?
}`,
      hints: [{ en: 'Replace `0` with `cap(120) ?? 50`.', fa: '`0` رو بذار `cap(120) ?? 50`.' }],
      expectedOutput: ['50'],
      requiredTokens: ['??'],
      keyTakeaway: { en: '`??` gives a clean one-line default for failures.', fa: '`??` یه پیش‌فرض تک‌خطی و تمیز برای خطا می‌ده.' },
    },
  }),

  makeBloodLesson({
    id: 'try-catch',
    num: 46,
    chapter: 6,
    title: { en: 'Handling failures with try { ... } catch { ... }', fa: 'مدیریت خطا با try { ... } catch { ... }' },
    short: { en: 'try / catch', fa: 'try / catch' },
    summary: {
      en: 'Pattern-match specific failure types locally using `try { ... } catch { Boom { .. } => 99 }`.',
      fa: 'خطاهای خاص رو همون‌جا با `try { ... } catch { Boom { .. } => 99 }` بگیر و مدیریتشون کن.',
    },
    concept: { en: 'try / catch', fa: 'try / catch' },
    minutes: 9,
    opening: [
      {
        en: 'When you want to recover from a specific error type — and let any unexpected errors keep flowing — use `try { ... } catch { ... }`.',
        fa: 'وقتی می‌خوای از یه خطای خاص برگردی — و بقیه رو اگه لازم بود رد کنی — از `try { ... } catch { ... }` استفاده کن.',
      },
    ],
    subtopics: [
      {
        heading: { en: 'Matching the failure struct', fa: 'مچ کردن ساختار خطا' },
        body: [{ en: 'You can ignore fields with `Boom { .. }` or bind them by name.', fa: 'می‌تونی فیلدها رو با `Boom { .. }` رد کنی یا با اسمشون بگیری.' }],
        code: `namespace t

struct Boom { code: u64 }
fn risky(n: u64) -> u64 fails { Boom } {
    if n == 0 { fail Boom { code: 7 } } else { n }
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let r = try { risky(0)? } catch { Boom { .. } => 99 }
    std.sys.Stdio.write_out(std.text.show(r) + "\\n")?
}`,
      },
    ],
    syntax: 'let r = try { risky(x)? } catch { Boom { .. } => 99 }',
    syntaxParts: [
      { token: 'try { ... }', en: 'Runs fallible expressions inside a catch boundary.', fa: 'کد خطاپذیر رو داخل محدودهٔ کنترل اجرا می‌کنه.' },
      { token: 'catch { ... }', en: 'Matches the raised error value.', fa: 'خطای صادرشده رو با الگو مچ می‌کنه.' },
    ],
    examples: [
      {
        title: { en: 'Catching Boom into fallback 99', fa: 'گرفتن Boom و برگردوندن 99' },
        code: `namespace t

struct Boom { code: u64 }
fn risky(n: u64) -> u64 fails { Boom } {
    if n == 0 { fail Boom { code: 7 } } else { n }
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let r = try { risky(0)? } catch { Boom { .. } => 99 }
    std.sys.Stdio.write_out(std.text.show(r) + "\\n")?
}`,
        desc: { en: 'Prints `99`.', fa: 'خروجی `99` می‌ده.' },
        expectedOutput: ['99'],
      },
    ],
    ref: [{ syntax: 'try { e? } catch { E { .. } => v }', en: 'Catch typed failure.', fa: 'گرفتن خطای تایپ‌شده.', example: 'try { risky(0)? } catch { Boom { .. } => 99 }' }],
    mistake: {
      title: { en: 'Swallowing every error silently', fa: 'قورت دادن بی‌سروصدای همه خطاها' },
      wrong: 'try { f()? } catch { _ => 0 }',
      right: 'try { f()? } catch { Boom { .. } => 99 }',
      en: 'Name expected error types explicitly so surprises never vanish.',
      fa: 'اسم خطای مورد انتظار رو صریح بنویس تا خطای غیرمنتظره گم نشه.',
    },
    walkthrough: [{ line: 9, en: '`risky(0)` raises `Boom`, caught as `99`.', fa: '`risky(0)` خطای `Boom` می‌ده و catch تبدیلش می‌کنه به `99`.' }],
    quiz: [
      {
        q: { en: 'In `catch { Boom { .. } => 99 }`, what does `..` mean?', fa: 'توی `Boom { .. }` علامت `..` یعنی چی؟' },
        options: [{ en: 'Ignore remaining struct fields', fa: 'بقیه فیلدهای struct رو نادیده بگیر' }, { en: 'Throw again', fa: 'دوباره پرتاب کن' }],
        correct: 0,
        why: { en: '`..` matches any remaining fields.', fa: '`..` بقیه فیلدها رو رد می‌کنه.' },
      },
      {
        q: { en: 'Why prefer naming `Boom` over `_` in `catch`?', fa: 'چرا بهتره اسم `Boom` رو بنویسیم نه `_`؟' },
        options: [{ en: 'Unexpected errors stay visible', fa: 'خطاهای غیرمنتظره قایم نمی‌شن' }, { en: 'Faster typing', fa: 'تایپ کمتر' }],
        correct: 0,
        why: { en: 'Silent catch-alls hide real bugs.', fa: 'catch بی‌صدا باگ‌های واقعی رو قایم می‌کنه.' },
      },
    ],
    breakFix: {
      prompt: { en: 'Change `_ => 0` to match `Boom { .. } => 99`.', fa: 'به‌جای `_ => 0` بنویس `Boom { .. } => 99`.' },
      broken: 'let r = try { risky(0)? } catch { _ => 0 }',
      fixed: 'let r = try { risky(0)? } catch { Boom { .. } => 99 }',
      code: 'SilentCatch',
      why: { en: 'Name the error type explicitly.', fa: 'نوع خطا رو صریح نام ببر.' },
    },
    task: {
      prompt: { en: 'Catch `Boom` from `risky(0)?` and return `42`.', fa: 'خطای `Boom` رو از `risky(0)?` بگیر و `42` چاپ کن.' },
      starter: `namespace t

struct Boom { code: u64 }
fn risky(n: u64) -> u64 fails { Boom } {
    if n == 0 { fail Boom { code: 7 } } else { n }
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let r = 0
    std.sys.Stdio.write_out(std.text.show(r) + "\\n")?
}`,
      solution: `namespace t

struct Boom { code: u64 }
fn risky(n: u64) -> u64 fails { Boom } {
    if n == 0 { fail Boom { code: 7 } } else { n }
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let r = try { risky(0)? } catch { Boom { .. } => 42 }
    std.sys.Stdio.write_out(std.text.show(r) + "\\n")?
}`,
      hints: [{ en: 'Use `let r = try { risky(0)? } catch { Boom { .. } => 42 }`.', fa: 'از `try { risky(0)? } catch { Boom { .. } => 42 }` استفاده کن.' }],
      expectedOutput: ['42'],
      requiredTokens: ['try {', 'catch {'],
      keyTakeaway: { en: 'Name expected errors explicitly inside `catch`.', fa: 'توی `catch` اسم خطای مورد انتظار رو صریح بنویس.' },
    },
  }),

  makeBloodLesson({
    id: 'real-error-types',
    num: 47,
    chapter: 6,
    title: { en: 'Standard error types in Blood v0.0.30', fa: 'نوع‌خطاهای استاندارد در Blood v0.0.30' },
    short: { en: 'Real errors', fa: 'خطاهای واقعی' },
    summary: {
      en: 'Learn the real error names (`std.sys.IoError`, `Malformed`, `NotFound`, `std.Overflow`, `std.sys.Nonzero`) and drop invented ones.',
      fa: 'اسم واقعی خطاها (`std.sys.IoError`، `Malformed`، `NotFound`، `std.Overflow`، `std.sys.Nonzero`) رو بشناس.',
    },
    concept: { en: 'Real error types', fa: 'خطاهای استاندارد' },
    minutes: 8,
    opening: [
      {
        en: 'Older tutorials sometimes invented names like `FsError`, `HttpError`, `ParseError`, or `EnvError`. Real Blood v0.0.30 uses standard names such as `std.sys.IoError`, `Malformed`, `NotFound`, `std.Overflow`, and `std.sys.Nonzero`.',
        fa: 'بعضی آموزش‌های قدیمی اسم‌های ساختگی مثل `FsError`، `HttpError`، `ParseError` یا `EnvError` می‌آوردن. توی Blood v0.0.30 واقعی از اسم‌های استاندارد `std.sys.IoError`، `Malformed`، `NotFound`، `std.Overflow` و `std.sys.Nonzero` استفاده می‌شه.',
      },
    ],
    subtopics: [
      {
        heading: { en: 'Choosing the right error type', fa: 'انتخاب خطای درست' },
        body: [{ en: 'Use `Malformed` for bad text input, `NotFound` for missing items, and `std.sys.IoError` for terminal or file failures.', fa: 'برای ورودی خراب `Malformed`، برای آیتم ناموجود `NotFound` و برای فایل/ترمینال `std.sys.IoError` بذار.' }],
        code: `namespace t

fn check_port(p: u64) -> u64 fails { Malformed } {
    if p == 0 { fail Malformed } else { p }
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let port = check_port(8080) ?? 80
    std.sys.Stdio.write_out(std.text.show(port) + "\\n")?
}`,
      },
    ],
    syntax: 'fails { std.sys.IoError }  // or Malformed, NotFound, std.Overflow',
    syntaxParts: [
      { token: 'std.sys.IoError', en: 'Terminal / file I/O failure.', fa: 'خطای خروجی یا فایل.' },
      { token: 'Malformed', en: 'Invalid format or input.', fa: 'فرمت یا ورودی نامعتبر.' },
      { token: 'NotFound', en: 'Requested item does not exist.', fa: 'آیتم درخواستی پیدا نشد.' },
    ],
    examples: [
      {
        title: { en: 'Using Malformed cleanly', fa: 'استفاده از Malformed' },
        code: `namespace t

fn check_port(p: u64) -> u64 fails { Malformed } {
    if p == 0 { fail Malformed } else { p }
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let port = check_port(8080) ?? 80
    std.sys.Stdio.write_out(std.text.show(port) + "\\n")?
}`,
        desc: { en: 'Prints `8080`.', fa: 'خروجی `8080` می‌ده.' },
        expectedOutput: ['8080'],
      },
    ],
    ref: [
      { syntax: 'std.sys.IoError', en: 'Real I/O error.', fa: 'خطای واقعی I/O.', example: 'fails { std.sys.IoError }' },
      { syntax: 'Malformed', en: 'Real parse/format error.', fa: 'خطای واقعی فرمت.', example: 'fails { Malformed }' },
      { syntax: 'NotFound', en: 'Missing record/key.', fa: 'یافت نشد.', example: 'fails { NotFound }' },
      { syntax: 'std.Overflow / std.sys.Nonzero', en: 'Arithmetic / exit code errors.', fa: 'خطای سرریز و کد خروج.', example: 'fails { std.Overflow }' },
    ],
    mistake: {
      title: { en: 'Using invented HttpError / ParseError / FsError', fa: 'استفاده از HttpError / ParseError / FsError جعلی' },
      wrong: 'fn load() -> str fails { FsError }',
      right: 'fn load() -> str fails { std.sys.IoError }',
      en: 'Those names are rejected as `unbound_name`.',
      fa: 'اون اسم‌های جعلی با خطای `unbound_name` رد می‌شن.',
    },
    walkthrough: [{ line: 3, en: 'Declares real error `Malformed`.', fa: 'خطای واقعی `Malformed` رو اعلام می‌کنه.' }],
    quiz: [
      {
        q: { en: 'Which error type is real in Blood v0.0.30?', fa: 'کدوم نوع خطا توی Blood v0.0.30 واقعیه؟' },
        options: [{ en: 'Malformed', fa: 'Malformed' }, { en: 'ParseError', fa: 'ParseError' }, { en: 'HttpError', fa: 'HttpError' }],
        correct: 0,
        why: { en: '`ParseError` and `HttpError` are invented names.', fa: '`ParseError` و `HttpError` ساختگی هستن.' },
      },
      {
        q: { en: 'Which error type replaces invented `FsError`?', fa: 'کدوم خطا جایگزین `FsError` ساختگیه؟' },
        options: [{ en: 'std.sys.IoError', fa: 'std.sys.IoError' }, { en: 'EnvError', fa: 'EnvError' }],
        correct: 0,
        why: { en: 'File and terminal I/O use `std.sys.IoError`.', fa: 'فایل و ترمینال از `std.sys.IoError` استفاده می‌کنن.' },
      },
    ],
    breakFix: {
      prompt: { en: 'Replace invented `ParseError` with `Malformed`.', fa: '`ParseError` ساختگی رو با `Malformed` عوض کن.' },
      broken: 'fn check_port(p: u64) -> u64 fails { ParseError } { p }',
      fixed: 'fn check_port(p: u64) -> u64 fails { Malformed } { p }',
      code: 'unbound_name',
      why: { en: 'Use real Blood error name `Malformed`.', fa: 'از نام واقعی `Malformed` استفاده کن.' },
    },
    task: {
      prompt: { en: 'Declare `fails { NotFound }` on `find_id` and return `12` via `??`.', fa: 'روی `find_id` خطای `fails { NotFound }` بذار و `12` چاپ کن.' },
      starter: `namespace t

fn find_id(ok: bool) -> u64 fails { NotFound } {
    if ok { 12 } else { fail NotFound }
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("0\\n")?
}`,
      solution: `namespace t

fn find_id(ok: bool) -> u64 fails { NotFound } {
    if ok { 12 } else { fail NotFound }
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let id = find_id(true) ?? 0
    std.sys.Stdio.write_out(std.text.show(id) + "\\n")?
}`,
      hints: [{ en: 'Call `let id = find_id(true) ?? 0` and print `id`.', fa: '`let id = find_id(true) ?? 0` بزن و `id` چاپ کن.' }],
      expectedOutput: ['12'],
      requiredTokens: ['NotFound'],
      keyTakeaway: { en: 'Always use real Blood v0.0.30 error types.', fa: 'همیشه از نوع‌خطاهای واقعی Blood v0.0.30 استفاده کن.' },
    },
  }),

  makeBloodLesson({
    id: 'defer-cleanup',
    num: 48,
    chapter: 6,
    title: { en: 'Scope-exit cleanup with defer (LIFO)', fa: 'پاک‌سازی پایان بلوک با defer (LIFO)' },
    short: { en: 'defer', fa: 'defer' },
    summary: {
      en: 'Schedule cleanup right next to setup with `defer` — deferred statements run in reverse (LIFO) order on exit.',
      fa: 'پاک‌سازی رو دقیقاً کنار آماده‌سازی با `defer` بنویس — دستورهای `defer` آخر بلوک به ترتیب معکوس (LIFO) اجرا می‌شن.',
    },
    concept: { en: 'defer (LIFO)', fa: 'defer (LIFO)' },
    minutes: 8,
    opening: [
      {
        en: '`defer` says "run this cleanup line whenever the current function exits, even if it returns early." Multiple defers run in **LIFO** order: last registered runs first.',
        fa: '`defer` یعنی «هر وقت این تابع تموم شد، این دستور پاک‌سازی رو اجرا کن، حتی اگه زود برگشت.» چند تا `defer` به ترتیب معکوس (**LIFO**) اجرا می‌شن: آخری اول اجرا می‌شه.',
      },
    ],
    subtopics: [
      {
        heading: { en: 'Watching LIFO order', fa: 'دیدن ترتیب معکوس LIFO' },
        body: [{ en: 'Registering `1`, then `2`, then printing `A` outputs `A`, `2`, `1`.', fa: 'ثبت `1` بعد `2` و چاپ `A` به ترتیب `A`، `2`، `1` چاپ می‌کنه.' }],
        code: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    defer std.sys.Stdio.write_out("1")?
    defer std.sys.Stdio.write_out("2")?
    std.sys.Stdio.write_out("A")?
}`,
      },
    ],
    syntax: 'defer cleanup()?',
    syntaxParts: [{ token: 'defer', en: 'Queues statement for scope exit in LIFO order.', fa: 'دستور رو برای پایان بلوک به ترتیب معکوس صف می‌کنه.' }],
    examples: [
      {
        title: { en: 'LIFO execution order', fa: 'ترتیب اجرای LIFO' },
        code: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    defer std.sys.Stdio.write_out("1")?
    defer std.sys.Stdio.write_out("2")?
    std.sys.Stdio.write_out("A")?
}`,
        desc: { en: 'Outputs `A`, then `2`, then `1`.', fa: 'به ترتیب `A`، بعد `2`، بعد `1` چاپ می‌شه.' },
        expectedOutput: ['A', '2', '1'],
      },
    ],
    ref: [{ syntax: 'defer stmt', en: 'Runs on scope exit (LIFO).', fa: 'اجرا هنگام خروج (معکوس).', example: 'defer close(h)?' }],
    mistake: {
      title: { en: 'Expecting defer to run in top-to-bottom FIFO order', fa: 'تصور اینکه defer به ترتیب بالا به پایین اجرا می‌شه' },
      wrong: '// expects defer 1 then defer 2 to print 1 then 2',
      right: '// LIFO: defer 2 runs before defer 1',
      en: 'Reverse order ensures nested resources unwind cleanly.',
      fa: 'ترتیب معکوس کمک می‌کنه منابع تو در تو تمیز بسته بشن.',
    },
    walkthrough: [{ line: 4, en: 'Queued first -> runs last.', fa: 'اول ثبت می‌شه ← آخر اجرا می‌شه.' }, { line: 5, en: 'Queued second -> runs first on exit.', fa: 'دوم ثبت می‌شه ← زودتر اجرا می‌شه.' }],
    quiz: [
      {
        q: { en: 'If you write `defer A`, `defer B`, then body `X`, what prints?', fa: 'اگه بنویسی `defer A`، `defer B` و بدنه `X`، چی چاپ می‌شه؟' },
        options: [{ en: 'X, B, A', fa: 'X, B, A' }, { en: 'X, A, B', fa: 'X, A, B' }],
        correct: 0,
        why: { en: '`defer` runs in LIFO (reverse) order.', fa: '`defer` به ترتیب معکوس (LIFO) اجرا می‌شه.' },
      },
      {
        q: { en: 'Why place `defer` right after opening a resource?', fa: 'چرا `defer` رو دقیقاً بعد از باز کردن منبع می‌ذاریم؟' },
        options: [{ en: 'So cleanup is hard to forget', fa: 'تا پاک‌سازی یادمون نره' }, { en: 'To slow down exit', fa: 'برای کند کردن خروج' }],
        correct: 0,
        why: { en: 'Open and close stay visually paired.', fa: 'باز کردن و بستن کنار هم دیده می‌شن.' },
      },
    ],
    breakFix: {
      prompt: { en: 'Add `defer` so `"end"` prints after `"start"`.', fa: '`defer` بذار تا `"end"` بعد از `"start"` چاپ شه.' },
      broken: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("end")?
    std.sys.Stdio.write_out("start")?
}`,
      fixed: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    defer std.sys.Stdio.write_out("end")?
    std.sys.Stdio.write_out("start")?
}`,
      code: 'logic_bug',
      why: { en: '`defer` delays `"end"` until after `"start"`.', fa: '`defer` چاپ `"end"` رو می‌ندازه بعد از `"start"`.' },
    },
    task: {
      prompt: { en: 'Write two defers so output is `go`, `second`, `first`.', fa: 'دو تا `defer` بنویس تا خروجی به ترتیب `go`، `second`، `first` باشه.' },
      starter: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("go")?
}`,
      solution: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    defer std.sys.Stdio.write_out("first")?
    defer std.sys.Stdio.write_out("second")?
    std.sys.Stdio.write_out("go")?
}`,
      hints: [{ en: 'Register `defer ...("first")?` before `defer ...("second")?`.', fa: 'اول `defer ...("first")?` و بعد `defer ...("second")?` بذار.' }],
      expectedOutput: ['go', 'second', 'first'],
      requiredTokens: ['defer'],
      keyTakeaway: { en: '`defer` runs on every exit in reverse (LIFO) order.', fa: '`defer` موقع خروج به ترتیب معکوس (LIFO) اجرا می‌شه.' },
    },
  }),

  makeBloodLesson({
    id: 'errdefer-cleanup',
    num: 49,
    chapter: 6,
    title: { en: 'Failure-only cleanup with errdefer', fa: 'پاک‌سازی فقط در صورت خطا با errdefer' },
    short: { en: 'errdefer', fa: 'errdefer' },
    summary: {
      en: 'Undo partial work *only* when a function exits with an error using `errdefer`.',
      fa: 'با `errdefer` کارهای نیمه‌کاره رو *فقط* وقتی تابع با خطا خارج می‌شه پاک‌سازی یا برگردون.',
    },
    concept: { en: 'errdefer', fa: 'errdefer' },
    minutes: 8,
    opening: [
      {
        en: 'Sometimes you want cleanup *only* on failure — for example rolling back a partial write while keeping successful changes intact. That is exactly what `errdefer` does.',
        fa: 'گاهی فقط وقتی خطا پیش بیاد می‌خوای پاک‌سازی انجام بشه (مثلاً rollback کردن یه تغییر نیمه‌کاره). دقیقاً برای همین `errdefer` داریم.',
      },
    ],
    subtopics: [
      {
        heading: { en: 'Skipped on success, run on fail', fa: 'در موفقیت رد می‌شه، در خطا اجرا می‌شه' },
        body: [{ en: 'Notice `errdefer` prints nothing when `work(true)` succeeds.', fa: 'وقتی `work(true)` موفق می‌شه `errdefer` اصلاً اجرا نمی‌شه.' }],
        code: `namespace t

fn step(ok: bool) -> u64 needs { std.sys.Stdio } fails { Malformed, std.sys.IoError } {
    errdefer std.sys.Stdio.write_out("rollback")?
    if ok { 1 } else { fail Malformed }
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let a = step(true) ?? 0
    std.sys.Stdio.write_out(std.text.show(a) + "\\n")?
}`,
      },
    ],
    syntax: 'errdefer rollback()?',
    syntaxParts: [{ token: 'errdefer', en: 'Runs on scope exit ONLY when returning a failure.', fa: 'فقط وقتی بلوک با خطا خارج شه اجرا می‌شه.' }],
    examples: [
      {
        title: { en: 'Clean success skips errdefer', fa: 'موفقیت تمیز errdefer رو رد می‌کنه' },
        code: `namespace t

fn step(ok: bool) -> u64 needs { std.sys.Stdio } fails { Malformed, std.sys.IoError } {
    errdefer std.sys.Stdio.write_out("rollback")?
    if ok { 1 } else { fail Malformed }
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let a = step(true) ?? 0
    std.sys.Stdio.write_out(std.text.show(a) + "\\n")?
}`,
        desc: { en: 'Prints only `1` (no rollback).', fa: 'فقط `1` چاپ می‌کنه (بدون rollback).' },
        expectedOutput: ['1'],
      },
    ],
    ref: [{ syntax: 'errdefer stmt', en: 'Runs only on failure exit.', fa: 'اجرا فقط موقع خطا.', example: 'errdefer rollback()?' }],
    mistake: {
      title: { en: 'Using errdefer for cleanup that must ALWAYS run', fa: 'استفاده از errdefer وقتی همیشه پاک‌سازی لازمه' },
      wrong: 'errdefer close_file()  // skips closing on success!',
      right: 'defer close_file()  // closes on both success and failure',
      en: 'Use `defer` for always-run cleanup, `errdefer` for rollback on failure.',
      fa: 'برای کار همیشه از `defer` و برای rollback فقط موقع خطا از `errdefer` استفاده کن.',
    },
    walkthrough: [{ line: 4, en: 'Runs only if `step` exits via `fail`.', fa: 'فقط اگه `step` با `fail` تموم بشه اجرا می‌شه.' }],
    quiz: [
      {
        q: { en: 'When does `errdefer` run?', fa: '`errdefer` کی اجرا می‌شه؟' },
        options: [{ en: 'Only when the function fails', fa: 'فقط وقتی تابع خطا بده' }, { en: 'Always, even on success', fa: 'همیشه، حتی در موفقیت' }],
        correct: 0,
        why: { en: 'Use `defer` when it must always run.', fa: 'اگه همیشه باید اجرا بشه `defer` بذار.' },
      },
      {
        q: { en: 'Which runs on both success and failure?', fa: 'کدوم هم توی موفقیت و هم توی خطا اجرا می‌شه؟' },
        options: [{ en: 'defer', fa: 'defer' }, { en: 'errdefer', fa: 'errdefer' }],
        correct: 0,
        why: { en: '`defer` runs unconditionally on scope exit.', fa: '`defer` در هر خروجی‌ای اجرا می‌شه.' },
      },
    ],
    breakFix: {
      prompt: { en: 'Use `errdefer` instead of `defer` so success does not print `"rollback"`.', fa: 'به‌جای `defer` از `errdefer` استفاده کن تا در موفقیت `"rollback"` چاپ نشه.' },
      broken: `namespace t

fn step(ok: bool) -> u64 needs { std.sys.Stdio } fails { Malformed, std.sys.IoError } {
    defer std.sys.Stdio.write_out("rollback")?
    if ok { 1 } else { fail Malformed }
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let a = step(true) ?? 0
    std.sys.Stdio.write_out(std.text.show(a) + "\\n")?
}`,
      fixed: `namespace t

fn step(ok: bool) -> u64 needs { std.sys.Stdio } fails { Malformed, std.sys.IoError } {
    errdefer std.sys.Stdio.write_out("rollback")?
    if ok { 1 } else { fail Malformed }
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let a = step(true) ?? 0
    std.sys.Stdio.write_out(std.text.show(a) + "\\n")?
}`,
      code: 'logic_bug',
      why: { en: '`errdefer` skips rollback when returning `1`.', fa: '`errdefer` موقع موفقیت rollback رو اجرا نمی‌کنه.' },
    },
    task: {
      prompt: { en: 'Add `errdefer` inside `step` and verify calling `step(true)` prints only `1`.', fa: '`errdefer` رو داخل `step` بذار و مطمئن شو `step(true)` فقط `1` چاپ می‌کنه.' },
      starter: `namespace t

fn step(ok: bool) -> u64 needs { std.sys.Stdio } fails { Malformed, std.sys.IoError } {
    if ok { 1 } else { fail Malformed }
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let a = step(true) ?? 0
    std.sys.Stdio.write_out(std.text.show(a) + "\\n")?
}`,
      solution: `namespace t

fn step(ok: bool) -> u64 needs { std.sys.Stdio } fails { Malformed, std.sys.IoError } {
    errdefer std.sys.Stdio.write_out("rollback")?
    if ok { 1 } else { fail Malformed }
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let a = step(true) ?? 0
    std.sys.Stdio.write_out(std.text.show(a) + "\\n")?
}`,
      hints: [{ en: 'Add `errdefer std.sys.Stdio.write_out("rollback")?` at the top of `step`.', fa: 'اول تابع `step` بنویس `errdefer std.sys.Stdio.write_out("rollback")?`.' }],
      expectedOutput: ['1'],
      requiredTokens: ['errdefer'],
      keyTakeaway: { en: '`defer` always cleans up; `errdefer` rolls back only on error.', fa: '`defer` همیشه اجرا می‌شه؛ `errdefer` فقط موقع خطا.' },
    },
  }),
];
