import { makeBloodLesson, type FullBloodLesson } from './types';

export const CH04_LESSONS: FullBloodLesson[] = [
  makeBloodLesson({
    id: 'copy-vs-move',
    num: 28,
    chapter: 4,
    title: { en: 'Copy types vs owned values', fa: 'مقدارهای کپی‌شونده (Copy) در برابر مالکیت‌دار' },
    short: { en: 'Copy vs move', fa: 'کپی یا انتقال' },
    summary: {
      en: 'Small fixed values like numbers and bools copy cheaply; larger containers like `Vec` or structs have a single owner.',
      fa: 'مقدارهای کوچیک مثل عدد و bool راحت کپی می‌شن؛ ساختارهای بزرگ مثل `Vec` یه صاحب مشخص دارن.',
    },
    concept: { en: 'Copy vs Move', fa: 'کپی در برابر انتقال' },
    minutes: 9,
    opening: [
      {
        en: 'Think of a number like `42`: writing it on a second sticky note leaves both notes valid. That is a **Copy** type (`i64`, `u64`, `f64`, `bool`).',
        fa: 'به عدد `42` فکر کن: نوشتنش روی یه برگهٔ دوم باعث می‌شه هر دو برگه معتبر بمونن. این یعنی نوع **Copy** (`i64`، `u64`، `f64`، `bool`).',
      },
      {
        en: 'Now think of a heavy binder of pages (`Vec` or a struct holding a `Vec`): handing the binder to someone moves ownership so two functions do not accidentally tear pages apart or free it twice.',
        fa: 'حالا یه زونکن سنگین (`Vec` یا struct دارای `Vec`) رو تصور کن: دادنش به یه تابع دیگه یعنی انتقال مالکیت، تا دو تا جا هم‌زمان خرابش نکنن یا دو بار آزادش نکنن.',
      },
    ],
    subtopics: [
      {
        heading: { en: 'Copy types stay usable', fa: 'نوع‌های Copy همچنان قابل استفاده‌ان' },
        body: [{ en: 'Assigning or passing `u64` copies the value cleanly.', fa: 'پاس دادن `u64` خودش یه کپی می‌سازه.' }],
        code: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let a: u64 = 10
    let b = a
    std.sys.Stdio.write_out(std.text.show(a + b) + "\\n")?
}`,
      },
    ],
    syntax: 'let a: u64 = 10\nlet b = a  // Copy: both usable',
    syntaxParts: [
      { token: 'Copy', en: 'Bitwise-copyable scalar values.', fa: 'مقدارهای کوچیک قابل کپی مستقیم.' },
      { token: 'Move', en: 'Transfers single ownership for containers.', fa: 'انتقال مالکیت یگانه برای مجموعه‌ها.' },
    ],
    examples: [
      {
        title: { en: 'Numbers copy effortlessly', fa: 'اعداد بدون دردسر کپی می‌شن' },
        code: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let x: u64 = 21
    let y = x
    std.sys.Stdio.write_out(std.text.show(x + y) + "\\n")?
}`,
        desc: { en: 'Both `x` and `y` hold `21` -> `42`.', fa: 'هر دو `21` دارن ← `42`.' },
        expectedOutput: ['42'],
      },
    ],
    ref: [
      { syntax: 'i64, u64, f64, bool', en: 'Copy types.', fa: 'انواع Copy.', example: 'let b = a' },
      { syntax: 'Vec<T>, struct with Vec', en: 'Owned non-Copy types.', fa: 'انواع مالکیت‌دار.', example: 'move bag' },
    ],
    mistake: {
      title: { en: 'Thinking Vec copies silently like a number', fa: 'تصور اینکه Vec مثل عدد یواشکی کپی می‌شه' },
      wrong: '// assumes Vec is duplicated for free on move',
      right: '// borrow by default, .clone() when you want a copy',
      en: 'Silent deep copies hide memory costs. Blood keeps copying explicit.',
      fa: 'کپی عمیق پنهان هزینهٔ حافظه رو قایم می‌کنه. Blood کپی رو شفاف نگه می‌داره.',
    },
    walkthrough: [{ line: 5, en: 'Copies `21` into `y` while keeping `x` valid.', fa: '`21` توی `y` کپی می‌شه و `x` هم سالم می‌مونه.' }],
    quiz: [
      {
        q: { en: 'Which type is Copy by default?', fa: 'کدوم نوع به‌صورت پیش‌فرض Copy هست؟' },
        options: [{ en: 'u64', fa: 'u64' }, { en: 'Vec<u64>', fa: 'Vec<u64>' }],
        correct: 0,
        why: { en: 'Primitive numbers are Copy; heap containers are owned.', fa: 'عددهای پایه Copy هستن؛ مجموعه‌ها مالکیت‌دار.' },
      },
      {
        q: { en: 'Why avoid hidden deep copies on large containers?', fa: 'چرا جلوی کپی پنهان روی مجموعه‌های بزرگ گرفته می‌شه؟' },
        options: [{ en: 'Performance and memory stay predictable', fa: 'سرعت و حافظه قابل پیش‌بینی می‌مونن' }, { en: 'Numbers cannot be added', fa: 'اعداد جمع نمی‌شن' }],
        correct: 0,
        why: { en: 'Explicit `.clone()` makes expensive copies visible.', fa: '`.clone()` صریح هزینهٔ کپی رو نشون می‌ده.' },
      },
    ],
    breakFix: {
      prompt: { en: 'Print both `x` and `y` cleanly (`10-10`).', fa: 'هر دو مقدار `x` و `y` رو چاپ کن (`10-10`).' },
      broken: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let x: u64 = 10
    let y: u64 = 0
    std.sys.Stdio.write_out(std.text.show(x) + "-" + std.text.show(y) + "\\n")?
}`,
      fixed: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let x: u64 = 10
    let y = x
    std.sys.Stdio.write_out(std.text.show(x) + "-" + std.text.show(y) + "\\n")?
}`,
      code: 'logic_bug',
      why: { en: 'Assigning `y = x` copies the scalar value.', fa: '`y = x` عدد رو کپی می‌کنه.' },
    },
    task: {
      prompt: { en: 'Copy `a = 15` into `b` and print `a + b` (`30`).', fa: '`a = 15` رو توی `b` کپی کن و `a + b` (`30`) چاپ کن.' },
      starter: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let a: u64 = 15
    std.sys.Stdio.write_out(std.text.show(a) + "\\n")?
}`,
      solution: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let a: u64 = 15
    let b = a
    std.sys.Stdio.write_out(std.text.show(a + b) + "\\n")?
}`,
      hints: [{ en: 'Add `let b = a` and print `a + b`.', fa: '`let b = a` اضافه کن و `a + b` چاپ کن.' }],
      expectedOutput: ['30'],
      keyTakeaway: { en: 'Numbers copy cheaply; containers move or borrow.', fa: 'اعداد ارزان کپی می‌شن؛ مجموعه‌ها قرض یا منتقل می‌شن.' },
    },
  }),

  makeBloodLesson({
    id: 'borrowing-params',
    num: 29,
    chapter: 4,
    title: { en: 'Parameters borrow by default', fa: 'پارامترهای تابع پیش‌فرض قرض می‌گیرن (borrow)' },
    short: { en: 'Borrowing', fa: 'قرض دادن' },
    summary: {
      en: 'Passing a value to a function lets it read without stealing ownership — you keep using it right after the call.',
      fa: 'پاس دادن یه مقدار به تابع باعث می‌شه فقط بخونتش و صاحبش نشه — بعد از تابع هنوز مال خودته.',
    },
    concept: { en: 'Default borrow', fa: 'قرض پیش‌فرض' },
    minutes: 8,
    opening: [
      {
        en: 'In Blood, function parameters **borrow by default**. That means you do NOT have to write `&` everywhere just to read a struct or string inside a helper function.',
        fa: 'توی Blood پارامترهای تابع **به‌صورت پیش‌فرض قرض می‌گیرن**. یعنی لازم نیست همه‌جا `&` بنویسی فقط برای اینکه یه تابع مقدار رو بخونه.',
      },
      {
        en: 'Because ownership stays in the caller, you can pass the same value to multiple helper functions in a row.',
        fa: 'چون مالکیت دست صداکننده می‌مونه، می‌تونی همون مقدار رو پشت سر هم به چند تا تابع بدی.',
      },
    ],
    subtopics: [
      {
        heading: { en: 'Calling two readers in sequence', fa: 'صدازدن دو تابع خواننده پشت سر هم' },
        body: [{ en: 'Neither `greet` nor `count` consumes `user`.', fa: 'هیچ‌کدوم از توابع `user` رو مصرف نمی‌کنن.' }],
        code: `namespace t

struct User { name: str, level: u64 }
fn label(u: User) -> str { u.name }
fn tier(u: User) -> u64 { u.level }

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let u = User { name: "Ada", level: 3 }
    std.sys.Stdio.write_out(label(u) + " L" + std.text.show(tier(u)) + "\\n")?
}`,
      },
    ],
    syntax: 'fn read(u: User) -> str { u.name }',
    syntaxParts: [{ token: 'u: User', en: 'Borrows `User` by default (read-only).', fa: '`User` رو پیش‌فرض قرض می‌گیره (فقط خوندنی).' }],
    examples: [
      {
        title: { en: 'Multiple borrows in a row', fa: 'چند بار قرض دادن پشت سر هم' },
        code: `namespace t

struct User { name: str, level: u64 }
fn label(u: User) -> str { u.name }
fn tier(u: User) -> u64 { u.level }

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let u = User { name: "Ada", level: 3 }
    std.sys.Stdio.write_out(label(u) + " L" + std.text.show(tier(u)) + "\\n")?
}`,
        desc: { en: 'Prints `Ada L3` cleanly.', fa: 'تمیز `Ada L3` چاپ می‌کنه.' },
        expectedOutput: ['Ada L3'],
      },
    ],
    ref: [{ syntax: 'fn f(x: T)', en: 'Default read-only borrow.', fa: 'قرض خواندنی پیش‌فرض.', example: 'fn label(u: User)' }],
    mistake: {
      title: { en: 'Adding unnecessary move for a reader', fa: 'گذاشتن move بی‌دلیل برای تابع خواننده' },
      wrong: 'fn label(move u: User) -> str { u.name }',
      right: 'fn label(u: User) -> str { u.name }',
      en: 'Only use `move` when the function genuinely takes ownership.',
      fa: 'فقط وقتی تابع واقعاً قراره صاحب مقدار بشه `move` بنویس.',
    },
    walkthrough: [{ line: 9, en: '`u` is borrowed by `label(u)`, then borrowed again by `tier(u)`.', fa: '`u` اول به `label` قرض داده می‌شه و بعد دوباره به `tier`.' }],
    quiz: [
      {
        q: { en: 'What is the default passing mode for function parameters in Blood?', fa: 'حالت پیش‌فرض ارسال پارامتر به تابع توی Blood چیه؟' },
        options: [{ en: 'Borrow (read-only)', fa: 'قرض (borrow)' }, { en: 'Move (always destroy)', fa: 'انتقال (move)' }],
        correct: 0,
        why: { en: 'Borrow-by-default keeps everyday code ergonomic.', fa: 'قرض پیش‌فرض کدنویسی روزمره رو خیلی راحت می‌کنه.' },
      },
      {
        q: { en: 'Can you pass `u` to two read-only helpers in a row?', fa: 'می‌تونی `u` رو پشت سر هم به دو تابع خواننده بدی؟' },
        options: [{ en: 'Yes', fa: 'بله' }, { en: 'No', fa: 'نه' }],
        correct: 0,
        why: { en: 'Both calls merely borrow `u`.', fa: 'هر دو فقط `u` رو قرض می‌گیرن.' },
      },
    ],
    breakFix: {
      prompt: { en: 'Remove `move` so `u` can be read by both `label` and `tier`.', fa: '`move` رو بردار تا `u` توی هر دو تابع قابل استفاده باشه.' },
      broken: `namespace t

struct Bag { items: Vec<u64> }
fn count(move b: Bag) -> u64 { b.items.len() }

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let b = Bag { items: Vec.new() }
    let a = count(move b)
    let c = count(move b)
    std.sys.Stdio.write_out(std.text.show(a + c) + "\\n")?
}`,
      fixed: `namespace t

struct Bag { items: Vec<u64> }
fn count(b: Bag) -> u64 { b.items.len() }

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let b = Bag { items: Vec.new() }
    let a = count(b)
    let c = count(b)
    std.sys.Stdio.write_out(std.text.show(a + c) + "\\n")?
}`,
      code: 'use_after_move',
      why: { en: 'Borrowing `b` lets both calls inspect it safely.', fa: 'قرض دادن `b` می‌ذاره هر دو فراخوانی امن بخوننش.' },
    },
    task: {
      prompt: { en: 'Write `fn double_score(p: Player) -> u64` borrowing `p` and print `40`.', fa: 'تابع `fn double_score(p: Player) -> u64` بنویس که `p` رو قرض بگیره و `40` چاپ کنه.' },
      starter: `namespace t

struct Player { score: u64 }

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let p = Player { score: 20 }
    std.sys.Stdio.write_out(std.text.show(p.score) + "\\n")?
}`,
      solution: `namespace t

struct Player { score: u64 }
fn double_score(p: Player) -> u64 { p.score * 2 }

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let p = Player { score: 20 }
    std.sys.Stdio.write_out(std.text.show(double_score(p)) + "\\n")?
}`,
      hints: [{ en: 'Define `fn double_score(p: Player) -> u64 { p.score * 2 }`.', fa: '`fn double_score(p: Player) -> u64 { p.score * 2 }` رو بنویس.' }],
      expectedOutput: ['40'],
      requiredTokens: ['fn double_score'],
      keyTakeaway: { en: 'Read-only functions borrow automatically — no noise.', fa: 'تابع‌های خواندنی خودکار قرض می‌گیرن.' },
    },
  }),

  makeBloodLesson({
    id: 'callsite-mut',
    num: 30,
    chapter: 4,
    title: { en: 'Call-site mutation: f(mut x)', fa: 'تغییر در محل فراخوانی: f(mut x)' },
    short: { en: 'Call-site mut', fa: 'mut در فراخوانی' },
    summary: {
      en: 'Remember where `mut` lives in Blood: not on `let`, but at the call site when a function is allowed to change your value.',
      fa: 'جای `mut` توی Blood کنار `let` نیست؛ کنار فراخوانی تابعه تا مشخص باشه تابع اجازه داره مقدار رو عوض کنه.',
    },
    concept: { en: 'f(mut x)', fa: 'f(mut x)' },
    minutes: 8,
    opening: [
      {
        en: 'When reading someone else’s code, you want to know immediately which line can modify `cart`. Blood makes that obvious: write `mut` at the call site: `add_item(mut cart)`.',
        fa: 'وقتی کد بقیه رو می‌خونی، می‌خوای همون لحظه ببینی کدوم خط ممکنه `cart` رو عوض کنه. Blood این رو شفاف می‌کنه: موقع فراخوانی بنویس `add_item(mut cart)`.',
      },
      {
        en: 'The callee also declares `mut` on its parameter: `fn add_item(mut c: Cart)`.',
        fa: 'خود تابع هم توی پارامترش `mut` می‌ذاره: `fn add_item(mut c: Cart)`.',
      },
    ],
    subtopics: [
      {
        heading: { en: 'Plain `let`, explicit `mut` at the call', fa: '`let` ساده، `mut` شفاف موقع فراخوانی' },
        body: [{ en: 'Anyone scanning `main()` sees right away that `bump(mut c)` edits `c`.', fa: 'هر کسی `main()` رو نگاه کنه فوری می‌فهمه `bump(mut c)` مقدار `c` رو تغییر می‌ده.' }],
        code: `namespace t

struct Counter { n: u64 }
fn bump(mut c: Counter) -> u64 {
    c.n + 1
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let c = Counter { n: 5 }
    let next = bump(mut c)
    std.sys.Stdio.write_out(std.text.show(next) + "\\n")?
}`,
      },
    ],
    syntax: 'fn add(mut v: Vec<u64>, x: u64)\nadd(mut items, 7)',
    syntaxParts: [{ token: 'mut items', en: 'Explicitly marks mutation permission at the call site.', fa: 'اجازهٔ تغییر رو دقیقاً موقع فراخوانی نشون می‌ده.' }],
    examples: [
      {
        title: { en: 'Passing mut at call site', fa: 'ارسال mut کنار فراخوانی' },
        code: `namespace t

struct Counter { n: u64 }
fn bump(mut c: Counter) -> u64 { c.n + 1 }

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let c = Counter { n: 9 }
    std.sys.Stdio.write_out(std.text.show(bump(mut c)) + "\\n")?
}`,
        desc: { en: 'Prints `10`.', fa: 'خروجی `10` می‌ده.' },
        expectedOutput: ['10'],
      },
    ],
    ref: [{ syntax: 'f(mut x)', en: 'Mutable borrow at call site.', fa: 'قرض قابل تغییر در فراخوانی.', example: 'bump(mut c)' }],
    mistake: {
      title: { en: 'Putting `mut` on `let` instead of the call', fa: 'گذاشتن `mut` کنار `let` به‌جای فراخوانی' },
      wrong: 'let mut c = Counter { n: 5 }\nbump(c)',
      right: 'let c = Counter { n: 5 }\nbump(mut c)',
      en: 'In Blood, `mut` marks mutable calls and parameters — never `let mut`.',
      fa: 'توی Blood کلمهٔ `mut` مال فراخوانی و پارامتره، نه `let mut`.',
    },
    walkthrough: [{ line: 8, en: 'Marks `mut c` visibly right where `bump` is called.', fa: '`mut c` دقیقاً همون جایی دیده می‌شه که `bump` صدا زده شده.' }],
    quiz: [
      {
        q: { en: 'Where does `mut` appear for local variables in Blood?', fa: 'توی Blood کلمهٔ `mut` کجا میاد؟' },
        options: [{ en: 'At call sites and mutable params (`f(mut x)`)', fa: 'کنار فراخوانی و پارامتر قابل تغییر (`f(mut x)`)' }, { en: 'On `let mut x`', fa: 'روی `let mut x`' }],
        correct: 0,
        why: { en: 'Blood makes mutation visible at the call site.', fa: 'Blood تغییر رو درست موقع فراخوانی نشون می‌ده.' },
      },
      {
        q: { en: 'Why is call-site `mut` helpful when reading code?', fa: 'چرا `mut` کنار فراخوانی برای خوندن کد خوبه؟' },
        options: [{ en: 'You see immediately which calls may mutate data', fa: 'فوری می‌فهمی کدوم فراخوانی ممکنه داده رو عوض کنه' }, { en: 'It disables type checks', fa: 'بررسی نوع رو خاموش می‌کنه' }],
        correct: 0,
        why: { en: 'Readers never get surprised by silent side effects.', fa: 'خونندهٔ کد هیچ‌وقت با تغییر پنهان غافلگیر نمی‌شه.' },
      },
    ],
    breakFix: {
      prompt: { en: 'Move `mut` from `let mut` to the call site `bump(mut c)`.', fa: '`mut` رو از کنار `let` بردار و بذار کنار `bump(mut c)`.' },
      broken: `namespace t

struct Counter { n: u64 }
fn bump(mut c: Counter) -> u64 { c.n + 1 }

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let mut c = Counter { n: 4 }
    std.sys.Stdio.write_out(std.text.show(bump(c)) + "\\n")?
}`,
      fixed: `namespace t

struct Counter { n: u64 }
fn bump(mut c: Counter) -> u64 { c.n + 1 }

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let c = Counter { n: 4 }
    std.sys.Stdio.write_out(std.text.show(bump(mut c)) + "\\n")?
}`,
      code: 'old_syntax',
      why: { en: 'Remove `mut` from `let` and mark `mut c` at the call site.', fa: '`mut` رو از `let` بردار و سر فراخوانی `mut c` بنویس.' },
    },
    task: {
      prompt: { en: 'Call `add_one(mut c)` cleanly and print `11`.', fa: '`add_one(mut c)` رو تمیز صدا بزن و `11` چاپ کن.' },
      starter: `namespace t

struct Counter { n: u64 }
fn add_one(mut c: Counter) -> u64 { c.n + 1 }

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let c = Counter { n: 10 }
    std.sys.Stdio.write_out(std.text.show(c.n) + "\\n")?
}`,
      solution: `namespace t

struct Counter { n: u64 }
fn add_one(mut c: Counter) -> u64 { c.n + 1 }

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let c = Counter { n: 10 }
    std.sys.Stdio.write_out(std.text.show(add_one(mut c)) + "\\n")?
}`,
      hints: [{ en: 'Replace `c.n` with `add_one(mut c)`.', fa: '`c.n` رو با `add_one(mut c)` عوض کن.' }],
      expectedOutput: ['11'],
      requiredTokens: ['mut c'],
      keyTakeaway: { en: 'No `let mut` — put `mut` on the parameter and call site.', fa: 'بدون `let mut`؛ `mut` روی پارامتر و فراخوانی میاد.' },
    },
  }),

  makeBloodLesson({
    id: 'callsite-move',
    num: 31,
    chapter: 4,
    title: { en: 'Call-site ownership transfer: f(move x)', fa: 'انتقال مالکیت در محل فراخوانی: f(move x)' },
    short: { en: 'Call-site move', fa: 'move در فراخوانی' },
    summary: {
      en: 'Hand over ownership explicitly with `move x` — once moved, the caller cannot use `x` again.',
      fa: 'با `move x` مالکیت رو صریح تحویل بده — بعد از انتقال دیگه نمی‌تونی از `x` استفاده کنی.',
    },
    concept: { en: 'f(move x)', fa: 'f(move x)' },
    minutes: 9,
    opening: [
      {
        en: 'When a function truly consumes a value (for example storing it permanently or closing a resource), mark both the parameter and the call site with `move`.',
        fa: 'وقتی یه تابع واقعاً قراره یه مقدار رو مصرف کنه و صاحبش بشه، هم روی پارامتر و هم سر فراخوانی `move` بنویس.',
      },
    ],
    subtopics: [
      {
        heading: { en: 'Explicit handover', fa: 'تحویل صریح' },
        body: [{ en: 'After `consume(move b)`, `b` belongs to `consume` and is gone from `main`.', fa: 'بعد از `consume(move b)` دیگه `b` مال `consume` هست و توی `main` وجود نداره.' }],
        code: `namespace t

struct Bag { items: Vec<u64> }
fn consume(move b: Bag) -> u64 { b.items.len() }

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let b = Bag { items: Vec.new() }
    let n = consume(move b)
    std.sys.Stdio.write_out(std.text.show(n) + "\\n")?
}`,
      },
    ],
    syntax: 'fn take(move b: Bag) -> u64\ntake(move bag)',
    syntaxParts: [{ token: 'move bag', en: 'Transfers ownership to `take`.', fa: 'مالکیت رو منتقل می‌کنه به `take`.' }],
    examples: [
      {
        title: { en: 'Single valid move', fa: 'یک انتقال درست' },
        code: `namespace t

struct Bag { items: Vec<u64> }
fn take(move b: Bag) -> u64 { 1 }

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let b = Bag { items: Vec.new() }
    let n = take(move b)
    std.sys.Stdio.write_out(std.text.show(n) + "\\n")?
}`,
        desc: { en: 'Prints `1` cleanly.', fa: 'تمیز `1` چاپ می‌کنه.' },
        expectedOutput: ['1'],
      },
    ],
    ref: [{ syntax: 'f(move x)', en: 'Explicit move at call site.', fa: 'انتقال صریح در فراخوانی.', example: 'take(move b)' }],
    mistake: {
      title: { en: 'Using a variable after moving it', fa: 'استفاده از متغیر بعد از move' },
      wrong: 'let _ = take(move b)\nlet _ = take(move b)  // use_after_move!',
      right: 'let _ = take(move b)  // used once',
      en: 'Once moved, the old binding cannot be reused.',
      fa: 'بعد از انتقال، اسم قبلی دیگه قابل استفاده نیست.',
    },
    walkthrough: [{ line: 8, en: 'Ownership transfers once into `take`.', fa: 'مالکیت یک بار منتقل می‌شه به `take`.' }],
    quiz: [
      {
        q: { en: 'After `take(move b)`, can `main` use `b` again?', fa: 'بعد از `take(move b)` می‌شه توی `main` دوباره از `b` استفاده کرد؟' },
        options: [{ en: 'No — ownership moved', fa: 'نه — مالکیت منتقل شده' }, { en: 'Yes, always', fa: 'بله، همیشه' }],
        correct: 0,
        why: { en: 'Using it again triggers `use_after_move`.', fa: 'استفادهٔ دوباره خطای `use_after_move` می‌ده.' },
      },
      {
        q: { en: 'Where do you write `move`?', fa: '`move` کجا نوشته می‌شه؟' },
        options: [{ en: 'Parameter and call site', fa: 'روی پارامتر و کنار فراخوانی' }, { en: 'On `let` declaration', fa: 'روی `let`' }],
        correct: 0,
        why: { en: 'Both sides agree visibly on ownership transfer.', fa: 'هر دو طرف شفاف سر انتقال مالکیت توافق می‌کنن.' },
      },
    ],
    breakFix: {
      prompt: { en: 'Remove the duplicate `take(move b)` call.', fa: 'فراخوانی دوم `take(move b)` رو حذف کن.' },
      broken: `namespace t

struct Bag { items: Vec<u64> }
fn take(move b: Bag) -> u64 { 1 }

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let b = Bag { items: Vec.new() }
    let a = take(move b)
    let c = take(move b)
    std.sys.Stdio.write_out(std.text.show(a + c) + "\\n")?
}`,
      fixed: `namespace t

struct Bag { items: Vec<u64> }
fn take(move b: Bag) -> u64 { 1 }

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let b = Bag { items: Vec.new() }
    let a = take(move b)
    std.sys.Stdio.write_out(std.text.show(a) + "\\n")?
}`,
      code: 'use_after_move',
      why: { en: 'Move `b` only once.', fa: '`b` رو فقط یک بار منتقل کن.' },
    },
    task: {
      prompt: { en: 'Move `b` into `consume(move b)` once and print `1`.', fa: '`b` رو یه بار با `consume(move b)` منتقل کن و `1` چاپ کن.' },
      starter: `namespace t

struct Bag { items: Vec<u64> }
fn consume(move b: Bag) -> u64 { 1 }

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let b = Bag { items: Vec.new() }
    std.sys.Stdio.write_out("0\\n")?
}`,
      solution: `namespace t

struct Bag { items: Vec<u64> }
fn consume(move b: Bag) -> u64 { 1 }

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let b = Bag { items: Vec.new() }
    let n = consume(move b)
    std.sys.Stdio.write_out(std.text.show(n) + "\\n")?
}`,
      hints: [{ en: 'Write `let n = consume(move b)`.', fa: 'بنویس `let n = consume(move b)`.' }],
      expectedOutput: ['1'],
      requiredTokens: ['move b'],
      keyTakeaway: { en: '`move` makes ownership transfer unmistakable.', fa: '`move` انتقال مالکیت رو کاملاً واضح می‌کنه.' },
    },
  }),

  makeBloodLesson({
    id: 'clone-explicit',
    num: 32,
    chapter: 4,
    title: { en: 'Explicit duplication with .clone()', fa: 'کپی صریح با .clone()' },
    short: { en: '.clone()', fa: '.clone()' },
    summary: {
      en: 'When you genuinely need two independent owned copies, call `.clone()` openly.',
      fa: 'وقتی واقعاً دو تا نسخهٔ مستقل می‌خوای، صریح `.clone()` صدا بزن.',
    },
    concept: { en: '.clone()', fa: '.clone()' },
    minutes: 8,
    opening: [
      {
        en: 'Sometimes moving is not what you want — you really need an independent copy. Calling `.clone()` creates a duplicate and leaves the original intact.',
        fa: 'گاهی واقعاً نمی‌خوای مالکیت رو از دست بدی و دو تا کپی مستقل می‌خوای. `.clone()` یه کپی جدید می‌سازه و اصلش دست‌نخورده می‌مونه.',
      },
    ],
    subtopics: [
      {
        heading: { en: 'Clone keeps the original usable', fa: 'clone نسخهٔ اصلی رو سالم نگه می‌داره' },
        body: [{ en: 'Editing the clone never mutates the original `Vec`.', fa: 'تغییر دادن کپی روی `Vec` اصلی هیچ اثری نداره.' }],
        code: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let a = Vec.new<u64>()
    a.push(1)
    let b = a.clone()
    b.push(2)
    std.sys.Stdio.write_out(std.text.show(a.len()) + "-" + std.text.show(b.len()) + "\\n")?
}`,
      },
    ],
    syntax: 'let copy = original.clone()',
    syntaxParts: [{ token: '.clone()', en: 'Creates an independent owned copy.', fa: 'یه کپی مستقل و مالکیت‌دار می‌سازه.' }],
    examples: [
      {
        title: { en: 'Independent cloned Vec', fa: 'Vec کپی‌شدهٔ مستقل' },
        code: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let a = Vec.new<u64>()
    a.push(10)
    let b = a.clone()
    b.push(20)
    std.sys.Stdio.write_out(std.text.show(a.len()) + "-" + std.text.show(b.len()) + "\\n")?
}`,
        desc: { en: 'Prints `1-2` proving `a` was untouched.', fa: 'خروجی `1-2` نشون می‌ده `a` دست نخورده.' },
        expectedOutput: ['1-2'],
      },
    ],
    ref: [{ syntax: 'val.clone()', en: 'Explicit deep copy.', fa: 'کپی صریح و مستقل.', example: 'let b = a.clone()' }],
    mistake: {
      title: { en: 'Cloning blindly in tight loops', fa: 'clone بی‌دلیل داخل حلقه‌های سنگین' },
      wrong: '// call .clone() when borrowing works',
      right: '// borrow first; .clone() only when owning a copy is required',
      en: 'Cloning costs time and memory — borrow when reading is enough.',
      fa: 'clone هزینه داره؛ هر جا فقط خوندن کافیه، قرض بده.',
    },
    walkthrough: [{ line: 6, en: 'Duplicates `a` so `b` can grow separately.', fa: '`a` رو کپی می‌کنه تا `b` جداگانه بزرگ بشه.' }],
    quiz: [
      {
        q: { en: 'If `b = a.clone()` and we call `b.push(9)`, does `a` change?', fa: 'اگه `b = a.clone()` باشه و `b.push(9)` بزنیم، `a` عوض می‌شه؟' },
        options: [{ en: 'No — `b` is an independent copy', fa: 'نه — `b` یه کپی مستقله' }, { en: 'Yes', fa: 'بله' }],
        correct: 0,
        why: { en: '`.clone()` produces a separate owned value.', fa: '`.clone()` یه مقدار مستقل می‌سازه.' },
      },
      {
        q: { en: 'When should you prefer borrowing over `.clone()`?', fa: 'کی قرض دادن از `.clone()` بهتره؟' },
        options: [{ en: 'Whenever you only need to read', fa: 'هر وقت فقط خوندن لازمه' }, { en: 'Never', fa: 'هیچ‌وقت' }],
        correct: 0,
        why: { en: 'Borrowing avoids allocation overhead.', fa: 'قرض دادن هزینهٔ اضافی نداره.' },
      },
    ],
    breakFix: {
      prompt: { en: 'Use `.clone()` so `a` stays length `1` while `b` becomes length `2`.', fa: 'با `.clone()` کاری کن `a` طول ۱ بمونه و `b` بشه ۲.' },
      broken: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let a = Vec.new<u64>()
    a.push(1)
    let b = a
    b.push(2)
    std.sys.Stdio.write_out(std.text.show(a.len()) + "-" + std.text.show(b.len()) + "\\n")?
}`,
      fixed: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let a = Vec.new<u64>()
    a.push(1)
    let b = a.clone()
    b.push(2)
    std.sys.Stdio.write_out(std.text.show(a.len()) + "-" + std.text.show(b.len()) + "\\n")?
}`,
      code: 'ownership',
      why: { en: 'Call `a.clone()` to get an independent copy.', fa: 'برای کپی مستقل `a.clone()` بنویس.' },
    },
    task: {
      prompt: { en: 'Clone `a`, push one more element onto `b`, and print `1-2`.', fa: '`a` رو clone کن، یه عدد دیگه به `b` اضافه کن و `1-2` چاپ کن.' },
      starter: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let a = Vec.new<u64>()
    a.push(5)
    std.sys.Stdio.write_out(std.text.show(a.len()) + "\\n")?
}`,
      solution: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let a = Vec.new<u64>()
    a.push(5)
    let b = a.clone()
    b.push(6)
    std.sys.Stdio.write_out(std.text.show(a.len()) + "-" + std.text.show(b.len()) + "\\n")?
}`,
      hints: [{ en: 'Write `let b = a.clone()`, `b.push(6)`, then print both lengths.', fa: '`let b = a.clone()` و `b.push(6)` بنویس و طول هر دو رو چاپ کن.' }],
      expectedOutput: ['1-2'],
      requiredTokens: ['.clone()'],
      keyTakeaway: { en: 'Borrow when possible; `.clone()` when you need an owned copy.', fa: 'تا جایی که می‌شه قرض بده؛ فقط وقتی کپی مستقل می‌خوای `.clone()` بزن.' },
    },
  }),

  makeBloodLesson({
    id: 'use-after-move',
    num: 33,
    chapter: 4,
    title: { en: 'Understanding use_after_move', fa: 'درک و رفع خطای use_after_move' },
    short: { en: 'use_after_move', fa: 'use_after_move' },
    summary: {
      en: 'Diagnose and fix `use_after_move` three ways: borrow, reorder, or `.clone()`.',
      fa: 'خطای `use_after_move` رو با سه راه ساده حل کن: قرض دادن، جابه‌جایی ترتیب یا `.clone()`.',
    },
    concept: { en: 'use_after_move', fa: 'use_after_move' },
    minutes: 8,
    opening: [
      {
        en: 'When Blood reports `use_after_move`, it means you tried to pass or read a value that was already handed away by `move`.',
        fa: 'وقتی Blood خطای `use_after_move` می‌ده، یعنی سعی کردی از مقداری استفاده کنی که قبلاً با `move` تحویل داده شده.',
      },
      {
        en: 'You always have three clean fixes: (1) borrow instead of `move`, (2) reorder calls so the `move` happens last, or (3) `.clone()` before moving.',
        fa: 'همیشه سه تا راه تمیز داری: (۱) به‌جای `move` قرض بده، (۲) ترتیب رو عوض کن تا `move` آخر باشه، یا (۳) قبلش `.clone()` بزن.',
      },
    ],
    subtopics: [
      {
        heading: { en: 'Cloning before move', fa: 'clone کردن قبل از انتقال' },
        body: [{ en: 'Both `take` calls receive their own owned `Bag`.', fa: 'هر دو فراخوانی `take` کیسهٔ مالکیت‌دار خودشون رو می‌گیرن.' }],
        code: `namespace t

struct Bag { items: Vec<u64> }
fn take(move b: Bag) -> u64 { 1 }

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let b = Bag { items: Vec.new() }
    let first = take(move b.clone())
    let second = take(move b)
    std.sys.Stdio.write_out(std.text.show(first + second) + "\\n")?
}`,
      },
    ],
    syntax: 'let copy = b.clone()\nlet x = take(move copy)\nlet y = take(move b)',
    syntaxParts: [{ token: 'b.clone()', en: 'Creates a fresh owner before moving `b`.', fa: 'قبل از انتقال `b` یه کپی مستقل می‌سازه.' }],
    examples: [
      {
        title: { en: 'Fixing use_after_move via clone variable', fa: 'رفع use_after_move با clone' },
        code: `namespace t

struct Bag { items: Vec<u64> }
fn take(move b: Bag) -> u64 { 1 }

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let b = Bag { items: Vec.new() }
    let b2 = b.clone()
    let x = take(move b2)
    let y = take(move b)
    std.sys.Stdio.write_out(std.text.show(x + y) + "\\n")?
}`,
        desc: { en: 'Prints `2` cleanly with zero move errors.', fa: 'تمیز `2` چاپ می‌کنه بدون خطای move.' },
        expectedOutput: ['2'],
      },
    ],
    ref: [{ syntax: 'use_after_move', en: 'Value used after ownership moved.', fa: 'استفاده بعد از انتقال مالکیت.', example: 'borrow, reorder, or .clone()' }],
    mistake: {
      title: { en: 'Moving twice without cloning', fa: 'دو بار move کردن بدون clone' },
      wrong: 'let x = take(move b)\nlet y = take(move b)',
      right: 'let b2 = b.clone()\nlet x = take(move b2)\nlet y = take(move b)',
      en: 'Only one owner can hold `b` at a time.',
      fa: 'توی هر لحظه فقط یه صاحب می‌تونه `b` رو داشته باشه.',
    },
    walkthrough: [{ line: 8, en: '`b2` owns its own copy, so moving `b2` leaves `b` alive.', fa: '`b2` صاحب کپی خودشه، پس `b` سالم می‌مونه.' }],
    quiz: [
      {
        q: { en: 'Which is NOT a fix for `use_after_move`?', fa: 'کدوم روش راه حل `use_after_move` نیست؟' },
        options: [{ en: 'Write `let mut`', fa: 'نوشتن `let mut`' }, { en: 'Borrow instead of moving', fa: 'قرض دادن به‌جای move' }, { en: 'Call `.clone()` first', fa: 'استفاده از `.clone()`' }],
        correct: 0,
        why: { en: '`let mut` is rejected syntax and does not affect moves.', fa: '`let mut` هم رد می‌شه و ربطی به move نداره.' },
      },
      {
        q: { en: 'If a function only reads `b`, what is the best fix?', fa: 'اگه تابع فقط `b` رو می‌خونه، بهترین راه حل چیه؟' },
        options: [{ en: 'Remove `move` and borrow', fa: '`move` رو بردار و قرض بده' }, { en: 'Clone twice', fa: 'دو بار clone بزن' }],
        correct: 0,
        why: { en: 'Borrowing is zero-cost and clean.', fa: 'قرض دادن بی‌هزینه و تمیزه.' },
      },
    ],
    breakFix: {
      prompt: { en: 'Clone `b` into `b2` so both `take` calls succeed and print `2`.', fa: '`b` رو توی `b2` کپی کن تا هر دو `take` کار کنن و `2` چاپ شه.' },
      broken: `namespace t

struct Bag { items: Vec<u64> }
fn take(move b: Bag) -> u64 { 1 }

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let b = Bag { items: Vec.new() }
    let x = take(move b)
    let y = take(move b)
    std.sys.Stdio.write_out(std.text.show(x + y) + "\\n")?
}`,
      fixed: `namespace t

struct Bag { items: Vec<u64> }
fn take(move b: Bag) -> u64 { 1 }

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let b = Bag { items: Vec.new() }
    let b2 = b.clone()
    let x = take(move b2)
    let y = take(move b)
    std.sys.Stdio.write_out(std.text.show(x + y) + "\\n")?
}`,
      code: 'use_after_move',
      why: { en: 'Clone before the first move so `b` stays valid for the second.', fa: 'قبل از اولین انتقال clone بزن.' },
    },
    task: {
      prompt: { en: 'Fix the snippet using `.clone()` so it prints `2`.', fa: 'کد رو با `.clone()` درست کن تا `2` چاپ کنه.' },
      starter: `namespace t

struct Bag { items: Vec<u64> }
fn take(move b: Bag) -> u64 { 1 }

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let b = Bag { items: Vec.new() }
    let x = take(move b)
    let y = take(move b)
    std.sys.Stdio.write_out(std.text.show(x + y) + "\\n")?
}`,
      solution: `namespace t

struct Bag { items: Vec<u64> }
fn take(move b: Bag) -> u64 { 1 }

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let b = Bag { items: Vec.new() }
    let b2 = b.clone()
    let x = take(move b2)
    let y = take(move b)
    std.sys.Stdio.write_out(std.text.show(x + y) + "\\n")?
}`,
      hints: [{ en: 'Add `let b2 = b.clone()` and pass `move b2` first.', fa: '`let b2 = b.clone()` بذار و اول `move b2` بده.' }],
      expectedOutput: ['2'],
      requiredTokens: ['.clone()'],
      keyTakeaway: { en: 'Fix `use_after_move` by borrowing, reordering, or cloning.', fa: 'سه راه حل `use_after_move`: قرض، ترتیب یا clone.' },
    },
  }),

  makeBloodLesson({
    id: 'linear-types',
    num: 34,
    chapter: 4,
    title: { en: 'Must-use resources with linear types', fa: 'منابع اجباری برای مصرف با نوع‌های linear' },
    short: { en: 'linear types', fa: 'نوع‌های linear' },
    summary: {
      en: 'Guarantee a value like a database transaction or file handle is consumed exactly once with `linear`.',
      fa: 'با `linear` تضمین کن یه منبع مثل تراکنش یا فایل دقیقاً یک بار بسته یا مصرف بشه.',
    },
    concept: { en: 'linear', fa: 'linear' },
    minutes: 9,
    simulatorRunnable: false,
    cliCommand: 'blood check',
    opening: [
      {
        en: 'Normal values can be dropped silently when a function ends. A `linear` value cannot: the compiler forces you to consume it *exactly once* (for example calling `commit` or `rollback`).',
        fa: 'مقدارهای عادی آخر تابع خودکار رها می‌شن. ولی یه مقدار `linear` نه: کامپایلر مجبورت می‌کنه *دقیقاً یک بار* مصرفش کنی (مثلاً `commit` یا `rollback`).',
      },
      {
        en: 'Because linear type checking runs in the real Blood compiler, this lesson is **Real Blood only**.',
        fa: 'چون بررسی `linear` توی کامپایلر واقعی Blood انجام می‌شه، این درس **فقط در Blood واقعی** هست.',
      },
    ],
    subtopics: [
      {
        heading: { en: 'A one-shot ticket', fa: 'یه بلیت یک‌بارمصرف' },
        body: [{ en: 'Forgetting to call `finish(move ticket)` becomes a compile-time error instead of a leaked resource.', fa: 'اگه یادت بره `finish(move ticket)` صدا بزنی، کامپایلر خطا می‌ده تا منبع نشت نکنه.' }],
        code: `namespace t

linear struct Ticket { id: u64 }

fn finish(move t: Ticket) -> u64 {
    t.id
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let tk = Ticket { id: 7 }
    let done = finish(move tk)
    std.sys.Stdio.write_out(std.text.show(done) + "\\n")?
}`,
      },
    ],
    syntax: 'linear struct Ticket { id: u64 }',
    syntaxParts: [{ token: 'linear', en: 'Must be consumed exactly once — never silently dropped.', fa: 'باید دقیقاً یک بار مصرف بشه — هرگز خودکار حذف نمی‌شه.' }],
    examples: [
      {
        title: { en: 'Consuming a linear ticket', fa: 'مصرف بلیت linear' },
        code: `namespace t

linear struct Ticket { id: u64 }
fn finish(move t: Ticket) -> u64 { t.id }

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let tk = Ticket { id: 9 }
    let n = finish(move tk)
    std.sys.Stdio.write_out(std.text.show(n) + "\\n")?
}`,
        desc: { en: 'Check and run with `blood check` / `blood run`.', fa: 'با `blood check` / `blood run` اجرا کن.' },
        realOnly: true,
        cliCommand: 'blood check',
      },
    ],
    ref: [{ syntax: 'linear struct T', en: 'Exactly-once resource.', fa: 'منبع دقیقاً یک‌بارمصرف.', example: 'linear struct Ticket' }],
    mistake: {
      title: { en: 'Dropping a linear value unused', fa: 'رها کردن مقدار linear بدون مصرف' },
      wrong: 'let tk = Ticket { id: 1 }  // never consumed!',
      right: 'let tk = Ticket { id: 1 }\nlet _ = finish(move tk)',
      en: 'Every branch must consume linear values exactly once.',
      fa: 'هر شاخه از کد باید مقدار linear رو دقیقاً یک بار مصرف کنه.',
    },
    walkthrough: [{ line: 3, en: 'Marks `Ticket` as linear.', fa: '`Ticket` رو به عنوان linear مشخص می‌کنه.' }],
    quiz: [
      {
        q: { en: 'How many times must a `linear` value be consumed?', fa: 'یه مقدار `linear` چند بار باید مصرف بشه؟' },
        options: [{ en: 'Exactly once', fa: 'دقیقاً یک بار' }, { en: 'Zero or more times', fa: 'صفر یا چند بار' }],
        correct: 0,
        why: { en: 'Neither forgotten (0) nor duplicated (2).', fa: 'نه فراموش (۰) و نه دوباره استفاده‌شده (۲).' },
      },
      {
        q: { en: 'Which problem do `linear` types prevent?', fa: 'نوع‌های `linear` جلوی چه مشکلی رو می‌گیرن؟' },
        options: [{ en: 'Forgetting to finalize a resource/transaction', fa: 'یادت بره یه منبع یا تراکنش رو ببندی' }, { en: 'Syntax errors in comments', fa: 'غلط در کامنت‌ها' }],
        correct: 0,
        why: { en: 'They enforce completion at compile time.', fa: 'تکمیل شدن کار رو موقع کامپایل اجبار می‌کنن.' },
      },
    ],
    breakFix: {
      prompt: { en: 'Consume `tk` by calling `finish(move tk)`.', fa: 'با `finish(move tk)` مقدار `tk` رو مصرف کن.' },
      broken: `pub fn main() {
    let tk = Ticket { id: 1 }
}`,
      fixed: `pub fn main() {
    let tk = Ticket { id: 1 }
    let _ = finish(move tk)
}`,
      code: 'linear_drop',
      why: { en: 'Consume linear values explicitly.', fa: 'مقدارهای linear باید صریح مصرف بشن.' },
    },
    task: {
      prompt: { en: 'Declare `linear struct Token { id: u64 }` (run with `blood check`).', fa: '`linear struct Token { id: u64 }` تعریف کن (اجرا با `blood check`).' },
      starter: 'struct Token { id: u64 }',
      solution: 'linear struct Token { id: u64 }',
      hints: [{ en: 'Prefix `struct` with `linear`.', fa: 'قبل از `struct` بنویس `linear`.' }],
      requiredTokens: ['linear struct'],
      keyTakeaway: { en: '`linear` turns forgotten cleanup into a compile-time error.', fa: '`linear` فراموش کردن پاک‌سازی رو تبدیل به خطای کامپایل می‌کنه.' },
    },
  }),
];
