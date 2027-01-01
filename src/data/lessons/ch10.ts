import { makeBloodLesson, type FullBloodLesson } from './types';

export const CH10_LESSONS: FullBloodLesson[] = [
  makeBloodLesson({
    id: 'capstone-scoreboard',
    num: 71,
    chapter: 10,
    title: { en: 'Capstone 1: Player Scoreboard', fa: 'پروژه ۱: جدول امتیاز بازیکن‌ها' },
    short: { en: 'Scoreboard', fa: 'جدول امتیاز' },
    summary: {
      en: 'Combine structs, methods, `Vec<u64>`, loops, and formatting to compute total and best scores.',
      fa: 'ترکیب struct، متد، `Vec<u64>`، حلقه و قالب‌بندی متن برای محاسبهٔ مجموع و بهترین امتیاز.',
    },
    concept: { en: 'Structs + Vec + loop', fa: 'ترکیب struct و Vec' },
    minutes: 14,
    opening: [
      {
        en: 'This first capstone brings together Chapters 2–5: store round scores in a `Vec<u64>`, keep player state in a `struct`, calculate stats cleanly, and print a readable summary.',
        fa: 'این پروژهٔ اول فصل‌های ۲ تا ۵ رو یکجا جمع می‌کنه: امتیازها رو توی `Vec<u64>` نگه دار، اطلاعات بازیکن رو توی یه `struct` بذار، آمار رو حساب کن و خلاصهٔ خوانا چاپ کن.',
      },
    ],
    subtopics: [
      {
        heading: { en: 'Design', fa: 'طراحی' },
        body: [
          {
            en: 'A pure helper computes the sum; `main` prints one clean summary line.',
            fa: 'یه تابع کمکی خالص جمع امتیازها رو حساب می‌کنه و `main` نتیجه رو تمیز چاپ می‌کنه.',
          },
        ],
        code: `namespace scoreboard

struct Player {
    name: str,
    bonus: u64,
}

fn sum_scores(scores: Vec<u64>) -> u64 {
    let total = 0
    for s in scores {
        total = total + s
    }
    total
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let p = Player { name: "Ava", bonus: 5 }
    let rounds = Vec.new<u64>()
    rounds.push(10)
    rounds.push(20)
    let final_score = sum_scores(rounds) + p.bonus
    std.sys.Stdio.write_out(p.name + ":" + std.text.show(final_score) + "\\n")?
}`,
      },
    ],
    syntax: 'let rounds = Vec.new<u64>()\nrounds.push(10)',
    syntaxParts: [
      { token: 'struct Player', en: 'Groups player name and bonus.', fa: 'اسم و امتیاز اضافه بازیکن رو کنار هم نگه می‌داره.' },
      { token: 'Vec.new<u64>()', en: 'Creates a growable list of scores.', fa: 'یه لیست قابل رشد برای امتیازها می‌سازه.' },
    ],
    examples: [
      {
        title: { en: 'Working scoreboard summary', fa: 'خلاصهٔ کامل جدول امتیاز' },
        code: `namespace scoreboard

struct Player {
    name: str,
    bonus: u64,
}

fn sum_scores(scores: Vec<u64>) -> u64 {
    let total = 0
    for s in scores {
        total = total + s
    }
    total
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let p = Player { name: "Ava", bonus: 5 }
    let rounds = Vec.new<u64>()
    rounds.push(10)
    rounds.push(20)
    rounds.push(15)
    let total = sum_scores(rounds) + p.bonus
    std.sys.Stdio.write_out(p.name + "=" + std.text.show(total) + "\\n")?
}`,
        desc: { en: 'Rounds `10 + 20 + 15` plus bonus `5` prints `Ava=50`.', fa: 'جمع `10 + 20 + 15` به علاوهٔ `5` خروجی `Ava=50` می‌ده.' },
        expectedOutput: ['Ava=50'],
      },
    ],
    ref: [
      { syntax: 'for s in scores { ... }', en: 'Iterates through every score in the Vec.', fa: 'روی همهٔ امتیازهای Vec حرکت می‌کنه.', example: 'for s in scores { total = total + s }' },
    ],
    mistake: {
      title: { en: 'Using let mut inside the loop accumulator', fa: 'نوشتن let mut برای جمع‌کننده' },
      wrong: 'let mut total = 0',
      right: 'let total = 0',
      en: 'In real Blood, `let` bindings are already mutable—do not write `let mut`.',
      fa: 'توی Blood واقعی `let` خودش قابل تغییره—هیچ‌وقت `let mut` ننویس.',
    },
    walkthrough: [
      { line: 8, en: '`sum_scores` takes the `Vec<u64>` and sums each entry.', fa: '`sum_scores` لیست امتیازها رو جمع می‌زنه.' },
      { line: 22, en: 'Adds `p.bonus` and prints the formatted line.', fa: '`p.bonus` رو اضافه می‌کنه و خط نهایی رو چاپ می‌کنه.' },
    ],
    quiz: [
      {
        q: { en: 'How do you declare a mutable accumulator `total` in real Blood?', fa: 'توی Blood واقعی متغیر `total` که قراره جمع بشه رو چطور تعریف می‌کنیم؟' },
        options: [{ en: 'let total = 0', fa: 'let total = 0' }, { en: 'let mut total = 0', fa: 'let mut total = 0' }],
        correct: 0,
        why: { en: '`let` is already mutable in Blood.', fa: 'توی Blood متغیر `let` از اول قابل تغییره.' },
      },
    ],
    breakFix: {
      prompt: { en: 'Remove `mut` from `let mut total = 0`.', fa: '`mut` رو از `let mut total = 0` بردار.' },
      broken: `namespace scoreboard

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let mut total = 0
    total = total + 10
    std.sys.Stdio.write_out(std.text.show(total) + "\\n")?
}`,
      fixed: `namespace scoreboard

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let total = 0
    total = total + 10
    std.sys.Stdio.write_out(std.text.show(total) + "\\n")?
}`,
      code: 'legacy_let_mut',
      why: { en: 'Blood forbids `let mut`; plain `let` is mutable.', fa: 'Blood دستور `let mut` نداره؛ همون `let` قابل تغییره.' },
    },
    task: {
      prompt: { en: 'Add a third round score of `30` so the final printed total is `60`.', fa: 'یه امتیاز سوم `30` اضافه کن تا خروجی نهایی بشه `60`.' },
      starter: `namespace scoreboard

fn sum_scores(scores: Vec<u64>) -> u64 {
    let total = 0
    for s in scores {
        total = total + s
    }
    total
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let rounds = Vec.new<u64>()
    rounds.push(10)
    rounds.push(20)
    std.sys.Stdio.write_out(std.text.show(sum_scores(rounds)) + "\\n")?
}`,
      solution: `namespace scoreboard

fn sum_scores(scores: Vec<u64>) -> u64 {
    let total = 0
    for s in scores {
        total = total + s
    }
    total
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let rounds = Vec.new<u64>()
    rounds.push(10)
    rounds.push(20)
    rounds.push(30)
    std.sys.Stdio.write_out(std.text.show(sum_scores(rounds)) + "\\n")?
}`,
      hints: [{ en: 'Call `rounds.push(30)` before `sum_scores(rounds)`.', fa: 'قبل از `sum_scores(rounds)` بنویس `rounds.push(30)`.' }],
      expectedOutput: ['60'],
      requiredTokens: ['Vec.new<u64>'],
      keyTakeaway: { en: 'Combine small structs, pure loops, and `Vec<T>` for clean data programs.', fa: 'ترکیب struct کوچک، حلقه خالص و `Vec<T>` برنامه‌های تمیز و خوانا می‌سازه.' },
    },
  }),

  makeBloodLesson({
    id: 'capstone-expense-log',
    num: 72,
    chapter: 10,
    title: { en: 'Capstone 2: Expense Guard & Totals', fa: 'پروژه ۲: ثبت و کنترل هزینه' },
    short: { en: 'Expense log', fa: 'ثبت هزینه' },
    summary: {
      en: 'Validate expenses with typed `fails { OverLimit }`, fall back safely with `??`, and print a clean report.',
      fa: 'هزینه‌ها رو با خطای تایپ‌شده `fails { OverLimit }` اعتبارسنجی کن، با `??` جایگزین امن بذار و گزارش تمیز چاپ کن.',
    },
    concept: { en: 'Errors + enums + validation', fa: 'اعتبارسنجی و مدیریت خطا' },
    minutes: 14,
    opening: [
      {
        en: 'Real money logic rejects invalid entries explicitly. Here you combine a typed failure struct, a validator function, and `??` fallback handling.',
        fa: 'توی برنامه‌های مالی واقعی، ورودی نامعتبر باید صریح رد بشه. این‌جا خطای تایپ‌شده، تابع اعتبارسنجی و `??` رو با هم ترکیب می‌کنیم.',
      },
    ],
    subtopics: [
      {
        heading: { en: 'Rejecting over-budget items cleanly', fa: 'رد کردن هزینه‌های بالای سقف' },
        body: [
          {
            en: 'Return the validated amount or `fail OverLimit { amount }` so callers decide how to recover.',
            fa: 'اگه مبلغ مجازه همونو برگردون وگرنه `fail OverLimit { amount }` صادر کن تا صدا‌زننده تصمیم بگیره چطور برخورد کنه.',
          },
        ],
        code: `namespace ledger

struct OverLimit { amount: u64 }

fn approve(amount: u64, limit: u64) -> u64 fails { OverLimit } {
    if amount > limit { fail OverLimit { amount } } else { amount }
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let a = approve(40, 100) ?? 0
    let b = approve(250, 100) ?? 0
    let accepted = a + b
    std.sys.Stdio.write_out("accepted=" + std.text.show(accepted) + "\\n")?
}`,
      },
    ],
    syntax: 'fn approve(amount: u64, limit: u64) -> u64 fails { OverLimit } { ... }',
    syntaxParts: [
      { token: 'fails { OverLimit }', en: 'Explicit budget violation error.', fa: 'خطای صریح رد شدن از سقف بودجه.' },
      { token: '?? 0', en: 'Counts rejected items as 0.', fa: 'آیتم‌های ردشده رو صفر حساب می‌کنه.' },
    ],
    examples: [
      {
        title: { en: 'Budget approval pass', fa: 'فیلتر کردن هزینه‌های مجاز' },
        code: `namespace ledger

struct OverLimit { amount: u64 }

fn approve(amount: u64, limit: u64) -> u64 fails { OverLimit } {
    if amount > limit { fail OverLimit { amount } } else { amount }
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let total = 0
    total = total + (approve(35, 100) ?? 0)
    total = total + (approve(150, 100) ?? 0)
    total = total + (approve(25, 100) ?? 0)
    std.sys.Stdio.write_out("total=" + std.text.show(total) + "\\n")?
}`,
        desc: { en: '`150` exceeds `100` and becomes `0`, so total is `35 + 25 = 60`.', fa: 'عدد `150` از سقف `100` بیشتره و صفر می‌شه؛ پس جمع می‌شه `60`.' },
        expectedOutput: ['total=60'],
      },
    ],
    ref: [
      { syntax: 'fail OverLimit { amount }', en: 'Raises the typed budget failure.', fa: 'صدور خطای تایپ‌شده سقف بودجه.', example: 'fail OverLimit { amount }' },
    ],
    mistake: {
      title: { en: 'Returning magic -1 for invalid expenses', fa: 'برگردوندن عدد جادویی مثل -1 برای خطا' },
      wrong: 'if amount > limit { -1 } else { amount }',
      right: 'if amount > limit { fail OverLimit { amount } } else { amount }',
      en: 'Typed errors prevent callers from accidentally adding a `-1` sentinel into a real total.',
      fa: 'خطای تایپ‌شده جلوی اینکه یه مقدار جادویی مثل `-1` یواشکی وارد جمع نهایی بشه رو می‌گیره.',
    },
    walkthrough: [
      { line: 5, en: '`approve` validates against `limit` and declares `fails { OverLimit }`.', fa: '`approve` مبلغ رو نسبت به `limit` بررسی می‌کنه.' },
      { line: 12, en: 'Out-of-budget `150` triggers `OverLimit` and falls back to `0`.', fa: 'مبلغ `150` خطای `OverLimit` می‌ده و با `?? 0` صفر می‌شه.' },
    ],
    quiz: [
      {
        q: { en: 'Why use `fails { OverLimit }` instead of returning `0` silently from `approve`?', fa: 'چرا توی `approve` به‌جای برگردوندن بی‌صدای `0` از `fails { OverLimit }` استفاده می‌کنیم؟' },
        options: [
          { en: 'Callers can tell valid zero apart from rejected expenses', fa: 'صدا‌زننده می‌تونه صفر واقعی رو از هزینهٔ ردشده تشخیص بده' },
          { en: 'Because `0` is not a valid `u64`', fa: 'چون `0` عدد `u64` معتبر نیست' },
        ],
        correct: 0,
        why: { en: 'Explicit errors preserve meaning and let each caller choose its policy.', fa: 'خطای صریح معنی واقعی رو حفظ می‌کنه و انتخاب واکنش رو می‌ذاره به عهده صدا‌زننده.' },
      },
    ],
    breakFix: {
      prompt: { en: 'Raise `fail OverLimit { amount }` when `amount > limit`.', fa: 'وقتی `amount > limit` بود، خطای `fail OverLimit { amount }` صادر کن.' },
      broken: `namespace ledger

struct OverLimit { amount: u64 }

fn approve(amount: u64, limit: u64) -> u64 fails { OverLimit } {
    if amount > limit { 0 } else { amount }
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let v = approve(200, 100) ?? 99
    std.sys.Stdio.write_out(std.text.show(v) + "\\n")?
}`,
      fixed: `namespace ledger

struct OverLimit { amount: u64 }

fn approve(amount: u64, limit: u64) -> u64 fails { OverLimit } {
    if amount > limit { fail OverLimit { amount } } else { amount }
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let v = approve(200, 100) ?? 99
    std.sys.Stdio.write_out(std.text.show(v) + "\\n")?
}`,
      code: 'logic_bug',
      why: { en: 'Only `fail OverLimit { amount }` triggers the `?? 99` fallback.', fa: 'فقط `fail OverLimit { amount }` باعث فعال شدن `?? 99` می‌شه.' },
    },
    task: {
      prompt: { en: 'Change the limit so `approve(80, 50) ?? 0` rejects `80` and prints `accepted=40`.', fa: 'سقف رو روی `50` بذار تا `80` رد بشه و خروجی `accepted=40` چاپ شه.' },
      starter: `namespace ledger

struct OverLimit { amount: u64 }

fn approve(amount: u64, limit: u64) -> u64 fails { OverLimit } {
    if amount > limit { fail OverLimit { amount } } else { amount }
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let a = approve(40, 100) ?? 0
    let b = approve(80, 100) ?? 0
    std.sys.Stdio.write_out("accepted=" + std.text.show(a + b) + "\\n")?
}`,
      solution: `namespace ledger

struct OverLimit { amount: u64 }

fn approve(amount: u64, limit: u64) -> u64 fails { OverLimit } {
    if amount > limit { fail OverLimit { amount } } else { amount }
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let a = approve(40, 50) ?? 0
    let b = approve(80, 50) ?? 0
    std.sys.Stdio.write_out("accepted=" + std.text.show(a + b) + "\\n")?
}`,
      hints: [{ en: 'Pass `50` as the second argument to both `approve` calls.', fa: 'به هر دو فراخوانی `approve` آرگومان دوم `50` بده.' }],
      expectedOutput: ['accepted=40'],
      requiredTokens: ['fails { OverLimit }', 'fail OverLimit'],
      keyTakeaway: { en: 'Model real rejections with `fails { E }` and handle recovery explicitly.', fa: 'رد شدن‌های واقعی رو با `fails { E }` مدل کن و بازیابی رو صریح انجام بده.' },
    },
  }),

  makeBloodLesson({
    id: 'capstone-note-store',
    num: 73,
    chapter: 10,
    title: { en: 'Capstone 3: In-Memory Note Store', fa: 'پروژه ۳: ذخیره و بازیابی یادداشت در حافظه' },
    short: { en: 'Note store', fa: 'انبار یادداشت' },
    summary: {
      en: 'Build a file-backed note store with `needs { std.sys.Fs }` and exercise it cleanly via `provide { std.sys.MemFs }`.',
      fa: 'یه ذخیرهٔ یادداشت مبتنی بر فایل با `needs { std.sys.Fs }` بساز و کامل با `provide { std.sys.MemFs }` اجرا و بررسیش کن.',
    },
    concept: { en: 'Capabilities + MemFs persistence', fa: 'ذخیره‌سازی قابل تست با MemFs' },
    minutes: 15,
    opening: [
      {
        en: 'This capstone brings together typed I/O (`std.sys.Fs` / `std.sys.IoError`), error propagation (`?`), and swappable providers (`std.sys.MemFs`).',
        fa: 'این پروژهٔ پایانی کار با فایل (`std.sys.Fs` / `std.sys.IoError`)، انتشار خطا (`?`) و جایگزینی سرویس (`std.sys.MemFs`) رو کنار هم میاره.',
      },
    ],
    subtopics: [
      {
        heading: { en: 'Save, verify, and read back', fa: 'ذخیره، بررسی وجود و بازخوانی' },
        body: [
          {
            en: 'Because `save_note` and `load_note` declare `needs { std.sys.Fs }`, you can test the entire workflow inside `MemFs` with zero disk files.',
            fa: 'چون `save_note` و `load_note` فقط `needs { std.sys.Fs }` دارن، کل جریان کار رو می‌تونی داخل `MemFs` بدون ساختن هیچ فایلی روی دیسک تست کنی.',
          },
        ],
        code: `namespace notes

fn save_note(path: str, body: str) needs { std.sys.Fs } fails { std.sys.IoError } {
    std.sys.Fs.write_text(path, body)?
}

fn load_note(path: str) -> str needs { std.sys.Fs } fails { std.sys.IoError } {
    if std.sys.Fs.exists(path) {
        std.sys.Fs.read_text(path)?
    } else {
        "empty"
    }
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    provide { std.sys.MemFs } {
        save_note("todo.txt", "ship v1")?
        let out = load_note("todo.txt")?
        std.sys.Stdio.write_out(out + "\\n")?
    }
}`,
      },
    ],
    syntax: 'provide { std.sys.MemFs } {\n    save_note("a.txt", "hi")?\n    let t = load_note("a.txt")?\n}',
    syntaxParts: [
      { token: 'save_note', en: 'Writes text using `std.sys.Fs`.', fa: 'متن رو با `std.sys.Fs` ذخیره می‌کنه.' },
      { token: 'load_note', en: 'Reads text safely if the file exists.', fa: 'اگه فایل وجود داشته باشه متنش رو می‌خونه.' },
    ],
    examples: [
      {
        title: { en: 'Full MemFs note store roundtrip', fa: 'رفت‌وبرگشت کامل در MemFs' },
        code: `namespace notes

fn save_note(path: str, body: str) needs { std.sys.Fs } fails { std.sys.IoError } {
    std.sys.Fs.write_text(path, body)?
}

fn load_note(path: str) -> str needs { std.sys.Fs } fails { std.sys.IoError } {
    if std.sys.Fs.exists(path) {
        std.sys.Fs.read_text(path)?
    } else {
        "empty"
    }
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    provide { std.sys.MemFs } {
        save_note("daily.txt", "learn blood")?
        let body = load_note("daily.txt")?
        std.sys.Stdio.write_out(body + "\\n")?
    }
}`,
        desc: { en: 'Writes and reads back `"learn blood"` completely in memory.', fa: 'متن `"learn blood"` رو کامل توی حافظه می‌نویسه و دوباره می‌خونه.' },
        expectedOutput: ['learn blood'],
      },
    ],
    ref: [
      { syntax: 'provide { std.sys.MemFs } { ... }', en: 'Isolated in-memory filesystem scope.', fa: 'محدودهٔ ایزوله فایل‌سیستم در حافظه.', example: 'provide { std.sys.MemFs } { ... }' },
    ],
    mistake: {
      title: { en: 'Forgetting needs { std.sys.Fs } on helper functions', fa: 'فراموش کردن needs { std.sys.Fs } روی تابع کمکی' },
      wrong: 'fn save_note(p: str, b: str) fails { std.sys.IoError } { ... }',
      right: 'fn save_note(p: str, b: str) needs { std.sys.Fs } fails { std.sys.IoError } { ... }',
      en: 'Every helper calling `std.sys.Fs.*` must declare `needs { std.sys.Fs }`.',
      fa: 'هر تابع کمکی که `std.sys.Fs.*` صدا می‌زنه باید `needs { std.sys.Fs }` رو اعلام کنه.',
    },
    walkthrough: [
      { line: 3, en: '`save_note` delegates writing to `std.sys.Fs`.', fa: '`save_note` نوشتن رو به `std.sys.Fs` می‌سپاره.' },
      { line: 7, en: '`load_note` checks `exists` before reading.', fa: '`load_note` قبل از خوندن وجود فایل رو بررسی می‌کنه.' },
      { line: 16, en: '`provide { std.sys.MemFs }` satisfies `std.sys.Fs` without touching disk.', fa: '`provide { std.sys.MemFs }` نیاز فایل رو بدون دیسک واقعی برطرف می‌کنه.' },
    ],
    quiz: [
      {
        q: { en: 'Why does `main` only declare `needs { std.sys.Stdio }` and not `std.sys.Fs` here?', fa: 'چرا این‌جا `main` فقط `needs { std.sys.Stdio }` داره و `std.sys.Fs` نداره؟' },
        options: [
          { en: 'Because `provide { std.sys.MemFs }` handles `std.sys.Fs` inside `main`', fa: 'چون `provide { std.sys.MemFs }` نیاز `std.sys.Fs` رو همون‌جا برآورده می‌کنه' },
          { en: 'Because `save_note` ignores `needs`', fa: 'چون `save_note` نیازش رو نادیده می‌گیره' },
        ],
        correct: 0,
        why: { en: 'Providing a capability removes it from the enclosing function’s `needs`.', fa: 'وقتی یه قابلیت رو با `provide` تأمین کنی، دیگه لازم نیست تابع بیرونی هم توی `needs` بیارش.' },
      },
    ],
    breakFix: {
      prompt: { en: 'Add `needs { std.sys.Fs }` to `save_note`.', fa: '`needs { std.sys.Fs }` رو به امضای `save_note` اضافه کن.' },
      broken: `namespace notes

fn save_note(path: str, body: str) fails { std.sys.IoError } {
    std.sys.Fs.write_text(path, body)?
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    provide { std.sys.MemFs } {
        save_note("a.txt", "ok")?
        std.sys.Stdio.write_out("ok\\n")?
    }
}`,
      fixed: `namespace notes

fn save_note(path: str, body: str) needs { std.sys.Fs } fails { std.sys.IoError } {
    std.sys.Fs.write_text(path, body)?
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    provide { std.sys.MemFs } {
        save_note("a.txt", "ok")?
        std.sys.Stdio.write_out("ok\\n")?
    }
}`,
      code: 'service_wiring',
      why: { en: 'Calling `std.sys.Fs.write_text` requires `needs { std.sys.Fs }`.', fa: 'صدا زدن `std.sys.Fs.write_text` نیاز به `needs { std.sys.Fs }` داره.' },
    },
    task: {
      prompt: { en: 'Save `"done"` into `"report.txt"` inside `MemFs`, load it back, and print it.', fa: 'داخل `MemFs` متن `"done"` رو توی `"report.txt"` ذخیره کن، بخونش و چاپ کن.' },
      starter: `namespace notes

fn save_note(path: str, body: str) needs { std.sys.Fs } fails { std.sys.IoError } {
    std.sys.Fs.write_text(path, body)?
}

fn load_note(path: str) -> str needs { std.sys.Fs } fails { std.sys.IoError } {
    std.sys.Fs.read_text(path)?
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    provide { std.sys.MemFs } {
        save_note("report.txt", "pending")?
        std.sys.Stdio.write_out(load_note("report.txt")? + "\\n")?
    }
}`,
      solution: `namespace notes

fn save_note(path: str, body: str) needs { std.sys.Fs } fails { std.sys.IoError } {
    std.sys.Fs.write_text(path, body)?
}

fn load_note(path: str) -> str needs { std.sys.Fs } fails { std.sys.IoError } {
    std.sys.Fs.read_text(path)?
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    provide { std.sys.MemFs } {
        save_note("report.txt", "done")?
        std.sys.Stdio.write_out(load_note("report.txt")? + "\\n")?
    }
}`,
      hints: [{ en: 'Replace `"pending"` with `"done"`.', fa: 'متن `"pending"` رو با `"done"` عوض کن.' }],
      expectedOutput: ['done'],
      requiredTokens: ['MemFs'],
      keyTakeaway: { en: 'Every file-backed module becomes instantly testable when wired through `needs { std.sys.Fs }`.', fa: 'هر ماژول فایل‌محوری با `needs { std.sys.Fs }` بلافاصله قابل تست توی حافظه می‌شه.' },
    },
  }),

  makeBloodLesson({
    id: 'capstone-http-service',
    num: 74,
    chapter: 10,
    simulatorRunnable: false,
    cliCommand: 'blood test',
    title: { en: 'Capstone 4 (Real Blood): HTTP Notes Service', fa: 'پروژه ۴ (Blood واقعی): سرویس HTTP یادداشت‌ها' },
    short: { en: 'HTTP service', fa: 'سرویس HTTP' },
    summary: {
      en: 'Put every piece together locally in real Blood `v0.0.30`: `@derive(Json)` models, `MemFs` store, `pkg/http` routes, `TestServer`, and `blood verify`.',
      fa: 'همه‌چیز رو روی Blood واقعی `v0.0.30` به هم وصل کن: مدل `@derive(Json)`، ذخیره‌سازی `MemFs`، مسیرهای `pkg/http`، تست با `TestServer` و `blood verify`.',
    },
    concept: { en: 'End-to-end Blood architecture', fa: 'معماری کامل سرویس Blood' },
    minutes: 20,
    opening: [
      {
        en: 'You have reached the final capstone of the 74-lesson Blood track. This blueprint guides a real multi-file HTTP service using `pkg/http`, `@derive(Json)`, `std.sys.MemFs` for unit tests, and `blood verify`.',
        fa: 'به آخرین پروژهٔ مسیر ۷۴ درسی Blood رسیدی. این نقشهٔ راه ساخت یه سرویس واقعی چندفایلی با `pkg/http`، مدل `@derive(Json)`، تست با `std.sys.MemFs` و بررسی نهایی `blood verify` هست.',
      },
    ],
    subtopics: [
      {
        heading: { en: 'Architecture checklist', fa: 'چک‌لیست معماری' },
        body: [
          {
            en: '1) `model.blood`: `@derive(Eq, Show, Json)` note struct. 2) `store.blood`: `needs { std.sys.Fs } fails { std.sys.IoError }`. 3) `server.blood`: `pkg/http` routes. 4) `tests.blood`: `MemFs` + `TestServer` + `blood test`. 5) Run `blood check && blood test && blood verify`.',
            fa: '۱) `model.blood`: ساختار یادداشت با `@derive(Eq, Show, Json)`. ۲) `store.blood`: توابع فایل با `needs { std.sys.Fs } fails { std.sys.IoError }`. ۳) `server.blood`: مسیرهای `pkg/http`. ۴) `tests.blood`: تست با `MemFs` و `TestServer`. ۵) اجرای `blood check && blood test && blood verify`.',
          },
        ],
        code: `// Real Blood v0.0.30 capstone blueprint (local CLI)
//   model.blood  — @derive(Eq, Show, Json) struct Note { id: u64, body: str }
//   store.blood  — needs { std.sys.Fs } fails { std.sys.IoError }
//   server.blood — pkg/http routes wired in main.blood
//   tests.blood  — provide { std.sys.MemFs } + TestServer
//
// Final checks:
//   blood check
//   blood test
//   blood verify`,
      },
    ],
    syntax: 'blood check && blood test && blood verify',
    syntaxParts: [
      { token: 'pkg/http TestServer', en: 'Exercises real HTTP handlers in tests.', fa: 'مسیرهای واقعی HTTP رو داخل تست اجرا می‌کنه.' },
      { token: 'std.sys.MemFs', en: 'Keeps note persistence isolated during tests.', fa: 'ذخیره‌سازی یادداشت‌ها رو توی تست ایزوله نگه می‌داره.' },
      { token: 'blood verify', en: 'Runs final verification checks.', fa: 'بررسی‌های نهایی راستی‌آزمایی رو اجرا می‌کنه.' },
    ],
    examples: [
      {
        title: { en: 'Real Blood capstone launch commands', fa: 'دستورات نهایی اجرای پروژهٔ پایانی' },
        realOnly: true,
        cliCommand: 'blood check && blood test && blood verify',
        code: `// Run in your local Blood v0.0.30 repository:
//   blood check
//   blood test
//   blood verify`,
        desc: { en: 'Full HTTP + JSON + MemFs + verify pipeline runs on the real Blood compiler.', fa: 'پایپ‌لاین کامل HTTP و JSON و MemFs و verify روی کامپایلر واقعی Blood اجرا می‌شه.' },
      },
    ],
    ref: [
      { syntax: 'blood verify', en: 'Final formal verification step.', fa: 'گام نهایی راستی‌آزمایی.', example: 'blood verify' },
    ],
    mistake: {
      title: { en: 'Mixing invented providers into the capstone', fa: 'استفاده از ارائه‌دهنده‌های جعلی توی پروژه پایانی' },
      wrong: 'provide { std.env.MemEnv, http.Call.Loopback } { ... }',
      right: '// Use real v0.0.30: std.sys.MemFs, pkg/http TestServer, std.sys.Clock.Fixed',
      en: 'Stick strictly to real `v0.0.30` packages and providers verified via `blood map --sig`.',
      fa: 'فقط از پکیج‌ها و ارائه‌دهنده‌های واقعی `v0.0.30` استفاده کن که با `blood map --sig` تأییدشون می‌کنی.',
    },
    walkthrough: [{ line: 5, en: 'Combine `MemFs` for storage tests and `TestServer` for route tests.', fa: 'برای تست ذخیره‌سازی از `MemFs` و برای تست مسیرها از `TestServer` استفاده کن.' }],
    quiz: [
      {
        q: { en: 'Which trio verifies your finished real Blood HTTP service?', fa: 'کدوم سه دستور سرویس نهایی HTTP در Blood واقعی رو بررسی می‌کنن؟' },
        options: [
          { en: 'blood check, blood test, blood verify', fa: 'blood check، blood test و blood verify' },
          { en: 'npm run eject', fa: 'npm run eject' },
        ],
        correct: 0,
        why: { en: 'That trio covers types/ownership, unit/integration tests, and formal verification.', fa: 'این سه دستور نوع/مالکیت، تست‌ها و راستی‌آزمایی نهایی رو پوشش می‌دن.' },
      },
    ],
    breakFix: {
      prompt: { en: 'Keep only real `v0.0.30` providers.', fa: 'فقط نام‌های واقعی `v0.0.30` رو بنویس.' },
      broken: 'http.Call.Loopback + FsError',
      fixed: 'pkg/http TestServer + std.sys.IoError',
      code: 'legacy_api',
      why: { en: 'Real Blood uses `pkg/http TestServer` and `std.sys.IoError`.', fa: 'Blood واقعی از `pkg/http TestServer` و `std.sys.IoError` استفاده می‌کنه.' },
    },
    task: {
      prompt: { en: 'Build your HTTP notes service locally and pass `blood check`, `blood test`, and `blood verify`.', fa: 'سرویس HTTP یادداشت‌ها رو روی سیستم خودت بساز و با `blood check`، `blood test` و `blood verify` تأییدش کن.' },
      starter: '// Real Blood only — run locally: blood check && blood test && blood verify',
      solution: '// model.blood + store.blood (MemFs) + server.blood (pkg/http TestServer)',
      hints: [{ en: 'Start from pure data models, add `MemFs` tests, then wire `pkg/http`.', fa: 'از مدل دادهٔ خالص شروع کن، بعد تست `MemFs` اضافه کن و در آخر `pkg/http` رو وصل کن.' }],
      keyTakeaway: { en: 'Explicit effects, typed errors, ownership, and real tests turn small scripts into rock-solid Blood services.', fa: 'اثرهای صریح، خطاهای تایپ‌شده، مالکیت و تست واقعی، اسکریپت‌های کوچیک رو به سرویس‌های مطمئن Blood تبدیل می‌کنن.' },
    },
  }),
];
