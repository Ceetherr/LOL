import { makeBloodLesson, type FullBloodLesson } from './types';

export const CH08_LESSONS: FullBloodLesson[] = [
  makeBloodLesson({
    id: 'namespaces-visibility',
    num: 58,
    chapter: 8,
    title: { en: 'Namespaces, pub, and priv', fa: 'namespace و سطح دسترسی pub / priv' },
    short: { en: 'pub & priv', fa: 'pub و priv' },
    summary: {
      en: 'Organize code into named namespaces and control which functions are public (`pub`) or internal (`priv`).',
      fa: 'کدت رو داخل namespaceهای مشخص مرتب کن و دقیقاً تعیین کن کدوم توابع عمومی (`pub`) باشن و کدوم داخلی (`priv`).',
    },
    concept: { en: 'namespace / pub / priv', fa: 'namespace و pub/priv' },
    minutes: 8,
    opening: [
      {
        en: 'Every Blood file begins with `namespace name`. As programs grow past one file, clear boundaries stop helper functions from leaking everywhere.',
        fa: 'هر فایل Blood با `namespace name` شروع می‌شه. وقتی برنامه بزرگ‌تر می‌شه، مرز مشخص جلوی پخش شدن توابع کمکی همه‌جا رو می‌گیره.',
      },
      {
        en: 'Mark entry points and public APIs with `pub`. Keep internal helpers private with `priv` (or omit `pub`).',
        fa: 'نقطهٔ شروع و APIهای عمومی رو با `pub` نشون بده. توابع کمکی داخلی رو با `priv` (یا بدون `pub`) خصوصی نگه دار.',
      },
    ],
    subtopics: [
      {
        heading: { en: 'Public API vs private helper', fa: 'API عمومی در برابر تابع کمکی خصوصی' },
        body: [
          {
            en: 'A clean `namespace` exposes only the functions callers actually need (`pub fn main`, `pub fn format_price`) while hiding implementation details (`priv fn tax_rate`).',
            fa: 'یه `namespace` تمیز فقط توابعی رو که بقیه لازم دارن عمومی می‌کنه و جزئیات داخلی رو پنهان نگه می‌داره.',
          },
        ],
        code: `namespace billing

priv fn fee(amount: u64) -> u64 {
    amount + 5
}

pub fn total(amount: u64) -> u64 {
    fee(amount)
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out(std.text.show(total(20)) + "\\n")?
}`,
      },
    ],
    syntax: 'namespace billing\npriv fn helper() -> u64 { 5 }\npub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } { ... }',
    syntaxParts: [
      { token: 'namespace name', en: 'Declares the file namespace.', fa: 'نام فضای‌نام فایل رو مشخص می‌کنه.' },
      { token: 'pub', en: 'Visible to callers and runtime entry point.', fa: 'قابل دسترس از بیرون.' },
      { token: 'priv', en: 'Private to the current namespace.', fa: 'فقط داخل همین namespace قابل استفاده‌ست.' },
    ],
    examples: [
      {
        title: { en: 'Small namespace with pub and priv', fa: 'یه namespace کوچک با pub و priv' },
        code: `namespace greet

priv fn prefix() -> str {
    "Hi, "
}

pub fn welcome(who: str) -> str {
    prefix() + who + "\\n"
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out(welcome("Sara"))?
}`,
        desc: { en: '`prefix` stays internal; `welcome` and `main` are `pub`.', fa: '`prefix` داخلی می‌مونه؛ `welcome` و `main` عمومی‌ان.' },
        expectedOutput: ['Hi, Sara'],
      },
    ],
    ref: [
      { syntax: 'pub fn f()', en: 'Public function.', fa: 'تابع عمومی.', example: 'pub fn main()' },
      { syntax: 'priv fn f()', en: 'Private helper function.', fa: 'تابع کمکی خصوصی.', example: 'priv fn helper()' },
    ],
    mistake: {
      title: { en: 'Omitting namespace or pub on main', fa: 'حذف pub از روی main' },
      wrong: 'fn main() needs { std.sys.Stdio } fails { std.sys.IoError } { ... }',
      right: 'pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } { ... }',
      en: 'Entry point `main` should always be marked `pub fn main()`.',
      fa: 'تابع شروع برنامه رو همیشه `pub fn main()` بنویس.',
    },
    walkthrough: [
      { line: 1, en: '`namespace greet` names this module.', fa: '`namespace greet` اسم این فایل رو تعیین می‌کنه.' },
      { line: 3, en: '`priv fn prefix` is hidden from outside callers.', fa: '`priv fn prefix` از بیرون قابل دیدن نیست.' },
      { line: 7, en: '`pub fn welcome` exposes the clean API.', fa: '`pub fn welcome` رابط عمومی تمیز رو در اختیار می‌ذاره.' },
    ],
    quiz: [
      {
        q: { en: 'Which keyword makes a helper function visible only inside its namespace?', fa: 'کدوم کلیدواژه یه تابع رو فقط داخل namespace خودش قابل دسترس می‌کنه؟' },
        options: [{ en: 'priv', fa: 'priv' }, { en: 'export', fa: 'export' }],
        correct: 0,
        why: { en: 'Blood pairs `pub` with `priv`.', fa: 'Blood از جفت `pub` و `priv` استفاده می‌کنه.' },
      },
    ],
    breakFix: {
      prompt: { en: 'Mark `main` as `pub`.', fa: '`main` رو با `pub` عمومی کن.' },
      broken: `namespace app

fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("ok\\n")?
}`,
      fixed: `namespace app

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("ok\\n")?
}`,
      code: 'visibility_warning',
      why: { en: 'Executable entry points are declared `pub fn main()`.', fa: 'نقطهٔ شروع برنامه باید `pub fn main()` باشه.' },
    },
    task: {
      prompt: { en: 'Add a `priv fn base() -> u64` returning `10` and print `base() + 5` from `pub fn main`.', fa: 'یه `priv fn base() -> u64` بساز که `10` برگردونه و توی `pub fn main` مقدار `base() + 5` رو چاپ کن.' },
      starter: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("0\\n")?
}`,
      solution: `namespace t

priv fn base() -> u64 {
    10
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out(std.text.show(base() + 5) + "\\n")?
}`,
      hints: [{ en: 'Define `priv fn base() -> u64 { 10 }` above `main`.', fa: 'بالای `main` بنویس `priv fn base() -> u64 { 10 }`.' }],
      expectedOutput: ['15'],
      requiredTokens: ['priv fn'],
      keyTakeaway: { en: 'Keep your public API small with `pub` and tuck helpers under `priv`.', fa: 'با `pub` فقط بخش ضروری رو بیرون بذار و کمکی‌ها رو با `priv` داخلی نگه دار.' },
    },
  }),

  makeBloodLesson({
    id: 'match-guards-or',
    num: 59,
    chapter: 8,
    title: { en: 'Match guards & | OR-patterns', fa: 'شرط در match و الگوهای |' },
    short: { en: 'Guards & |', fa: 'گارد و |' },
    summary: {
      en: 'Combine multiple cases on one arm with `|` and refine matches with `if` guards.',
      fa: 'چند حالت هم‌معنی رو با `|` توی یه خط جمع کن و الگوها رو با گارد `if` دقیق‌تر کن.',
    },
    concept: { en: 'Pattern OR & guards', fa: 'الگوهای ترکیبی و گارد' },
    minutes: 9,
    opening: [
      {
        en: 'When two enum variants or values share the exact same result, repeat-free `|` patterns keep `match` arms tight and readable.',
        fa: 'وقتی دو مقدار یا دو حالت مختلف دقیقاً یه خروجی دارن، استفاده از `|` باعث می‌شه `match` کوتاه و خوانا بمونه.',
      },
      {
        en: 'And when matching alone is not specific enough, attach a guard like `x if x > 10 => ...` to check an extra condition before choosing the arm.',
        fa: 'اگه خود الگو به اندازهٔ کافی دقیق نیست، با گارد مثل `x if x > 10 => ...` می‌تونی یه شرط اضافه هم بررسی کنی.',
      },
    ],
    subtopics: [
      {
        heading: { en: 'Grouping variants with |', fa: 'دسته‌بندی حالت‌ها با |' },
        body: [
          {
            en: 'For example, weekend days can be matched together with `.Sat | .Sun => "weekend"`.',
            fa: 'مثلاً روزهای تعطیل رو می‌شه توی یه خط با `.Sat | .Sun => "weekend"` گرفت.',
          },
        ],
        code: `namespace t

fn classify(code: u64) -> str {
    match code {
        1 | 2 => "low",
        3 | 4 => "mid",
        _ => "high",
    }
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out(classify(2) + "\\n")?
}`,
      },
    ],
    syntax: 'match x {\n    1 | 2 => "small",\n    n if n > 10 => "large",\n    _ => "medium",\n}',
    syntaxParts: [
      { token: 'a | b', en: 'Matches either pattern `a` or pattern `b`.', fa: 'اگه الگو یا `a` باشه یا `b` انتخاب می‌شه.' },
      { token: 'n if cond', en: 'Matches only when guard `cond` is true.', fa: 'فقط وقتی شرط `cond` درست باشه اجرا می‌شه.' },
    ],
    examples: [
      {
        title: { en: 'Grouping and guarding numeric codes', fa: 'دسته‌بندی و شرط روی کدهای عددی' },
        code: `namespace t

fn tier(n: u64) -> str {
    match n {
        0 => "none",
        1 | 2 | 3 => "basic",
        x if x >= 10 => "pro",
        _ => "plus",
    }
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out(tier(2) + "-" + tier(12) + "\\n")?
}`,
        desc: { en: '`2` hits the `|` arm and `12` hits the `if x >= 10` guard.', fa: '`2` می‌افته توی شاخهٔ `|` و `12` می‌افته توی گارد `if x >= 10`.' },
        expectedOutput: ['basic-pro'],
      },
    ],
    ref: [
      { syntax: 'a | b => expr', en: 'OR-pattern arm.', fa: 'شاخه با الگوی ترکیبی.', example: '1 | 2 => "pair"' },
      { syntax: 'x if x > 5 => expr', en: 'Guarded match arm.', fa: 'شاخه با شرط اضافه.', example: 'x if x > 5 => "big"' },
    ],
    mistake: {
      title: { en: 'Using || instead of | in a pattern', fa: 'استفاده از || به‌جای | توی الگو' },
      wrong: '1 || 2 => "small"',
      right: '1 | 2 => "small"',
      en: 'Patterns separate alternatives with a single pipe `|`, not logical OR `||`.',
      fa: 'توی الگوهای `match` فقط یه `|` می‌ذاریم، نه `||`.',
    },
    walkthrough: [
      { line: 5, en: '`0` matches the literal arm.', fa: '`0` با حالت اول جور درمیاد.' },
      { line: 6, en: '`1 | 2 | 3` shares one arm.', fa: '`1 | 2 | 3` یه شاخهٔ مشترک دارن.' },
      { line: 7, en: '`x if x >= 10` checks a range condition.', fa: '`x if x >= 10` یه شرط بازه‌ای رو چک می‌کنه.' },
    ],
    quiz: [
      {
        q: { en: 'Which symbol separates alternative patterns in a `match` arm?', fa: 'توی `match` کدوم علامت الگوهای جایگزین رو جدا می‌کنه؟' },
        options: [{ en: '| (single pipe)', fa: '| (یه خط عمودی)' }, { en: '|| (double pipe)', fa: '|| (دو خط عمودی)' }],
        correct: 0,
        why: { en: 'OR-patterns use a single `|`.', fa: 'الگوهای ترکیبی از یه `|` استفاده می‌کنن.' },
      },
    ],
    breakFix: {
      prompt: { en: 'Replace `||` with `|` in the `match` arm.', fa: '`||` رو توی `match` با `|` عوض کن.' },
      broken: `namespace t

fn tag(n: u64) -> str {
    match n {
        1 || 2 => "early",
        _ => "later",
    }
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out(tag(2) + "\\n")?
}`,
      fixed: `namespace t

fn tag(n: u64) -> str {
    match n {
        1 | 2 => "early",
        _ => "later",
    }
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out(tag(2) + "\\n")?
}`,
      code: 'syntax_error',
      why: { en: 'Match OR-patterns always use a single `|`.', fa: 'الگوی `match` فقط از یه `|` استفاده می‌کنه.' },
    },
    task: {
      prompt: { en: 'Update `kind(n)` so `6 | 7` prints `"weekend"` and `kind(6)` prints `"weekend"`.', fa: 'تابع `kind(n)` رو طوری بنویس که برای `6 | 7` عبارت `"weekend"` چاپ بشه.' },
      starter: `namespace t

fn kind(n: u64) -> str {
    match n {
        _ => "weekday",
    }
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out(kind(6) + "\\n")?
}`,
      solution: `namespace t

fn kind(n: u64) -> str {
    match n {
        6 | 7 => "weekend",
        _ => "weekday",
    }
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out(kind(6) + "\\n")?
}`,
      hints: [{ en: 'Add `6 | 7 => "weekend",` before `_ => "weekday",`.', fa: 'قبل از `_ => "weekday",` خط `6 | 7 => "weekend",` رو اضافه کن.' }],
      expectedOutput: ['weekend'],
      requiredTokens: ['|'],
      keyTakeaway: { en: 'Use `|` for shared arms and `if` guards for range checks.', fa: 'برای شاخه‌های مشترک از `|` و برای شرط‌های بازه‌ای از گارد `if` استفاده کن.' },
    },
  }),

  makeBloodLesson({
    id: 'dbg-workflow',
    num: 60,
    chapter: 8,
    title: { en: 'Debugging inline with dbg(expr)', fa: 'دیباگ سریع با dbg(expr)' },
    short: { en: 'dbg(expr)', fa: 'dbg(expr)' },
    summary: {
      en: 'Wrap any expression in `dbg(...)` to print its value to stderr and still return the exact same value.',
      fa: 'هر عبارتی رو بذار داخل `dbg(...)` تا مقدارش روی stderr چاپ بشه و همون مقدار دست‌نخورده برگرده.',
    },
    concept: { en: 'dbg() pass-through tracing', fa: 'ردیابی مقدار با dbg()' },
    minutes: 7,
    opening: [
      {
        en: 'When a calculation produces the wrong number, you do not need to rewrite the expression into extra temporary variables just to inspect it.',
        fa: 'وقتی یه محاسبه عدد اشتباهی برمی‌گردونه، لازم نیست کل خط رو خراب کنی و کلی متغیر اضافه بسازی تا فقط مقدار وسطش رو ببینی.',
      },
      {
        en: 'In Blood, `dbg(expr)` prints the value to stderr and hands the value right back to the surrounding expression—so you can wrap and unwrap it cleanly.',
        fa: 'توی Blood دستور `dbg(expr)` مقدار عبارت رو روی stderr چاپ می‌کنه و همون مقدار رو دوباره برمی‌گردونه—پس خیلی تمیز می‌تونی بذاریش و بعداً برداریش.',
      },
    ],
    subtopics: [
      {
        heading: { en: 'Inspecting mid-expression values', fa: 'دیدن مقدار وسط محاسبه' },
        body: [
          {
            en: '`dbg` writes to stderr, keeping normal stdout output clean.',
            fa: '`dbg` روی stderr می‌نویسه و خروجی اصلی (stdout) رو تمیز نگه می‌داره.',
          },
        ],
        code: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let base = dbg(4 + 6)
    let total = base * 2
    std.sys.Stdio.write_out(std.text.show(total) + "\\n")?
}`,
      },
    ],
    syntax: 'let x = dbg(a + b)',
    syntaxParts: [{ token: 'dbg(expr)', en: 'Logs `expr` to stderr and returns its value.', fa: 'مقدار عبارت رو روی stderr چاپ می‌کنه و همونو برمی‌گردونه.' }],
    examples: [
      {
        title: { en: 'Tracing a step without changing the result', fa: 'ردیابی یه مرحله بدون تغییر نتیجه' },
        code: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let subtotal = dbg(3 * 5)
    let final_sum = subtotal + 5
    std.sys.Stdio.write_out(std.text.show(final_sum) + "\\n")?
}`,
        desc: { en: 'Stdout still prints `20`, while stderr shows the `dbg` trace (`15`).', fa: 'خروجی اصلی `20` می‌مونه و خطای دیباگ (`15`) توی stderr دیده می‌شه.' },
        expectedOutput: ['20'],
      },
    ],
    ref: [{ syntax: 'dbg(expr)', en: 'Prints to stderr and evaluates to `expr`.', fa: 'چاپ در stderr و برگردوندن همان مقدار.', example: 'let n = dbg(x * 2)' }],
    mistake: {
      title: { en: 'Leaving debug prints inside production output', fa: 'قاطی کردن پیام دیباگ با خروجی اصلی' },
      wrong: 'std.sys.Stdio.write_out("DEBUG\\n")?',
      right: 'let value = dbg(expr)',
      en: 'Use `dbg(...)` while diagnosing so you never pollute stdout, then remove it once fixed.',
      fa: 'موقع خطایابی از `dbg(...)` استفاده کن تا stdout کثیف نشه، و بعد از رفع باگ برش دار.',
    },
    walkthrough: [
      { line: 4, en: '`dbg(3 * 5)` logs `15` to stderr and binds `15` to `subtotal`.', fa: '`dbg(3 * 5)` مقدار `15` رو روی stderr چاپ می‌کنه و توی `subtotal` می‌ذاره.' },
      { line: 6, en: 'Final stdout output is untouched: `20`.', fa: 'خروجی اصلی دست‌نخورده می‌مونه: `20`.' },
    ],
    quiz: [
      {
        q: { en: 'Where does `dbg(expr)` write its output?', fa: '`dbg(expr)` خروجیش رو کجا می‌نویسه؟' },
        options: [{ en: 'stderr, while returning the value', fa: 'stderr و همزمان مقدار رو برمی‌گردونه' }, { en: 'Deletes the value and returns ()', fa: 'مقدار رو پاک می‌کنه و () برمی‌گردونه' }],
        correct: 0,
        why: { en: '`dbg` is a pass-through expression that logs to stderr.', fa: '`dbg` یه عبارت عبوریه که روی stderr لاگ می‌ندازه.' },
      },
    ],
    breakFix: {
      prompt: { en: 'Wrap `7 + 8` inside `dbg(...)` so the value is still stored in `sum`.', fa: '`7 + 8` رو بذار داخل `dbg(...)` تا مقدارش همزمان توی `sum` ذخیره بشه.' },
      broken: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let sum = 7 + 8
    std.sys.Stdio.write_out(std.text.show(sum) + "\\n")?
}`,
      fixed: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let sum = dbg(7 + 8)
    std.sys.Stdio.write_out(std.text.show(sum) + "\\n")?
}`,
      code: 'debug_tip',
      why: { en: '`dbg(expr)` returns the exact result of `expr`.', fa: '`dbg(expr)` دقیقاً نتیجهٔ خود `expr` رو برمی‌گردونه.' },
    },
    task: {
      prompt: { en: 'Use `dbg(...)` around `10 + 2` and print the final value `12`.', fa: 'دور `10 + 2` رو با `dbg(...)` ببند و نتیجه یعنی `12` رو چاپ کن.' },
      starter: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let total = 10 + 2
    std.sys.Stdio.write_out(std.text.show(total) + "\\n")?
}`,
      solution: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let total = dbg(10 + 2)
    std.sys.Stdio.write_out(std.text.show(total) + "\\n")?
}`,
      hints: [{ en: 'Write `let total = dbg(10 + 2)`.', fa: 'بنویس `let total = dbg(10 + 2)`.' }],
      expectedOutput: ['12'],
      requiredTokens: ['dbg('],
      keyTakeaway: { en: '`dbg(expr)` inspects any sub-expression without breaking the flow.', fa: '`dbg(expr)` وسط هر عبارتی مقدار رو نشون می‌ده بدون اینکه جریان کد رو به هم بزنه.' },
    },
  }),

  makeBloodLesson({
    id: 'cli-args-env',
    num: 61,
    chapter: 8,
    simulatorRunnable: false,
    cliCommand: 'blood run',
    title: { en: 'Real Blood: CLI args & env', fa: 'Blood واقعی: آرگومان‌های CLI و متغیر محیطی' },
    short: { en: 'CLI & env', fa: 'CLI و env' },
    summary: {
      en: 'Read command-line arguments and environment variables using real `std.sys` capabilities—never invented `std.env.MemEnv`.',
      fa: 'آرگومان‌های خط فرمان و متغیرهای محیطی رو با قابلیت‌های واقعی `std.sys` بخون—نه اسم‌های خیالی مثل `std.env.MemEnv`.',
    },
    concept: { en: 'Command-line inputs & env', fa: 'ورودی خط فرمان و env' },
    minutes: 9,
    opening: [
      {
        en: 'Real CLI tools read arguments and configuration from the environment via `std.sys` capabilities. Check exact `v0.0.30` signatures with `blood map --sig \'std.sys.*\'`.',
        fa: 'ابزارهای واقعی خط فرمان، آرگومان‌ها و تنظیمات محیطی رو از طریق قابلیت‌های `std.sys` می‌خونن. امضاهای دقیق `v0.0.30` رو همیشه با `blood map --sig \'std.sys.*\'` ببین.',
      },
    ],
    subtopics: [
      {
        heading: { en: 'Discovering real std.sys CLI APIs', fa: 'پیدا کردن APIهای واقعی CLI' },
        body: [
          {
            en: 'Do not copy outdated `std.env.get` or `std.env.MemEnv` snippets from older blogs—always check your installed `v0.0.30` toolchain.',
            fa: 'تکه‌کدهای قدیمی `std.env.get` یا `std.env.MemEnv` رو کپی نکن؛ همیشه خروجی واقعی نسخهٔ `v0.0.30` رو مرجع قرار بده.',
          },
        ],
        code: `// Run locally:
//   blood map --sig 'std.sys.Args*'
//   blood map --sig 'std.sys.Env*'`,
      },
    ],
    syntax: 'blood map --sig \'std.sys.*\'',
    syntaxParts: [{ token: 'std.sys.*', en: 'Real system capability namespace.', fa: 'فضای‌نام واقعی قابلیت‌های سیستم.' }],
    examples: [
      {
        title: { en: 'Inspecting real CLI & Env APIs', fa: 'بررسی APIهای واقعی CLI و Env' },
        realOnly: true,
        cliCommand: 'blood map --sig \'std.sys.*\'',
        code: `// Real Blood v0.0.30 only (CLI: blood run)
// Check exact signatures on your machine with:
//   blood map --sig 'std.sys.*'`,
        desc: { en: 'Process args and environment variables require the real Blood runtime.', fa: 'آرگومان‌های خط فرمان و متغیرهای محیطی به زمان اجرای واقعی Blood نیاز دارن.' },
      },
    ],
    ref: [{ syntax: 'blood map --sig \'std.sys.*\'', en: 'Lists real system capability signatures.', fa: 'امضاهای واقعی قابلیت‌های سیستم رو نشون می‌ده.', example: 'blood map --sig \'std.sys.*\'' }],
    mistake: {
      title: { en: 'Using invented std.env.MemEnv / EnvError', fa: 'استفاده از std.env.MemEnv یا EnvError خیالی' },
      wrong: 'provide { std.env.MemEnv } { ... }',
      right: '// Check real provider via: blood map --sig \'std.sys.*\'',
      en: '`std.env.MemEnv`, `std.env.get`, and `EnvError` are not real `v0.0.30` APIs.',
      fa: 'نام‌های `std.env.MemEnv`، `std.env.get` و `EnvError` توی `v0.0.30` واقعی نیستن.',
    },
    walkthrough: [{ line: 2, en: '`blood map` is the source of truth for exact stdlib signatures.', fa: '`blood map` مرجع اصلی برای امضای دقیق کتابخانه استاندارده.' }],
    quiz: [
      {
        q: { en: 'Which command lists real `std.sys` signatures for your installed Blood version?', fa: 'کدوم دستور امضاهای واقعی `std.sys` رو نشون می‌ده؟' },
        options: [{ en: "blood map --sig 'std.sys.*'", fa: "blood map --sig 'std.sys.*'" }, { en: 'blood guess-api', fa: 'blood guess-api' }],
        correct: 0,
        why: { en: '`blood map --sig` prints verified signatures from the installed compiler.', fa: '`blood map --sig` امضاهای واقعی خود کامپایلر نصب‌شده رو چاپ می‌کنه.' },
      },
    ],
    breakFix: {
      prompt: { en: 'Replace the invented API call with a `blood map` lookup comment.', fa: 'فراخوانی نامعتبر رو با یادداشت دستور `blood map` عوض کن.' },
      broken: 'std.env.get("HOME")',
      fixed: "blood map --sig 'std.sys.*'",
      code: 'legacy_api',
      why: { en: 'Avoid invented `std.env.get`; check `std.sys.*` signatures locally.', fa: 'از `std.env.get` خیالی استفاده نکن؛ امضاهای واقعی `std.sys.*` رو ببین.' },
    },
    task: {
      prompt: { en: 'Run `blood map --sig \'std.sys.*\'` locally and inspect the argument/env providers.', fa: 'روی سیستم خودت `blood map --sig \'std.sys.*\'` رو بزن و سرویس‌های آرگومان و env رو ببین.' },
      starter: '// Real Blood only — run locally: blood run',
      solution: "// blood map --sig 'std.sys.*'",
      hints: [{ en: 'Keep `std.sys` as the namespace for host capabilities.', fa: 'قابلیت‌های سیستم‌عامل توی `std.sys` قرار دارن.' }],
      keyTakeaway: { en: 'Confirm host APIs directly from `v0.0.30` rather than relying on stale snippets.', fa: 'APIهای سیستم رو مستقیم از `v0.0.30` چک کن نه از مثال‌های قدیمی.' },
    },
  }),

  makeBloodLesson({
    id: 'http-testserver',
    num: 62,
    chapter: 8,
    simulatorRunnable: false,
    cliCommand: 'blood test',
    title: { en: 'Real Blood: pkg/http & TestServer', fa: 'Blood واقعی: pkg/http و TestServer' },
    short: { en: 'pkg/http', fa: 'pkg/http' },
    summary: {
      en: 'Build and test HTTP endpoints locally with `pkg/http` and `TestServer`—no invented `std.http.get` or `http.Call.Loopback`.',
      fa: 'سرویس‌های HTTP رو با `pkg/http` و `TestServer` بساز و تست کن—بدون نام‌های خیالی مثل `std.http.get` یا `http.Call.Loopback`.',
    },
    concept: { en: 'HTTP package & TestServer', fa: 'پکیج HTTP و TestServer' },
    minutes: 10,
    opening: [
      {
        en: 'Networking in real Blood lives in `pkg/http`, not in `std.http.get`. For tests, spin up an in-process `TestServer` instead of calling external URLs.',
        fa: 'کدهای شبکه توی Blood واقعی داخل `pkg/http` هستن، نه `std.http.get`. برای تست هم به‌جای زدن به آدرس بیرونی از `TestServer` استفاده می‌کنی.',
      },
    ],
    subtopics: [
      {
        heading: { en: 'Checking pkg/http locally', fa: 'بررسی pkg/http در سیستم' },
        body: [
          {
            en: 'Because HTTP sockets and `TestServer` are not simulated in the browser, run `pkg/http` examples and tests with the real `blood test` CLI.',
            fa: 'چون سوکت‌های HTTP و `TestServer` توی مرورگر شبیه‌سازی نمی‌شن، نمونه‌های `pkg/http` رو با `blood test` واقعی اجرا کن.',
          },
        ],
        code: `// Real Blood v0.0.30 (package: pkg/http)
// Use TestServer inside blood test instead of hitting live internet URLs.
// Avoid fake names: std.http.get, http.Call.Loopback, HttpError`,
      },
    ],
    syntax: 'pkg/http · TestServer',
    syntaxParts: [{ token: 'pkg/http', en: 'Real Blood HTTP package.', fa: 'پکیج واقعی HTTP در Blood.' }],
    examples: [
      {
        title: { en: 'Real HTTP testing approach', fa: 'روش واقعی تست HTTP' },
        realOnly: true,
        cliCommand: 'blood test',
        code: `// Real Blood v0.0.30 only (CLI: blood test)
// Inspect pkg/http docs in github.com/anomalyco/blood for exact route/client signatures.`,
        desc: { en: 'HTTP requests and `TestServer` require the real Blood toolchain and `pkg/http`.', fa: 'درخواست‌های HTTP و `TestServer` نیاز به ابزار واقعی Blood و `pkg/http` دارن.' },
      },
    ],
    ref: [{ syntax: 'pkg/http', en: 'Official HTTP package with `TestServer`.', fa: 'پکیج رسمی HTTP همراه با `TestServer`.', example: 'pkg/http TestServer' }],
    mistake: {
      title: { en: 'Using fake HttpError or std.http.get', fa: 'نوشتن HttpError یا std.http.get خیالی' },
      wrong: 'fn fetch() fails { HttpError } { std.http.get("...") }',
      right: '// Use pkg/http + TestServer in real Blood v0.0.30',
      en: 'Check `pkg/http` for exact error types and `TestServer` helpers.',
      fa: 'برای نوع خطای دقیق و ابزارهای `TestServer` مستندات `pkg/http` رو ببین.',
    },
    walkthrough: [{ line: 2, en: '`TestServer` lets HTTP tests run locally without external network flakes.', fa: '`TestServer` می‌ذاره تست HTTP بدون وابستگی به اینترنت واقعی اجرا بشه.' }],
    quiz: [
      {
        q: { en: 'Where do real Blood HTTP APIs and `TestServer` live?', fa: 'APIهای واقعی HTTP و `TestServer` کجا قرار دارن؟' },
        options: [{ en: 'pkg/http', fa: 'pkg/http' }, { en: 'http.Call.Loopback', fa: 'http.Call.Loopback' }],
        correct: 0,
        why: { en: '`http.Call.Loopback` was invented; real Blood uses `pkg/http`.', fa: '`http.Call.Loopback` واقعی نیست؛ Blood واقعی `pkg/http` داره.' },
      },
    ],
    breakFix: {
      prompt: { en: 'Replace the fake provider with `pkg/http TestServer`.', fa: 'اسم جعلی رو با `pkg/http TestServer` عوض کن.' },
      broken: 'http.Call.Loopback',
      fixed: 'pkg/http TestServer',
      code: 'legacy_api',
      why: { en: 'Use `pkg/http` with `TestServer`.', fa: 'از `pkg/http` و `TestServer` استفاده کن.' },
    },
    task: {
      prompt: { en: 'Open `pkg/http` in the official Blood repository and run its tests with `blood test`.', fa: 'پکیج `pkg/http` رو توی مخزن رسمی Blood ببین و تست‌هاش رو با `blood test` اجرا کن.' },
      starter: '// Real Blood only — run locally: blood test',
      solution: '// pkg/http TestServer',
      hints: [{ en: 'Avoid `HttpError`, `std.http.get`, and `http.Call.Loopback`.', fa: 'از `HttpError` و `std.http.get` و `http.Call.Loopback` استفاده نکن.' }],
      keyTakeaway: { en: 'Use `pkg/http` and `TestServer` for realistic, fast HTTP tests.', fa: 'برای تست سریع و واقعی HTTP از `pkg/http` و `TestServer` استفاده کن.' },
    },
  }),

  makeBloodLesson({
    id: 'json-serialization',
    num: 63,
    chapter: 8,
    simulatorRunnable: false,
    cliCommand: 'blood test',
    title: { en: 'Real Blood: @derive(Json) & serialization', fa: 'Blood واقعی: @derive(Json) و تبدیل داده' },
    short: { en: 'JSON', fa: 'JSON' },
    summary: {
      en: 'Derive JSON encoding/decoding on structs and enums using `@derive(Json)` and handle malformed inputs safely.',
      fa: 'تبدیل struct و enum به JSON و برعکس رو با `@derive(Json)` بساز و ورودی‌های خراب رو با خطاهای واقعی مثل `Malformed` مدیریت کن.',
    },
    concept: { en: '@derive(Json) & Malformed', fa: '@derive(Json) و Malformed' },
    minutes: 9,
    opening: [
      {
        en: 'Instead of hand-writing string concatenation for JSON, real Blood supports `@derive(Json)` on your data types.',
        fa: 'به‌جای ساختن دستی رشتهٔ JSON، توی Blood واقعی می‌تونی `@derive(Json)` رو روی نوع داده‌هات بذاری.',
      },
      {
        en: 'When parsing invalid JSON text, report failures with real error types like `Malformed` rather than invented `ParseError`.',
        fa: 'موقع پارس کردن JSON خراب، به‌جای نوع خطای خیالی `ParseError` از خطای واقعی مثل `Malformed` استفاده کن.',
      },
    ],
    subtopics: [
      {
        heading: { en: 'Deriving Json on a struct', fa: 'اضافه کردن Json روی struct' },
        body: [
          {
            en: 'Combine `@derive(Copy, Eq, Show, Json)` as needed for clean models.',
            fa: 'بسته به نیاز می‌تونی `@derive(Copy, Eq, Show, Json)` رو کنار هم روی مدل‌هات بذاری.',
          },
        ],
        code: `// Real Blood v0.0.30 (CLI: blood check / blood test)
namespace api

@derive(Eq, Show, Json)
struct User {
    id: u64,
    name: str,
}`,
      },
    ],
    syntax: '@derive(Eq, Show, Json)\nstruct Item { id: u64, title: str }',
    syntaxParts: [{ token: '@derive(Json)', en: 'Generates JSON serialization support.', fa: 'پشتیبانی تبدیل به JSON و برعکس رو می‌سازه.' }],
    examples: [
      {
        title: { en: 'JSON-enabled data model', fa: 'مدل داده با پشتیبانی JSON' },
        realOnly: true,
        cliCommand: 'blood test',
        code: `// Real Blood v0.0.30 only (CLI: blood test)
namespace api

@derive(Eq, Show, Json)
struct Note {
    id: u64,
    body: str,
}`,
        desc: { en: '`@derive(...)` code generation runs in the real Blood compiler.', fa: 'تولید کد با `@derive(...)` فقط توی کامپایلر واقعی Blood انجام می‌شه.' },
      },
    ],
    ref: [{ syntax: '@derive(Json)', en: 'Auto-derives JSON encode/decode.', fa: 'تولید خودکار کدهای JSON.', example: '@derive(Json)' }],
    mistake: {
      title: { en: 'Declaring invented ParseError on JSON failures', fa: 'استفاده از خطای خیالی ParseError' },
      wrong: 'fn decode(s: str) -> Note fails { ParseError } { ... }',
      right: 'fn decode(s: str) -> Note fails { Malformed } { ... }',
      en: 'Use `Malformed` for invalid input formats, not `ParseError`.',
      fa: 'برای ورودی نامعتبر از `Malformed` استفاده کن، نه `ParseError`.',
    },
    walkthrough: [{ line: 4, en: '`@derive(Eq, Show, Json)` attaches three behaviors to `Note`.', fa: '`@derive(Eq, Show, Json)` سه قابلیت رو خودکار به `Note` اضافه می‌کنه.' }],
    quiz: [
      {
        q: { en: 'Which real attribute derives JSON support for a struct?', fa: 'کدوم صفت واقعی پشتیبانی JSON رو به یه struct اضافه می‌کنه؟' },
        options: [{ en: '@derive(Json)', fa: '@derive(Json)' }, { en: '#[json_magic]', fa: '#[json_magic]' }],
        correct: 0,
        why: { en: 'Blood uses `@derive(...)` attributes.', fa: 'Blood از صفت‌های `@derive(...)` استفاده می‌کنه.' },
      },
    ],
    breakFix: {
      prompt: { en: 'Replace `ParseError` with `Malformed`.', fa: '`ParseError` رو با `Malformed` عوض کن.' },
      broken: 'fails { ParseError }',
      fixed: 'fails { Malformed }',
      code: 'legacy_error_type',
      why: { en: '`ParseError` does not exist; use `Malformed`.', fa: '`ParseError` وجود نداره؛ `Malformed` درسته.' },
    },
    task: {
      prompt: { en: 'In a local Blood project, derive `@derive(Eq, Show, Json)` on a struct and check it with `blood check`.', fa: 'توی یه پروژه واقعی Blood، روی یه struct صفت `@derive(Eq, Show, Json)` بذار و با `blood check` تستش کن.' },
      starter: '// Real Blood only — run locally: blood test',
      solution: '@derive(Eq, Show, Json)\nstruct Item { id: u64, title: str }',
      hints: [{ en: 'Use `@derive(Json)` above `struct`.', fa: 'بالای `struct` بنویس `@derive(Json)`.' }],
      keyTakeaway: { en: 'Derive standard traits once instead of repeating boilerplate.', fa: 'به‌جای کد تکراری، رفتارهای استاندارد رو با `@derive` بگیر.' },
    },
  }),
];
