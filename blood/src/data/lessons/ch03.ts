import { makeBloodLesson, type FullBloodLesson } from './types';

export const CH03_LESSONS: FullBloodLesson[] = [
  makeBloodLesson({
    id: 'tuples',
    num: 19,
    chapter: 3,
    title: { en: 'Tuples & destructuring', fa: 'تاپل‌ها و باز کردن مقدارها (destructuring)' },
    short: { en: 'Tuples', fa: 'تاپل‌ها' },
    summary: {
      en: 'Bundle two or more values quickly with `(a, b)`, read with `.0`, or unpack with `let (a, b) = pair`.',
      fa: 'دو یا چند مقدار رو سریع با `(a, b)` کنار هم بذار، با `.0` بخون یا با `let (a, b) = pair` بازش کن.',
    },
    concept: { en: 'Tuples', fa: 'تاپل' },
    minutes: 8,
    opening: [
      {
        en: 'When you want to group two or three values without naming a whole struct, use a **tuple**: `(10, 20)` or `("Ada", 95)`.',
        fa: 'وقتی می‌خوای دو سه تا مقدار رو بدون ساختن `struct` جدید کنار هم بذاری، از **تاپل** استفاده کن: `(10, 20)` یا `("Ada", 95)`.',
      },
      {
        en: 'Access fields by position (`pair.0`, `pair.1`) or unpack them straight into named variables with `let (x, y) = pair`.',
        fa: 'به خونه‌هاش با شماره (`.0`، `.1`) دسترسی داری یا می‌تونی با `let (x, y) = pair` مستقیم بریزیشون توی متغیرهای اسم‌دار.',
      },
    ],
    subtopics: [
      {
        heading: { en: 'Index access vs destructuring', fa: 'دسترسی عددی یا باز کردن مستقیم' },
        body: [{ en: 'Destructuring gives meaningful names immediately.', fa: 'باز کردن مستقیم باعث می‌شه همون لحظه اسم معنی‌دار بدی.' }],
        code: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let pair = (10, 20)
    let (x, y) = pair
    std.sys.Stdio.write_out(std.text.show(pair.0) + "-" + std.text.show(x + y) + "\\n")?
}`,
      },
    ],
    syntax: 'let pair = (10, 20)\nlet (a, b) = pair',
    syntaxParts: [
      { token: '(10, 20)', en: 'Tuple literal with two elements.', fa: 'یه تاپل دوتایی.' },
      { token: 'pair.0', en: 'First element (0-based).', fa: 'عنصر اول (شمارش از صفر).' },
      { token: 'let (a, b)', en: 'Unpacks both values into variables.', fa: 'هر دو مقدار رو باز می‌کنه توی متغیر.' },
    ],
    examples: [
      {
        title: { en: 'Unpacking coordinates', fa: 'باز کردن مختصات' },
        code: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let point = (3, 4)
    let (x, y) = point
    std.sys.Stdio.write_out(std.text.show(x) + "," + std.text.show(y) + "\\n")?
}`,
        desc: { en: 'Prints `3,4`.', fa: 'خروجی `3,4` می‌ده.' },
        expectedOutput: ['3,4'],
      },
    ],
    ref: [
      { syntax: '(a, b)', en: '2-element tuple.', fa: 'تاپل دوتایی.', example: '(1, "ok")' },
      { syntax: 't.0 / t.1', en: 'Positional access.', fa: 'دسترسی با موقعیت.', example: 'point.0' },
    ],
    mistake: {
      title: { en: 'Using 1-based tuple index', fa: 'شمارش تاپل از ۱' },
      wrong: 'let first = pair.1  // actually the second!',
      right: 'let first = pair.0  // first element',
      en: 'Tuple positions always start at `0`.',
      fa: 'شمارش خونه‌های تاپل همیشه از `0` شروع می‌شه.',
    },
    walkthrough: [
      { line: 4, en: 'Creates tuple `(3, 4)`.', fa: 'تاپل `(3, 4)` می‌سازه.' },
      { line: 5, en: 'Binds `x = 3` and `y = 4`.', fa: '`x = 3` و `y = 4` رو جدا می‌کنه.' },
    ],
    quiz: [
      {
        q: { en: 'In `let t = (7, 9)`, what is `t.0`?', fa: 'توی `let t = (7, 9)` مقدار `t.0` چیه؟' },
        options: [{ en: '7', fa: '7' }, { en: '9', fa: '9' }],
        correct: 0,
        why: { en: 'Tuple indexing is 0-based.', fa: 'شمارش تاپل از صفره.' },
      },
      {
        q: { en: 'When should you switch from a tuple to a `struct`?', fa: 'کی بهتره به‌جای تاپل از `struct` استفاده کنی؟' },
        options: [{ en: 'When named fields make the data clearer', fa: 'وقتی اسم فیلدها کد رو خواناتر می‌کنه' }, { en: 'Never', fa: 'هیچ‌وقت' }],
        correct: 0,
        why: { en: 'Named fields beat `.2` and `.3` in larger code.', fa: 'فیلد اسم‌دار خیلی بهتر از `.2` و `.3` هست.' },
      },
    ],
    breakFix: {
      prompt: { en: 'Read element `.0` instead of `.1` to print `5`.', fa: 'به جای `.1` عنصر `.0` رو بخون تا `5` چاپ بشه.' },
      broken: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let t = (5, 99)
    std.sys.Stdio.write_out(std.text.show(t.1) + "\\n")?
}`,
      fixed: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let t = (5, 99)
    std.sys.Stdio.write_out(std.text.show(t.0) + "\\n")?
}`,
      code: 'logic_bug',
      why: { en: 'The first tuple slot is `.0`.', fa: 'اولین خونهٔ تاپل `.0` است.' },
    },
    task: {
      prompt: { en: 'Destructure `(6, 7)` into `a` and `b` and print `13`.', fa: 'تاپل `(6, 7)` رو باز کن توی `a` و `b` و `13` چاپ کن.' },
      starter: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let pair = (6, 7)
    std.sys.Stdio.write_out(std.text.show(pair.0) + "\\n")?
}`,
      solution: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let pair = (6, 7)
    let (a, b) = pair
    std.sys.Stdio.write_out(std.text.show(a + b) + "\\n")?
}`,
      hints: [{ en: 'Write `let (a, b) = pair` then print `a + b`.', fa: 'بنویس `let (a, b) = pair` و بعد `a + b` رو چاپ کن.' }],
      expectedOutput: ['13'],
      requiredTokens: ['let ('],
      keyTakeaway: { en: 'Tuples group small anonymous pairs cleanly.', fa: 'تاپل‌ها برای جفت‌های کوچیک خیلی جمع‌وجورن.' },
    },
  }),

  makeBloodLesson({
    id: 'structs-basics',
    num: 20,
    chapter: 3,
    title: { en: 'Structs: modeling named records', fa: 'Struct: مدل‌سازی داده‌های اسم‌دار' },
    short: { en: 'Structs', fa: 'Struct' },
    summary: {
      en: 'Group related fields under a clear type name with `struct`.',
      fa: 'فیلدهای مرتبط رو با `struct` زیر یک اسم مشخص جمع کن.',
    },
    concept: { en: 'struct', fa: 'struct' },
    minutes: 9,
    opening: [
      {
        en: 'When data belongs together — like a player’s name and score — define a `struct`. Each field has a name and a type.',
        fa: 'وقتی چند تا داده به هم ربط دارن — مثل اسم بازیکن و امتیازش — یه `struct` بساز. هر فیلد اسم و نوع خودش رو داره.',
      },
      {
        en: 'Create a value with `Player { name: "Ada", score: 80 }` and read fields with dot syntax: `p.name`.',
        fa: 'با `Player { name: "Ada", score: 80 }` یه نمونه می‌سازی و با نقطه می‌خونیش: `p.name`.',
      },
    ],
    subtopics: [
      {
        heading: { en: 'Defining and constructing', fa: 'تعریف و ساخت نمونه' },
        body: [{ en: 'Type names use `PascalCase`; field names use `snake_case`.', fa: 'اسم نوع `PascalCase` و اسم فیلدها `snake_case` هست.' }],
        code: `namespace t

struct Player {
    name: str,
    score: u64,
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let p = Player { name: "Ada", score: 80 }
    std.sys.Stdio.write_out(p.name + ": " + std.text.show(p.score) + "\\n")?
}`,
      },
    ],
    syntax: 'struct Point { x: u64, y: u64 }\nlet p = Point { x: 1, y: 2 }',
    syntaxParts: [
      { token: 'struct', en: 'Declares a named record type.', fa: 'یه نوع رکورد اسم‌دار تعریف می‌کنه.' },
      { token: 'p.x', en: 'Reads field `x` from `p`.', fa: 'فیلد `x` رو از `p` می‌خونه.' },
    ],
    examples: [
      {
        title: { en: 'Player record', fa: 'رکورد بازیکن' },
        code: `namespace t

struct Player { name: str, score: u64 }

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let p = Player { name: "Ada", score: 80 }
    std.sys.Stdio.write_out(p.name + ": " + std.text.show(p.score) + "\\n")?
}`,
        desc: { en: 'Prints `Ada: 80`.', fa: 'خروجی `Ada: 80` می‌ده.' },
        expectedOutput: ['Ada: 80'],
      },
    ],
    ref: [
      { syntax: 'struct T { f: U }', en: 'Define struct.', fa: 'تعریف struct.', example: 'struct User { name: str }' },
      { syntax: 'T { f: val }', en: 'Construct struct.', fa: 'ساخت نمونه.', example: 'User { name: "Ali" }' },
    ],
    mistake: {
      title: { en: 'Omitting a required field', fa: 'جا انداختن یکی از فیلدها' },
      wrong: 'let p = Player { name: "Ada" }',
      right: 'let p = Player { name: "Ada", score: 0 }',
      en: 'Every field must be initialized when constructing a struct.',
      fa: 'موقع ساخت struct باید همهٔ فیلدها مقدار داشته باشن.',
    },
    walkthrough: [
      { line: 3, en: 'Defines `Player` with `name` and `score`.', fa: '`Player` رو با دو فیلد تعریف می‌کنه.' },
      { line: 6, en: 'Creates a `Player` instance.', fa: 'یه نمونه `Player` می‌سازه.' },
    ],
    quiz: [
      {
        q: { en: 'How do you access field `score` on `p`?', fa: 'چطوری به فیلد `score` روی `p` دسترسی داری؟' },
        options: [{ en: 'p.score', fa: 'p.score' }, { en: 'p->score', fa: 'p->score' }],
        correct: 0,
        why: { en: 'Blood uses dot notation for fields.', fa: 'Blood از نقطه برای فیلدها استفاده می‌کنه.' },
      },
      {
        q: { en: 'Can you omit fields without defaults when constructing a struct?', fa: 'می‌شه موقع ساخت struct بعضی فیلدها رو بدون مقدار ول کرد؟' },
        options: [{ en: 'No', fa: 'نه' }, { en: 'Yes', fa: 'بله' }],
        correct: 0,
        why: { en: 'All fields must be provided.', fa: 'همهٔ فیلدها باید مقدار بگیرن.' },
      },
    ],
    breakFix: {
      prompt: { en: 'Supply the missing `score: 10` field.', fa: 'فیلد جاافتادهٔ `score: 10` رو اضافه کن.' },
      broken: `namespace t

struct Player { name: str, score: u64 }

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let p = Player { name: "Ada" }
    std.sys.Stdio.write_out(p.name + "\\n")?
}`,
      fixed: `namespace t

struct Player { name: str, score: u64 }

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let p = Player { name: "Ada", score: 10 }
    std.sys.Stdio.write_out(p.name + "\\n")?
}`,
      code: 'type_mismatch',
      why: { en: 'Provide every field defined in `Player`.', fa: 'همهٔ فیلدهای `Player` باید مقدار بگیرن.' },
    },
    task: {
      prompt: { en: 'Define `struct Book { title: str, pages: u64 }`, build one with `120` pages, and print `120`.', fa: '`struct Book { title: str, pages: u64 }` بساز، یه نمونه با `120` صفحه درست کن و `120` چاپ کن.' },
      starter: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("0\\n")?
}`,
      solution: `namespace t

struct Book { title: str, pages: u64 }

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let b = Book { title: "Blood", pages: 120 }
    std.sys.Stdio.write_out(std.text.show(b.pages) + "\\n")?
}`,
      hints: [{ en: 'Declare `struct Book` above `main`, then build `b`.', fa: '`struct Book` رو بالای `main` تعریف کن و بعد `b` رو بساز.' }],
      expectedOutput: ['120'],
      requiredTokens: ['struct Book'],
      keyTakeaway: { en: 'Structs turn loose variables into self-documenting types.', fa: 'struct متغیرهای پراکنده رو تبدیل به نوع‌های خوانا می‌کنه.' },
    },
  }),

  makeBloodLesson({
    id: 'struct-update',
    num: 21,
    chapter: 3,
    title: { en: 'Struct update syntax: { x: 9, ..old }', fa: 'به‌روزرسانی struct با { x: 9, ..old }' },
    short: { en: 'Struct update', fa: 'آپدیت struct' },
    summary: {
      en: 'Build a modified copy of a struct without retyping every unchanged field.',
      fa: 'یه نسخهٔ تغییریافته از struct بساز بدون اینکه همهٔ فیلدهای قبلی رو دوباره تایپ کنی.',
    },
    concept: { en: '..base spread', fa: 'الگوی ..base' },
    minutes: 7,
    opening: [
      {
        en: 'When a struct has five fields and only one needs to change, use struct update syntax: `Point { x: 9, ..old }`.',
        fa: 'وقتی یه struct پنج تا فیلد داره و فقط یکی‌ش عوض می‌شه، بنویس: `Point { x: 9, ..old }`.',
      },
    ],
    subtopics: [
      {
        heading: { en: 'Override only what changed', fa: 'فقط فیلدی که عوض شده رو بنویس' },
        body: [{ en: 'Fields listed before `..old` override the copied fields from `old`.', fa: 'فیلدهایی که قبل از `..old` میان جایگزین مقدار قبلی می‌شن.' }],
        code: `namespace t

struct Point { x: u64, y: u64 }

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let p = Point { x: 1, y: 2 }
    let q = Point { x: 9, ..p }
    std.sys.Stdio.write_out(std.text.show(q.x) + "-" + std.text.show(q.y) + "\\n")?
}`,
      },
    ],
    syntax: 'let next = Row { n: 6, ..old }',
    syntaxParts: [{ token: '..old', en: 'Copies all remaining fields from `old`.', fa: 'بقیهٔ فیلدها رو از `old` کپی می‌کنه.' }],
    examples: [
      {
        title: { en: 'Updating x while keeping y', fa: 'تغییر x و حفظ y' },
        code: `namespace t

struct Point { x: u64, y: u64 }

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let p = Point { x: 1, y: 2 }
    let q = Point { x: 9, ..p }
    std.sys.Stdio.write_out(std.text.show(q.x) + "-" + std.text.show(q.y) + "\\n")?
}`,
        desc: { en: 'Prints `9-2`.', fa: 'خروجی `9-2` می‌ده.' },
        expectedOutput: ['9-2'],
      },
    ],
    ref: [{ syntax: 'T { f: v, ..base }', en: 'Struct update syntax.', fa: 'ساخت نسخهٔ تغییریافته.', example: 'Point { x: 9, ..p }' }],
    mistake: {
      title: { en: 'Writing `...p` (three dots like JS)', fa: 'نوشتن `...p` (سه نقطه مثل JS)' },
      wrong: 'Point { x: 9, ...p }',
      right: 'Point { x: 9, ..p }',
      en: 'Blood uses two dots `..`, not three.',
      fa: 'Blood از دو نقطه `..` استفاده می‌کنه، نه سه نقطه.',
    },
    walkthrough: [{ line: 7, en: 'Overrides `x` to `9` and keeps `y: 2` from `p`.', fa: '`x` رو می‌ذاره `9` و `y: 2` رو از `p` نگه می‌داره.' }],
    quiz: [
      {
        q: { en: 'How many dots does struct update syntax use in Blood?', fa: 'توی به‌روزرسانی struct چند تا نقطه داریم؟' },
        options: [{ en: 'Two (`..base`)', fa: 'دو تا (`..base`)' }, { en: 'Three (`...base`)', fa: 'سه تا (`...base`)' }],
        correct: 0,
        why: { en: 'Always `..base`.', fa: 'همیشه `..base`.' },
      },
      {
        q: { en: 'In `let q = Point { x: 9, ..p }` where `p = { x: 1, y: 2 }`, what is `q.y`?', fa: 'توی `let q = Point { x: 9, ..p }` مقدار `q.y` چیه؟' },
        options: [{ en: '2', fa: '2' }, { en: '9', fa: '9' }],
        correct: 0,
        why: { en: '`y` comes from `p`.', fa: '`y` از `p` کپی می‌شه.' },
      },
    ],
    breakFix: {
      prompt: { en: 'Replace `...p` with `..p`.', fa: '`...p` رو با `..p` عوض کن.' },
      broken: 'let q = Point { x: 9, ...p }',
      fixed: 'let q = Point { x: 9, ..p }',
      code: 'syntax_error',
      why: { en: 'Use two dots `..p`.', fa: 'از دو نقطه `..p` استفاده کن.' },
    },
    task: {
      prompt: { en: 'Create `q` from `p` with `y: 8` using `..p`, and print `1-8`.', fa: 'از `p` با `..p` یه `q` بساز که `y: 8` باشه و `1-8` چاپ کن.' },
      starter: `namespace t

struct Point { x: u64, y: u64 }

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let p = Point { x: 1, y: 2 }
    let q = Point { x: 1, y: 2 }
    std.sys.Stdio.write_out(std.text.show(q.x) + "-" + std.text.show(q.y) + "\\n")?
}`,
      solution: `namespace t

struct Point { x: u64, y: u64 }

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let p = Point { x: 1, y: 2 }
    let q = Point { y: 8, ..p }
    std.sys.Stdio.write_out(std.text.show(q.x) + "-" + std.text.show(q.y) + "\\n")?
}`,
      hints: [{ en: 'Write `let q = Point { y: 8, ..p }`.', fa: 'بنویس `let q = Point { y: 8, ..p }`.' }],
      expectedOutput: ['1-8'],
      requiredTokens: ['..p'],
      keyTakeaway: { en: 'Use `..base` to update one field cleanly.', fa: 'با `..base` فقط همون فیلد تغییریافته رو بنویس.' },
    },
  }),

  makeBloodLesson({
    id: 'methods',
    num: 22,
    chapter: 3,
    title: { en: 'Methods: fn Type.method(self)', fa: 'متدها: fn Type.method(self)' },
    short: { en: 'Methods', fa: 'متدها' },
    summary: {
      en: 'Attach behavior straight to a struct with `fn Type.name(self)` — no extra `impl` block needed.',
      fa: 'رفتار رو مستقیم با `fn Type.name(self)` بچسبون به struct — بدون نیاز به `impl` اضافی.',
    },
    concept: { en: 'fn T.method(self)', fa: 'fn T.method(self)' },
    minutes: 9,
    opening: [
      {
        en: 'In real Blood, attaching a method to a type is direct: write `fn Boxed.double(self) -> u64`. Then call it with `b.double()`.',
        fa: 'توی Blood واقعی وصل کردن متد به یه نوع خیلی سرراسته: بنویس `fn Boxed.double(self) -> u64` و بعد با `b.double()` صداش بزن.',
      },
    ],
    subtopics: [
      {
        heading: { en: 'self refers to the instance', fa: 'self یعنی همون نمونه' },
        body: [{ en: '`self` borrows the receiver by default so you can keep using `b` afterward.', fa: '`self` پیش‌فرض به صورت قرضی میاد، پس بعدش هم می‌تونی از `b` استفاده کنی.' }],
        code: `namespace t

struct Boxed { n: u64 }
fn Boxed.double(self) -> u64 { self.n * 2 }

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let b = Boxed { n: 7 }
    std.sys.Stdio.write_out(std.text.show(b.double()) + "\\n")?
}`,
      },
    ],
    syntax: 'fn Type.name(self) -> R { self.field }',
    syntaxParts: [
      { token: 'Type.name', en: 'Dot-qualified method name on `Type`.', fa: 'اسم متد متصل‌شده با نقطه به `Type`.' },
      { token: 'self', en: 'The instance before the dot in `x.name()`.', fa: 'همون نمونه‌ای که قبل از نقطه میاد.' },
    ],
    examples: [
      {
        title: { en: 'Calling a method twice', fa: 'صدازدن دو بارهٔ متد' },
        code: `namespace t

struct Rect { w: u64, h: u64 }
fn Rect.area(self) -> u64 { self.w * self.h }

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let r = Rect { w: 4, h: 5 }
    std.sys.Stdio.write_out(std.text.show(r.area()) + "\\n")?
}`,
        desc: { en: 'Prints `20`.', fa: 'خروجی `20` می‌ده.' },
        expectedOutput: ['20'],
      },
    ],
    ref: [{ syntax: 'fn T.m(self) -> R', en: 'Attach method to `T`.', fa: 'اتصال متد به `T`.', example: 'fn Rect.area(self) -> u64' }],
    mistake: {
      title: { en: 'Using :: instead of . for methods', fa: 'نوشتن :: به‌جای . برای متد' },
      wrong: 'fn Rect::area(self) -> u64 { ... }',
      right: 'fn Rect.area(self) -> u64 { ... }',
      en: 'Real Blood uses dot paths (`.`), never `::`.',
      fa: 'Blood واقعی همیشه از نقطه (`.`) استفاده می‌کنه، هیچ‌وقت `::`.',
    },
    walkthrough: [{ line: 4, en: '`self.w * self.h` reads both fields and returns the area.', fa: '`self.w * self.h` هر دو فیلد رو می‌خونه و مساحت رو برمی‌گردونه.' }],
    quiz: [
      {
        q: { en: 'Which separator connects a type name and its method in Blood?', fa: 'کدوم نشونه اسم نوع و متدش رو توی Blood به هم وصل می‌کنه؟' },
        options: [{ en: 'Dot (`.`)', fa: 'نقطه (`.`)' }, { en: 'Double colon (`::`)', fa: 'دو دونقطه (`::`)' }],
        correct: 0,
        why: { en: 'Blood uses dot paths everywhere.', fa: 'Blood همه‌جا از نقطه استفاده می‌کنه.' },
      },
      {
        q: { en: 'Can you still read `r.w` after calling `r.area()`?', fa: 'بعد از `r.area()` هنوز می‌تونی `r.w` رو بخونی؟' },
        options: [{ en: 'Yes, `self` borrows by default', fa: 'بله، `self` پیش‌فرض قرضی میاد' }, { en: 'No, `r` is always destroyed', fa: 'نه، همیشه پاک می‌شه' }],
        correct: 0,
        why: { en: 'Parameters borrow unless marked `move`.', fa: 'پارامترها قرضی‌ان مگه اینکه `move` بنویسی.' },
      },
    ],
    breakFix: {
      prompt: { en: 'Replace `::` with `.` in the method declaration.', fa: '`::` رو با `.` توی تعریف متد عوض کن.' },
      broken: 'fn Boxed::double(self) -> u64 { self.n * 2 }',
      fixed: 'fn Boxed.double(self) -> u64 { self.n * 2 }',
      code: 'syntax_error',
      why: { en: 'Methods are declared with `fn Type.method(self)`.', fa: 'متد با `fn Type.method(self)` تعریف می‌شه.' },
    },
    task: {
      prompt: { en: 'Add `fn Counter.next(self) -> u64 { self.n + 1 }` and print `8`.', fa: 'متد `fn Counter.next(self) -> u64 { self.n + 1 }` رو بنویس و `8` چاپ کن.' },
      starter: `namespace t

struct Counter { n: u64 }

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let c = Counter { n: 7 }
    std.sys.Stdio.write_out(std.text.show(c.n) + "\\n")?
}`,
      solution: `namespace t

struct Counter { n: u64 }
fn Counter.next(self) -> u64 { self.n + 1 }

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let c = Counter { n: 7 }
    std.sys.Stdio.write_out(std.text.show(c.next()) + "\\n")?
}`,
      hints: [{ en: 'Define `fn Counter.next(self) -> u64 { self.n + 1 }` and call `c.next()`.', fa: '`fn Counter.next(self) -> u64 { self.n + 1 }` رو تعریف کن و `c.next()` رو صدا بزن.' }],
      expectedOutput: ['8'],
      requiredTokens: ['Counter.next', 'self'],
      keyTakeaway: { en: 'Attach methods cleanly with `fn Type.method(self)`.', fa: 'متدها رو تمیز با `fn Type.method(self)` تعریف کن.' },
    },
  }),

  makeBloodLesson({
    id: 'enums-basics',
    num: 23,
    chapter: 3,
    title: { en: 'Enums: closed sets of choices', fa: 'Enum: مجموعه‌ای از انتخاب‌های بسته' },
    short: { en: 'Enums', fa: 'Enum' },
    summary: {
      en: 'Model states like `Open` or `Closed` cleanly with `enum` — no dots in the declaration, leading dot when matching.',
      fa: 'حالت‌هایی مثل `Open` و `Closed` رو با `enum` بساز — بدون نقطه در تعریف، با نقطه در استفاده و match.',
    },
    concept: { en: 'enum & .Variant', fa: 'enum و .Variant' },
    minutes: 8,
    opening: [
      {
        en: 'When a value can only be one of a few known choices (like `Open` or `Closed`), use an `enum` instead of magic strings.',
        fa: 'وقتی یه مقدار فقط می‌تونه یکی از چند حالت مشخص باشه (مثل `Open` یا `Closed`)، به‌جای رشتهٔ اتفاقی از `enum` استفاده کن.',
      },
      {
        en: 'In Blood, write variant names *without* a leading dot inside `enum { ... }`, and *with* a leading dot (`.Open`) when matching or passing values.',
        fa: 'توی Blood موقع تعریف `enum { ... }` اسم حالت‌ها *بدون* نقطه میان، ولی موقع استفاده و `match` با نقطه (`.Open`).',
      },
    ],
    subtopics: [
      {
        heading: { en: 'Exhaustive match on enums', fa: 'match کامل روی enum' },
        body: [{ en: 'Handle every variant so forgetting a state is caught by the compiler.', fa: 'همهٔ حالت‌ها رو پوشش بده تا فراموشی توسط کامپایلر گرفته بشه.' }],
        code: `namespace t

enum Door {
    Open
    Closed
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let d: Door = .Open
    let label = match d {
        .Open => "open",
        .Closed => "closed",
    }
    std.sys.Stdio.write_out(label + "\\n")?
}`,
      },
    ],
    syntax: 'enum Door { Open, Closed }\nlet d: Door = .Open',
    syntaxParts: [
      { token: 'Open', en: 'Variant declaration (no leading dot).', fa: 'تعریف حالت (بدون نقطه).' },
      { token: '.Open', en: 'Variant value in expressions and `match`.', fa: 'مقدار حالت در عبارت و `match`.' },
    ],
    examples: [
      {
        title: { en: 'Door state label', fa: 'برچسب حالت در' },
        code: `namespace t

enum Door {
    Open
    Closed
}

fn label(d: Door) -> str {
    match d {
        .Open => "open",
        .Closed => "closed",
    }
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out(label(.Open) + "\\n")?
}`,
        desc: { en: 'Prints `open`.', fa: 'خروجی `open` می‌ده.' },
        expectedOutput: ['open'],
      },
    ],
    ref: [{ syntax: 'enum E { A, B }', en: 'Closed choice type.', fa: 'نوع انتخاب بسته.', example: 'enum Door { Open, Closed }' }],
    mistake: {
      title: { en: 'Leading dot in enum declaration', fa: 'گذاشتن نقطه در تعریف enum' },
      wrong: 'enum Door { .Open, .Closed }',
      right: 'enum Door { Open, Closed }',
      en: 'Only use the leading dot in expressions and patterns, not inside `enum { ... }`.',
      fa: 'نقطهٔ اول فقط توی استفاده و الگو میاد، نه داخل تعریف `enum { ... }`.',
    },
    walkthrough: [{ line: 8, en: '`match` handles both `.Open` and `.Closed` exhaustively.', fa: '`match` هر دو حالت `.Open` و `.Closed` رو پوشش می‌ده.' }],
    quiz: [
      {
        q: { en: 'Where does the leading dot go for enum variants?', fa: 'نقطهٔ اول حالت‌های enum کجا قرار می‌گیره؟' },
        options: [{ en: 'In expressions & match (`.Open`), not declaration', fa: 'در عبارت و match (`.Open`)، نه در تعریف' }, { en: 'Only in declaration', fa: 'فقط در تعریف' }],
        correct: 0,
        why: { en: 'Declare `Open`; use `.Open`.', fa: 'تعریف `Open`؛ استفاده `.Open`.' },
      },
      {
        q: { en: 'Why prefer `enum` over strings for states?', fa: 'چرا enum بهتر از رشته‌ست؟' },
        options: [{ en: 'Compiler catches typos and missing cases', fa: 'کامپایلر غلط تایپی و حالت جاافتاده رو می‌گیره' }, { en: 'Strings cannot be printed', fa: 'رشته چاپ نمی‌شه' }],
        correct: 0,
        why: { en: 'Invalid states become impossible.', fa: 'حالت‌های نامعتبر دیگه ممکن نیستن.' },
      },
    ],
    breakFix: {
      prompt: { en: 'Remove the leading dots from the `enum` declaration.', fa: 'نقطه‌های اول رو از تعریف `enum` بردار.' },
      broken: `namespace t

enum Door { .Open, .Closed }

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let d: Door = .Open
    std.sys.Stdio.write_out("ok\\n")?
}`,
      fixed: `namespace t

enum Door { Open, Closed }

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let d: Door = .Open
    std.sys.Stdio.write_out("ok\\n")?
}`,
      code: 'syntax_error',
      why: { en: 'Enum declarations omit leading dots.', fa: 'تعریف enum نقطهٔ اول نداره.' },
    },
    task: {
      prompt: { en: 'Define `enum Light { Red, Green }`, match `.Green` to `"go"`, and print `go`.', fa: '`enum Light { Red, Green }` بساز، `.Green` رو مچ کن به `"go"` و چاپ کن.' },
      starter: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("todo\\n")?
}`,
      solution: `namespace t

enum Light { Red, Green }

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let l: Light = .Green
    let out = match l {
        .Red => "stop",
        .Green => "go",
    }
    std.sys.Stdio.write_out(out + "\\n")?
}`,
      hints: [{ en: 'Match both `.Red` and `.Green`.', fa: 'هر دو حالت `.Red` و `.Green` رو توی `match` بذار.' }],
      expectedOutput: ['go'],
      requiredTokens: ['enum Light', '.Green'],
      keyTakeaway: { en: 'Declare variants bare (`Open`), use them dotted (`.Open`).', fa: 'تعریف بدون نقطه (`Open`)، استفاده با نقطه (`.Open`).' },
    },
  }),

  makeBloodLesson({
    id: 'enums-payloads',
    num: 24,
    chapter: 3,
    title: { en: 'Enums with payloads', fa: 'Enum همراه با داده (payload)' },
    short: { en: 'Enum payloads', fa: 'داده در enum' },
    summary: {
      en: 'Attach data directly to enum variants like `Failed(u64)` and unpack it with `match`.',
      fa: 'داده رو مستقیم بچسبون به حالت‌های enum مثل `Failed(u64)` و با `match` بازش کن.',
    },
    concept: { en: 'Tagged unions', fa: 'enum داده‌دار' },
    minutes: 9,
    opening: [
      {
        en: 'Enum variants can carry different data: a job might be `.Queued` (no data) or `.Failed(42)` (an error code).',
        fa: 'هر حالت enum می‌تونه دادهٔ خودش رو همراه داشته باشه: مثلاً یه کار می‌تونه `.Queued` (بدون داده) یا `.Failed(42)` (با کد خطا) باشه.',
      },
    ],
    subtopics: [
      {
        heading: { en: 'Extracting payload in match', fa: 'استخراج داده توی match' },
        body: [{ en: 'Write `.Failed(code) => ...` to bind the payload right inside the arm.', fa: 'بنویس `.Failed(code) => ...` تا مقدار مستقیم توی همون شاخه بیاد.' }],
        code: `namespace t

enum Job {
    Queued
    Failed(u64)
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let j = .Failed(42)
    let out = match j {
        .Queued => "waiting",
        .Failed(code) => "err " + std.text.show(code),
    }
    std.sys.Stdio.write_out(out + "\\n")?
}`,
      },
    ],
    syntax: 'enum Job { Queued, Failed(u64) }',
    syntaxParts: [{ token: 'Failed(u64)', en: 'Variant holding one `u64`.', fa: 'حالتی که یه `u64` همراه داره.' }],
    examples: [
      {
        title: { en: 'Unpacking a failure code', fa: 'باز کردن کد خطا' },
        code: `namespace t

enum Job {
    Queued
    Failed(u64)
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let j = .Failed(503)
    let msg = match j {
        .Queued => "queued",
        .Failed(code) => "code " + std.text.show(code),
    }
    std.sys.Stdio.write_out(msg + "\\n")?
}`,
        desc: { en: 'Prints `code 503`.', fa: 'خروجی `code 503` می‌ده.' },
        expectedOutput: ['code 503'],
      },
    ],
    ref: [{ syntax: '.Variant(val)', en: 'Construct or match payload.', fa: 'ساخت یا باز کردن payload.', example: '.Failed(404)' }],
    mistake: {
      title: { en: 'Matching a payload variant without parentheses', fa: 'نوشتن حالت داده‌دار بدون پرانتز' },
      wrong: '.Failed => "err"',
      right: '.Failed(code) => "err " + std.text.show(code)',
      en: 'Bind the payload variable inside `(...)` (or ignore it with `_`).',
      fa: 'دادهٔ همراه رو داخل `(...)` بگیر (یا با `_` ردش کن).',
    },
    walkthrough: [{ line: 12, en: 'Binds `503` to `code` and formats it.', fa: '`503` رو توی `code` می‌ریزه و چاپ می‌کنه.' }],
    quiz: [
      {
        q: { en: 'Can one enum mix empty variants and payload variants?', fa: 'می‌شه توی یه enum هم حالت خالی داشت هم داده‌دار؟' },
        options: [{ en: 'Yes', fa: 'بله' }, { en: 'No', fa: 'نه' }],
        correct: 0,
        why: { en: 'Each variant chooses its own data shape.', fa: 'هر حالت شکل دادهٔ خودش رو داره.' },
      },
      {
        q: { en: 'How do you ignore a payload you do not need?', fa: 'اگه دادهٔ همراه رو لازم نداشته باشی چی می‌ذاری؟' },
        options: [{ en: '.Failed(_)', fa: '.Failed(_)' }, { en: '.Failed!', fa: '.Failed!' }],
        correct: 0,
        why: { en: 'Use `_` inside the parentheses.', fa: 'داخل پرانتز `_` بذار.' },
      },
    ],
    breakFix: {
      prompt: { en: 'Bind `code` in `.Failed(code)` so `std.text.show(code)` works.', fa: '`code` رو توی `.Failed(code)` بگیر.' },
      broken: `namespace t

enum Job { Queued, Failed(u64) }

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let j = .Failed(7)
    let out = match j {
        .Queued => "ok",
        .Failed => std.text.show(code),
    }
    std.sys.Stdio.write_out(out + "\\n")?
}`,
      fixed: `namespace t

enum Job { Queued, Failed(u64) }

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let j = .Failed(7)
    let out = match j {
        .Queued => "ok",
        .Failed(code) => std.text.show(code),
    }
    std.sys.Stdio.write_out(out + "\\n")?
}`,
      code: 'unbound_name',
      why: { en: 'Capture the payload with `.Failed(code)`.', fa: 'داده رو با `.Failed(code)` بگیر.' },
    },
    task: {
      prompt: { en: 'Match `j = .Failed(404)` and print `404`.', fa: 'مقدار `.Failed(404)` رو باز کن و `404` چاپ کن.' },
      starter: `namespace t

enum Job { Queued, Failed(u64) }

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let j = .Failed(404)
    let out = "0"
    std.sys.Stdio.write_out(out + "\\n")?
}`,
      solution: `namespace t

enum Job { Queued, Failed(u64) }

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let j = .Failed(404)
    let out = match j {
        .Queued => "0",
        .Failed(code) => std.text.show(code),
    }
    std.sys.Stdio.write_out(out + "\\n")?
}`,
      hints: [{ en: 'Use `match j` with `.Failed(code)`.', fa: 'از `match j` با `.Failed(code)` استفاده کن.' }],
      expectedOutput: ['404'],
      requiredTokens: ['.Failed('],
      keyTakeaway: { en: 'Payload enums keep state and data inseparable.', fa: 'enum داده‌دار حالت و داده‌اش رو با هم نگه می‌داره.' },
    },
  }),

  makeBloodLesson({
    id: 'option-basics',
    num: 25,
    chapter: 3,
    title: { en: 'Option: safe absence (.Some / .None)', fa: 'Option: نبودن امن داده (.Some / .None)' },
    short: { en: 'Option', fa: 'Option' },
    summary: {
      en: 'Replace dangerous nulls with `Option<T>` — either `Option.Some(v)` / `.Some(v)` or `.None`.',
      fa: 'به‌جای null خطرناک از `Option<T>` استفاده کن: یا `.Some(v)` داری یا `.None`.',
    },
    concept: { en: 'Option<T>', fa: 'Option<T>' },
    minutes: 9,
    opening: [
      {
        en: 'Blood avoids hidden `null` crashes. When a value might be absent, return `Option<T>`: `.Some(value)` when present, `.None` when missing.',
        fa: 'Blood از کرش‌های مخفی `null` دوری می‌کنه. وقتی ممکنه مقداری نباشه، از `Option<T>` استفاده کن: `.Some(value)` وقتی هست، `.None` وقتی نیست.',
      },
      {
        en: 'Never write bare `Some(v)` or `None` — write `.Some(v)` / `.None` or `Option.Some(v)` / `Option.None`.',
        fa: 'هیچ‌وقت `Some(v)` یا `None` تنها ننویس — همیشه `.Some(v)` / `.None` یا `Option.Some(v)` / `Option.None` بذار.',
      },
    ],
    subtopics: [
      {
        heading: { en: 'Matching Option explicitly', fa: 'بررسی کامل Option با match' },
        body: [{ en: 'Blood forces you to handle `.None` before using the inner value.', fa: 'Blood مجبورت می‌کنه قبل از استفاده از مقدار داخلش، حالت `.None` رو هم هندل کنی.' }],
        code: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let maybe = Option.Some(99)
    let out = match maybe {
        .Some(v) => std.text.show(v),
        .None => "missing",
    }
    std.sys.Stdio.write_out(out + "\\n")?
}`,
      },
    ],
    syntax: 'let x = Option.Some(42)\nmatch x {\n    .Some(v) => v,\n    .None => 0,\n}',
    syntaxParts: [
      { token: '.Some(v)', en: 'A value is present.', fa: 'مقدار وجود داره.' },
      { token: '.None', en: 'Explicitly empty.', fa: 'به‌صورت شفاف خالیه.' },
    ],
    examples: [
      {
        title: { en: 'Defaulting a missing Option', fa: 'مقدار پیش‌فرض برای Option خالی' },
        code: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let maybe = Option.None
    let out = match maybe {
        .Some(v) => std.text.show(v),
        .None => "empty",
    }
    std.sys.Stdio.write_out(out + "\\n")?
}`,
        desc: { en: 'Prints `empty`.', fa: 'خروجی `empty` می‌ده.' },
        expectedOutput: ['empty'],
      },
    ],
    ref: [{ syntax: 'Option.Some(v)', en: 'Present option.', fa: 'مقدار موجود.', example: 'Option.Some(42)' }, { syntax: 'Option.None', en: 'Absent option.', fa: 'مقدار غایب.', example: 'Option.None' }],
    mistake: {
      title: { en: 'Writing bare Some(v) or None', fa: 'نوشتن Some یا None تنها' },
      wrong: 'let x = Some(5)',
      right: 'let x = Option.Some(5)',
      en: 'Bare `Some`/`None` fail with `unbound_name` in Blood.',
      fa: '`Some`/`None` بدون نقطه یا `Option.` خطای `unbound_name` می‌ده.',
    },
    walkthrough: [{ line: 6, en: 'Handles presence (`.Some(v)`) and absence (`.None`).', fa: 'هم بودن و هم نبودن مقدار رو پوشش می‌ده.' }],
    quiz: [
      {
        q: { en: 'Which form is valid in real Blood?', fa: 'کدوم شکل توی Blood واقعی درسته؟' },
        options: [{ en: 'Option.Some(5) or .Some(5)', fa: 'Option.Some(5) یا .Some(5)' }, { en: 'Some(5)', fa: 'Some(5)' }],
        correct: 0,
        why: { en: 'Always qualify enum variants.', fa: 'همیشه حالت‌های enum رو با نقطه یا نام نوع بیار.' },
      },
      {
        q: { en: 'Why is `Option<T>` safer than `null`?', fa: 'چرا `Option<T>` از `null` امن‌تره؟' },
        options: [{ en: 'The compiler forces you to handle `.None`', fa: 'کامپایلر مجبورت می‌کنه `.None` رو هندل کنی' }, { en: 'It skips type checking', fa: 'چک نوع رو رد می‌کنه' }],
        correct: 0,
        why: { en: 'You cannot forget the empty case.', fa: 'نمی‌تونی حالت خالی رو فراموش کنی.' },
      },
    ],
    breakFix: {
      prompt: { en: 'Qualify `Some(10)` as `Option.Some(10)`.', fa: '`Some(10)` رو تبدیل کن به `Option.Some(10)`.' },
      broken: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let x = Some(10)
    std.sys.Stdio.write_out("ok\\n")?
}`,
      fixed: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let x = Option.Some(10)
    std.sys.Stdio.write_out("ok\\n")?
}`,
      code: 'unbound_name',
      why: { en: 'Use `Option.Some(10)` or `.Some(10)`.', fa: 'از `Option.Some(10)` یا `.Some(10)` استفاده کن.' },
    },
    task: {
      prompt: { en: 'Match `Option.Some(55)` and print `55`.', fa: '`Option.Some(55)` رو مچ کن و `55` چاپ کن.' },
      starter: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let x = Option.Some(55)
    std.sys.Stdio.write_out("0\\n")?
}`,
      solution: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let x = Option.Some(55)
    let out = match x {
        .Some(v) => std.text.show(v),
        .None => "0",
    }
    std.sys.Stdio.write_out(out + "\\n")?
}`,
      hints: [{ en: 'Match `.Some(v)` and `.None`.', fa: '`.Some(v)` و `.None` رو توی `match` بذار.' }],
      expectedOutput: ['55'],
      requiredTokens: ['.Some(', '.None'],
      keyTakeaway: { en: 'Use `Option` + `.Some`/`.None` whenever absence is normal.', fa: 'هر جا نبودن مقدار عادیه از `Option` و `.Some`/`.None` استفاده کن.' },
    },
  }),

  makeBloodLesson({
    id: 'if-is-let-else',
    num: 26,
    chapter: 3,
    title: { en: 'if x is .Some(v) & let ... else', fa: 'باز کردن تمیز با if x is .Some(v) و let ... else' },
    short: { en: 'if is / let else', fa: 'if is و let else' },
    summary: {
      en: 'Check a single variant concisely with `if x is .Some(v)` and exit early with `let .Some(v) = x else { return }`.',
      fa: 'یه حالت رو کوتاه با `if x is .Some(v)` چک کن و با `let .Some(v) = x else { return }` زود خارج شو.',
    },
    concept: { en: 'is / let else', fa: 'is و let else' },
    minutes: 9,
    opening: [
      {
        en: 'When you only care about one variant, a full `match` can feel noisy. Blood gives you two crisp shortcuts: `if x is .Some(v)` and `let .Some(v) = x else { return }`.',
        fa: 'وقتی فقط یه حالت برات مهمه، `match` کامل شلوغ می‌شه. Blood دو تا میان‌بر عالی داره: `if x is .Some(v)` و `let .Some(v) = x else { return }`.',
      },
    ],
    subtopics: [
      {
        heading: { en: 'Both shortcuts in action', fa: 'هر دو میان‌بر در عمل' },
        body: [{ en: '`let .Some(w) = x else { return }` keeps the happy path unindented.', fa: '`let .Some(w) = x else { return }` مسیر اصلی کد رو صاف و تمیز نگه می‌داره.' }],
        code: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let x = Option.Some(42)
    let out = if x is .Some(v) { v } else { 0 }
    let .Some(w) = x else { return }
    std.sys.Stdio.write_out(std.text.show(out) + "-" + std.text.show(w) + "\\n")?
}`,
      },
    ],
    syntax: 'let .Some(v) = maybe else { return }',
    syntaxParts: [
      { token: 'x is .Some(v)', en: 'Tests and binds `v` if `x` is `.Some`.', fa: 'اگه `.Some` باشه تست می‌کنه و `v` رو می‌گیره.' },
      { token: 'else { return }', en: 'Diverging fallback when pattern misses.', fa: 'خروج سریع اگه الگو نخوره.' },
    ],
    examples: [
      {
        title: { en: 'Unwrapping with early return', fa: 'باز کردن با خروج زودهنگام' },
        code: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let x = Option.Some(42)
    let out = if x is .Some(v) { v } else { 0 }
    let .Some(w) = x else { return }
    std.sys.Stdio.write_out(std.text.show(out) + "-" + std.text.show(w) + "\\n")?
}`,
        desc: { en: 'Prints `42-42`.', fa: 'خروجی `42-42` می‌ده.' },
        expectedOutput: ['42-42'],
      },
    ],
    ref: [
      { syntax: 'if x is .Some(v) { a } else { b }', en: 'Single-variant check.', fa: 'بررسی یک حالت.', example: 'if x is .Some(v) { v } else { 0 }' },
      { syntax: 'let .Some(v) = x else { return }', en: 'Guard unwrap.', fa: 'باز کردن شرطی.', example: 'let .Some(w) = x else { return }' },
    ],
    mistake: {
      title: { en: 'Forgetting `else` on `let .Some(v) = x`', fa: 'جا انداختن `else` روی `let .Some(v) = x`' },
      wrong: 'let .Some(v) = x',
      right: 'let .Some(v) = x else { return }',
      en: 'Always say what happens if the pattern does not match.',
      fa: 'همیشه مشخص کن اگه الگو نخورد چه اتفاقی می‌افته.',
    },
    walkthrough: [{ line: 5, en: 'Checks `.Some(v)` inline with `is`.', fa: '`.Some(v)` رو همون‌جا با `is` چک می‌کنه.' }, { line: 6, en: 'Unwraps `w` or exits early.', fa: '`w` رو باز می‌کنه یا زود خارج می‌شه.' }],
    quiz: [
      {
        q: { en: 'Which keyword tests a variant pattern inside `if`?', fa: 'کدوم کلیدواژه الگو رو توی `if` تست می‌کنه؟' },
        options: [{ en: 'is', fa: 'is' }, { en: '==', fa: '==' }],
        correct: 0,
        why: { en: 'Write `if x is .Some(v)`.', fa: 'بنویس `if x is .Some(v)`.' },
      },
      {
        q: { en: 'What must `let .Some(w) = x else { ... }` do in its `else` block?', fa: 'بلوک `else` توی `let ... else` باید چیکار کنه؟' },
        options: [{ en: 'Exit early (`return`/`break`/`fail`)', fa: 'زود خارج بشه (`return`/`break`/`fail`)' }, { en: 'Nothing', fa: 'هیچی' }],
        correct: 0,
        why: { en: '`w` must be guaranteed to exist afterward.', fa: 'بعدش باید مطمئن باشیم `w` وجود داره.' },
      },
    ],
    breakFix: {
      prompt: { en: 'Add `else { return }` to complete `let .Some(w) = x`.', fa: '`else { return }` رو به آخر `let .Some(w) = x` اضافه کن.' },
      broken: 'let .Some(w) = x',
      fixed: 'let .Some(w) = x else { return }',
      code: 'syntax_error',
      why: { en: 'Refutable `let` requires an `else` exit block.', fa: '`let` الگویی نیاز به بلوک خروج `else` داره.' },
    },
    task: {
      prompt: { en: 'Use `let .Some(n) = x else { return }` to print `88`.', fa: 'با `let .Some(n) = x else { return }` مقدار `88` رو چاپ کن.' },
      starter: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let x = Option.Some(88)
    std.sys.Stdio.write_out("0\\n")?
}`,
      solution: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let x = Option.Some(88)
    let .Some(n) = x else { return }
    std.sys.Stdio.write_out(std.text.show(n) + "\\n")?
}`,
      hints: [{ en: 'Unwrap `n` with `let .Some(n) = x else { return }`.', fa: '`n` رو با `let .Some(n) = x else { return }` باز کن.' }],
      expectedOutput: ['88'],
      requiredTokens: ['let .Some(', 'else'],
      keyTakeaway: { en: '`if x is` and `let ... else` keep Option code crisp.', fa: '`if x is` و `let ... else` کد Option رو خیلی تمیز نگه می‌دارن.' },
    },
  }),

  makeBloodLesson({
    id: 'derive-traits',
    num: 27,
    chapter: 3,
    title: { en: 'Automatic derives: @derive(Copy, Eq, Show, Json)', fa: 'رفتار خودکار با @derive(Copy, Eq, Show, Json)' },
    short: { en: '@derive', fa: '@derive' },
    summary: {
      en: 'Save boilerplate by asking the compiler to derive copying, equality, formatting, and JSON support.',
      fa: 'از کامپایلر بخواه کپی، برابری، نمایش و JSON رو برات خودکار بسازه.',
    },
    concept: { en: '@derive(...)', fa: '@derive(...)' },
    minutes: 8,
    simulatorRunnable: false,
    cliCommand: 'blood check',
    opening: [
      {
        en: 'Writing equality checks or JSON serializers by hand for every struct is tedious. In real Blood, annotate the struct with `@derive(Copy, Eq, Show, Json)` and the compiler generates them automatically.',
        fa: 'نوشتن دستی بررسی برابری یا تبدیل JSON برای هر struct خسته‌کننده‌ست. توی Blood واقعی با `@derive(Copy, Eq, Show, Json)` کامپایلر همه‌ش رو خودکار برات می‌سازه.',
      },
    ],
    subtopics: [
      {
        heading: { en: 'Common derive abilities', fa: 'مهم‌ترین قابلیت‌های @derive' },
        body: [{ en: '`Copy` allows cheap copying, `Eq` enables `==`, `Show` formats values for display, and `Json` encodes/decodes JSON.', fa: '`Copy` کپی ارزان می‌ده، `Eq` امکان `==`، `Show` نمایش متنی، و `Json` رمزگذاری/رمزگشایی JSON.' }],
        code: `namespace t

@derive(Copy, Eq, Show, Json)
struct Point {
    x: i64,
    y: i64,
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let a = Point { x: 1, y: 2 }
    let b = Point { x: 1, y: 2 }
    std.sys.Stdio.write_out(std.text.show(a == b) + "\\n")?
}`,
      },
    ],
    syntax: '@derive(Copy, Eq, Show, Json)\nstruct Point { x: i64, y: i64 }',
    syntaxParts: [
      { token: 'Copy', en: 'Safe implicit copy on assignment/calls.', fa: 'کپی ایمن هنگام انتساب و فراخوانی.' },
      { token: 'Eq', en: 'Enables `==` and `!=`.', fa: 'امکان مقایسه با `==` و `!=`.' },
      { token: 'Show', en: 'Enables human-readable formatting.', fa: 'قالب‌بندی خوانا برای نمایش.' },
      { token: 'Json', en: 'Automatic JSON conversion.', fa: 'تبدیل خودکار JSON.' },
    ],
    examples: [
      {
        title: { en: 'Derived Point', fa: 'Point با @derive' },
        code: `namespace t

@derive(Copy, Eq, Show, Json)
struct Point { x: i64, y: i64 }

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let p = Point { x: 3, y: 4 }
    std.sys.Stdio.write_out(std.text.show(p) + "\\n")?
}`,
        desc: { en: 'Real Blood only — check and run with `blood check` / `blood run`.', fa: 'فقط در Blood واقعی — با `blood check` / `blood run` اجرا کن.' },
        realOnly: true,
        cliCommand: 'blood run',
      },
    ],
    ref: [
      { syntax: '@derive(Copy)', en: 'Copyable small value.', fa: 'قابل کپی ساده.', example: '@derive(Copy)' },
      { syntax: '@derive(Eq, Show, Json)', en: 'Compare, print, serialize.', fa: 'مقایسه، چاپ، JSON.', example: '@derive(Eq, Show, Json)' },
    ],
    mistake: {
      title: { en: 'Rust `#[derive(...)]` syntax', fa: 'نوشتار `#[derive(...)]` مثل Rust' },
      wrong: '#[derive(Eq)]\nstruct Point { x: i64 }',
      right: '@derive(Eq)\nstruct Point { x: i64 }',
      en: 'Blood uses `@derive(...)`, not `#[derive(...)]`.',
      fa: 'Blood از `@derive(...)` استفاده می‌کنه، نه `#[derive(...)]`.',
    },
    walkthrough: [{ line: 3, en: 'Compiler generates all four implementations.', fa: 'کامپایلر هر چهار قابلیت رو خودکار می‌سازه.' }],
    quiz: [
      {
        q: { en: 'Which attribute syntax does Blood use?', fa: 'Blood از کدوم نوشتار برای ویژگی‌ها استفاده می‌کنه؟' },
        options: [{ en: '@derive(Eq, Show)', fa: '@derive(Eq, Show)' }, { en: '#[derive(Eq, Show)]', fa: '#[derive(Eq, Show)]' }],
        correct: 0,
        why: { en: 'Attributes start with `@` in Blood.', fa: 'توی Blood ویژگی‌ها با `@` شروع می‌شن.' },
      },
      {
        q: { en: 'Which derive enables comparing two structs with `==`?', fa: 'کدوم derive امکان مقایسه با `==` می‌ده؟' },
        options: [{ en: 'Eq', fa: 'Eq' }, { en: 'Json', fa: 'Json' }],
        correct: 0,
        why: { en: '`Eq` derives equality.', fa: '`Eq` برابری رو اضافه می‌کنه.' },
      },
    ],
    breakFix: {
      prompt: { en: 'Fix the attribute syntax from `#[derive(...)]` to `@derive(...)`.', fa: '`#[derive(...)]` رو به `@derive(...)` تغییر بده.' },
      broken: '#[derive(Copy, Eq)]\nstruct Pair { a: i64, b: i64 }',
      fixed: '@derive(Copy, Eq)\nstruct Pair { a: i64, b: i64 }',
      code: 'syntax_error',
      why: { en: 'Blood attributes always use `@`.', fa: 'ویژگی‌های Blood همیشه با `@` میان.' },
    },
    task: {
      prompt: { en: 'Annotate `struct Tag { label: str }` with `@derive(Eq, Show, Json)`.', fa: 'روی `struct Tag { label: str }` بنویس `@derive(Eq, Show, Json)`.' },
      starter: 'struct Tag { label: str }',
      solution: '@derive(Eq, Show, Json)\nstruct Tag { label: str }',
      hints: [{ en: 'Add `@derive(Eq, Show, Json)` on the line above `struct`.', fa: 'بالای `struct` بنویس `@derive(Eq, Show, Json)`.' }],
      requiredTokens: ['@derive(', 'Eq', 'Show', 'Json'],
      keyTakeaway: { en: 'Use `@derive(...)` instead of hand-writing boilerplate.', fa: 'به‌جای کد تکراری از `@derive(...)` استفاده کن.' },
    },
  }),
];
