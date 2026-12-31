import type { Chapter, Lesson } from '../../types';

export const CH02_META: Chapter = {
  id: 'ch-2',
  number: '02',
  title: { fa: 'مقدارها', en: 'Values' },
  description: {
    fa: 'یاد بگیر چطور داده رو توی متغیر نگه داری، نوع داده‌ها رو بشناسی، عملگرها رو به کار ببری و نوع‌ها رو به هم تبدیل کنی.',
    en: 'Store data in variables, recognize data types, apply operators, and convert values safely.',
  },
};

export const CH02_LESSONS: Lesson[] = [
  {
    id: 'l-1-4',
    chapterId: 'ch-2',
    order: 6,
    minutes: 6,
    title: { fa: 'متغیرها با `const` و `let`', en: 'Variables with `const` and `let`' },
    shortTitle: { fa: 'متغیرها', en: 'Variables' },
    objective: {
      fa: 'فرق `const` و `let` رو بدونی و یاد بگیری چرا بهتره سراغ `var` نری.',
      en: 'Choose between `const` and `let` and know why modern JS avoids `var`.',
    },
    explanation: [
      {
        fa: 'فرض کن توی حسابداری یه مغازه هی باید نرخ مالیات ۹ درصد رو توی ۲۰ تا فرمول بنویسی؛ فردا نرخ عوض شه همه‌رو باید دستی تغییر بدی. **متغیر** مثل یه برچسب روی یه جعبه‌ست: یه بار بهش اسم می‌دی (`taxRate = 0.09`) و هر جا خواستی از همون اسم استفاده می‌کنی.',
        en: 'Imagine repeating a 9% tax rate across twenty formulas in a shop ledger—the day it changes, you have to edit every spot. A **variable** is a named label on a box: set `taxRate = 0.09` once and reuse the name everywhere.',
      },
      {
        fa: 'پیش‌فرضت همیشه **`const`** (مخفف constant، یعنی ثابت) باشه؛ مثلاً `const appName = "ReadLog";`. این‌طوری هم به خودت هم به بقیه می‌گی «قرار نیست این برچسب دوباره به چیز دیگه‌ای وصل شه». اگه یه جا اشتباهاً بخوای عوضش کنی، جاوااسکریپت همون لحظه خطا می‌ده.',
        en: 'Start with **`const`** by default, such as `const appName = "ReadLog";`. It promises readers that this binding will not be pointed at a new value later, and JavaScript catches accidental reassignments immediately.',
      },
      {
        fa: 'فقط وقتی که مقدار واقعاً قراره عوض شه (مثل شمارنده، امتیاز بازی یا جمع کل)، از **`let`** استفاده کن. مثلاً `let score = 0; score += 5;`. این کار باعث می‌شه هر جا `let` می‌بینی فوراً بفهمی یه مقدار متغیر این‌جا وجود داره.',
        en: 'Switch to **`let`** only when the binding truly changes over time—like a score, counter, or running total: `let score = 0; score += 5;`. Seeing `let` then signals mutation right away.',
      },
      {
        fa: 'یه نکتهٔ ریز دربارهٔ `const`: خودِ برچسب قفل می‌شه، نه محتوای داخلش! اگه یه آرایه یا آبجکت توی `const` بذاری، نمی‌تونی دوباره `=` بزنی و جابه‌جاش کنی، ولی می‌تونی آیتم بهش اضافه کنی (`list.push(4)`). کلیدواژهٔ قدیمی `var` هم محدودهٔ بلوک `{}` رو رعایت نمی‌کنه؛ پس توی کد جدید سراغش نرو.',
        en: 'One subtle point: `const` locks the label, not the contents inside an array or object. You cannot reassign `list = []`, yet `list.push(4)` still works. Legacy `var` ignores `{}` block boundaries, so keep it out of modern code.',
      },
    ],
    keyTakeaways: [
      { fa: 'همیشه با `const` شروع کن؛ فقط وقتی نیاز به تغییر هست `let` بنویس.', en: 'Default to `const`; use `let` when reassigning.' },
      { fa: 'توی `const`، خودِ برچسب قفل می‌شه؛ محتوای آرایه یا آبجکت هنوز قابل تغیره.', en: '`const` locks the binding, not the contents of an object or array.' },
      { fa: 'از `var` توی پروژه‌های جدید استفاده نکن.', en: 'Avoid `var` in new code.' },
    ],
    syntax: `const appName = "Notebook";\nlet score = 0;\nscore += 5;`,
    miniExamples: [
      {
        title: { fa: 'تغییر مقدار با `let`', en: 'Updating a `let` variable' },
        code: `let points = 10;\npoints = points + 5;\nconsole.log(points);`,
        expectedOutput: '15',
      },
      {
        title: { fa: 'مقدار ثابت با `const`', en: 'Constant binding with `const`' },
        code: `const taxRate = 0.09;\nconst price = 200;\nconsole.log(price * taxRate);`,
        expectedOutput: '18',
      },
    ],
    gotchas: [
      {
        title: { fa: 'مقداردهی دوباره به `const`', en: 'Reassigning a `const` variable' },
        bad: `const count = 1;\ncount = 2;`,
        good: `let count = 1;\ncount = 2;`,
        why: { fa: 'تغییر دادن مستقیم برچسب `const` خطای `TypeError` می‌ده.', en: 'Reassigning a `const` binding throws a `TypeError`.' },
      },
      {
        title: { fa: 'ساختن `const` بدون مقدار اولیه', en: 'Declaring `const` without an initializer' },
        bad: `const total;\ntotal = 50;`,
        good: `let total;\ntotal = 50;`,
        why: { fa: 'چون `const` دیگه قابل تغییر نیست، حتماً باید همون لحظهٔ تعریف بهش مقدار بدی.', en: 'Because `const` cannot be reassigned, it must be initialized immediately.' },
      },
    ],
    walkthrough: [
      { line: 1, note: { fa: 'اسم برنامه قرار نیست عوض شه، پس با `const` تعریفش می‌کنیم.', en: 'Use `const` since the app name never changes.' } },
      { line: 2, note: { fa: 'تعداد صفحه‌ها قراره زیاد شه، پس با `let` می‌سازیمش.', en: 'Use `let` because `pages` will be updated.' } },
      { line: 3, note: { fa: 'عملگر `+=` ۱۵ تا به مقدار فعلی `pages` اضافه می‌کنه.', en: 'Add 15 to the existing value of `pages`.' } },
      { line: 4, note: { fa: 'اسم برنامه و مقدار جدید صفحه‌ها (`25`) رو چاپ می‌کنیم.', en: 'Log the app name and updated page count (`25`).' } },
    ],
    starterCode: `const appName = "ReadLog";\nconst pages = 10;\n// Change pages to use let and add 15 more\nconsole.log(appName, pages);`,
    solutionCode: `const appName = "ReadLog";\nlet pages = 10;\npages += 15;\nconsole.log(appName, pages);`,
    breakItCode: `const level = 1;\nlevel = 2;\nconsole.log(level);`,
    breakItPrompt: { fa: 'اجراش کن تا خطای `TypeError` روی `const` رو ببینی، بعدش با `let` درستش کن.', en: 'Run it to trigger a `const` reassignment error, then change `const` to `let`.' },
    testCode: `expect(appName).toBe("ReadLog");\nexpect(pages).toBe(25);`,
    hint: { fa: '`const pages` رو بکن `let pages` و خط `pages += 15;` اضافه کن.', en: 'Change `const pages` to `let pages` and add `15`.' },
    quiz: {
      id: 'q-1-4-1',
      question: { fa: 'وقتی یه مقدار قرار نیست دوباره مقداردهی شه، کدوم بهتره؟', en: 'Which keyword fits a binding that will never be reassigned?' },
      options: [{ fa: '`let`', en: '`let`' }, { fa: '`const`', en: '`const`' }, { fa: '`var`', en: '`var`' }],
      correctIndex: 1,
      explanation: { fa: '`const` نیت تو رو شفاف می‌کنه و جلوی تغییر تصادفی مقدار رو می‌گیره.', en: '`const` communicates intent and prevents accidental reassignment.' },
    },
    quizzes: [
      {
        id: 'q-1-4-1',
        question: { fa: 'وقتی یه مقدار قرار نیست دوباره مقداردهی شه، کدوم بهتره؟', en: 'Which keyword fits a binding that will never be reassigned?' },
        options: [{ fa: '`let`', en: '`let`' }, { fa: '`const`', en: '`const`' }, { fa: '`var`', en: '`var`' }],
        correctIndex: 1,
        explanation: { fa: '`const` نیت تو رو شفاف می‌کنه و جلوی تغییر تصادفی مقدار رو می‌گیره.', en: '`const` communicates intent and prevents accidental reassignment.' },
      },
      {
        id: 'q-1-4-2',
        question: { fa: 'اگه روی `const x = 1;` بنویسی `x = 2;` چی می‌شه؟', en: 'What happens if you reassign `const x = 1;` to `2`?' },
        options: [{ fa: 'مقدار `x` می‌شه `2`', en: '`x` becomes `2`' }, { fa: 'نادیده گرفته می‌شه', en: 'It is silently ignored' }, { fa: 'خطای `TypeError` می‌ده', en: 'Throws a `TypeError`' }],
        correctIndex: 2,
        explanation: { fa: 'جاوااسکریپت اجازه نمی‌ده متغیر `const` دوباره مقداردهی شه.', en: 'JavaScript throws a `TypeError` on reassignment to a constant.' },
      },
    ],
    mdnPath: '/docs/Web/JavaScript/Reference/Statements/const',
  },
  {
    id: 'l-2-1',
    chapterId: 'ch-2',
    order: 7,
    minutes: 6,
    title: { fa: 'نوع داده‌ها و `typeof`', en: 'Data types & `typeof`' },
    shortTitle: { fa: 'نوع داده‌ها', en: 'Data types' },
    objective: {
      fa: 'نوع‌های اصلی جاوااسکریپت رو بشناسی و با `typeof` چک کنی هر مقدار چه جنسیه.',
      en: 'Recognize JavaScript primitive and object types and inspect them with `typeof`.',
    },
    explanation: [
      {
        fa: 'توی انبار فروشگاه، بطری آب رو با جعبهٔ ابزار یا فاکتور کاغذی قاطی نمی‌کنیم چون رفتار هر کدوم فرق داره. توی جاوااسکریپت هم هر مقدار یه **نوع (type)** داره تا زبان بدونه می‌تونه باهاش ریاضی انجام بده، متنش رو کوچیک کنه یا روش حلقه بزنه.',
        en: 'In a warehouse you treat bottles, toolboxes, and paper receipts differently because each behaves differently. In JavaScript every value has a **type**, which tells the engine whether it can do math, change casing, or loop over items.',
      },
      {
        fa: 'نوع‌های ساده (بهشون می‌گن **primitive**) اینان: متن (`string` مثل `"hi"`)، عدد (`number` مثل `42` یا `3.14`)، درست/غلط (`boolean`)، تعریف‌نشده (`undefined` یعنی هنوز مقداری نذاشتی)، خالیِ عمدی (`null` یعنی خودت گفتی خالیه)، عدد غول‌پیکر (`bigint`) و شناسهٔ یکتا (`symbol`).',
        en: 'The simple (**primitive**) types are `string` (`"hi"`), `number` (`42`, `3.14`), `boolean` (`true`/`false`), `undefined` (not yet assigned), `null` (intentionally empty), `bigint` (huge integers), and `symbol` (unique keys).',
      },
      {
        fa: 'هر چیز غیر از اون هفت‌تا توی دستهٔ **`object`** قرار می‌گیره؛ یعنی آبجکت‌های ساده (`{ a: 1 }`)، آرایه‌ها (`[1, 2]`) و حتی تاریخ‌ها. با عملگر **`typeof`** می‌تونی نوع یه مقدار رو بپرسی؛ مثلاً `typeof "hi"` می‌شه `"string"`.',
        en: 'Everything else—plain objects (`{ a: 1 }`), arrays (`[1, 2]`), dates—falls under **`object`**. Use **`typeof`** to inspect a value: `typeof "hi"` evaluates to `"string"`.',
      },
      {
        fa: 'فقط حواست به دوتا تلهٔ قدیمی جاوااسکریپت باشه: `typeof null` از روی باگ تاریخی برمی‌گردونه `"object"` و `typeof [1, 2]` هم می‌گه `"object"`. پس برای `null` بنویس `x === null` و برای آرایه بنویس `Array.isArray(x)`.',
        en: 'Watch two classic quirks: `typeof null` returns `"object"` for historical reasons, and `typeof [1, 2]` also returns `"object"`. Check null with `x === null` and arrays with `Array.isArray(x)`.',
      },
    ],
    keyTakeaways: [
      { fa: 'برای چک کردن نوع مقدارهای ساده از `typeof x` استفاده کن.', en: 'Use `typeof x` to inspect primitive types.' },
      { fa: 'برای تشخیص آرایه از `Array.isArray(x)` استفاده کن، نه `typeof`.', en: 'Use `Array.isArray(x)` rather than `typeof` for arrays.' },
      { fa: 'برای چک کردن `null` همیشه بنویس `x === null`.', en: 'Check `null` explicitly via `x === null`.' },
    ],
    syntax: `typeof "hello" // "string"\ntypeof 42      // "number"\nArray.isArray([]) // true`,
    miniExamples: [
      {
        title: { fa: 'دیدن نوع‌های اصلی', en: 'Checking core types' },
        code: `console.log(typeof "hi", typeof 99, typeof true, typeof undefined);`,
        expectedOutput: 'string number boolean undefined',
      },
      {
        title: { fa: 'بررسی `null` و آرایه', en: 'Checking null and arrays properly' },
        code: `const empty = null;\nconst list = [1, 2, 3];\nconsole.log(empty === null, typeof empty, Array.isArray(list));`,
        expectedOutput: 'true object true',
      },
    ],
    gotchas: [
      {
        title: { fa: 'تکیه به `typeof` برای تشخیص آرایه', en: 'Using `typeof` to detect an array' },
        bad: `const items = [1, 2];\nconsole.log(typeof items === "array");`,
        good: `const items = [1, 2];\nconsole.log(Array.isArray(items));`,
        why: { fa: '`typeof [1, 2]` برمی‌گردونه `"object"`، نه `"array"`.', en: '`typeof []` returns `"object"`, never `"array"`.' },
      },
      {
        title: { fa: 'مقایسه `typeof x === "null"`', en: 'Checking `typeof x === "null"`' },
        bad: `const user = null;\nconsole.log(typeof user === "null");`,
        good: `const user = null;\nconsole.log(user === null);`,
        why: { fa: 'توی جاوااسکریپت `typeof null` برابر `"object"` هست، پس اون شرط همیشه `false` می‌شه.', en: 'Because `typeof null` is `"object"`, checking `=== "null"` is always `false`.' },
      },
    ],
    walkthrough: [
      { line: 1, note: { fa: 'متغیر `title` یه رشته‌ست (`"JS"`).', en: 'Declare a string variable `title`.' } },
      { line: 2, note: { fa: 'متغیر `count` یه عدده (`12`).', en: 'Declare a number variable `count`.' } },
      { line: 3, note: { fa: 'متغیر `list` یه آرایه از متن‌هاست.', en: 'Declare an array variable `list`.' } },
      { line: 4, note: { fa: 'با `typeof title` مقدار `"string"` رو می‌گیریم.', en: 'Read `"string"` using `typeof title`.' } },
      { line: 5, note: { fa: 'با `Array.isArray(list)` مطمئن می‌شیم `list` واقعاً آرایه‌ست (`true`).', en: 'Verify `list` is an array using `Array.isArray`.' } },
    ],
    starterCode: `const title = "JS";\nconst count = 12;\nconst list = ["a", "b"];\n// Fix the checks below\nconst titleType = "";\nconst isListArray = false;`,
    solutionCode: `const title = "JS";\nconst count = 12;\nconst list = ["a", "b"];\nconst titleType = typeof title;\nconst isListArray = Array.isArray(list);`,
    breakItCode: `console.log(typeof null === "null");`,
    breakItPrompt: { fa: 'خروجی رو ببین؛ چرا `false` چاپ می‌شه؟', en: 'Run it and observe why it prints `false`.' },
    testCode: `expect(titleType).toBe("string");\nexpect(isListArray).toBe(true);`,
    hint: { fa: 'از `typeof title` و `Array.isArray(list)` استفاده کن.', en: 'Use `typeof title` and `Array.isArray(list)`.' },
    quiz: {
      id: 'q-2-1-1',
      question: { fa: 'خروجی `typeof null` چیه؟', en: 'What does `typeof null` return?' },
      options: [{ fa: '`"null"`', en: '`"null"`' }, { fa: '`"undefined"`', en: '`"undefined"`' }, { fa: '`"object"`', en: '`"object"`' }],
      correctIndex: 2,
      explanation: { fa: 'این یه باگ قدیمی توی جاوااسکریپته که برای سازگاری با سایت‌های قدیمی نگه داشته شده.', en: 'It is a legacy JavaScript quirk preserved for backward compatibility.' },
    },
    quizzes: [
      {
        id: 'q-2-1-1',
        question: { fa: 'خروجی `typeof null` چیه؟', en: 'What does `typeof null` return?' },
        options: [{ fa: '`"null"`', en: '`"null"`' }, { fa: '`"undefined"`', en: '`"undefined"`' }, { fa: '`"object"`', en: '`"object"`' }],
        correctIndex: 2,
        explanation: { fa: 'این یه باگ قدیمی توی جاوااسکریپته که برای سازگاری با سایت‌های قدیمی نگه داشته شده.', en: 'It is a legacy JavaScript quirk preserved for backward compatibility.' },
      },
      {
        id: 'q-2-1-2',
        question: { fa: 'بهترین راه برای تشخیص آرایه چیه؟', en: 'What is the reliable way to check for an array?' },
        options: [{ fa: '`Array.isArray(val)`', en: '`Array.isArray(val)`' }, { fa: '`typeof val === "array"`', en: '`typeof val === "array"`' }, { fa: '`val === []`', en: '`val === []`' }],
        correctIndex: 0,
        explanation: { fa: '`Array.isArray` همیشه برای آرایه‌ها `true` برمی‌گردونه.', en: '`Array.isArray` reliably returns `true` for arrays.' },
      },
    ],
    mdnPath: '/docs/Web/JavaScript/Data_structures',
  },
  {
    id: 'l-2-2a',
    chapterId: 'ch-2',
    order: 8,
    minutes: 6,
    title: { fa: 'عملگرها و مقایسه', en: 'Operators & comparisons' },
    shortTitle: { fa: 'عملگرها', en: 'Operators' },
    objective: {
      fa: 'با عملگرهای ریاضی (`+ - * / % **`)، مقایسه‌ای (`=== !== < >`) و منطقی (`&& || !`) کار کنی.',
      en: 'Compute with arithmetic, compare strictly with `===`, and combine logic with `&&`, `||`, `!`.',
    },
    explanation: [
      {
        fa: 'متغیرها فقط داده نگه می‌دارن؛ برای این‌که باهاشون حساب‌وکتاب یا تصمیم‌گیری کنی به **عملگرها (operators)** نیاز داری. توی زندگی روزمره هم همین کارو می‌کنی: جمع فاکتور، مقایسهٔ دو تا قیمت و چک کردن دو تا شرط با هم.',
        en: 'Variables merely hold values; **operators** let you calculate and compare them—adding up a receipt, comparing two prices, or checking two conditions together.',
      },
      {
        fa: 'عملگرهای ریاضی شامل `+`، `-`، `*`، `/` و دوتا گزینهٔ کاربردی دیگه هستن: **`%`** (باقی‌موندهٔ تقسیم) و **`**`** (توان). مثلاً `10 % 3` می‌شه `1` و `2 ** 4` می‌شه `16`. از `%` زیاد برای تشخیص زوج و فرد استفاده می‌شه: `n % 2 === 0`.',
        en: 'Arithmetic operators include `+`, `-`, `*`, `/`, plus remainder **`%`** and exponent **`**`**. For instance, `10 % 3` is `1` and `2 ** 4` is `16`. Checking `n % 2 === 0` is the classic even-number test.',
      },
      {
        fa: 'برای مقایسهٔ برابری، همیشه از **`===`** (برابری سخت‌گیرانه) و **`!==`** استفاده کن. این دوتا هم مقدار و هم نوع داده رو چک می‌کنن، پس `5 === "5"` می‌شه `false`. اما عملگر قدیمی `==` بی‌صدا نوع‌ها رو عوض می‌کنه و باعث باگ‌های غافلگیرکننده می‌شه.',
        en: 'For equality, always choose strict **`===`** and **`!==`**. They compare both value and type, so `5 === "5"` is `false`. Legacy `==` silently coerces types and breeds surprising bugs.',
      },
      {
        fa: 'برای ترکیب شرط‌ها از عملگرهای منطقی کمک می‌گیریم: **`&&`** (و — وقتی هر دو درست باشن)، **`||`** (یا — وقتی حداقل یکی درست باشه) و **`!`** (برعکس کردن — مثلاً `!isOpen`). مثل `isAdult && hasTicket`.',
        en: 'Combine conditions with logical operators: **`&&`** (both must be true), **`||`** (at least one must be true), and **`!`** (flip true/false, e.g. `!isOpen`), as in `isAdult && hasTicket`.',
      },
    ],
    keyTakeaways: [
      { fa: 'برای بررسی زوج یا فرد بودن عدد از `n % 2 === 0` استفاده کن.', en: 'Check even numbers with `n % 2 === 0`.' },
      { fa: 'همیشه `===` و `!==` رو به‌جای `==` و `!=` به کار ببر.', en: 'Prefer `===` and `!==` over loose `==` and `!=`.' },
      { fa: 'با پرانتز اولویت محاسبه رو واضح کن، مثل `(a + b) * c`.', en: 'Use parentheses to make precedence obvious: `(a + b) * c`.' },
    ],
    syntax: `const total = (a + b) * c;\nconst same = x === y;\nconst ok = isAdult && hasTicket;`,
    miniExamples: [
      {
        title: { fa: 'باقی‌مونده و توان', en: 'Remainder and exponent' },
        code: `console.log(10 % 3, 2 ** 4);`,
        expectedOutput: '1 16',
      },
      {
        title: { fa: 'فرق `===` و `==`', en: 'Strict vs loose equality' },
        code: `console.log(5 === "5", 5 == "5");`,
        expectedOutput: 'false true',
      },
    ],
    gotchas: [
      {
        title: { fa: 'استفاده از `==` روی عدد و رشته', en: 'Using loose `==` on mixed types' },
        bad: `console.log(0 == "", 0 == "0");`,
        good: `console.log(0 === "", 0 === "0");`,
        why: { fa: 'عملگر `==` هر دو طرف رو تبدیل می‌کنه و نتیجهٔ گمراه‌کنندهٔ `true` می‌ده.', en: 'Loose equality coerces types silently and produces surprising `true` results.' },
      },
      {
        title: { fa: 'فراموش کردن اولویت ضرب نسبت به جمع', en: 'Ignoring multiplication precedence' },
        bad: `const avg = 10 + 20 / 2; // 20!`,
        good: `const avg = (10 + 20) / 2; // 15`,
        why: { fa: 'تقسیم و ضرب زودتر از جمع و تفریق اجرا می‌شن، پس بدون پرانتز فقط `20 / 2` حساب می‌شه.', en: 'Division runs before addition, so parentheses are needed to average both numbers.' },
      },
    ],
    walkthrough: [
      { line: 1, note: { fa: 'عدد `14` رو توی متغیر `num` می‌ذاریم.', en: 'Store `14` in `num`.' } },
      { line: 2, note: { fa: 'با `num % 2 === 0` چک می‌کنیم باقی‌مونده بر ۲ صفره یا نه (`true`).', en: 'Check remainder mod 2 equals 0 (`true`).' } },
      { line: 3, note: { fa: 'با `===` عدد `14` رو با رشتهٔ `"14"` مقایسه می‌کنیم (`false`).', en: 'Strictly compare number `14` with string `"14"` (`false`).' } },
    ],
    starterCode: `const num = 14;\n// Check if num is even using %\nconst isEven = false;\n// Check strict equality against "14"\nconst isSameAsString = true;`,
    solutionCode: `const num = 14;\nconst isEven = num % 2 === 0;\nconst isSameAsString = num === "14";`,
    breakItCode: `console.log(2 + 3 * 4);\nconsole.log((2 + 3) * 4);`,
    breakItPrompt: { fa: 'ببین چطور پرانتز اولویت محاسبه رو عوض می‌کنه.', en: 'Run it and compare operator precedence with and without parentheses.' },
    testCode: `expect(isEven).toBe(true);\nexpect(isSameAsString).toBe(false);`,
    hint: { fa: 'برای زوج بودن بنویس `num % 2 === 0` و برای مقایسه `num === "14"`.', en: 'Use `num % 2 === 0` and `num === "14"`.' },
    quiz: {
      id: 'q-2-2a-1',
      question: { fa: 'خروجی `5 === "5"` چیه؟', en: 'What does `5 === "5"` evaluate to?' },
      options: [{ fa: '`true`', en: '`true`' }, { fa: '`false`', en: '`false`' }, { fa: '`NaN`', en: '`NaN`' }],
      correctIndex: 1,
      explanation: { fa: 'چون نوع سمت چپ عدد و سمت راست رشته‌ست، برابری دقیق `false` می‌شه.', en: 'Different types make strict equality return `false`.' },
    },
    quizzes: [
      {
        id: 'q-2-2a-1',
        question: { fa: 'خروجی `5 === "5"` چیه؟', en: 'What does `5 === "5"` evaluate to?' },
        options: [{ fa: '`true`', en: '`true`' }, { fa: '`false`', en: '`false`' }, { fa: '`NaN`', en: '`NaN`' }],
        correctIndex: 1,
        explanation: { fa: 'چون نوع سمت چپ عدد و سمت راست رشته‌ست، برابری دقیق `false` می‌شه.', en: 'Different types make strict equality return `false`.' },
      },
      {
        id: 'q-2-2a-2',
        question: { fa: 'باقی‌موندهٔ `17 % 5` چنده؟', en: 'What is `17 % 5`?' },
        options: [{ fa: '`3`', en: '`3`' }, { fa: '`1`', en: '`1`' }, { fa: '`2`', en: '`2`' }],
        correctIndex: 2,
        explanation: { fa: '۱۷ تقسیم بر ۵ می‌شه ۳ با باقی‌موندهٔ ۲.', en: '5 goes into 17 three times with remainder 2.' },
      },
    ],
    mdnPath: '/docs/Web/JavaScript/Guide/Expressions_and_operators',
  },
  {
    id: 'l-2-6',
    chapterId: 'ch-2',
    order: 9,
    minutes: 5,
    title: { fa: 'تبدیل نوع داده', en: 'Type conversion' },
    shortTitle: { fa: 'تبدیل نوع', en: 'Type conversion' },
    objective: {
      fa: 'مقدارها رو آگاهانه با `Number()`، `String()` و `Boolean()` تبدیل کنی و توی تلهٔ `"5" + 2` نیفتی.',
      en: 'Convert explicitly with `Number()`, `String()`, and `Boolean()` to dodge `"5" + 2` bugs.',
    },
    explanation: [
      {
        fa: 'تصور کن توی یه سایت خرید، کاربر تعداد رو توی کادر فرم می‌نویسه `2` و تو می‌خوای ۱ دونه بهش اضافه کنی. هر چیزی که از فرم HTML میاد همیشه **متن (`string`)** هست، پس `"2" + 1` به‌جای `3` می‌شه `"21"`!',
        en: 'Picture a shopping cart where a user types `2` into an input field and you want to add `1`. Values from HTML inputs always arrive as **strings**, so `"2" + 1` gives `"21"` instead of `3`!',
      },
      {
        fa: 'علتش اینه که عملگر `+` دوتا کار انجام می‌ده: جمع عددها و چسبوندن متن‌ها. به محض این‌که یکی از دو طرفش متن باشه، ترجیح می‌ده متن‌ها رو بچسبونه؛ مثلاً `"10" + 5` می‌شه `"105"`, در حالی که `"10" - 5` عدد `5` رو می‌سازه.',
        en: 'That happens because `+` both adds numbers and joins strings. The moment either side is text, it concatenates—`"10" + 5` becomes `"105"`, whereas `"10" - 5` coerces to `5`.',
      },
      {
        fa: 'بهترین عادت اینه که تبدیل رو **واضح و دستی** بنویسی: با `Number(val)` تبدیل به عدد کن، با `String(val)` تبدیل به متن کن و با `Boolean(val)` تبدیل به درست/غلط کن. وقتی می‌نویسی `Number("12") + 8`، دیگه هیچ حدس و گمانی باقی نمی‌مونه.',
        en: 'Make conversions **explicit**: `Number(val)` for numbers, `String(val)` for text, and `Boolean(val)` for booleans. Writing `Number("12") + 8` removes all guesswork.',
      },
      {
        fa: 'اگه رشته‌ای که می‌دی عدد خالص نباشه، مثلاً `Number("42px")`، نتیجه‌ش می‌شه **`NaN`** (مخفف Not a Number). برای بیرون کشیدن عدد از اول یه رشتهٔ دارای واحد، `parseInt("42px", 10)` یا `parseFloat("3.5em")` کمکت می‌کنه. چک کردن `NaN` هم همیشه با `Number.isNaN(x)` انجام بده.',
        en: 'If a string has extra text, `Number("42px")` yields **`NaN`** (Not a Number). Use `parseInt("42px", 10)` or `parseFloat("3.5em")` to read leading numbers, and test with `Number.isNaN(x)`.',
      },
    ],
    keyTakeaways: [
      { fa: '`"5" + 2` می‌شه `"52"`، ولی `Number("5") + 2` می‌شه `7`.', en: '`"5" + 2` gives `"52"`, whereas `Number("5") + 2` gives `7`.' },
      { fa: 'برای جدا کردن عدد از اول رشتهٔ دارای واحد از `parseInt(..., 10)` یا `parseFloat(...)` استفاده کن.', en: 'Use `parseInt(..., 10)` or `parseFloat(...)` for strings with trailing units.' },
      { fa: '`Number.isNaN(x)` راه دقیق تشخیص `NaN` هست.', en: 'Check for `NaN` with `Number.isNaN(x)`.' },
    ],
    syntax: `const price = Number("45.5");\nconst label = String(price);`,
    miniExamples: [
      {
        title: { fa: 'جمع درست بعد از `Number()`', en: 'Adding after explicit conversion' },
        code: `const raw = "20";\nconsole.log(raw + 5, Number(raw) + 5);`,
        expectedOutput: '205 25',
      },
      {
        title: { fa: 'فرق `Number()` و `parseInt()`', en: '`Number()` vs `parseInt()`' },
        code: `console.log(Number("42px"), parseInt("42px", 10));`,
        expectedOutput: 'NaN 42',
      },
    ],
    gotchas: [
      {
        title: { fa: 'جمع مستقیم ورودی فرم با عدد', en: 'Adding an unparsed input string' },
        bad: `const age = "19";\nconsole.log(age + 1);`,
        good: `const age = "19";\nconsole.log(Number(age) + 1);`,
        why: { fa: 'عملگر `+` اگه یکی از طرفین رشته باشه، متن‌ها رو به هم می‌چسبونه و `"191"` چاپ می‌کنه.', en: 'When either operand is a string, `+` concatenates to `"191"`.' },
      },
      {
        title: { fa: 'مقایسه `x === NaN`', en: 'Comparing directly with `NaN`' },
        bad: `const bad = Number("abc");\nconsole.log(bad === NaN); // false!`,
        good: `const bad = Number("abc");\nconsole.log(Number.isNaN(bad)); // true`,
        why: { fa: 'توی جاوااسکریپت `NaN` حتی با خودش هم برابر نیست؛ همیشه از `Number.isNaN` استفاده کن.', en: '`NaN` is never equal to itself—always use `Number.isNaN(x)`.' },
      },
    ],
    walkthrough: [
      { line: 1, note: { fa: 'ورودی اول به‌صورت رشتهٔ `"12"` میاد.', en: 'First input arrives as string `"12"`.' } },
      { line: 2, note: { fa: 'ورودی دوم به‌صورت رشتهٔ `"8"` میاد.', en: 'Second input arrives as string `"8"`.' } },
      { line: 3, note: { fa: 'هر دو رشته رو صریح با `Number(...)` عدد می‌کنیم تا جمعشون بشه `20`.', en: 'Convert both explicitly with `Number(...)` so the sum is `20`.' } },
    ],
    starterCode: `const inputA = "12";\nconst inputB = "8";\n// Sum them as numbers\nconst sum = inputA + inputB;`,
    solutionCode: `const inputA = "12";\nconst inputB = "8";\nconst sum = Number(inputA) + Number(inputB);`,
    breakItCode: `console.log(Number("abc"));\nconsole.log(Number.isNaN(Number("abc")));`,
    breakItPrompt: { fa: 'ببین چطور `Number("abc")` تبدیل به `NaN` می‌شه.', en: 'Run it to see `Number("abc")` produce `NaN`.' },
    testCode: `expect(sum).toBe(20);`,
    hint: { fa: 'هر دو مقدار رو داخل `Number(...)` بذار.', en: 'Wrap both strings with `Number(...)`.' },
    quiz: {
      id: 'q-2-6-1',
      question: { fa: 'خروجی `"10" + 5` چیه؟', en: 'What is `"10" + 5`?' },
      options: [{ fa: '`15`', en: '`15`' }, { fa: '`"105"`', en: '`"105"`' }, { fa: '`NaN`', en: '`NaN`' }],
      correctIndex: 1,
      explanation: { fa: 'وقتی یکی از دو طرف `+` رشته‌ست، جاوااسکریپت اون یکی رو هم رشته می‌کنه.', en: '`+` favors string concatenation whenever either side is a string.' },
    },
    quizzes: [
      {
        id: 'q-2-6-1',
        question: { fa: 'خروجی `"10" + 5` چیه؟', en: 'What is `"10" + 5`?' },
        options: [{ fa: '`15`', en: '`15`' }, { fa: '`"105"`', en: '`"105"`' }, { fa: '`NaN`', en: '`NaN`' }],
        correctIndex: 1,
        explanation: { fa: 'وقتی یکی از دو طرف `+` رشته‌ست، جاوااسکریپت اون یکی رو هم رشته می‌کنه.', en: '`+` favors string concatenation whenever either side is a string.' },
      },
      {
        id: 'q-2-6-2',
        question: { fa: 'خروجی `parseInt("30px", 10)` چیه؟', en: 'What does `parseInt("30px", 10)` return?' },
        options: [{ fa: '`NaN`', en: '`NaN`' }, { fa: '`"30"`', en: '`"30"`' }, { fa: '`30`', en: '`30`' }],
        correctIndex: 2,
        explanation: { fa: '`parseInt` از اول رشته عدد صحیح مبنای ۱۰ رو می‌خونه و به `px` که می‌رسه متوقف می‌شه.', en: '`parseInt` reads leading base-10 digits and stops at non-digits.' },
      },
    ],
    mdnPath: '/docs/Web/JavaScript/Reference/Global_Objects/Number',
  },
];
