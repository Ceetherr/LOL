import { makeBloodLesson, type FullBloodLesson } from './types';

export const CH05_LESSONS: FullBloodLesson[] = [
  makeBloodLesson({
    id: 'vec-basics',
    num: 35,
    chapter: 5,
    title: { en: 'Vec<T>: growable lists with Vec.new<T>()', fa: 'لیست قابل رشد با Vec.new<T>() و .push' },
    short: { en: 'Vec basics', fa: 'مبانی Vec' },
    summary: {
      en: 'Create lists with dot-path `Vec.new<T>()`, append with `.push(v)`, and check size with `.len()`.',
      fa: 'با `Vec.new<T>()` لیست بساز، با `.push(v)` اضافه کن و با `.len()` تعدادش رو ببین.',
    },
    concept: { en: 'Vec.new<T>()', fa: 'Vec.new<T>()' },
    minutes: 9,
    opening: [
      {
        en: 'When you need a list that grows as your program runs, use `Vec<T>`. In real Blood, constructors always use dot paths: `Vec.new<u64>()` — never `Vec::new()`.',
        fa: 'وقتی یه لیست می‌خوای که موقع اجرا بزرگ بشه، سراغ `Vec<T>` برو. توی Blood واقعی سازنده‌ها همیشه با نقطه میان: `Vec.new<u64>()` — هیچ‌وقت `Vec::new()`.',
      },
    ],
    subtopics: [
      {
        heading: { en: 'Creating and pushing', fa: 'ساختن و اضافه کردن' },
        body: [{ en: '`.push(item)` appends to the end; `.len()` returns how many items are stored.', fa: '`.push(item)` ته لیست اضافه می‌کنه؛ `.len()` تعداد کل آیتم‌ها رو می‌ده.' }],
        code: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let nums = Vec.new<u64>()
    nums.push(10)
    nums.push(20)
    std.sys.Stdio.write_out(std.text.show(nums.len()) + "\\n")?
}`,
      },
    ],
    syntax: 'let v = Vec.new<u64>()\nv.push(1)\nv.len()',
    syntaxParts: [
      { token: 'Vec.new<u64>()', en: 'Dot-path constructor for an empty `Vec`.', fa: 'سازندهٔ نقطه‌ای برای `Vec` خالی.' },
      { token: '.push(x)', en: 'Appends `x` to the end.', fa: '`x` رو ته لیست می‌ذاره.' },
      { token: '.len()', en: 'Returns number of elements.', fa: 'تعداد عناصر رو برمی‌گردونه.' },
    ],
    examples: [
      {
        title: { en: 'Building a score list', fa: 'ساخت لیست امتیازها' },
        code: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let scores = Vec.new<u64>()
    scores.push(5)
    scores.push(8)
    scores.push(13)
    std.sys.Stdio.write_out(std.text.show(scores.len()) + "\\n")?
}`,
        desc: { en: 'Prints `3`.', fa: 'خروجی `3` می‌ده.' },
        expectedOutput: ['3'],
      },
    ],
    ref: [{ syntax: 'Vec.new<T>()', en: 'New empty vector.', fa: 'وکتور خالی جدید.', example: 'Vec.new<u64>()' }, { syntax: 'v.push(x)', en: 'Append item.', fa: 'افزودن آیتم.', example: 'v.push(42)' }],
    mistake: {
      title: { en: 'Using :: instead of . in Vec.new', fa: 'نوشتن :: به‌جای . توی Vec.new' },
      wrong: 'let v = Vec::new()',
      right: 'let v = Vec.new<u64>()',
      en: 'Real Blood uses dot paths (`Vec.new`), never `Vec::new`.',
      fa: 'Blood واقعی همیشه `Vec.new` داره، نه `Vec::new`.',
    },
    walkthrough: [{ line: 4, en: 'Creates an empty `Vec<u64>`.', fa: 'یه `Vec<u64>` خالی می‌سازه.' }, { line: 8, en: 'Prints `3` after three pushes.', fa: 'بعد از سه تا push مقدار `3` رو چاپ می‌کنه.' }],
    quiz: [
      {
        q: { en: 'How do you construct an empty `Vec` in real Blood?', fa: 'توی Blood واقعی چطوری یه `Vec` خالی می‌سازی؟' },
        options: [{ en: 'Vec.new<u64>()', fa: 'Vec.new<u64>()' }, { en: 'Vec::new()', fa: 'Vec::new()' }],
        correct: 0,
        why: { en: 'Constructors always use dot paths.', fa: 'سازنده‌ها همیشه با نقطه میان.' },
      },
      {
        q: { en: 'Which method returns how many items are in `v`?', fa: 'کدوم متد تعداد آیتم‌های `v` رو می‌گه؟' },
        options: [{ en: 'v.len()', fa: 'v.len()' }, { en: 'v.sizeOf()', fa: 'v.sizeOf()' }],
        correct: 0,
        why: { en: 'Use `.len()`.', fa: 'از `.len()` استفاده کن.' },
      },
    ],
    breakFix: {
      prompt: { en: 'Replace `Vec::new()` with `Vec.new<u64>()`.', fa: '`Vec::new()` رو با `Vec.new<u64>()` عوض کن.' },
      broken: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let v = Vec::new()
    v.push(1)
    std.sys.Stdio.write_out(std.text.show(v.len()) + "\\n")?
}`,
      fixed: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let v = Vec.new<u64>()
    v.push(1)
    std.sys.Stdio.write_out(std.text.show(v.len()) + "\\n")?
}`,
      code: 'syntax_error',
      why: { en: 'Always use dot paths like `Vec.new<u64>()`.', fa: 'همیشه از نقطه استفاده کن: `Vec.new<u64>()`.' },
    },
    task: {
      prompt: { en: 'Push four numbers into `Vec.new<u64>()` and print `4`.', fa: 'چهار تا عدد توی `Vec.new<u64>()` بذار و `4` چاپ کن.' },
      starter: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let v = Vec.new<u64>()
    v.push(1)
    std.sys.Stdio.write_out(std.text.show(v.len()) + "\\n")?
}`,
      solution: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let v = Vec.new<u64>()
    v.push(1)
    v.push(2)
    v.push(3)
    v.push(4)
    std.sys.Stdio.write_out(std.text.show(v.len()) + "\\n")?
}`,
      hints: [{ en: 'Call `v.push(...)` three more times.', fa: 'سه بار دیگه `v.push(...)` صدا بزن.' }],
      expectedOutput: ['4'],
      requiredTokens: ['Vec.new', '.push('],
      keyTakeaway: { en: 'Use dot-path `Vec.new<T>()`, `.push`, and `.len()`.', fa: 'همیشه `Vec.new<T>()` و `.push` و `.len()`.' },
    },
  }),

  makeBloodLesson({
    id: 'vec-safe-access',
    num: 36,
    chapter: 5,
    title: { en: 'Safe Vec access with .get_cloned(i)', fa: 'خوندن امن از Vec با .get_cloned(i)' },
    short: { en: 'Safe indexing', fa: 'خوندن امن' },
    summary: {
      en: 'Avoid out-of-bounds crashes by reading with `.get_cloned(i)`, which returns `Option`.',
      fa: 'به‌جای کرش بیرون از بازه، با `.get_cloned(i)` امن بخون که `Option` برمی‌گردونه.',
    },
    concept: { en: '.get_cloned(i)', fa: '.get_cloned(i)' },
    minutes: 8,
    opening: [
      {
        en: 'Indexing past the end of a list is one of the oldest bugs in software. In Blood, `.get_cloned(i)` returns `.Some(val)` when `i` is in range and `.None` when it is not.',
        fa: 'خوندن بیرون از انتهای لیست یکی از قدیمی‌ترین باگ‌های دنیاست. توی Blood متد `.get_cloned(i)` اگه ایندکس درست باشه `.Some(val)` و وگرنه `.None` برمی‌گردونه.',
      },
    ],
    subtopics: [
      {
        heading: { en: 'Handling missing indexes gracefully', fa: 'مدیریت تمیز ایندکس ناموجود' },
        body: [{ en: 'Pair `.get_cloned(i)` with `match` or `if ... is .Some(v)`.', fa: '`.get_cloned(i)` رو با `match` یا `if ... is .Some(v)` جفت کن.' }],
        code: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let v = Vec.new<u64>()
    v.push(42)
    let first = match v.get_cloned(0) {
        .Some(x) => x,
        .None => 0,
    }
    std.sys.Stdio.write_out(std.text.show(first) + "\\n")?
}`,
      },
    ],
    syntax: 'match v.get_cloned(i) {\n    .Some(val) => val,\n    .None => 0,\n}',
    syntaxParts: [{ token: '.get_cloned(i)', en: 'Bounds-checked read returning `Option`.', fa: 'خوندن امن که `Option` برمی‌گردونه.' }],
    examples: [
      {
        title: { en: 'Reading out-of-range safely', fa: 'خوندن امن از ایندکس ناموجود' },
        code: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let v = Vec.new<u64>()
    v.push(10)
    let out = match v.get_cloned(5) {
        .Some(x) => std.text.show(x),
        .None => "missing",
    }
    std.sys.Stdio.write_out(out + "\\n")?
}`,
        desc: { en: 'Prints `missing` instead of crashing.', fa: 'به‌جای کرش کردن `missing` چاپ می‌کنه.' },
        expectedOutput: ['missing'],
      },
    ],
    ref: [{ syntax: 'v.get_cloned(i)', en: 'Returns `.Some(x)` or `.None`.', fa: '`.Some(x)` یا `.None` می‌ده.', example: 'v.get_cloned(0)' }],
    mistake: {
      title: { en: 'Assuming index 1 exists on a 1-item Vec', fa: 'فرض وجود ایندکس ۱ روی لیست ۱‌عضوی' },
      wrong: '// expects v.get_cloned(1) on [10] to return 10',
      right: '// indexes start at 0: first item is v.get_cloned(0)',
      en: 'Vectors are 0-indexed: a 1-element Vec only has index `0`.',
      fa: 'شمارش از صفره: لیست یک‌عضوی فقط ایندکس `0` داره.',
    },
    walkthrough: [{ line: 6, en: 'Index `5` is missing so `.None` runs.', fa: 'ایندکس `5` نیست پس شاخهٔ `.None` اجرا می‌شه.' }],
    quiz: [
      {
        q: { en: 'What does `v.get_cloned(99)` return when `v` has 2 items?', fa: 'اگه `v` دوتا آیتم داشته باشه `v.get_cloned(99)` چی برمی‌گردونه؟' },
        options: [{ en: '.None', fa: '.None' }, { en: '0', fa: '0' }],
        correct: 0,
        why: { en: '`.get_cloned` wraps presence in `Option`.', fa: '`.get_cloned` خروجی رو توی `Option` می‌ذاره.' },
      },
      {
        q: { en: 'What index is the first item in a `Vec`?', fa: 'ایندکس اولین آیتم `Vec` چنده؟' },
        options: [{ en: '0', fa: '0' }, { en: '1', fa: '1' }],
        correct: 0,
        why: { en: 'Indexing is always 0-based.', fa: 'همیشه از صفر شروع می‌شه.' },
      },
    ],
    breakFix: {
      prompt: { en: 'Read index `0` instead of `1` to print `77`.', fa: 'به جای `1` ایندکس `0` رو بخون تا `77` چاپ شه.' },
      broken: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let v = Vec.new<u64>()
    v.push(77)
    let out = match v.get_cloned(1) {
        .Some(x) => std.text.show(x),
        .None => "missing",
    }
    std.sys.Stdio.write_out(out + "\\n")?
}`,
      fixed: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let v = Vec.new<u64>()
    v.push(77)
    let out = match v.get_cloned(0) {
        .Some(x) => std.text.show(x),
        .None => "missing",
    }
    std.sys.Stdio.write_out(out + "\\n")?
}`,
      code: 'bounds_check',
      why: { en: 'The only element sits at index `0`.', fa: 'تنها آیتم لیست روی ایندکس `0` هست.' },
    },
    task: {
      prompt: { en: 'Read index `1` from `[10, 25]` using `.get_cloned(1)` and print `25`.', fa: 'با `.get_cloned(1)` عنصر دوم `[10, 25]` رو بخون و `25` چاپ کن.' },
      starter: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let v = Vec.new<u64>()
    v.push(10)
    v.push(25)
    std.sys.Stdio.write_out("0\\n")?
}`,
      solution: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let v = Vec.new<u64>()
    v.push(10)
    v.push(25)
    let out = match v.get_cloned(1) {
        .Some(x) => std.text.show(x),
        .None => "0",
    }
    std.sys.Stdio.write_out(out + "\\n")?
}`,
      hints: [{ en: 'Match `v.get_cloned(1)` with `.Some(x)` and `.None`.', fa: '`v.get_cloned(1)` رو با `.Some(x)` و `.None` مچ کن.' }],
      expectedOutput: ['25'],
      requiredTokens: ['.get_cloned('],
      keyTakeaway: { en: 'Prefer `.get_cloned(i)` whenever absence is possible.', fa: 'وقتی ممکنه ایندکس نباشه از `.get_cloned(i)` استفاده کن.' },
    },
  }),

  makeBloodLesson({
    id: 'vec-iteration',
    num: 37,
    chapter: 5,
    title: { en: 'Looping over a Vec & summing items', fa: 'پیمایش Vec و جمع زدن آیتم‌ها' },
    short: { en: 'Vec iteration', fa: 'پیمایش Vec' },
    summary: {
      en: 'Walk every element of a `Vec` with `for item in v` to aggregate totals or filter results.',
      fa: 'با `for item in v` روی همهٔ عناصر `Vec` بچرخ و جمع یا نتیجه بساز.',
    },
    concept: { en: 'for item in v', fa: 'for item in v' },
    minutes: 8,
    opening: [
      {
        en: 'Most list tasks follow one pattern: start an accumulator (`let total = 0`), loop over `for x in v`, and update the accumulator.',
        fa: 'بیشتر کارهای لیستی یه الگوی ساده دارن: یه جمع‌کننده (`let total = 0`) بساز، با `for x in v` بچرخ و به‌روزش کن.',
      },
    ],
    subtopics: [
      {
        heading: { en: 'Summing numbers in a Vec', fa: 'جمع عددهای داخل Vec' },
        body: [{ en: 'Works for any length without hard-coding indexes.', fa: 'برای هر طولی کار می‌کنه بدون اینکه ایندکس دستی بنویسی.' }],
        code: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let v = Vec.new<u64>()
    v.push(4)
    v.push(6)
    v.push(10)
    let total: u64 = 0
    for x in v {
        total = total + x
    }
    std.sys.Stdio.write_out(std.text.show(total) + "\\n")?
}`,
      },
    ],
    syntax: 'for x in items {\n    total = total + x\n}',
    syntaxParts: [{ token: 'for x in items', en: 'Visits every element in order.', fa: 'همهٔ آیتم‌ها رو به ترتیب می‌بینه.' }],
    examples: [
      {
        title: { en: 'Sum all prices', fa: 'جمع کل قیمت‌ها' },
        code: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let prices = Vec.new<u64>()
    prices.push(12)
    prices.push(18)
    prices.push(5)
    let total: u64 = 0
    for p in prices {
        total = total + p
    }
    std.sys.Stdio.write_out(std.text.show(total) + "\\n")?
}`,
        desc: { en: 'Prints `35`.', fa: 'خروجی `35` می‌ده.' },
        expectedOutput: ['35'],
      },
    ],
    ref: [{ syntax: 'for x in v { ... }', en: 'Iterate over `Vec`.', fa: 'حلقه روی `Vec`.', example: 'for p in prices' }],
    mistake: {
      title: { en: 'Resetting total inside the loop', fa: 'صفر کردن total داخل حلقه' },
      wrong: 'for p in prices { let total = 0\n total = total + p }',
      right: 'let total = 0\nfor p in prices { total = total + p }',
      en: 'Initialize the accumulator *before* the loop starts.',
      fa: 'جمع‌کننده رو همیشه *قبل* از حلقه تعریف کن.',
    },
    walkthrough: [{ line: 8, en: '`total` starts at `0` outside the loop.', fa: '`total` بیرون حلقه از `0` شروع می‌شه.' }, { line: 9, en: 'Adds `12`, then `18`, then `5`.', fa: 'اول `12`، بعد `18` و بعد `5` جمع می‌شه.' }],
    quiz: [
      {
        q: { en: 'Where should `let total = 0` be placed?', fa: '`let total = 0` رو کجا بذاریم؟' },
        options: [{ en: 'Before the `for` loop', fa: 'قبل از حلقهٔ `for`' }, { en: 'Inside the `for` loop', fa: 'داخل حلقهٔ `for`' }],
        correct: 0,
        why: { en: 'Putting it inside resets it every iteration.', fa: 'اگه داخل باشه هر دور صفر می‌شه.' },
      },
      {
        q: { en: 'Does `for x in v` work on an empty `Vec`?', fa: 'آیا `for x in v` روی لیست خالی هم درست کار می‌کنه؟' },
        options: [{ en: 'Yes, it runs 0 times', fa: 'بله، صفر بار اجرا می‌شه' }, { en: 'No, it crashes', fa: 'نه، کرش می‌کنه' }],
        correct: 0,
        why: { en: 'Empty loops simply skip the body.', fa: 'حلقهٔ خالی فقط بدنه‌اش اجرا نمی‌شه.' },
      },
    ],
    breakFix: {
      prompt: { en: 'Move `let total: u64 = 0` outside the loop so it prints `15`.', fa: '`let total: u64 = 0` رو بیار بیرون حلقه تا `15` چاپ شه.' },
      broken: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let v = Vec.new<u64>()
    v.push(5)
    v.push(10)
    for x in v {
        let total: u64 = 0
        total = total + x
    }
    std.sys.Stdio.write_out(std.text.show(0) + "\\n")?
}`,
      fixed: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let v = Vec.new<u64>()
    v.push(5)
    v.push(10)
    let total: u64 = 0
    for x in v {
        total = total + x
    }
    std.sys.Stdio.write_out(std.text.show(total) + "\\n")?
}`,
      code: 'logic_bug',
      why: { en: 'Declare `total` before the loop.', fa: '`total` رو قبل از حلقه تعریف کن.' },
    },
    task: {
      prompt: { en: 'Sum `[3, 7, 10]` using `for` and print `20`.', fa: 'مجموع `[3, 7, 10]` رو با `for` حساب کن و `20` چاپ کن.' },
      starter: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let v = Vec.new<u64>()
    v.push(3)
    v.push(7)
    v.push(10)
    let total: u64 = 0
    std.sys.Stdio.write_out(std.text.show(total) + "\\n")?
}`,
      solution: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let v = Vec.new<u64>()
    v.push(3)
    v.push(7)
    v.push(10)
    let total: u64 = 0
    for x in v {
        total = total + x
    }
    std.sys.Stdio.write_out(std.text.show(total) + "\\n")?
}`,
      hints: [{ en: 'Loop with `for x in v` and add `total = total + x`.', fa: 'با `for x in v` بچرخ و `total = total + x` بزن.' }],
      expectedOutput: ['20'],
      requiredTokens: ['for '],
      keyTakeaway: { en: 'Accumulator before loop + `for x in v` handles any size.', fa: 'جمع‌کننده قبل از حلقه + `for x in v` برای هر اندازه‌ای عالیه.' },
    },
  }),

  makeBloodLesson({
    id: 'map-basics',
    num: 38,
    chapter: 5,
    title: { en: 'Maps: key-value stores with Map.new<K, V>()', fa: 'نگاشت کلید-مقدار با Map.new<K, V>()' },
    short: { en: 'Map basics', fa: 'مبانی Map' },
    summary: {
      en: 'Look up values by name using `Map.new<K, V>()`, `.insert(k, v)`, and `.get_cloned(k)`.',
      fa: 'با `Map.new<K, V>()` و `.insert(k, v)` و `.get_cloned(k)` مقدارها رو با کلید پیدا کن.',
    },
    concept: { en: 'Map.new<K, V>()', fa: 'Map.new<K, V>()' },
    minutes: 9,
    opening: [
      {
        en: 'A `Map` pairs keys (like usernames) with values (like scores). Calling `.get_cloned(key)` safely returns `Option`.',
        fa: '`Map` کلیدها (مثل اسم کاربر) رو به مقدارها (مثل امتیاز) وصل می‌کنه. `.get_cloned(key)` هم امنه و `Option` برمی‌گردونه.',
      },
    ],
    subtopics: [
      {
        heading: { en: 'Insert and look up', fa: 'اضافه کردن و خوندن با کلید' },
        body: [{ en: 'Inserting the same key updates its stored value.', fa: 'اگه همون کلید رو دوباره بزنی، مقدارش آپدیت می‌شه.' }],
        code: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let scores = Map.new<str, u64>()
    scores.insert("ada", 90)
    let val = match scores.get_cloned("ada") {
        .Some(v) => v,
        .None => 0,
    }
    std.sys.Stdio.write_out(std.text.show(val) + "\\n")?
}`,
      },
    ],
    syntax: 'let m = Map.new<str, u64>()\nm.insert("k", 1)\nm.get_cloned("k")',
    syntaxParts: [
      { token: 'Map.new<str, u64>()', en: 'Creates an empty key-value map.', fa: 'یه Map خالی می‌سازه.' },
      { token: '.insert(k, v)', en: 'Stores `v` under key `k`.', fa: 'مقدار `v` رو زیر کلید `k` می‌ذاره.' },
    ],
    examples: [
      {
        title: { en: 'Counting keys in a Map', fa: 'تعداد کلیدهای Map' },
        code: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let m = Map.new<str, u64>()
    m.insert("a", 1)
    m.insert("b", 2)
    std.sys.Stdio.write_out(std.text.show(m.len()) + "\\n")?
}`,
        desc: { en: 'Prints `2`.', fa: 'خروجی `2` می‌ده.' },
        expectedOutput: ['2'],
      },
    ],
    ref: [{ syntax: 'Map.new<K, V>()', en: 'New empty map.', fa: 'Map خالی.', example: 'Map.new<str, u64>()' }, { syntax: 'm.insert(k, v)', en: 'Insert or replace.', fa: 'افزودن یا جایگزینی.', example: 'm.insert("a", 1)' }],
    mistake: {
      title: { en: 'Using :: instead of .', fa: 'استفاده از :: به‌جای .' },
      wrong: 'let m = Map::new()',
      right: 'let m = Map.new<str, u64>()',
      en: 'Always use dot paths (`Map.new`).',
      fa: 'همیشه از نقطه استفاده کن (`Map.new`).',
    },
    walkthrough: [{ line: 5, en: 'Inserts `"a" -> 1`.', fa: '`"a" -> 1` رو ذخیره می‌کنه.' }, { line: 7, en: 'Prints `2`.', fa: '`2` چاپ می‌شه.' }],
    quiz: [
      {
        q: { en: 'What does `m.get_cloned("missing")` return?', fa: 'خروجی `m.get_cloned("missing")` چیه؟' },
        options: [{ en: '.None', fa: '.None' }, { en: 'Crash', fa: 'کرش' }],
        correct: 0,
        why: { en: 'Missing keys return `.None`.', fa: 'کلید ناموجود `.None` می‌ده.' },
      },
      {
        q: { en: 'How do you create a Map in Blood?', fa: 'چطوری توی Blood یه Map می‌سازی؟' },
        options: [{ en: 'Map.new<K, V>()', fa: 'Map.new<K, V>()' }, { en: 'Map::new()', fa: 'Map::new()' }],
        correct: 0,
        why: { en: 'Dot-path constructor.', fa: 'سازندهٔ نقطه‌ای.' },
      },
    ],
    breakFix: {
      prompt: { en: 'Use `Map.new<str, u64>()` instead of `Map::new()`.', fa: '`Map::new()` رو به `Map.new<str, u64>()` تغییر بده.' },
      broken: 'let m = Map::new()',
      fixed: 'let m = Map.new<str, u64>()',
      code: 'syntax_error',
      why: { en: 'Use dot-path constructors.', fa: 'از سازندهٔ نقطه‌ای استفاده کن.' },
    },
    task: {
      prompt: { en: 'Insert `"go" -> 100` into a `Map`, read it with `.get_cloned("go")`, and print `100`.', fa: '`"go" -> 100` رو توی `Map` بذار و با `.get_cloned("go")` بخون و `100` چاپ کن.' },
      starter: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let m = Map.new<str, u64>()
    std.sys.Stdio.write_out("0\\n")?
}`,
      solution: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let m = Map.new<str, u64>()
    m.insert("go", 100)
    let out = match m.get_cloned("go") {
        .Some(v) => std.text.show(v),
        .None => "0",
    }
    std.sys.Stdio.write_out(out + "\\n")?
}`,
      hints: [{ en: 'Call `m.insert("go", 100)` then match `m.get_cloned("go")`.', fa: '`m.insert("go", 100)` بزن و بعد `m.get_cloned("go")` رو مچ کن.' }],
      expectedOutput: ['100'],
      requiredTokens: ['Map.new', '.insert('],
      keyTakeaway: { en: 'Use `Map` for fast lookups by key.', fa: 'برای جست‌وجوی سریع با کلید از `Map` استفاده کن.' },
    },
  }),

  makeBloodLesson({
    id: 'set-basics',
    num: 39,
    chapter: 5,
    title: { en: 'Sets: unique values with Set.new<T>()', fa: 'مجموعه بدون تکرار با Set.new<T>()' },
    short: { en: 'Set basics', fa: 'مبانی Set' },
    summary: {
      en: 'Track unique items cleanly with `Set.new<T>()`, `.insert(x)`, and `.len()`.',
      fa: 'با `Set.new<T>()` و `.insert(x)` آیتم‌های یکتا رو بدون تکرار نگه دار.',
    },
    concept: { en: 'Set.new<T>()', fa: 'Set.new<T>()' },
    minutes: 7,
    opening: [
      {
        en: 'Unlike a `Vec`, a `Set` ignores duplicates automatically. Inserting `"rust"` twice still keeps length `1`.',
        fa: 'برعکس `Vec`، نوع `Set` مقدارهای تکراری رو خودکار حذف می‌کنه. اگه یه چیز رو دو بار بزنی طولش همون `1` می‌مونه.',
      },
    ],
    subtopics: [
      {
        heading: { en: 'Deduplicating automatically', fa: 'حذف خودکار تکراری‌ها' },
        body: [{ en: 'Perfect for tags, visited IDs, or unique words.', fa: 'عالی برای تگ‌ها، شناسه‌های دیده‌شده یا کلمه‌های یکتا.' }],
        code: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let seen = Set.new<u64>()
    seen.insert(9)
    seen.insert(9)
    seen.insert(4)
    std.sys.Stdio.write_out(std.text.show(seen.len()) + "\\n")?
}`,
      },
    ],
    syntax: 'let s = Set.new<u64>()\ns.insert(9)\ns.len()',
    syntaxParts: [{ token: 'Set.new<u64>()', en: 'Empty unique collection.', fa: 'مجموعهٔ خالی بدون تکرار.' }],
    examples: [
      {
        title: { en: 'Counting unique tags', fa: 'شمارش تگ‌های یکتا' },
        code: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let tags = Set.new<str>()
    tags.insert("blood")
    tags.insert("cli")
    tags.insert("blood")
    std.sys.Stdio.write_out(std.text.show(tags.len()) + "\\n")?
}`,
        desc: { en: 'Prints `2` because `"blood"` is deduplicated.', fa: 'خروجی `2` می‌ده چون `"blood"` تکراری بود.' },
        expectedOutput: ['2'],
      },
    ],
    ref: [{ syntax: 'Set.new<T>()', en: 'New empty set.', fa: 'Set خالی.', example: 'Set.new<u64>()' }],
    mistake: {
      title: { en: 'Expecting Set to keep duplicates', fa: 'انتظار نگه داشتن تکراری توی Set' },
      wrong: '// assumes tags.len() == 3 after inserting "blood" twice',
      right: '// use Vec if duplicates matter; Set keeps uniques only',
      en: 'Sets store each value at most once.',
      fa: 'Set هر مقدار رو حداکثر یه بار نگه می‌داره.',
    },
    walkthrough: [{ line: 7, en: 'Second `"blood"` insert is a no-op.', fa: 'اضافه کردن دوبارهٔ `"blood"` بی‌اثره.' }],
    quiz: [
      {
        q: { en: 'After inserting `1`, `1`, `2` into a `Set`, what is `.len()`?', fa: 'بعد از افزودن `1`، `1`، `2` به `Set` طولش چنده؟' },
        options: [{ en: '2', fa: '2' }, { en: '3', fa: '3' }],
        correct: 0,
        why: { en: 'Duplicates are dropped automatically.', fa: 'تکراری‌ها خودکار حذف می‌شن.' },
      },
      {
        q: { en: 'When should you pick `Vec` instead of `Set`?', fa: 'کی `Vec` بهتر از `Set` هست؟' },
        options: [{ en: 'When order and duplicates matter', fa: 'وقتی ترتیب و تکرار مهمن' }, { en: 'Never', fa: 'هیچ‌وقت' }],
        correct: 0,
        why: { en: '`Vec` preserves order and duplicates.', fa: '`Vec` ترتیب و تکراری‌ها رو نگه می‌داره.' },
      },
    ],
    breakFix: {
      prompt: { en: 'Replace `Set::new()` with `Set.new<u64>()`.', fa: '`Set::new()` رو به `Set.new<u64>()` تبدیل کن.' },
      broken: 'let s = Set::new()',
      fixed: 'let s = Set.new<u64>()',
      code: 'syntax_error',
      why: { en: 'Use dot-path constructors.', fa: 'از نقطه استفاده کن.' },
    },
    task: {
      prompt: { en: 'Insert `3`, `3`, `7`, `9` into `Set.new<u64>()` and print `3`.', fa: '`3`، `3`، `7` و `9` رو توی `Set.new<u64>()` بذار و `3` چاپ کن.' },
      starter: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let s = Set.new<u64>()
    std.sys.Stdio.write_out(std.text.show(s.len()) + "\\n")?
}`,
      solution: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let s = Set.new<u64>()
    s.insert(3)
    s.insert(3)
    s.insert(7)
    s.insert(9)
    std.sys.Stdio.write_out(std.text.show(s.len()) + "\\n")?
}`,
      hints: [{ en: 'Call `s.insert(...)` for each number.', fa: 'برای هر عدد `s.insert(...)` بزن.' }],
      expectedOutput: ['3'],
      requiredTokens: ['Set.new', '.insert('],
      keyTakeaway: { en: 'Sets automatically deduplicate items.', fa: 'Setها خودکار مقدارهای تکراری رو حذف می‌کنن.' },
    },
  }),

  makeBloodLesson({
    id: 'slices',
    num: 40,
    chapter: 5,
    title: { en: 'Slices: borrowed views over sequences', fa: 'اسلایس‌ها: پنجرهٔ قرضی روی دنباله‌ها' },
    short: { en: 'Slices', fa: 'اسلایس‌ها' },
    summary: {
      en: 'Pass read-only views into contiguous data without copying the underlying `Vec`.',
      fa: 'بدون کپی کردن `Vec`، یه نمای قرضی از بخشی از داده‌ها رو به تابع بده.',
    },
    concept: { en: 'Slices', fa: 'اسلایس' },
    minutes: 8,
    simulatorRunnable: false,
    cliCommand: 'blood check',
    opening: [
      {
        en: 'A slice borrows a contiguous window of elements without allocating or copying memory. That lets helpers inspect both whole lists and sub-ranges efficiently.',
        fa: 'اسلایس یه پنجرهٔ قرضی روی چند تا عنصر کنار هم می‌سازه بدون اینکه حافظهٔ جدیدی بسازه یا کپی کنه.',
      },
      {
        en: 'Slices are **Real Blood only** — run examples locally with `blood check` / `blood run`.',
        fa: 'اسلایس‌ها **فقط در Blood واقعی** اجرا می‌شن — با `blood check` / `blood run` تست کن.',
      },
    ],
    subtopics: [
      {
        heading: { en: 'Why slices matter', fa: 'چرا اسلایس مفیده؟' },
        body: [{ en: 'A function accepting a slice works on any contiguous window without owning it.', fa: 'تابعی که اسلایس می‌گیره بدون مالکیت، روی هر بازهٔ پیوسته‌ای کار می‌کنه.' }],
        code: `namespace t

fn first_len(items: &[u64]) -> usize {
    items.len()
}`,
      },
    ],
    syntax: 'fn sum(items: &[u64]) -> u64',
    syntaxParts: [{ token: '&[u64]', en: 'Borrowed slice view of `u64` elements.', fa: 'نمای قرضی از عناصر `u64`.' }],
    examples: [
      {
        title: { en: 'Borrowing a slice view', fa: 'قرض گرفتن اسلایس' },
        code: `namespace t

fn count(items: &[u64]) -> usize {
    items.len()
}`,
        desc: { en: 'Run locally with `blood check`.', fa: 'با `blood check` روی سیستم خودت بررسی کن.' },
        realOnly: true,
        cliCommand: 'blood check',
      },
    ],
    ref: [{ syntax: '&[T]', en: 'Borrowed sequence view.', fa: 'نمای قرضی دنباله.', example: 'items: &[u64]' }],
    mistake: {
      title: { en: 'Cloning a Vec just to inspect a window', fa: 'clone کردن کل Vec فقط برای خوندن یه تکه' },
      wrong: '// clones whole Vec for read-only helper',
      right: '// borrow a slice view instead',
      en: 'Slices avoid unnecessary allocation.',
      fa: 'اسلایس جلوی تخصیص حافظهٔ اضافی رو می‌گیره.',
    },
    walkthrough: [{ line: 3, en: '`items` borrows a sequence without copying.', fa: '`items` دنباله رو بدون کپی قرض می‌گیره.' }],
    quiz: [
      {
        q: { en: 'Does a slice copy all elements into new memory?', fa: 'آیا اسلایس همهٔ عناصر رو کپی می‌کنه؟' },
        options: [{ en: 'No — it is a borrowed view', fa: 'نه — یه نمای قرضیه' }, { en: 'Yes', fa: 'بله' }],
        correct: 0,
        why: { en: 'Slices point at existing data.', fa: 'اسلایس به همون دادهٔ قبلی اشاره می‌کنه.' },
      },
      {
        q: { en: 'Where do you run slice examples in this course?', fa: 'مثال‌های اسلایس کجا اجرا می‌شن؟' },
        options: [{ en: 'Real Blood CLI (`blood check` / `blood run`)', fa: 'ابزار واقعی Blood' }, { en: 'Not supported anywhere', fa: 'هیچ‌جا' }],
        correct: 0,
        why: { en: 'Marked Real Blood only honestly.', fa: 'به صورت شفاف «فقط در Blood واقعی» برچسب خورده.' },
      },
    ],
    breakFix: {
      prompt: { en: 'Use `.len()` to return the slice length.', fa: 'از `.len()` برای برگردوندن طول اسلایس استفاده کن.' },
      broken: 'fn count(items: &[u64]) -> usize { items.size() }',
      fixed: 'fn count(items: &[u64]) -> usize { items.len() }',
      code: 'unbound_name',
      why: { en: 'Blood uses `.len()`.', fa: 'Blood از `.len()` استفاده می‌کنه.' },
    },
    task: {
      prompt: { en: 'Write `fn count(items: &[u64]) -> usize { items.len() }` (verify with `blood check`).', fa: '`fn count(items: &[u64]) -> usize { items.len() }` رو بنویس (تست با `blood check`).' },
      starter: 'fn count(items: &[u64]) -> usize { 0 }',
      solution: 'fn count(items: &[u64]) -> usize { items.len() }',
      hints: [{ en: 'Return `items.len()`.', fa: '`items.len()` رو برگردون.' }],
      requiredTokens: ['items.len()'],
      keyTakeaway: { en: 'Slices lend read-only views with zero copying.', fa: 'اسلایس‌ها بدون کپی، نمای قرضی می‌دن.' },
    },
  }),

  makeBloodLesson({
    id: 'text-helpers',
    num: 41,
    chapter: 5,
    title: { en: 'Text helpers: std.text.show, join, trim & split', fa: 'ابزارهای متن: show، join، trim و split' },
    short: { en: 'std.text', fa: 'std.text' },
    summary: {
      en: 'Format values with `std.text.show`, combine lists with `std.text.join`, and clean input with `.trim()` / `.split()`.',
      fa: 'مقدارها رو با `std.text.show` نمایش بده، لیست‌ها رو با `std.text.join` بچسبون و متن رو با `.trim()` و `.split()` مرتب کن.',
    },
    concept: { en: 'std.text', fa: 'std.text' },
    minutes: 8,
    opening: [
      {
        en: 'Real Blood groups text formatting under `std.text`. You can turn a `Vec` of strings into one line with `std.text.join(parts, ", ")` and clean whitespace with `.trim()`.',
        fa: 'Blood واقعی ابزارهای متن رو زیر `std.text` می‌ذاره. با `std.text.join(parts, ", ")` یه لیست رو تبدیل به یک خط کن و با `.trim()` فاصله‌های اضافه رو ببر.',
      },
      {
        en: 'Note: Blood has NO `.to_lower()` helper on `str` in v0.0.30 — stick to verified methods like `.trim()`, `.split()`, `std.text.show`, and `std.text.join`.',
        fa: 'نکته: توی v0.0.30 متد `.to_lower()` روی `str` وجود نداره — فقط از ابزارهای واقعی مثل `.trim()`، `.split()`، `std.text.show` و `std.text.join` استفاده کن.',
      },
    ],
    subtopics: [
      {
        heading: { en: 'Joining a Vec into readable output', fa: 'تبدیل Vec به متن خوانا' },
        body: [{ en: '`std.text.join` inserts your separator only between items.', fa: '`std.text.join` جداکننده رو فقط بین آیتم‌ها می‌ذاره.' }],
        code: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let items = Vec.new<str>()
    items.push("red")
    items.push("ink")
    std.sys.Stdio.write_out(std.text.join(items, "-") + "\\n")?
}`,
      },
    ],
    syntax: 'std.text.join(parts, ", ")',
    syntaxParts: [
      { token: 'std.text.show(x)', en: 'Converts a value to `str`.', fa: 'تبدیل مقدار به `str`.' },
      { token: 'std.text.join(v, sep)', en: 'Joins elements with separator `sep`.', fa: 'اتصال عناصر با جداکنندهٔ `sep`.' },
    ],
    examples: [
      {
        title: { en: 'Join with comma separator', fa: 'اتصال با کاما' },
        code: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let tags = Vec.new<str>()
    tags.push("a")
    tags.push("b")
    tags.push("c")
    std.sys.Stdio.write_out(std.text.join(tags, ", ") + "\\n")?
}`,
        desc: { en: 'Prints `a, b, c`.', fa: 'خروجی `a, b, c` می‌ده.' },
        expectedOutput: ['a, b, c'],
      },
    ],
    ref: [
      { syntax: 'std.text.show(x)', en: 'Format as string.', fa: 'تبدیل به رشته.', example: 'std.text.show(42)' },
      { syntax: 'std.text.join(v, s)', en: 'Join vector items.', fa: 'اتصال عناصر وکتور.', example: 'std.text.join(v, "-")' },
    ],
    mistake: {
      title: { en: 'Calling non-existent .to_lower()', fa: 'صدازدن متد ناموجود .to_lower()' },
      wrong: 'let s = "HI".to_lower()',
      right: '// use .trim() / .split() / std.text.show / std.text.join',
      en: 'There is no `.to_lower()` on `str` in Blood v0.0.30.',
      fa: 'توی Blood v0.0.30 متد `.to_lower()` وجود نداره.',
    },
    walkthrough: [{ line: 8, en: 'Joins `a`, `b`, `c` with `", "`.', fa: '`a`، `b` و `c` رو با `", "` به هم وصل می‌کنه.' }],
    quiz: [
      {
        q: { en: 'Which call joins `["x", "y"]` into `"x-y"`?', fa: 'کدوم فراخوانی `["x", "y"]` رو می‌کنه `"x-y"`؟' },
        options: [{ en: 'std.text.join(v, "-")', fa: 'std.text.join(v, "-")' }, { en: 'v.to_lower("-")', fa: 'v.to_lower("-")' }],
        correct: 0,
        why: { en: '`std.text.join` handles joining cleanly.', fa: '`std.text.join` برای چسبوندن عناصر ساخته شده.' },
      },
      {
        q: { en: 'Does `"HI".to_lower()` exist in Blood v0.0.30?', fa: 'آیا `"HI".to_lower()` توی Blood v0.0.30 هست؟' },
        options: [{ en: 'No', fa: 'نه' }, { en: 'Yes', fa: 'بله' }],
        correct: 0,
        why: { en: 'Our engine rejects `.to_lower()` honestly.', fa: 'شبیه‌ساز ما `.to_lower()` رو صادقانه رد می‌کنه.' },
      },
    ],
    breakFix: {
      prompt: { en: 'Remove the fake `.to_lower()` call and print `"HI"`.', fa: '`.to_lower()` جعلی رو بردار و `"HI"` چاپ کن.' },
      broken: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let s = "HI".to_lower()
    std.sys.Stdio.write_out(s + "\\n")?
}`,
      fixed: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let s = "HI"
    std.sys.Stdio.write_out(s + "\\n")?
}`,
      code: 'unbound_name',
      why: { en: '`str` has no `.to_lower()` method in v0.0.30.', fa: '`str` متد `.to_lower()` نداره.' },
    },
    task: {
      prompt: { en: 'Join `"one"`, `"two"`, `"three"` with `":"` and print `one:two:three`.', fa: '`"one"`، `"two"` و `"three"` رو با `":"` به هم بچسبون تا `one:two:three` چاپ بشه.' },
      starter: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let parts = Vec.new<str>()
    parts.push("one")
    parts.push("two")
    parts.push("three")
    std.sys.Stdio.write_out("todo\\n")?
}`,
      solution: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let parts = Vec.new<str>()
    parts.push("one")
    parts.push("two")
    parts.push("three")
    std.sys.Stdio.write_out(std.text.join(parts, ":") + "\\n")?
}`,
      hints: [{ en: 'Use `std.text.join(parts, ":")`.', fa: 'از `std.text.join(parts, ":")` استفاده کن.' }],
      expectedOutput: ['one:two:three'],
      requiredTokens: ['std.text.join'],
      keyTakeaway: { en: 'Stick to real `std.text` helpers (`show`, `join`, `trim`, `split`).', fa: 'فقط از ابزارهای واقعی `std.text` استفاده کن.' },
    },
  }),

  makeBloodLesson({
    id: 'bytes-and-chars',
    num: 42,
    chapter: 5,
    title: { en: 'Bytes & Unicode chars', fa: 'بایت‌ها (Bytes) و کاراکترهای یونیکد (chars)' },
    short: { en: 'Bytes & chars', fa: 'Bytes و chars' },
    summary: {
      en: 'Understand the difference between raw byte sequences (`Bytes`) and human-readable Unicode characters (`chars`).',
      fa: 'فرق دنبالهٔ خام بایت (`Bytes`) و کاراکترهای خوانای یونیکد (`chars`) رو بفهم.',
    },
    concept: { en: 'Bytes / chars', fa: 'Bytes و chars' },
    minutes: 8,
    simulatorRunnable: false,
    cliCommand: 'blood run',
    opening: [
      {
        en: 'English letters fit in 1 byte each, while Persian letters and emoji take 2 to 4 bytes in UTF-8. That is why real Blood separates raw `Bytes` (for files/network) from `chars` (for text).',
        fa: 'حروف انگلیسی هر کدوم ۱ بایتن، ولی حروف فارسی و ایموجی توی UTF-8 بین ۲ تا ۴ بایت می‌گیرن. برای همینه Blood دادهٔ خام `Bytes` رو از `chars` جدا می‌کنه.',
      },
      {
        en: 'Marked **Real Blood only** — run with `blood run` locally.',
        fa: 'این درس **فقط در Blood واقعی** هست — با `blood run` اجراش کن.',
      },
    ],
    subtopics: [
      {
        heading: { en: 'Counting bytes vs characters', fa: 'شمارش بایت در برابر کاراکتر' },
        body: [{ en: 'Never assume byte length equals visible character count for non-ASCII text.', fa: 'برای متن‌های فارسی یا ایموجی هیچ‌وقت فرض نکن تعداد بایت مساوی تعداد حروفه.' }],
        code: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let raw = Bytes.from("سلام")
    std.sys.Stdio.write_out(std.text.show(raw.len()) + "\\n")?
}`,
      },
    ],
    syntax: 'let raw = Bytes.from("hi")',
    syntaxParts: [{ token: 'Bytes.from(...)', en: 'Raw UTF-8 byte buffer.', fa: 'بافر خام بایت UTF-8.' }],
    examples: [
      {
        title: { en: 'Inspecting UTF-8 byte length', fa: 'دیدن طول بایت UTF-8' },
        code: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let b = Bytes.from("سلام")
    std.sys.Stdio.write_out(std.text.show(b.len()) + "\\n")?
}`,
        desc: { en: '4 Persian letters occupy 8 UTF-8 bytes.', fa: '۴ حرف فارسی توی UTF-8 می‌شن ۸ بایت.' },
        realOnly: true,
        cliCommand: 'blood run',
      },
    ],
    ref: [{ syntax: 'Bytes', en: 'Raw byte sequence.', fa: 'دنبالهٔ خام بایت.', example: 'Bytes.from("hi")' }, { syntax: '.chars()', en: 'Iterate Unicode chars.', fa: 'پیمایش کاراکترهای یونیکد.', example: 'text.chars()' }],
    mistake: {
      title: { en: 'Slicing UTF-8 text by arbitrary byte count', fa: 'بریدن متن فارسی با شماره بایت اتفاقی' },
      wrong: '// assumes 1 character == 1 byte everywhere',
      right: '// iterate .chars() for human characters, Bytes for binary I/O',
      en: 'Multi-byte UTF-8 letters break if sliced mid-character.',
      fa: 'حروف چندبایتی اگه از وسط بریده بشن خراب می‌شن.',
    },
    walkthrough: [{ line: 4, en: 'Creates a `Bytes` view from UTF-8 text.', fa: 'یه `Bytes` از متن UTF-8 می‌سازه.' }],
    quiz: [
      {
        q: { en: 'Which takes more UTF-8 bytes: `"hi"` or `"سلام"`?', fa: 'کدوم بایت UTF-8 بیشتری داره: `"hi"` یا `"سلام"`؟' },
        options: [{ en: '"سلام"', fa: '"سلام"' }, { en: '"hi"', fa: '"hi"' }],
        correct: 0,
        why: { en: 'Persian letters use 2 bytes each in UTF-8.', fa: 'حروف فارسی هر کدوم ۲ بایت توی UTF-8 می‌گیرن.' },
      },
      {
        q: { en: 'Use `Bytes` when working with:', fa: 'کی از `Bytes` استفاده می‌کنیم؟' },
        options: [{ en: 'Raw files and network packets', fa: 'فایل خام و شبکه' }, { en: 'Adding two integers', fa: 'جمع عددها' }],
        correct: 0,
        why: { en: '`Bytes` models binary data cleanly.', fa: '`Bytes` برای دادهٔ باینری ساخته شده.' },
      },
    ],
    breakFix: {
      prompt: { en: 'Use dot-path `Bytes.from("ok")` instead of `Bytes::from("ok")`.', fa: 'به‌جای `Bytes::from("ok")` بنویس `Bytes.from("ok")`.' },
      broken: 'let b = Bytes::from("ok")',
      fixed: 'let b = Bytes.from("ok")',
      code: 'syntax_error',
      why: { en: 'Blood constructors always use dot paths.', fa: 'سازنده‌های Blood همیشه با نقطه میان.' },
    },
    task: {
      prompt: { en: 'Construct `let b = Bytes.from("blood")` (run with `blood run`).', fa: '`let b = Bytes.from("blood")` بنویس (اجرا با `blood run`).' },
      starter: 'let b = ""',
      solution: 'let b = Bytes.from("blood")',
      hints: [{ en: 'Wrap `"blood"` in `Bytes.from(...)`.', fa: '`"blood"` رو بذار داخل `Bytes.from(...)`.' }],
      requiredTokens: ['Bytes.from('],
      keyTakeaway: { en: 'Use `Bytes` for binary I/O and `chars` for Unicode letters.', fa: 'برای دادهٔ خام `Bytes` و برای حروف یونیکد `chars`.' },
    },
  }),
];
