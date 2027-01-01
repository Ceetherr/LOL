import { makeBloodLesson, type FullBloodLesson } from './types';

export const CH02_LESSONS: FullBloodLesson[] = [
  makeBloodLesson({
    id: 'comments',
    num: 6,
    chapter: 2,
    title: { en: 'Comments with // (and no block comments)', fa: 'یادداشت‌نویسی با // (بدون کامنت بلوکی)' },
    short: { en: 'Comments', fa: 'کامنت‌ها' },
    summary: {
      en: 'Leave notes for your future self with `//`. Blood rejects `/* ... */` block comments.',
      fa: 'با `//` توی کد یادداشت بذار. توی Blood کامنت بلوکی `/* ... */` مجاز نیست و رد می‌شه.',
    },
    concept: { en: 'Line comments //', fa: 'کامنت خطی //' },
    minutes: 6,
    opening: [
      {
        en: 'Comments are notes that the compiler completely ignores. They exist for humans reading the code next week — usually you!',
        fa: 'کامنت یادداشتیه که کامپایلر اصلاً بهش توجه نمی‌کنه. فقط برای آدماییه که هفتهٔ بعد کد رو می‌خونن — معمولاً خودت!',
      },
      {
        en: 'In Blood, every comment starts with `//` and lasts until the end of the line. C-style `/* ... */` block comments are intentionally rejected.',
        fa: 'توی Blood هر کامنت با `//` شروع می‌شه و تا آخر همون خط ادامه داره. کامنت‌های بلوکی `/* ... */` به عمد رد می‌شن.',
      },
    ],
    subtopics: [
      {
        heading: { en: 'Full-line and trailing comments', fa: 'کامنت خط کامل و انتهای خط' },
        body: [
          {
            en: 'Put `//` on its own line above code, or after a statement to explain *why* something is written that way.',
            fa: 'می‌تونی `//` رو بالای کد یا انتهای یه خط بذاری تا توضیح بدی *چرا* اون خط این‌طوری نوشته شده.',
          },
        ],
        code: `namespace t

// Entry point for our greeting
pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("hi\\n")? // prints one line
}`,
      },
    ],
    syntax: '// explain why, not what',
    syntaxParts: [
      { token: '//', en: 'Starts a comment lasting until the end of the line.', fa: 'کامنت رو تا آخر همین خط شروع می‌کنه.' },
    ],
    examples: [
      {
        title: { en: 'Commenting out a line temporarily', fa: 'غیرفعال کردن موقت یک خط' },
        code: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    // std.sys.Stdio.write_out("skipped\\n")?
    std.sys.Stdio.write_out("kept\\n")?
}`,
        desc: { en: 'Only `kept` runs because the first call is commented out.', fa: 'فقط `kept` اجرا می‌شه چون خط اول کامنت شده.' },
        expectedOutput: ['kept'],
      },
    ],
    ref: [
      { syntax: '// text', en: 'Single-line comment.', fa: 'کامنت تک‌خطی.', example: '// greeting' },
      { syntax: '/* text */', en: 'Rejected syntax error in Blood.', fa: 'توی Blood خطای نحو می‌ده.', example: 'use // instead' },
    ],
    mistake: {
      title: { en: 'Writing /* ... */ block comments', fa: 'نوشتن کامنت بلوکی /* ... */' },
      wrong: '/* note */\nstd.sys.Stdio.write_out("hi\\n")?',
      right: '// note\nstd.sys.Stdio.write_out("hi\\n")?',
      en: 'Blood v0.0.30 explicitly refuses `/* ... */`. Prefix each comment line with `//`.',
      fa: 'Blood v0.0.30 کامنت `/* ... */` رو صریح رد می‌کنه. اول هر خط یادداشت `//` بذار.',
    },
    walkthrough: [
      { line: 4, en: 'Ignored by the compiler — nothing prints.', fa: 'کامپایلر ردش می‌کنه و چیزی چاپ نمی‌شه.' },
      { line: 5, en: 'Active statement that prints `kept`.', fa: 'دستور فعالی که `kept` رو چاپ می‌کنه.' },
    ],
    glossary: [{ term: 'comment', en: 'Human note ignored by the compiler.', fa: 'یادداشت انسانی که کامپایلر نادیده می‌گیردش.' }],
    quiz: [
      {
        q: { en: 'Which comment syntax is valid in Blood?', fa: 'کدوم نوع کامنت توی Blood مجازه؟' },
        options: [
          { en: '// note', fa: '// note' },
          { en: '/* note */', fa: '/* note */' },
          { en: '# note', fa: '# note' },
        ],
        correct: 0,
        why: { en: 'Blood uses `//` line comments only.', fa: 'Blood فقط از کامنت خطی `//` پشتیبانی می‌کنه.' },
      },
      {
        q: { en: 'Does the compiler run code after `//`?', fa: 'آیا کامپایلر کد بعد از `//` رو اجرا می‌کنه؟' },
        options: [
          { en: 'No, it ignores the rest of that line', fa: 'نه، بقیهٔ خط رو نادیده می‌گیره' },
          { en: 'Yes, it runs twice', fa: 'بله، دو بار اجرا می‌کنه' },
        ],
        correct: 0,
        why: { en: 'Comments have zero runtime effect.', fa: 'کامنت‌ها هیچ اثری روی اجرای برنامه ندارن.' },
      },
    ],
    breakFix: {
      prompt: { en: 'Replace the rejected block comment with a `//` comment.', fa: 'کامنت بلوکی ردشده رو با `//` عوض کن.' },
      broken: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    /* greeting */
    std.sys.Stdio.write_out("ok\\n")?
}`,
      fixed: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    // greeting
    std.sys.Stdio.write_out("ok\\n")?
}`,
      code: 'syntax_error',
      why: { en: 'Use `//` instead of `/* ... */`.', fa: 'به‌جای `/* ... */` از `//` استفاده کن.' },
    },
    task: {
      prompt: { en: 'Add a `//` comment above `write_out` and make it print `commented`.', fa: 'بالای `write_out` یه کامنت `//` بذار و کاری کن `commented` چاپ بشه.' },
      starter: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("todo\\n")?
}`,
      solution: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    // print final message
    std.sys.Stdio.write_out("commented\\n")?
}`,
      hints: [{ en: 'Write `// ...` on a line before `std.sys.Stdio.write_out`.', fa: 'یه خط قبل از `write_out` بنویس `// ...`.' }],
      expectedOutput: ['commented'],
      requiredTokens: ['write_out'],
      forbiddenPatterns: [{ pattern: /\/\*/, reason: { en: 'Block comments are rejected; use `//`.', fa: 'کامنت بلوکی رد می‌شه؛ از `//` استفاده کن.' } }],
      keyTakeaway: { en: 'Only `//` comments are valid in Blood.', fa: 'توی Blood فقط کامنت `//` مجازه.' },
    },
  }),

  makeBloodLesson({
    id: 'variables-let',
    num: 7,
    chapter: 2,
    title: { en: 'Variables with let (no let mut!)', fa: 'متغیرها با let (بدون let mut!)' },
    short: { en: 'Variables (let)', fa: 'متغیرها (let)' },
    summary: {
      en: 'Give values a name with `let`. In real Blood, `let` bindings are already mutable — never write `let mut`.',
      fa: 'با `let` به مقدارها اسم بده. توی Blood واقعی `let` از اول قابل تغییره — هیچ‌وقت `let mut` ننویس.',
    },
    concept: { en: 'let bindings', fa: 'تعریف متغیر با let' },
    minutes: 9,
    opening: [
      {
        en: 'A variable is a labeled box that holds a value. You create one with `let name = value`.',
        fa: 'متغیر مثل یه جعبهٔ برچسب‌داره که یه مقدار توش می‌ذاری. با `let name = value` می‌سازیش.',
      },
      {
        en: 'Important difference from Rust: in real Blood there is NO `let mut`. A local `let` binding can already be updated with `name = new_value`. `mut` only appears at call sites later when lending permission to a function.',
        fa: 'یه فرق خیلی مهم با Rust: توی Blood واقعی چیزی به اسم `let mut` نیست! متغیر `let` از اول قابل تغییره و با `name = new_value` عوض می‌شه. `mut` فقط بعداً موقع صدا زدن تابع‌ها میاد.',
      },
    ],
    subtopics: [
      {
        heading: { en: 'Creating and updating a variable', fa: 'ساخت و تغییر دادن متغیر' },
        body: [
          {
            en: 'You can add an optional type label like `: u64` or let Blood infer it from the value.',
            fa: 'می‌تونی نوع متغیر رو مثل `: u64` صریح بنویسی یا بذاری Blood خودش از روی مقدار حدس بزنه.',
          },
        ],
        code: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let score: u64 = 10
    score = score + 5
    std.sys.Stdio.write_out(std.text.show(score) + "\\n")?
}`,
      },
    ],
    syntax: 'let count: u64 = 0\ncount = count + 1',
    syntaxParts: [
      { token: 'let', en: 'Declares a local variable (mutable by default).', fa: 'یه متغیر محلی تعریف می‌کنه (پیش‌فرض قابل تغییر).' },
      { token: 'count', en: 'Variable name in `snake_case`.', fa: 'اسم متغیر به شکل `snake_case`.' },
      { token: ': u64', en: 'Optional explicit type annotation.', fa: 'برچسب تایپ اختیاری.' },
    ],
    examples: [
      {
        title: { en: 'Update a score variable', fa: 'به‌روزرسانی امتیاز' },
        code: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let name = "Ada"
    let score: u64 = 10
    score = score + 5
    std.sys.Stdio.write_out(name + ": " + std.text.show(score) + "\\n")?
}`,
        desc: { en: '`score` changes from 10 to 15 without needing `mut` on `let`.', fa: '`score` بدون نیاز به `mut` کنار `let` از ۱۰ می‌شه ۱۵.' },
        expectedOutput: ['Ada: 15'],
      },
    ],
    ref: [
      { syntax: 'let x = 1', en: 'Inferred local variable.', fa: 'متغیر با تایپ حدسی.', example: 'let x = 1' },
      { syntax: 'let x: u64 = 1', en: 'Explicitly typed variable.', fa: 'متغیر با تایپ صریح.', example: 'let x: u64 = 1' },
      { syntax: 'x = 2', en: 'Reassigns `x`.', fa: 'مقداردهی دوباره به `x`.', example: 'x = 2' },
    ],
    mistake: {
      title: { en: 'Writing `let mut` (Rust habit)', fa: 'نوشتن `let mut` (عادت Rust)' },
      wrong: 'let mut score = 10',
      right: 'let score = 10',
      en: 'Blood rejects `let mut` with `old_syntax`. Just write `let`.',
      fa: 'Blood عبارت `let mut` رو با خطای `old_syntax` رد می‌کنه. فقط `let` بنویس.',
    },
    comparison: {
      label: 'Rust',
      other: 'let mut score = 10;\nscore += 5;',
      blood: 'let score = 10\nscore = score + 5',
      note: { en: 'No `mut` on `let` and no mandatory semicolons.', fa: 'نه `mut` روی `let` لازمه، نه سمیکالن اجباریه.' },
    },
    walkthrough: [
      { line: 4, en: 'Binds `"Ada"` to `name`.', fa: '`"Ada"` رو توی `name` می‌ذاره.' },
      { line: 5, en: 'Binds `10` to `score`.', fa: '`10` رو توی `score` می‌ذاره.' },
      { line: 6, en: 'Reassigns `score` directly to `15`.', fa: '`score` مستقیم می‌شه `15`.' },
    ],
    glossary: [{ term: 'binding', en: 'Attaching a name to a value with `let`.', fa: 'وصل کردن یک اسم به یک مقدار با `let`.' }],
    quiz: [
      {
        q: { en: 'How do you make a changeable local variable in Blood v0.0.30?', fa: 'توی Blood v0.0.30 چطوری متغیر قابل تغییر می‌سازی؟' },
        options: [
          { en: 'let x = 1', fa: 'let x = 1' },
          { en: 'let mut x = 1', fa: 'let mut x = 1' },
          { en: 'var mut x = 1', fa: 'var mut x = 1' },
        ],
        correct: 0,
        why: { en: '`let` is already mutable; `let mut` is rejected.', fa: '`let` از اول قابل تغییره و `let mut` رد می‌شه.' },
      },
      {
        q: { en: 'What diagnostic does `let mut x = 1` trigger?', fa: '`let mut x = 1` چه خطایی می‌ده؟' },
        options: [
          { en: 'old_syntax', fa: 'old_syntax' },
          { en: 'bounds_check', fa: 'bounds_check' },
        ],
        correct: 0,
        why: { en: 'Older `let mut` syntax is flagged as `old_syntax`.', fa: 'نوشتار قدیمی `let mut` با `old_syntax` رد می‌شه.' },
      },
    ],
    breakFix: {
      prompt: { en: 'Remove the rejected `mut` keyword from `let`.', fa: 'کلمهٔ ردشدهٔ `mut` رو از کنار `let` بردار.' },
      broken: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let mut x: u64 = 3
    x = x + 4
    std.sys.Stdio.write_out(std.text.show(x) + "\\n")?
}`,
      fixed: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let x: u64 = 3
    x = x + 4
    std.sys.Stdio.write_out(std.text.show(x) + "\\n")?
}`,
      code: 'old_syntax',
      why: { en: 'Local `let` bindings are mutable by default in Blood.', fa: 'توی Blood متغیرهای `let` به‌صورت پیش‌فرض قابل تغییرن.' },
    },
    task: {
      prompt: { en: 'Create `let n: u64 = 20`, update it to `n + 22`, and print `42`.', fa: 'متغیر `let n: u64 = 20` بساز، عوضش کن به `n + 22` و `42` رو چاپ کن.' },
      starter: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let n: u64 = 20
    std.sys.Stdio.write_out(std.text.show(n) + "\\n")?
}`,
      solution: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let n: u64 = 20
    n = n + 22
    std.sys.Stdio.write_out(std.text.show(n) + "\\n")?
}`,
      hints: [{ en: 'Write `n = n + 22` before `write_out`.', fa: 'قبل از `write_out` بنویس `n = n + 22`.' }],
      expectedOutput: ['42'],
      forbiddenPatterns: [{ pattern: /\blet\s+mut\b/, reason: { en: 'Never use `let mut` in Blood.', fa: 'هیچ‌وقت از `let mut` توی Blood استفاده نکن.' } }],
      keyTakeaway: { en: 'Use plain `let` and reassign directly — no `let mut`.', fa: 'فقط `let` ساده بنویس و مستقیم عوضش کن — بدون `let mut`.' },
    },
  }),

  makeBloodLesson({
    id: 'integers',
    num: 8,
    chapter: 2,
    title: { en: 'Whole numbers: i64, u64, u8, isize, usize', fa: 'عددهای صحیح: i64، u64، u8، isize و usize' },
    short: { en: 'Integers', fa: 'عددهای صحیح' },
    summary: {
      en: 'Choose signed (`i*`) when values can be negative and unsigned (`u*`) for counts and indexes.',
      fa: 'وقتی عدد می‌تونه منفی باشه از `i*` و برای شمارش و ایندکس از `u*` استفاده کن.',
    },
    concept: { en: 'Integer types', fa: 'انواع عدد صحیح' },
    minutes: 8,
    opening: [
      {
        en: 'Computers store whole numbers in fixed-size boxes. The letter tells you whether negatives are allowed (`i` for signed, `u` for unsigned) and the number tells you the bit width (8, 16, 32, 64, 128).',
        fa: 'کامپیوتر عددهای صحیح رو توی جعبه‌های با اندازهٔ ثابت نگه می‌داره. حرف اول می‌گه منفی قبوله یا نه (`i` علامت‌دار، `u` بدون علامت) و عددش اندازه رو به بیت می‌گه.',
      },
      {
        en: 'When in doubt: use `i64` for general math that might go below zero, and `u64` or `usize` for non-negative counts and lengths.',
        fa: 'اگه مطمئن نیستی: برای حساب‌وکتاب‌هایی که ممکنه منفی بشن `i64` بزن و برای تعداد و طول غیرمنفی `u64` یا `usize`.',
      },
    ],
    subtopics: [
      {
        heading: { en: 'Signed vs unsigned', fa: 'علامت‌دار در برابر بدون علامت' },
        body: [{ en: '`i64` holds negative and positive numbers; `u64` starts at 0 and doubles the positive ceiling.', fa: '`i64` هم منفی می‌گیره هم مثبت؛ `u64` از ۰ شروع می‌شه و سقف مثبتش دو برابره.' }],
        code: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let temp: i64 = -5
    let count: u64 = 12
    std.sys.Stdio.write_out(std.text.show(temp) + " / " + std.text.show(count) + "\\n")?
}`,
      },
    ],
    syntax: 'let temp: i64 = -5\nlet len: usize = 3',
    syntaxParts: [
      { token: 'i64', en: '64-bit signed integer (negative allowed).', fa: 'صحیح ۶۴ بیتی علامت‌دار (منفی هم قبوله).' },
      { token: 'u64', en: '64-bit unsigned integer (0 and up).', fa: 'صحیح ۶۴ بیتی بدون علامت (از ۰ به بالا).' },
      { token: 'usize / isize', en: 'Pointer-sized integer for indexing.', fa: 'اندازهٔ اشاره‌گر برای ایندکس‌گذاری.' },
    ],
    examples: [
      {
        title: { en: 'Negative & positive integers', fa: 'عدد منفی و مثبت' },
        code: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let delta: i64 = -3
    let base: i64 = 10
    std.sys.Stdio.write_out(std.text.show(base + delta) + "\\n")?
}`,
        desc: { en: 'Adding `-3` to `10` gives `7`.', fa: 'جمع `-3` با `10` می‌شه `7`.' },
        expectedOutput: ['7'],
      },
    ],
    ref: [
      { syntax: 'i8..i128, isize', en: 'Signed whole numbers.', fa: 'عددهای صحیح علامت‌دار.', example: 'let d: i64 = -1' },
      { syntax: 'u8..u128, usize', en: 'Unsigned whole numbers.', fa: 'عددهای صحیح بدون علامت.', example: 'let n: u64 = 42' },
    ],
    mistake: {
      title: { en: 'Storing a negative in u64', fa: 'گذاشتن عدد منفی توی u64' },
      wrong: 'let temp: u64 = -5',
      right: 'let temp: i64 = -5',
      en: 'Unsigned types (`u*`) cannot represent negative numbers.',
      fa: 'نوع‌های بدون علامت (`u*`) نمی‌تونن عدد منفی نگه دارن.',
    },
    walkthrough: [
      { line: 4, en: '`i64` allows `-3`.', fa: '`i64` اجازهٔ `-3` می‌ده.' },
      { line: 6, en: 'Prints `7`.', fa: '`7` رو چاپ می‌کنه.' },
    ],
    quiz: [
      {
        q: { en: 'Which type allows `-10`?', fa: 'کدوم نوع می‌تونه `-10` نگه داره؟' },
        options: [{ en: 'i64', fa: 'i64' }, { en: 'u64', fa: 'u64' }, { en: 'u8', fa: 'u8' }],
        correct: 0,
        why: { en: '`i` stands for signed integer.', fa: '`i` نشانهٔ عدد علامت‌داره.' },
      },
      {
        q: { en: 'Which type fits a non-negative byte value 0–255?', fa: 'برای یه بایت ۰ تا ۲۵۵ کدوم نوع مناسبه؟' },
        options: [{ en: 'u8', fa: 'u8' }, { en: 'bool', fa: 'bool' }],
        correct: 0,
        why: { en: '`u8` holds values from 0 to 255.', fa: '`u8` از ۰ تا ۲۵۵ رو جا می‌ده.' },
      },
    ],
    breakFix: {
      prompt: { en: 'Change the type so `-4` fits cleanly.', fa: 'نوع رو عوض کن تا `-4` درست ذخیره بشه.' },
      broken: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let shift: u64 = -4
    std.sys.Stdio.write_out(std.text.show(shift) + "\\n")?
}`,
      fixed: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let shift: i64 = -4
    std.sys.Stdio.write_out(std.text.show(shift) + "\\n")?
}`,
      code: 'type_mismatch',
      why: { en: 'Use signed `i64` for negative numbers.', fa: 'برای عدد منفی از `i64` استفاده کن.' },
    },
    task: {
      prompt: { en: 'Store `-12` in `i64`, add `20`, and print `8`.', fa: 'عدد `-12` رو توی `i64` بذار، با `20` جمع کن و `8` چاپ کن.' },
      starter: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let start: i64 = -12
    std.sys.Stdio.write_out(std.text.show(start) + "\\n")?
}`,
      solution: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let start: i64 = -12
    let result: i64 = start + 20
    std.sys.Stdio.write_out(std.text.show(result) + "\\n")?
}`,
      hints: [{ en: 'Add `20` to `start` and show the result.', fa: '`start + 20` رو حساب کن و چاپ کن.' }],
      expectedOutput: ['8'],
      requiredTokens: ['i64'],
      keyTakeaway: { en: 'Pick `i64` when negatives exist; `u64`/`usize` for counts.', fa: 'برای منفی‌ها `i64`؛ برای شمارش `u64` یا `usize`.' },
    },
  }),

  makeBloodLesson({
    id: 'floats-and-as',
    num: 9,
    chapter: 2,
    title: { en: 'Decimals (f64, f32) and casting with as', fa: 'عددهای اعشاری (f64، f32) و تبدیل با as' },
    short: { en: 'Floats & as', fa: 'اعشاری و as' },
    summary: {
      en: 'Represent fractions with `f64` or `f32`, and convert explicitly with `as`.',
      fa: 'عددهای اعشاری رو با `f64` یا `f32` نگه دار و با `as` صریح تبدیلشون کن.',
    },
    concept: { en: 'Floats & as cast', fa: 'اعشاری و تبدیل as' },
    minutes: 8,
    opening: [
      {
        en: 'When you need decimal points (prices, ratios, temperatures), reach for `f64` (default precision) or `f32`.',
        fa: 'وقتی عدد اعشاری می‌خوای (قیمت، نسبت، دما)، سراغ `f64` (دقت استاندارد) یا `f32` برو.',
      },
      {
        en: 'Blood never silently mixes integer and float types. Use `value as f64` or `value as i64` to make conversions visible.',
        fa: 'Blood هیچ‌وقت یواشکی عدد صحیح و اعشاری رو قاطی نمی‌کنه. با `value as f64` یا `value as i64` تبدیل رو صریح بنویس.',
      },
    ],
    subtopics: [
      {
        heading: { en: 'Explicit numeric casts', fa: 'تبدیل صریح نوع عدد' },
        body: [{ en: 'Casting a float to an integer drops the decimal part (truncation).', fa: 'تبدیل اعشاری به صحیح بخش اعشاری رو حذف می‌کنه.' }],
        code: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let price: f64 = 19.9
    let whole: i64 = price as i64
    std.sys.Stdio.write_out(std.text.show(whole) + "\\n")?
}`,
      },
    ],
    syntax: 'let x: f64 = 3.5\nlet n: i64 = x as i64',
    syntaxParts: [
      { token: 'f64', en: '64-bit floating-point decimal.', fa: 'عدد اعشاری ۶۴ بیتی.' },
      { token: 'as', en: 'Explicit numeric conversion operator.', fa: 'عملگر تبدیل صریح نوع عدد.' },
    ],
    examples: [
      {
        title: { en: 'Truncating a decimal with as', fa: 'بریدن اعشار با as' },
        code: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let ratio: f64 = 7.8
    let floored: i64 = ratio as i64
    std.sys.Stdio.write_out(std.text.show(floored) + "\\n")?
}`,
        desc: { en: '`7.8 as i64` produces `7`.', fa: '`7.8 as i64` مقدار `7` می‌ده.' },
        expectedOutput: ['7'],
      },
    ],
    ref: [
      { syntax: 'f64 / f32', en: 'Floating-point numbers.', fa: 'عددهای اعشاری.', example: 'let pi: f64 = 3.14' },
      { syntax: 'x as i64', en: 'Convert numeric value to `i64`.', fa: 'تبدیل به `i64`.', example: '7.8 as i64' },
    ],
    mistake: {
      title: { en: 'Assuming `as i64` rounds to nearest', fa: 'تصور اینکه `as i64` گرد می‌کنه' },
      wrong: '// expects 7.9 as i64 == 8',
      right: '// 7.9 as i64 == 7 (truncates toward zero)',
      en: '`as` truncates the fraction rather than rounding.',
      fa: '`as` بخش اعشار رو می‌بره، گرد نمی‌کنه.',
    },
    walkthrough: [
      { line: 4, en: 'Stores decimal `7.8`.', fa: 'عدد اعشاری `7.8` رو ذخیره می‌کنه.' },
      { line: 5, en: 'Converts explicitly to `i64` (`7`).', fa: 'صریح تبدیلش می‌کنه به `i64` (`7`).' },
    ],
    quiz: [
      {
        q: { en: 'What does `9.9 as i64` produce?', fa: 'حاصل `9.9 as i64` چیه؟' },
        options: [{ en: '9', fa: '9' }, { en: '10', fa: '10' }],
        correct: 0,
        why: { en: 'Casting truncates the fractional part.', fa: 'تبدیل با `as` قسمت اعشاری رو حذف می‌کنه.' },
      },
      {
        q: { en: 'Which keyword converts a number between `f64` and `i64`?', fa: 'کدوم کلیدواژه عدد رو بین `f64` و `i64` تبدیل می‌کنه؟' },
        options: [{ en: 'as', fa: 'as' }, { en: 'cast', fa: 'cast' }],
        correct: 0,
        why: { en: 'Blood uses `as` for explicit numeric conversions.', fa: 'Blood از `as` برای تبدیل عددی صریح استفاده می‌کنه.' },
      },
    ],
    breakFix: {
      prompt: { en: 'Convert `score` explicitly with `as i64`.', fa: '`score` رو با `as i64` صریح تبدیل کن.' },
      broken: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let score: f64 = 12.7
    let shown: i64 = score as u64
    std.sys.Stdio.write_out(std.text.show(shown) + "\\n")?
}`,
      fixed: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let score: f64 = 12.7
    let shown: i64 = score as i64
    std.sys.Stdio.write_out(std.text.show(shown) + "\\n")?
}`,
      code: 'type_mismatch',
      why: { en: 'Match the cast target (`as i64`) with the variable type (`i64`).', fa: 'مقصد `as i64` رو با نوع متغیر `i64` هماهنگ کن.' },
    },
    task: {
      prompt: { en: 'Cast `15.6` to `i64` using `as` and print `15`.', fa: '`15.6` رو با `as` تبدیل کن به `i64` و `15` چاپ کن.' },
      starter: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let n: f64 = 15.6
    std.sys.Stdio.write_out(std.text.show(n) + "\\n")?
}`,
      solution: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let n: f64 = 15.6
    let whole: i64 = n as i64
    std.sys.Stdio.write_out(std.text.show(whole) + "\\n")?
}`,
      hints: [{ en: 'Write `let whole: i64 = n as i64`.', fa: 'بنویس `let whole: i64 = n as i64`.' }],
      expectedOutput: ['15'],
      requiredTokens: [' as '],
      keyTakeaway: { en: 'Always convert numeric types explicitly with `as`.', fa: 'نوع‌های عددی رو همیشه با `as` صریح تبدیل کن.' },
    },
  }),

  makeBloodLesson({
    id: 'booleans',
    num: 10,
    chapter: 2,
    title: { en: 'Booleans: true, false, &&, ||, !', fa: 'مقدارهای منطقی: true، false، &&، || و !' },
    short: { en: 'Booleans', fa: 'منطقی‌ها' },
    summary: {
      en: 'Represent yes/no decisions with `bool` and combine conditions with `&&`, `||`, and `!`.',
      fa: 'تصمیم‌های آره/نه رو با `bool` نگه دار و شرط‌ها رو با `&&`، `||` و `!` ترکیب کن.',
    },
    concept: { en: 'bool & logic', fa: 'bool و منطق' },
    minutes: 8,
    opening: [
      {
        en: 'A `bool` holds only two possible values: `true` or `false`. Comparisons like `score >= 60` produce a `bool`.',
        fa: 'نوع `bool` فقط دو تا مقدار داره: `true` یا `false`. مقایسه‌هایی مثل `score >= 60` یه `bool` برمی‌گردونن.',
      },
      {
        en: 'Combine checks with `&&` (both must be true), `||` (at least one true), and `!` (flip true ↔ false).',
        fa: 'شرط‌ها رو با `&&` (هر دو درست)، `||` (حداقل یکی درست) و `!` (برعکس کردن درست و غلط) ترکیب کن.',
      },
    ],
    subtopics: [
      {
        heading: { en: 'Combining conditions', fa: 'ترکیب کردن شرط‌ها' },
        body: [{ en: 'Boolean expressions keep `if` conditions crystal clear.', fa: 'عبارت‌های منطقی شرط‌های `if` رو شفاف و خوانا نگه می‌دارن.' }],
        code: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let logged_in: bool = true
    let is_admin: bool = false
    let can_edit = logged_in && !is_admin
    std.sys.Stdio.write_out(std.text.show(can_edit) + "\\n")?
}`,
      },
    ],
    syntax: 'let ok: bool = a && b || !c',
    syntaxParts: [
      { token: '&&', en: 'True only when both sides are true.', fa: 'وقتی درسته که هر دو طرف درست باشن.' },
      { token: '||', en: 'True when at least one side is true.', fa: 'وقتی درسته که حداقل یک طرف درست باشه.' },
      { token: '!', en: 'Negates a boolean.', fa: 'مقدار منطقی رو برعکس می‌کنه.' },
    ],
    examples: [
      {
        title: { en: 'AND / OR check', fa: 'بررسی با && و ||' },
        code: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let score: u64 = 80
    let passed = score >= 60 && score <= 100
    std.sys.Stdio.write_out(std.text.show(passed) + "\\n")?
}`,
        desc: { en: '80 is between 60 and 100, so it prints `true`.', fa: '۸۰ بین ۶۰ و ۱۰۰ هست، پس `true` چاپ می‌شه.' },
        expectedOutput: ['true'],
      },
    ],
    ref: [
      { syntax: 'a == b / a != b', en: 'Equal / not equal.', fa: 'برابر / نابرابر.', example: 'x == 5' },
      { syntax: '&& / || / !', en: 'Logical AND / OR / NOT.', fa: 'و / یا / نقیض منطقی.', example: 'a && !b' },
    ],
    mistake: {
      title: { en: 'Using `=` instead of `==`', fa: 'نوشتن `=` به‌جای `==`' },
      wrong: 'if score = 100 { ... }',
      right: 'if score == 100 { ... }',
      en: 'One `=` assigns a variable; two `==` compares two values.',
      fa: 'یه `=` مقدار می‌ذاره؛ دو تا `==` مقایسه می‌کنه.',
    },
    walkthrough: [
      { line: 5, en: 'Checks both bounds using `&&`.', fa: 'هر دو مرز رو با `&&` بررسی می‌کنه.' },
      { line: 6, en: 'Prints `true`.', fa: '`true` چاپ می‌شه.' },
    ],
    quiz: [
      {
        q: { en: 'What is `true && false`?', fa: 'حاصل `true && false` چیه؟' },
        options: [{ en: 'false', fa: 'false' }, { en: 'true', fa: 'true' }],
        correct: 0,
        why: { en: 'Both sides must be true for `&&`.', fa: 'برای `&&` هر دو طرف باید درست باشن.' },
      },
      {
        q: { en: 'What is `true || false`?', fa: 'حاصل `true || false` چیه؟' },
        options: [{ en: 'true', fa: 'true' }, { en: 'false', fa: 'false' }],
        correct: 0,
        why: { en: 'One true side is enough for `||`.', fa: 'برای `||` یکی هم درست باشه کافیه.' },
      },
    ],
    breakFix: {
      prompt: { en: 'Flip the wrong operator so `10` is NOT treated as less than `5`.', fa: 'عملگر رو طوری درست کن که خروجی `false` بشه.' },
      broken: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let ok = 10 > 5
    std.sys.Stdio.write_out(std.text.show(ok) + "\\n")?
}`,
      fixed: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let ok = 10 < 5
    std.sys.Stdio.write_out(std.text.show(ok) + "\\n")?
}`,
      code: 'logic_bug',
      why: { en: '`10 < 5` evaluates to `false`.', fa: '`10 < 5` مقدار `false` می‌ده.' },
    },
    task: {
      prompt: { en: 'Check whether `age >= 18 && has_id` and print `true`.', fa: 'بررسی کن `age >= 18 && has_id` و `true` چاپ کن.' },
      starter: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let age: u64 = 20
    let has_id: bool = true
    let allowed: bool = false
    std.sys.Stdio.write_out(std.text.show(allowed) + "\\n")?
}`,
      solution: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let age: u64 = 20
    let has_id: bool = true
    let allowed: bool = age >= 18 && has_id
    std.sys.Stdio.write_out(std.text.show(allowed) + "\\n")?
}`,
      hints: [{ en: 'Replace `false` with `age >= 18 && has_id`.', fa: '`false` رو با `age >= 18 && has_id` عوض کن.' }],
      expectedOutput: ['true'],
      requiredTokens: ['&&'],
      keyTakeaway: { en: '`bool` drives every branch in your program.', fa: 'تمام شاخه‌بندی‌های برنامه روی `bool` می‌چرخن.' },
    },
  }),

  makeBloodLesson({
    id: 'strings-basics',
    num: 11,
    chapter: 2,
    title: { en: 'Text with str, concat & escapes', fa: 'متن با str، اتصال و کاراکترهای فرار' },
    short: { en: 'Strings (str)', fa: 'متن (str)' },
    summary: {
      en: 'Store text in `str`, join pieces with `+`, and escape quotes or newlines cleanly.',
      fa: 'متن رو توی `str` بذار، تکه‌ها رو با `+` به هم بچسبون و کوتیشن و خط جدید رو درست بنویس.',
    },
    concept: { en: 'str & escapes', fa: 'str و فرارها' },
    minutes: 8,
    opening: [
      {
        en: 'Text values have type `str`. Inside double quotes you can write letters, numbers, and escape sequences like `\\n` (newline), `\\t` (tab), and `\\"` (literal quote).',
        fa: 'مقدارهای متنی نوع `str` دارن. داخل کوتیشن دوتایی می‌تونی حروف، عدد و نشونه‌هایی مثل `\\n` (خط جدید)، `\\t` (تب) و `\\"` (کوتیشن) بذاری.',
      },
      {
        en: 'To build a line from a number and text, convert the number with `std.text.show(...)` and join with `+`.',
        fa: 'برای چسبوندن عدد به متن، عدد رو با `std.text.show(...)` تبدیل به متن کن و با `+` بچسبون.',
      },
    ],
    subtopics: [
      {
        heading: { en: 'Escaping special characters', fa: 'نوشتن کاراکترهای خاص' },
        body: [{ en: 'A backslash `\\` tells Blood the next character has a special meaning.', fa: 'بک‌اسلش `\\` به Blood می‌گه کاراکتر بعدی معنی خاص داره.' }],
        code: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let msg: str = "He said \\"hi\\"\\n"
    std.sys.Stdio.write_out(msg)?
}`,
      },
    ],
    syntax: 'let s: str = "hi " + std.text.show(n)',
    syntaxParts: [
      { token: 'str', en: 'Text type in Blood.', fa: 'نوع دادهٔ متنی توی Blood.' },
      { token: 'std.text.show(n)', en: 'Converts a value to text.', fa: 'یه مقدار رو تبدیل به متن می‌کنه.' },
    ],
    examples: [
      {
        title: { en: 'Joining name and score', fa: 'چسبوندن اسم و امتیاز' },
        code: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let user: str = "Sara"
    let pts: u64 = 12
    std.sys.Stdio.write_out(user + " = " + std.text.show(pts) + "\\n")?
}`,
        desc: { en: 'Outputs `Sara = 12`.', fa: 'خروجی `Sara = 12` می‌ده.' },
        expectedOutput: ['Sara = 12'],
      },
    ],
    ref: [
      { syntax: '\\n', en: 'Newline', fa: 'خط جدید', example: '"a\\nb"' },
      { syntax: '\\"', en: 'Double quote', fa: 'کوتیشن دوتایی', example: '"\\"ok\\""' },
      { syntax: '\\\\', en: 'Literal backslash', fa: 'بک‌اسلش واقعی', example: '"C:\\\\dir"' },
    ],
    mistake: {
      title: { en: 'Unescaped quotes inside quotes', fa: 'کوتیشن بدون بک‌اسلش وسط متن' },
      wrong: 'let s = "say "hi""',
      right: 'let s = "say \\"hi\\""',
      en: 'An unescaped `"` ends the string early.',
      fa: 'کوتیشن بدون `\\` متن رو زودتر می‌بنده.',
    },
    walkthrough: [
      { line: 4, en: 'Stores `"Sara"` in `user`.', fa: '`"Sara"` رو توی `user` می‌ذاره.' },
      { line: 6, en: 'Converts `pts` with `std.text.show` and joins.', fa: '`pts` رو با `std.text.show` تبدیل و متصل می‌کنه.' },
    ],
    quiz: [
      {
        q: { en: 'How do you write a literal double quote inside `"..."`?', fa: 'چطوری داخل `"..."` یه کوتیشن واقعی بنویسیم؟' },
        options: [{ en: '\\"', fa: '\\"' }, { en: '""', fa: '""' }],
        correct: 0,
        why: { en: 'Prefix it with a backslash.', fa: 'یه بک‌اسلش قبلش بذار.' },
      },
      {
        q: { en: 'Which helper turns a number into text cleanly?', fa: 'کدوم ابزار عدد رو تبدیل به متن می‌کنه؟' },
        options: [{ en: 'std.text.show(n)', fa: 'std.text.show(n)' }, { en: 'n.to_lower()', fa: 'n.to_lower()' }],
        correct: 0,
        why: { en: '`std.text.show` formats values as `str`.', fa: '`std.text.show` مقدارها رو به شکل `str` درمیاره.' },
      },
    ],
    breakFix: {
      prompt: { en: 'Escape the inner quotes around `hi`.', fa: 'کوتیشن‌های دور `hi` رو با بک‌اسلش درست کن.' },
      broken: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("say "hi"\\n")?
}`,
      fixed: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("say \\"hi\\"\\n")?
}`,
      code: 'syntax_error',
      why: { en: 'Escape inner quotes with `\\"`.', fa: 'کوتیشن‌های داخلی رو با `\\"` بنویس.' },
    },
    task: {
      prompt: { en: 'Join `lang` and `ver` to print `Blood 30`.', fa: '`lang` و `ver` رو بچسبون تا `Blood 30` چاپ بشه.' },
      starter: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let lang: str = "Blood"
    let ver: u64 = 30
    std.sys.Stdio.write_out(lang + "\\n")?
}`,
      solution: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let lang: str = "Blood"
    let ver: u64 = 30
    std.sys.Stdio.write_out(lang + " " + std.text.show(ver) + "\\n")?
}`,
      hints: [{ en: 'Use `lang + " " + std.text.show(ver)`.', fa: 'از `lang + " " + std.text.show(ver)` استفاده کن.' }],
      expectedOutput: ['Blood 30'],
      requiredTokens: ['std.text.show'],
      keyTakeaway: { en: 'Use `std.text.show` when combining values with `str`.', fa: 'برای ترکیب عدد با متن از `std.text.show` استفاده کن.' },
    },
  }),

  makeBloodLesson({
    id: 'raw-strings',
    num: 12,
    chapter: 2,
    title: { en: 'Raw strings: r#"..."#', fa: 'رشته‌های خام: r#"..."#' },
    short: { en: 'Raw strings', fa: 'رشته خام' },
    summary: {
      en: 'Write paths, regexes, or JSON snippets without drowning in backslashes using raw strings.',
      fa: 'مسیر فایل‌ها، regex یا JSON رو بدون کلی بک‌اسلش با رشتهٔ خام بنویس.',
    },
    concept: { en: 'Raw string literals', fa: 'رشته‌های خام' },
    minutes: 6,
    simulatorRunnable: false,
    cliCommand: 'blood run',
    opening: [
      {
        en: 'Sometimes escaping every `\\` and `"` makes a string painful to read — especially JSON or file paths. Real Blood supports raw string literals `r#"..."#`.',
        fa: 'گاهی فرار دادن تک‌تک `\\` و `"` متن رو خیلی ناخوانا می‌کنه — مخصوصاً برای JSON یا مسیر فایل‌ها. Blood واقعی از رشتهٔ خام `r#"..."#` پشتیبانی می‌کنه.',
      },
      {
        en: 'This lesson is marked **Real Blood only** because the browser simulator does not yet parse `r#"..."#`. Run it with the real `blood run` CLI.',
        fa: 'این درس **فقط در Blood واقعی** هست چون شبیه‌ساز مرورگر هنوز `r#"..."#` رو پارس نمی‌کنه. با `blood run` واقعی اجراش کن.',
      },
    ],
    subtopics: [
      {
        heading: { en: 'JSON without escaping quotes', fa: 'JSON بدون فرار دادن کوتیشن' },
        body: [{ en: 'Everything inside `r#"..."#` is kept literally, quotes and backslashes included.', fa: 'همه‌چیز داخل `r#"..."#` دقیقاً همون‌طوری که هست نگه داشته می‌شه.' }],
        code: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let payload = r#"{"ok":true,"msg":"hi"}"#
    std.sys.Stdio.write_out(payload)?
    std.sys.Stdio.write_out("\\n")?
}`,
      },
    ],
    syntax: 'let raw = r#"{"key":"value"}"#',
    syntaxParts: [
      { token: 'r#"..."#', en: 'Raw string where `"` and `\\` stay literal.', fa: 'رشتهٔ خامی که `"` و `\\` داخلش دست‌نخورده می‌مونن.' },
    ],
    examples: [
      {
        title: { en: 'Raw JSON string', fa: 'رشتهٔ خام JSON' },
        code: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let j = r#"{"lang":"blood","ver":"0.0.30"}"#
    std.sys.Stdio.write_out(j)?
    std.sys.Stdio.write_out("\\n")?
}`,
        desc: { en: 'Run locally with `blood run`.', fa: 'روی سیستم خودت با `blood run` اجراش کن.' },
        realOnly: true,
        cliCommand: 'blood run',
      },
    ],
    ref: [
      { syntax: 'r#"..."#', en: 'Raw string ignoring escapes.', fa: 'رشتهٔ خام بدون پردازش escape.', example: 'r#"a\\nb"#' },
    ],
    mistake: {
      title: { en: 'Expecting \\n to make a newline in a raw string', fa: 'انتظار خط جدید از \\n توی رشته خام' },
      wrong: 'let s = r#"a\\nb"#  // stays literally a backslash + n',
      right: 'let s = "a\\nb"  // normal string for escapes',
      en: 'Raw strings disable escape sequences on purpose.',
      fa: 'رشته‌های خام به عمد کاراکترهای escape رو غیرفعال می‌کنن.',
    },
    walkthrough: [
      { line: 4, en: 'Quotes inside `r#"..."#` do not need `\\`.', fa: 'کوتیشن‌های داخل `r#"..."#` نیاز به `\\` ندارن.' },
      { line: 6, en: 'Add a normal `"\\n"` when you actually want a newline.', fa: 'وقتی واقعاً خط جدید می‌خوای از رشتهٔ معمولی `"\\n"` استفاده کن.' },
    ],
    quiz: [
      {
        q: { en: 'In `r#"a\\nb"#`, what is printed?', fa: 'توی `r#"a\\nb"#` چی چاپ می‌شه؟' },
        options: [
          { en: 'Literal `a\\nb` on one line', fa: 'دقیقاً `a\\nb` روی یک خط' },
          { en: '`a` and `b` on two lines', fa: '`a` و `b` روی دو خط' },
        ],
        correct: 0,
        why: { en: 'Raw strings treat backslashes as plain characters.', fa: 'توی رشتهٔ خام بک‌اسلش یه کاراکتر عادیه.' },
      },
      {
        q: { en: 'When is a raw string most useful?', fa: 'رشتهٔ خام کی بیشتر به کار میاد؟' },
        options: [{ en: 'JSON, paths, and regex text', fa: 'JSON، مسیر فایل و regex' }, { en: 'Adding two integers', fa: 'جمع دو تا عدد' }],
        correct: 0,
        why: { en: 'It removes backslash clutter.', fa: 'شلوغی بک‌اسلش‌ها رو کم می‌کنه.' },
      },
    ],
    breakFix: {
      prompt: { en: 'Close the raw string with matching `"#`.', fa: 'رشتهٔ خام رو با `"#` ببند.' },
      broken: 'let j = r#"{"ok":true}"',
      fixed: 'let j = r#"{"ok":true}"#',
      code: 'syntax_error',
      why: { en: 'Opening `r#"` requires closing `"#`.', fa: 'شروع `r#"` باید با `"#` بسته بشه.' },
    },
    task: {
      prompt: { en: 'Write a raw string holding `{"hello":"blood"}` (test locally with `blood run`).', fa: 'یه رشتهٔ خام بنویس که `{"hello":"blood"}` نگه داره (تست با `blood run`).' },
      starter: 'let j = ""',
      solution: 'let j = r#"{"hello":"blood"}"#',
      hints: [{ en: 'Wrap the JSON in `r#"` and `"#`.', fa: 'JSON رو بین `r#"` و `"#` بذار.' }],
      requiredTokens: ['r#"', '"#'],
      keyTakeaway: { en: 'Use `r#"..."#` for heavy quotes or backslashes; run with `blood run`.', fa: 'برای متن‌های پرکوتیشن از `r#"..."#` استفاده کن.' },
    },
  }),

  makeBloodLesson({
    id: 'operators-arithmetic',
    num: 13,
    chapter: 2,
    title: { en: 'Arithmetic operators & precedence', fa: 'عملگرهای ریاضی و اولویت عملگرها' },
    short: { en: 'Arithmetic', fa: 'ریاضی' },
    summary: {
      en: 'Compute with `+`, `-`, `*`, `/`, and `%`, and use parentheses when you want to be crystal clear.',
      fa: 'با `+`، `-`، `*`، `/` و `%` حساب کن و هر جا لازمه پرانتز بذار.',
    },
    concept: { en: '+ - * / %', fa: '+ - * / %' },
    minutes: 8,
    opening: [
      {
        en: 'Blood uses the standard arithmetic operators: `+` add, `-` subtract, `*` multiply, `/` divide, and `%` remainder (modulo).',
        fa: 'Blood از عملگرهای رایج ریاضی استفاده می‌کنه: `+` جمع، `-` تفریق، `*` ضرب، `/` تقسیم و `%` باقی‌مانده.',
      },
      {
        en: 'Multiplication and division run before addition and subtraction — and parentheses `( ... )` always override order.',
        fa: 'ضرب و تقسیم قبل از جمع و تفریق اجرا می‌شن — و پرانتز `( ... )` همیشه اولویت رو کنترل می‌کنه.',
      },
    ],
    subtopics: [
      {
        heading: { en: 'Remainder (%) for even/odd checks', fa: 'باقی‌مانده (%) برای زوج/فرد' },
        body: [{ en: '`n % 2 == 0` is true for every even number.', fa: '`n % 2 == 0` برای همهٔ عددهای زوج درسته.' }],
        code: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let rem = 17 % 5
    std.sys.Stdio.write_out(std.text.show(rem) + "\\n")?
}`,
      },
    ],
    syntax: 'let total = (price + fee) * count',
    syntaxParts: [
      { token: '%', en: 'Remainder after integer division.', fa: 'باقی‌ماندهٔ تقسیم صحیح.' },
      { token: '( )', en: 'Groups operations to control order.', fa: 'اولویت محاسبه رو مشخص می‌کنه.' },
    ],
    examples: [
      {
        title: { en: 'Parentheses change the answer', fa: 'پرانتز جواب رو عوض می‌کنه' },
        code: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let a = 2 + 3 * 4
    let b = (2 + 3) * 4
    std.sys.Stdio.write_out(std.text.show(a) + "-" + std.text.show(b) + "\\n")?
}`,
        desc: { en: 'Prints `14-20`.', fa: 'خروجی `14-20` می‌ده.' },
        expectedOutput: ['14-20'],
      },
    ],
    ref: [
      { syntax: '+ - * /', en: 'Basic arithmetic.', fa: 'چهار عمل اصلی.', example: '10 / 2' },
      { syntax: '%', en: 'Modulo / remainder.', fa: 'باقی‌مانده.', example: '17 % 5' },
    ],
    mistake: {
      title: { en: 'Dividing by zero', fa: 'تقسیم بر صفر' },
      wrong: 'let x = 10 / 0',
      right: 'if denom != 0 { 10 / denom } else { 0 }',
      en: 'Always guard division when the denominator could be zero.',
      fa: 'وقتی مخرج ممکنه صفر بشه همیشه اول چکش کن.',
    },
    walkthrough: [
      { line: 4, en: '`3 * 4` runs first → `2 + 12 = 14`.', fa: 'اول `3 * 4` حساب می‌شه ← `2 + 12 = 14`.' },
      { line: 5, en: '`(2 + 3)` runs first → `5 * 4 = 20`.', fa: 'اول `(2 + 3)` حساب می‌شه ← `5 * 4 = 20`.' },
    ],
    quiz: [
      {
        q: { en: 'What is `10 % 3`?', fa: 'حاصل `10 % 3` چیه؟' },
        options: [{ en: '1', fa: '1' }, { en: '3', fa: '3' }],
        correct: 0,
        why: { en: '3 fits into 10 three times with 1 left over.', fa: '۳ سه بار توی ۱۰ جا می‌شه و ۱ باقی می‌مونه.' },
      },
      {
        q: { en: 'What is `2 + 3 * 4`?', fa: 'حاصل `2 + 3 * 4` چیه؟' },
        options: [{ en: '14', fa: '14' }, { en: '20', fa: '20' }],
        correct: 0,
        why: { en: 'Multiplication runs before addition.', fa: 'ضرب زودتر از جمع اجرا می‌شه.' },
      },
    ],
    breakFix: {
      prompt: { en: 'Add parentheses so `10 + 5` doubles to `30`.', fa: 'پرانتز بذار تا `10 + 5` ضربدر ۲ بشه `30`.' },
      broken: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let total = 10 + 5 * 2
    std.sys.Stdio.write_out(std.text.show(total) + "\\n")?
}`,
      fixed: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let total = (10 + 5) * 2
    std.sys.Stdio.write_out(std.text.show(total) + "\\n")?
}`,
      code: 'logic_bug',
      why: { en: 'Wrap `10 + 5` in parentheses.', fa: '`10 + 5` رو بذار داخل پرانتز.' },
    },
    task: {
      prompt: { en: 'Compute the remainder of `29 % 6` and print `5`.', fa: 'باقی‌ماندهٔ `29 % 6` رو حساب کن و `5` چاپ کن.' },
      starter: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let rem = 0
    std.sys.Stdio.write_out(std.text.show(rem) + "\\n")?
}`,
      solution: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let rem = 29 % 6
    std.sys.Stdio.write_out(std.text.show(rem) + "\\n")?
}`,
      hints: [{ en: 'Replace `0` with `29 % 6`.', fa: '`0` رو با `29 % 6` عوض کن.' }],
      expectedOutput: ['5'],
      requiredTokens: ['%'],
      keyTakeaway: { en: 'Use parentheses when mixing `+`/`-` with `*`/`/`.', fa: 'وقتی `+`/`-` رو با `*`/`/` قاطی می‌کنی پرانتز بذار.' },
    },
  }),

  makeBloodLesson({
    id: 'if-else',
    num: 14,
    chapter: 2,
    title: { en: 'Branching with if / else if / else', fa: 'تصمیم‌گیری با if / else if / else' },
    short: { en: 'if / else', fa: 'if / else' },
    summary: {
      en: 'Choose between paths — and remember that `if` is an expression that produces a value.',
      fa: 'بین مسیرها تصمیم بگیر — و یادت باشه `if` توی Blood خودش یه مقدار برمی‌گردونه.',
    },
    concept: { en: 'if expressions', fa: 'عبارت if' },
    minutes: 9,
    opening: [
      {
        en: 'Programs make choices with `if`, `else if`, and `else`. No parentheses are required around the condition.',
        fa: 'برنامه با `if`، `else if` و `else` تصمیم می‌گیره. نیازی به پرانتز دور شرط نیست.',
      },
      {
        en: 'Even better, `if` is an expression: you can assign its result straight into a `let` variable.',
        fa: 'قشنگ‌تر اینکه `if` خودش یه عبارته: می‌تونی خروجی‌ش رو مستقیم بذاری توی یه متغیر `let`.',
      },
    ],
    subtopics: [
      {
        heading: { en: 'Using if as a value', fa: 'استفاده از if برای تولید مقدار' },
        body: [{ en: 'Both branches must return the same type.', fa: 'هر دو شاخه باید یه نوع مقدار برگردونن.' }],
        code: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let score: u64 = 75
    let label = if score >= 60 { "passed" } else { "retry" }
    std.sys.Stdio.write_out(label + "\\n")?
}`,
      },
    ],
    syntax: 'let label = if score >= 60 { "passed" } else { "retry" }',
    syntaxParts: [
      { token: 'if cond', en: 'Runs first block when `cond` is true.', fa: 'وقتی شرط درسته بلوک اول اجرا می‌شه.' },
      { token: 'else', en: 'Runs fallback block otherwise.', fa: 'وگرنه بلوک جایگزین اجرا می‌شه.' },
    ],
    examples: [
      {
        title: { en: 'Multi-branch grading', fa: 'نمره‌دهی چندشاخه‌ای' },
        code: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let score: u64 = 82
    if score >= 90 {
        std.sys.Stdio.write_out("A\\n")?
    } else if score >= 75 {
        std.sys.Stdio.write_out("B\\n")?
    } else {
        std.sys.Stdio.write_out("C\\n")?
    }
}`,
        desc: { en: 'Stops at the first matching branch (`B`).', fa: 'روی اولین شاخهٔ درست (`B`) متوقف می‌شه.' },
        expectedOutput: ['B'],
      },
    ],
    ref: [
      { syntax: 'if c { a } else { b }', en: 'Inline conditional expression.', fa: 'عبارت شرطی تک‌خطی.', example: 'if n > 0 { 1 } else { 0 }' },
    ],
    mistake: {
      title: { en: 'Mixing return types in if / else', fa: 'برگردوندن دو نوع متفاوت از if و else' },
      wrong: 'let x = if ok { 1 } else { "no" }',
      right: 'let x = if ok { "yes" } else { "no" }',
      en: 'Both branches must agree on one type.',
      fa: 'هر دو شاخه باید یک نوع خروجی داشته باشن.',
    },
    walkthrough: [
      { line: 5, en: '`82 >= 90` is false, so move on.', fa: '`82 >= 90` غلطه، پس می‌ره بعدی.' },
      { line: 7, en: '`82 >= 75` is true → prints `B`.', fa: '`82 >= 75` درسته ← `B` چاپ می‌شه.' },
    ],
    quiz: [
      {
        q: { en: 'Are parentheses required around the `if` condition in Blood?', fa: 'توی Blood دور شرط `if` پرانتز اجباریه؟' },
        options: [{ en: 'No', fa: 'نه' }, { en: 'Yes', fa: 'بله' }],
        correct: 0,
        why: { en: 'Write `if x > 0 { ... }` cleanly without outer parens.', fa: 'تمیز بنویس `if x > 0 { ... }` بدون پرانتز.' },
      },
      {
        q: { en: 'In `let x = if ok { a } else { b }`, what must be true about `a` and `b`?', fa: 'توی `let x = if ok { a } else { b }`، `a` و `b` باید چی باشن؟' },
        options: [{ en: 'Same type', fa: 'هم‌نوع' }, { en: 'Different types', fa: 'متفاوت' }],
        correct: 0,
        why: { en: '`x` can only have one static type.', fa: 'متغیر `x` فقط یک نوع مشخص می‌تونه داشته باشه.' },
      },
    ],
    breakFix: {
      prompt: { en: 'Make both branches return `str` so `let label` type-checks.', fa: 'هر دو شاخه رو `str` کن تا نوع `label` درست بشه.' },
      broken: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let ok = true
    let label = if ok { "yes" } else { 0 }
    std.sys.Stdio.write_out(label + "\\n")?
}`,
      fixed: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let ok = true
    let label = if ok { "yes" } else { "no" }
    std.sys.Stdio.write_out(label + "\\n")?
}`,
      code: 'type_mismatch',
      why: { en: 'Both branches must return `str`.', fa: 'هر دو شاخه باید `str` برگردونن.' },
    },
    task: {
      prompt: { en: 'Set `status` with `if temp > 30 { "hot" } else { "mild" }` and print `hot`.', fa: 'با `if temp > 30 { "hot" } else { "mild" }` مقدار `status` رو بساز و `hot` چاپ کن.' },
      starter: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let temp: u64 = 35
    let status = "todo"
    std.sys.Stdio.write_out(status + "\\n")?
}`,
      solution: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let temp: u64 = 35
    let status = if temp > 30 { "hot" } else { "mild" }
    std.sys.Stdio.write_out(status + "\\n")?
}`,
      hints: [{ en: 'Replace `"todo"` with the inline `if ... else ...` expression.', fa: '`"todo"` رو با عبارت `if ... else ...` عوض کن.' }],
      expectedOutput: ['hot'],
      requiredTokens: ['if ', 'else'],
      keyTakeaway: { en: '`if / else` is an expression — assign it directly.', fa: '`if / else` یه عبارته — مستقیم بذارش توی متغیر.' },
    },
  }),

  makeBloodLesson({
    id: 'match-basics',
    num: 15,
    chapter: 2,
    title: { en: 'Pattern matching with match', fa: 'تطبیق الگو با match' },
    short: { en: 'match basics', fa: 'مبانی match' },
    summary: {
      en: 'Replace long `if / else if` chains with `match` arms and a catch-all `_`.',
      fa: 'زنجیره‌های طولانی `if / else if` رو با شاخه‌های `match` و الگوی `_` جایگزین کن.',
    },
    concept: { en: 'match & _', fa: 'match و _' },
    minutes: 9,
    opening: [
      {
        en: '`match` compares a value against patterns from top to bottom and runs the first matching arm.',
        fa: '`match` یه مقدار رو از بالا به پایین با الگوها مقایسه می‌کنه و اولین شاخه‌ای که بخوره اجرا می‌شه.',
      },
      {
        en: 'Blood requires `match` to be exhaustive: every possible case must be covered, often with `_ => ...` at the end.',
        fa: 'Blood اجبار می‌کنه `match` کامل (exhaustive) باشه؛ یعنی همه حالت‌ها پوشش داده بشن — معمولاً با `_ => ...` در آخر.',
      },
    ],
    subtopics: [
      {
        heading: { en: 'Matching numbers or labels', fa: 'مچ کردن عددها یا برچسب‌ها' },
        body: [{ en: 'Each arm writes `pattern => value,` cleanly.', fa: 'هر شاخه به شکل `pattern => value,` نوشته می‌شه.' }],
        code: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let code: u64 = 2
    let name = match code {
        1 => "one",
        2 => "two",
        _ => "other",
    }
    std.sys.Stdio.write_out(name + "\\n")?
}`,
      },
    ],
    syntax: 'let out = match val {\n    1 => "one",\n    _ => "other",\n}',
    syntaxParts: [
      { token: '=>', en: 'Connects a pattern to its result.', fa: 'الگو رو به نتیجه وصل می‌کنه.' },
      { token: '_', en: 'Wildcard matching everything remaining.', fa: 'همه حالت‌های باقی‌مونده رو می‌گیره.' },
    ],
    examples: [
      {
        title: { en: 'HTTP-style status code match', fa: 'تطبیق کد وضعیت' },
        code: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let status: u64 = 200
    let text = match status {
        200 => "ok",
        404 => "missing",
        _ => "unknown",
    }
    std.sys.Stdio.write_out(text + "\\n")?
}`,
        desc: { en: 'Prints `ok`.', fa: 'خروجی `ok` می‌ده.' },
        expectedOutput: ['ok'],
      },
    ],
    ref: [
      { syntax: 'pat => expr,', en: 'Single match arm.', fa: 'یک شاخهٔ match.', example: '200 => "ok",' },
      { syntax: '_ => expr,', en: 'Fallback wildcard arm.', fa: 'شاخهٔ همه‌گیر.', example: '_ => "other",' },
    ],
    mistake: {
      title: { en: 'Forgetting the catch-all `_` arm', fa: 'فراموش کردن شاخهٔ `_`' },
      wrong: 'match n { 1 => "one", 2 => "two" }',
      right: 'match n { 1 => "one", 2 => "two", _ => "other" }',
      en: 'An integer has billions of values, so include `_` to stay exhaustive.',
      fa: 'عددها بی‌نهایت حالت دارن، پس حتماً `_` رو بذار تا match کامل باشه.',
    },
    walkthrough: [
      { line: 5, en: 'Checks `status` against each arm.', fa: '`status` رو با تک‌تک شاخه‌ها چک می‌کنه.' },
      { line: 6, en: '`200` matches immediately → `"ok"`.', fa: '`200` همون اول می‌خوره ← `"ok"`.' },
    ],
    quiz: [
      {
        q: { en: 'What does `_` mean inside a `match`?', fa: 'معنی `_` داخل `match` چیه؟' },
        options: [{ en: 'Matches any remaining value', fa: 'هر مقدار باقی‌مونده رو می‌گیره' }, { en: 'Exits the program', fa: 'برنامه رو می‌بنده' }],
        correct: 0,
        why: { en: '`_` is the wildcard catch-all pattern.', fa: '`_` الگوی همه‌گیره.' },
      },
      {
        q: { en: 'Can `match` be assigned directly to a `let` variable?', fa: 'می‌شه خروجی `match` رو مستقیم گذاشت توی `let`؟' },
        options: [{ en: 'Yes', fa: 'بله' }, { en: 'No', fa: 'نه' }],
        correct: 0,
        why: { en: '`match` is an expression just like `if`.', fa: '`match` هم مثل `if` یه عبارته.' },
      },
    ],
    breakFix: {
      prompt: { en: 'Add the missing `_ => "other",` arm to handle unmatched codes.', fa: 'شاخهٔ `_ => "other",` رو اضافه کن.' },
      broken: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let code: u64 = 99
    let label = match code {
        1 => "one",
    }
    std.sys.Stdio.write_out(label + "\\n")?
}`,
      fixed: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let code: u64 = 99
    let label = match code {
        1 => "one",
        _ => "other",
    }
    std.sys.Stdio.write_out(label + "\\n")?
}`,
      code: 'non_exhaustive',
      why: { en: 'Add `_ => "other",` so `99` matches cleanly.', fa: 'شاخهٔ `_ => "other",` رو اضافه کن تا `99` هندل بشه.' },
    },
    task: {
      prompt: { en: 'Match `day = 3` so `3 => "Wed"` prints `Wed`.', fa: 'روی `day = 3` یه `match` بنویس که `Wed` چاپ کنه.' },
      starter: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let day: u64 = 3
    let label = match day {
        1 => "Mon",
        _ => "Other",
    }
    std.sys.Stdio.write_out(label + "\\n")?
}`,
      solution: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let day: u64 = 3
    let label = match day {
        1 => "Mon",
        3 => "Wed",
        _ => "Other",
    }
    std.sys.Stdio.write_out(label + "\\n")?
}`,
      hints: [{ en: 'Add `3 => "Wed",` before `_ => "Other",`.', fa: 'قبل از `_ => "Other",` بنویس `3 => "Wed",`.' }],
      expectedOutput: ['Wed'],
      requiredTokens: ['match'],
      keyTakeaway: { en: 'Use `match` for clean, exhaustive branching.', fa: 'برای شاخه‌بندی تمیز و کامل از `match` استفاده کن.' },
    },
  }),

  makeBloodLesson({
    id: 'for-and-ranges',
    num: 16,
    chapter: 2,
    title: { en: 'Loops with for, 0..n and 1..=n', fa: 'حلقه‌ها با for، 0..n و 1..=n' },
    short: { en: 'for & ranges', fa: 'for و بازه‌ها' },
    summary: {
      en: 'Repeat work over half-open ranges (`0..n`) and inclusive ranges (`1..=n`).',
      fa: 'کارهای تکراری رو روی بازهٔ نیمه‌باز (`0..n`) و بازهٔ بسته (`1..=n`) انجام بده.',
    },
    concept: { en: 'for & ..=', fa: 'for و ..=' },
    minutes: 8,
    opening: [
      {
        en: '`for i in 0..3` runs for `0`, `1`, and `2` (stops before `3`).',
        fa: '`for i in 0..3` برای `0`، `1` و `2` اجرا می‌شه (قبل از `3` وایمیسته).',
      },
      {
        en: 'When you want the ending number included too, write `=`: `for i in 1..=4` runs for `1`, `2`, `3`, and `4`.',
        fa: 'وقتی خود عدد آخر رو هم می‌خوای، یه `=` اضافه کن: `for i in 1..=4` برای `1`، `2`، `3` و `4` اجرا می‌شه.',
      },
    ],
    subtopics: [
      {
        heading: { en: 'Exclusive vs inclusive', fa: 'نیمه‌باز در برابر شامل انتها' },
        body: [{ en: 'Choose `0..n` for indexes and `1..=n` when counting human-style 1 through n.', fa: 'برای ایندکس از `0..n` و برای شمارش معمولی ۱ تا n از `1..=n` استفاده کن.' }],
        code: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let sum: u64 = 0
    for i in 1..=4 {
        sum = sum + i
    }
    std.sys.Stdio.write_out(std.text.show(sum) + "\\n")?
}`,
      },
    ],
    syntax: 'for i in 1..=n { ... }',
    syntaxParts: [
      { token: '0..n', en: 'Runs from `0` up to `n - 1`.', fa: 'از `0` تا `n - 1`.' },
      { token: '1..=n', en: 'Runs from `1` through `n` inclusive.', fa: 'از `1` تا خود `n`.' },
    ],
    examples: [
      {
        title: { en: 'Sum 1..=4', fa: 'جمع ۱ تا ۴' },
        code: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let total: u64 = 0
    for i in 1..=4 {
        total = total + i
    }
    std.sys.Stdio.write_out(std.text.show(total) + "\\n")?
}`,
        desc: { en: '`1 + 2 + 3 + 4 = 10`.', fa: '`1 + 2 + 3 + 4 = 10`.' },
        expectedOutput: ['10'],
      },
    ],
    ref: [
      { syntax: 'a..b', en: 'Half-open range (`b` excluded).', fa: 'بازهٔ نیمه‌باز (`b` نیست).', example: '0..3 => 0,1,2' },
      { syntax: 'a..=b', en: 'Inclusive range (`b` included).', fa: 'بازهٔ بسته (`b` هست).', example: '1..=3 => 1,2,3' },
    ],
    mistake: {
      title: { en: 'Off-by-one confusion', fa: 'اشتباه یک واحدی در انتهای بازه' },
      wrong: 'for i in 1..4 { ... }  // misses 4!',
      right: 'for i in 1..=4 { ... }  // includes 4',
      en: 'Use `..=` when you want the upper bound visited.',
      fa: 'اگه خود عدد آخر رو می‌خوای، `..=` بنویس.',
    },
    walkthrough: [
      { line: 5, en: 'Visits `1`, `2`, `3`, and `4`.', fa: 'اعداد `1`، `2`، `3` و `4` رو می‌بینه.' },
      { line: 6, en: 'Accumulates into `total` (`10`).', fa: 'توی `total` جمع می‌کنه (`10`).' },
    ],
    quiz: [
      {
        q: { en: 'Which numbers does `1..=3` visit?', fa: '`1..=3` چه عددهایی رو می‌بینه؟' },
        options: [{ en: '1, 2, 3', fa: '1, 2, 3' }, { en: '1, 2', fa: '1, 2' }],
        correct: 0,
        why: { en: '`..=` includes the upper bound.', fa: '`..=` عدد آخر رو هم شامل می‌شه.' },
      },
      {
        q: { en: 'How many times does `for i in 0..5` run?', fa: '`for i in 0..5` چند بار اجرا می‌شه؟' },
        options: [{ en: '5 times', fa: '۵ بار' }, { en: '6 times', fa: '۶ بار' }],
        correct: 0,
        why: { en: '0, 1, 2, 3, 4 is five iterations.', fa: '۰، ۱، ۲، ۳، ۴ یعنی ۵ بار.' },
      },
    ],
    breakFix: {
      prompt: { en: 'Include `5` in the loop so the sum equals `15`.', fa: '`5` رو هم داخل حلقه بیار تا جمع بشه `15`.' },
      broken: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let sum: u64 = 0
    for i in 1..5 {
        sum = sum + i
    }
    std.sys.Stdio.write_out(std.text.show(sum) + "\\n")?
}`,
      fixed: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let sum: u64 = 0
    for i in 1..=5 {
        sum = sum + i
    }
    std.sys.Stdio.write_out(std.text.show(sum) + "\\n")?
}`,
      code: 'logic_bug',
      why: { en: 'Switch `1..5` to `1..=5`.', fa: '`1..5` رو تبدیل کن به `1..=5`.' },
    },
    task: {
      prompt: { en: 'Sum `1..=6` and print `21`.', fa: 'عددهای `1..=6` رو جمع بزن و `21` چاپ کن.' },
      starter: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let sum: u64 = 0
    for i in 1..=3 {
        sum = sum + i
    }
    std.sys.Stdio.write_out(std.text.show(sum) + "\\n")?
}`,
      solution: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let sum: u64 = 0
    for i in 1..=6 {
        sum = sum + i
    }
    std.sys.Stdio.write_out(std.text.show(sum) + "\\n")?
}`,
      hints: [{ en: 'Change `1..=3` to `1..=6`.', fa: '`1..=3` رو عوض کن به `1..=6`.' }],
      expectedOutput: ['21'],
      requiredTokens: ['..='],
      keyTakeaway: { en: '`0..n` excludes `n`; `1..=n` includes `n`.', fa: '`0..n` بدون `n`؛ `1..=n` با خود `n`.' },
    },
  }),

  makeBloodLesson({
    id: 'stateful-loop',
    num: 17,
    chapter: 2,
    title: { en: 'Stateful loop, continue(next) & labeled break', fa: 'حلقهٔ حالت‌دار loop، continue(next) و break برچسب‌دار' },
    short: { en: 'Stateful loop', fa: 'حلقه حالت‌دار' },
    summary: {
      en: 'Drive custom iteration cleanly with `loop (i: u64 = 0)`, `continue(i + 1)`, and `\'outer: loop`.',
      fa: 'حلقه‌های سفارشی رو با `loop (i: u64 = 0)`، `continue(i + 1)` و برچسب `\'outer: loop` کنترل کن.',
    },
    concept: { en: 'loop (...) / continue(...)', fa: 'loop (...) و continue(...)' },
    minutes: 10,
    opening: [
      {
        en: 'Real Blood has a signature loop form: `loop (i: u64 = 1) { ... continue(i + 1) }`. Instead of mutating a counter blindly, `continue(...)` passes the next loop state right back to the top.',
        fa: 'Blood واقعی یه حلقهٔ خیلی تمیز داره: `loop (i: u64 = 1) { ... continue(i + 1) }`. با `continue(...)` مقدار جدید رو صریح می‌فرستی به دور بعدی حلقه.',
      },
      {
        en: 'When nesting loops, attach a label like `\'outer:` and exit both layers at once with `break \'outer`.',
        fa: 'توی حلقه‌های تو در تو، با برچسبی مثل `\'outer:` و `break \'outer` می‌تونی از هر دو حلقه یه‌جا بیای بیرون.',
      },
    ],
    subtopics: [
      {
        heading: { en: 'Passing next state with continue(...)', fa: 'دادن مقدار دور بعد با continue(...)' },
        body: [{ en: 'Always include a `break` condition so the loop finishes.', fa: 'حتماً یه شرط `break` بذار تا حلقه تموم بشه.' }],
        code: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let total: u64 = 0
    loop (i: u64 = 1) {
        if i > 4 {
            break
        }
        total = total + i
        continue(i + 1)
    }
    std.sys.Stdio.write_out(std.text.show(total) + "\\n")?
}`,
      },
    ],
    syntax: "'outer: loop (i: u64 = 0) {\n    if done { break 'outer }\n    continue(i + 1)\n}",
    syntaxParts: [
      { token: 'loop (i: u64 = 0)', en: 'Declares loop state variable `i`.', fa: 'متغیر حالت حلقه رو تعریف می‌کنه.' },
      { token: 'continue(next)', en: 'Jumps to next iteration with new state.', fa: 'با مقدار جدید می‌ره دور بعدی.' },
      { token: "break 'outer", en: 'Breaks out of the labeled outer loop.', fa: 'از حلقهٔ بیرونیِ برچسب‌دار خارج می‌شه.' },
    ],
    examples: [
      {
        title: { en: 'Breaking out of nested loops', fa: 'خروج از حلقهٔ تو در تو' },
        code: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let hit: u64 = 0
    'outer: loop (i: u64 = 0) {
        if i >= 5 {
            break
        }
        for j in 0..5 {
            if i == 2 && j == 3 {
                hit = i * 10 + j
                break 'outer
            }
        }
        continue(i + 1)
    }
    std.sys.Stdio.write_out(std.text.show(hit) + "\\n")?
}`,
        desc: { en: 'Stops immediately at `(2, 3)` and prints `23`.', fa: 'بلافاصله روی `(2, 3)` می‌ایسته و `23` چاپ می‌کنه.' },
        expectedOutput: ['23'],
      },
    ],
    ref: [
      { syntax: 'loop (s = 0) { ... }', en: 'Stateful loop.', fa: 'حلقهٔ حالت‌دار.', example: 'continue(s + 1)' },
      { syntax: "break 'label", en: 'Exit labeled loop.', fa: 'خروج از حلقهٔ برچسب‌دار.', example: "break 'outer" },
    ],
    mistake: {
      title: { en: 'Forgetting `continue(i + 1)`', fa: 'یادت بره `continue(i + 1)` بنویسی' },
      wrong: 'loop (i: u64 = 0) { if i > 3 { break } }',
      right: 'loop (i: u64 = 0) { if i > 3 { break }\n continue(i + 1) }',
      en: 'Without `continue(i + 1)`, `i` stays `0` forever.',
      fa: 'بدون `continue(i + 1)` مقدار `i` برای همیشه `0` می‌مونه.',
    },
    walkthrough: [
      { line: 5, en: 'Labels the outer loop `\'outer` with state `i = 0`.', fa: 'حلقهٔ بیرونی با برچسب `\'outer` و `i = 0` شروع می‌شه.' },
      { line: 12, en: 'Jumps straight out of both loops.', fa: 'یک‌ضرب از هر دو حلقه خارج می‌شه.' },
    ],
    quiz: [
      {
        q: { en: 'What does `continue(i + 1)` do in a stateful `loop`?', fa: '`continue(i + 1)` توی حلقهٔ حالت‌دار چیکار می‌کنه؟' },
        options: [{ en: 'Restarts the loop with `i` set to `i + 1`', fa: 'حلقه رو با `i = i + 1` تکرار می‌کنه' }, { en: 'Exits the loop', fa: 'از حلقه خارج می‌شه' }],
        correct: 0,
        why: { en: '`continue(...)` supplies the next iteration’s state.', fa: '`continue(...)` مقدار دور بعدی رو پاس می‌ده.' },
      },
      {
        q: { en: 'How do you exit an outer loop from inside an inner loop?', fa: 'چطوری از داخل حلقهٔ درونی از حلقهٔ بیرونی خارج می‌شی؟' },
        options: [{ en: "break 'outer", fa: "break 'outer" }, { en: 'exit 2', fa: 'exit 2' }],
        correct: 0,
        why: { en: 'Label the outer loop and pass that label to `break`.', fa: 'به حلقهٔ بیرونی برچسب بزن و با `break` صداش کن.' },
      },
    ],
    breakFix: {
      prompt: { en: 'Advance `i` with `continue(i + 1)` so the loop terminates and prints `10`.', fa: 'با `continue(i + 1)` شمارنده رو ببر جلو تا حلقه تموم شه و `10` چاپ کنه.' },
      broken: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let total: u64 = 0
    loop (i: u64 = 1) {
        if i > 4 {
            break
        }
        total = total + i
        continue(i)
    }
    std.sys.Stdio.write_out(std.text.show(total) + "\\n")?
}`,
      fixed: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let total: u64 = 0
    loop (i: u64 = 1) {
        if i > 4 {
            break
        }
        total = total + i
        continue(i + 1)
    }
    std.sys.Stdio.write_out(std.text.show(total) + "\\n")?
}`,
      code: 'LoopLimit',
      why: { en: 'Passing `i` unchanged causes an infinite loop.', fa: 'پاس دادن همون `i` حلقهٔ بی‌نهایت می‌سازه.' },
    },
    task: {
      prompt: { en: 'Use a stateful `loop` to sum `1` through `5` and print `15`.', fa: 'با حلقهٔ حالت‌دار `loop` عددهای ۱ تا ۵ رو جمع بزن و `15` چاپ کن.' },
      starter: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let sum: u64 = 0
    loop (i: u64 = 1) {
        if i > 3 {
            break
        }
        sum = sum + i
        continue(i + 1)
    }
    std.sys.Stdio.write_out(std.text.show(sum) + "\\n")?
}`,
      solution: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let sum: u64 = 0
    loop (i: u64 = 1) {
        if i > 5 {
            break
        }
        sum = sum + i
        continue(i + 1)
    }
    std.sys.Stdio.write_out(std.text.show(sum) + "\\n")?
}`,
      hints: [{ en: 'Change `if i > 3` to `if i > 5`.', fa: '`if i > 3` رو بذار `if i > 5`.' }],
      expectedOutput: ['15'],
      requiredTokens: ['loop', 'continue('],
      keyTakeaway: { en: 'Stateful `loop` + `continue(next)` keeps loop state explicit.', fa: 'حلقهٔ حالت‌دار `loop` و `continue(next)` تغییر حالت رو کاملاً شفاف نگه می‌دارن.' },
    },
  }),

  makeBloodLesson({
    id: 'functions-tail',
    num: 18,
    chapter: 2,
    title: { en: 'Functions, return types & tail expressions', fa: 'تابع‌ها، نوع خروجی و عبارت پایانی (tail)' },
    short: { en: 'Functions & tail', fa: 'تابع‌ها' },
    summary: {
      en: 'Package reusable logic in `fn name(x: T) -> R` and return the last expression naturally without `return 0`.',
      fa: 'منطق قابل تکرار رو توی `fn name(x: T) -> R` بذار و مقدار آخر رو بدون `return` اضافی برگردون.',
    },
    concept: { en: 'fn & tail expr', fa: 'fn و tail expression' },
    minutes: 9,
    opening: [
      {
        en: 'A function takes inputs (parameters), runs code, and produces an output. Its signature declares every input type and the return type after `->`.',
        fa: 'یه تابع ورودی (پارامتر) می‌گیره، کدی اجرا می‌کنه و یه خروجی می‌ده. امضای تابع نوع هر ورودی و نوع خروجی (بعد از `->`) رو مشخص می‌کنه.',
      },
      {
        en: 'In idiomatic Blood, the last expression in a function body IS its return value (called a **tail expression**). Save `return` only for early exits.',
        fa: 'توی Blood خوش‌دست، آخرین عبارت داخل بدنهٔ تابع همون مقدار برگشتیشه (بهش می‌گن **tail expression**). `return` فقط برای خروج زودهنگام به کار میاد.',
      },
    ],
    subtopics: [
      {
        heading: { en: 'Clean tail expressions', fa: 'عبارت پایانی تمیز' },
        body: [{ en: 'Notice there is no `return` keyword needed on line 4.', fa: 'ببین توی خط ۴ اصلاً نیاز به `return` نیست.' }],
        code: `namespace t

fn double(n: u64) -> u64 {
    n * 2
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out(std.text.show(double(21)) + "\\n")?
}`,
      },
    ],
    syntax: 'fn add(a: u64, b: u64) -> u64 {\n    a + b\n}',
    syntaxParts: [
      { token: 'fn', en: 'Declares a function.', fa: 'یه تابع تعریف می‌کنه.' },
      { token: '-> u64', en: 'Declares the return type.', fa: 'نوع مقدار برگشتی رو می‌گه.' },
      { token: 'a + b', en: 'Tail expression returned automatically.', fa: 'عبارت پایانی که خودکار برگردونده می‌شه.' },
    ],
    examples: [
      {
        title: { en: 'Pure helper called from main', fa: 'تابع کمکی خالص' },
        code: `namespace t

fn add(a: u64, b: u64) -> u64 {
    a + b
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out(std.text.show(add(19, 23)) + "\\n")?
}`,
        desc: { en: 'Pure functions have no `needs` and no `fails`, making them trivial to reuse and test.', fa: 'تابع‌های خالص نه `needs` دارن نه `fails`؛ خیلی راحت تست و استفاده می‌شن.' },
        expectedOutput: ['42'],
      },
    ],
    ref: [
      { syntax: 'fn f(x: T) -> R { x }', en: 'Tail expression return.', fa: 'برگردوندن با عبارت پایانی.', example: 'fn id(n: u64) -> u64 { n }' },
    ],
    mistake: {
      title: { en: 'Writing `fn main() -> i64 { ... return 0 }`', fa: 'نوشتن `fn main() -> i64 { ... return 0 }`' },
      wrong: 'fn main() -> i64 {\n    return 0\n}',
      right: 'pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {\n    std.sys.Stdio.write_out("ok\\n")?\n}',
      en: 'Real Blood `main` does not end with `return 0`.',
      fa: '`main` توی Blood واقعی با `return 0` تموم نمی‌شه.',
    },
    walkthrough: [
      { line: 3, en: 'Takes two `u64` inputs, promises a `u64` output.', fa: 'دو تا `u64` می‌گیره و یک `u64` قول می‌ده.' },
      { line: 4, en: '`a + b` is returned directly as a tail expression.', fa: '`a + b` مستقیم به عنوان tail expression برمی‌گرده.' },
    ],
    quiz: [
      {
        q: { en: 'How do Blood functions normally return their final value?', fa: 'تابع‌های Blood معمولاً چطوری مقدار نهایی رو برمی‌گردونن؟' },
        options: [{ en: 'With a tail expression (last line)', fa: 'با عبارت پایانی (آخرین خط)' }, { en: 'With mandatory `return 0`', fa: 'با `return 0` اجباری' }],
        correct: 0,
        why: { en: 'The last expression in the block is returned automatically.', fa: 'آخرین عبارت بلوک خودکار برگردونده می‌شه.' },
      },
      {
        q: { en: 'Does a pure math function need `needs { std.sys.Stdio }`?', fa: 'آیا یه تابع ریاضی خالص نیاز به `needs { std.sys.Stdio }` داره؟' },
        options: [{ en: 'No', fa: 'نه' }, { en: 'Yes', fa: 'بله' }],
        correct: 0,
        why: { en: 'Only declare effects that the function actually uses.', fa: 'فقط اثرهایی رو بنویس که تابع واقعاً مصرف می‌کنه.' },
      },
    ],
    breakFix: {
      prompt: { en: 'Add the missing `-> u64` return type to `square`.', fa: 'نوع خروجی `-> u64` رو به `square` اضافه کن.' },
      broken: `namespace t

fn square(n: u64) {
    n * n
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out(std.text.show(square(5)) + "\\n")?
}`,
      fixed: `namespace t

fn square(n: u64) -> u64 {
    n * n
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out(std.text.show(square(5)) + "\\n")?
}`,
      code: 'type_mismatch',
      why: { en: 'Functions returning values declare `-> Type`.', fa: 'تابعی که مقدار برمی‌گردونه باید `-> Type` داشته باشه.' },
    },
    task: {
      prompt: { en: 'Write `fn triple(n: u64) -> u64` with a tail expression and print `triple(9)` (`27`).', fa: 'تابع `fn triple(n: u64) -> u64` با tail expression بنویس و `triple(9)` (`27`) چاپ کن.' },
      starter: `namespace t

fn triple(n: u64) -> u64 {
    n
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out(std.text.show(triple(9)) + "\\n")?
}`,
      solution: `namespace t

fn triple(n: u64) -> u64 {
    n * 3
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out(std.text.show(triple(9)) + "\\n")?
}`,
      hints: [{ en: 'Return `n * 3` on the last line of `triple`.', fa: 'توی خط آخر `triple` بنویس `n * 3`.' }],
      expectedOutput: ['27'],
      requiredTokens: ['fn triple', '-> u64'],
      forbiddenPatterns: [{ pattern: /\breturn\s+0\b/, reason: { en: 'Do not write `return 0` in Blood.', fa: 'توی Blood `return 0` ننویس.' } }],
      keyTakeaway: { en: 'Tail expressions keep functions short and idiomatic.', fa: 'عبارت‌های پایانی تابع‌ها رو کوتاه و خوش‌دست نگه می‌دارن.' },
    },
  }),
];
