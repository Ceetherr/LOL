import type { Chapter, Lesson } from '../../types';

export const CH04_META: Chapter = {
  id: 'ch-4',
  number: '04',
  title: { fa: 'توابع و محدوده', en: 'Functions & Scope' },
  description: {
    fa: 'کدهای قابل‌استفادهٔ مجدد با پارامتر، `return`، توابع فلشی، محدودهٔ متغیرها، hoisting، closure و callback.',
    en: 'Package reusable logic with parameters, return values, arrow functions, scope, hoisting, closures, and callbacks.',
  },
};

export const CH04_LESSONS: Lesson[] = [
  {
    id: 'l-5-1',
    chapterId: 'ch-4',
    order: 17,
    minutes: 6,
    title: { fa: 'توابع، پارامترها و `return`', en: 'Functions, parameters & `return`' },
    shortTitle: { fa: 'توابع و return', en: 'Functions' },
    objective: {
      fa: 'یه تکه کد رو توی تابع بسته‌بندی کنی، بهش ورودی بدی و خروجی رو با `return` برگردونی.',
      en: 'Wrap reusable steps into a function that accepts inputs and returns a result.',
    },
    explanation: [
      {
        fa: 'فرض کن هر بار توی یه سایت فروشگاهی می‌خوای مبلغ نهایی سبد خرید رو حساب کنی، مجبوری فرمول «قیمت ضربدر تعداد منهای تخفیف» رو دوباره تایپ کنی. اگه یه روز فرمول عوض شه باید همه‌جا دنبالش بگردی! **تابع (function)** مثل یه دستگاه قهوه‌سازه: دانه و آب بهش می‌دی، یه فنجون آماده تحویلت می‌ده و همهٔ مراحل رو یه جا جمع می‌کنه.',
        en: 'Imagine retyping the formula for a shopping-cart total everywhere you need it; the day the rule changes, you have to hunt down every copy. A **function** works like a coffee machine: feed it beans and water, get back a finished cup, and keep the recipe in one place.',
      },
      {
        fa: 'اسم متغیرهایی که توی تعریف تابع می‌نویسی (مثلاً `price`, `qty`) اسمشون **پارامتره**؛ مقدارهای واقعی که موقع صدا زدن می‌فرستی (مثلاً `100`, `2`) اسمشون **آرگومانه**. اگه برای پارامتر مقدار پیش‌فرض بذاری (`qty = 1`)، هر وقت کسی اون آرگومان رو نفرسته یا `undefined` بفرسته، همون مقدار پیش‌فرض می‌شینه جاش.',
        en: 'Names listed in the function header (`price`, `qty`) are **parameters**; concrete values passed when calling it (`100`, `2`) are **arguments**. Default parameters like `qty = 1` fill in whenever a caller omits that argument or passes `undefined`.',
      },
      {
        fa: 'تفاوت خیلی مهم بین `console.log` و **`return`**: اولی فقط چیزی رو روی صفحه چاپ می‌کنه و هیچ مقداری به بقیهٔ کد پس نمی‌ده (خروجی تابع می‌شه `undefined`). اما `return` مقدار رو دقیقاً به همون جایی برمی‌گردونه که تابع صدا زده شده تا بتونی باهاش محاسبهٔ بعدی رو انجام بدی.',
        en: 'Do not confuse `console.log` with **`return`**. Logging only prints text and leaves the function returning `undefined`, while `return` hands the computed value back to the caller so the rest of your program can keep using it.',
      },
      {
        fa: 'به محض این‌که **`return`** اجرا شه، تابع همون‌جا تموم می‌شه و هیچ خطی بعدش اجرا نمی‌شه. اگه هم نمی‌دونی چند تا ورودی ممکنه بیاد، با **`...nums`** (پارامتر rest) همه رو توی یه آرایه جمع می‌کنی: `function sumAll(...nums) { ... }`.',
        en: 'The moment **`return`** runs, execution leaves the function immediately—lines below it are skipped. When a function needs to accept any number of arguments, collect them into an array with rest syntax: `function sumAll(...nums) { ... }`.',
      },
    ],
    keyTakeaways: [
      { fa: 'پارامتر اسم متغیر توی تعریف تابعه؛ آرگومان مقداریه که موقع صدا زدن می‌فرستی.', en: 'Parameters live in the definition; arguments are the values you pass in.' },
      { fa: 'بدون `return`، خروجی تابع همیشه `undefined` هست.', en: 'Without `return`, a function evaluates to `undefined`.' },
      { fa: 'بعد از اجرای `return`، بقیهٔ خط‌های داخل تابع دیگه اجرا نمی‌شن.', en: 'Execution stops inside a function the moment `return` runs.' },
    ],
    syntax: `function add(a, b = 0) {\n  return a + b;\n}\nconst total = add(4, 6);`,
    miniExamples: [
      {
        title: { fa: 'پارامتر پیش‌فرض و `return`', en: 'Default parameter & return' },
        code: `function greet(name = "friend") {\n  return "Salam, " + name;\n}\nconsole.log(greet("Nima"));\nconsole.log(greet());`,
        expectedOutput: 'Salam, Nima\nSalam, friend',
      },
      {
        title: { fa: 'جمع هر تعداد ورودی با rest (`...nums`)', en: 'Rest parameters' },
        code: `function sumAll(...nums) {\n  let total = 0;\n  for (const n of nums) total += n;\n  return total;\n}\nconsole.log(sumAll(2, 5, 8));`,
        expectedOutput: '15',
      },
    ],
    gotchas: [
      {
        title: { fa: 'جا انداختن `return`', en: 'Forgetting `return`' },
        bad: `function double(n) {\n  n * 2;\n}\nconsole.log(double(4));`,
        good: `function double(n) {\n  return n * 2;\n}\nconsole.log(double(4));`,
        why: { fa: 'بدون `return`، جاوااسکریپت خودکار `undefined` برمی‌گردونه.', en: 'Without `return`, a function always evaluates to `undefined`.' },
      },
      {
        title: { fa: 'گذاشتن عبارت توی خط بعد از `return` خالی', en: 'Line break right after `return`' },
        bad: `function half(n) {\n  return\n  n / 2;\n}`,
        good: `function half(n) {\n  return n / 2;\n}`,
        why: { fa: 'جاوااسکریپت ته `return` تنها یه سمی‌کالن نامرئی می‌ذاره و `undefined` برمی‌گردونه.', en: 'Automatic semicolon insertion turns a bare `return` into `return;`.' },
      },
    ],
    walkthrough: [
      { line: 1, note: { fa: 'تابع `calcTotal` با مقدار پیش‌فرض `qty = 1` و `discount = 0` تعریف می‌شه.', en: 'Declare `calcTotal` with default `qty` and `discount`.' } },
      { line: 2, note: { fa: 'حاصل ضرب قیمت و تعداد منهای تخفیف با `return` برمی‌گرده.', en: 'Return `price * qty - discount`.' } },
      { line: 4, note: { fa: 'تابع رو با سه آرگومان صدا می‌زنیم و `170` چاپ می‌شه.', en: 'Call the function and log `170`.' } },
    ],
    starterCode: `function calcTotal(price, qty = 1, discount = 0) {\n  // Return (price * qty) minus discount\n  return 0;\n}\nconsole.log(calcTotal(100, 2, 30));`,
    solutionCode: `function calcTotal(price, qty = 1, discount = 0) {\n  return price * qty - discount;\n}\nconsole.log(calcTotal(100, 2, 30));`,
    breakItCode: `function half(n) {\n  return;\n  n / 2;\n}\nconsole.log(half(10));`,
    breakItPrompt: { fa: 'ببین چرا خط بعد از `return;` اجرا نمی‌شه و درستش کن.', en: 'See why the line after `return;` is dead code, then move `n / 2` onto the `return` line.' },
    testCode: `expect(calcTotal(100, 2, 30)).toBe(170);\nexpect(calcTotal(50)).toBe(50);\nexpect(calcTotal(20, 3)).toBe(60);`,
    hint: { fa: 'از `return price * qty - discount;` استفاده کن.', en: 'Return `price * qty - discount`.' },
    quiz: {
      id: 'q-5-1-1',
      question: { fa: 'تابعی که هیچ `return`ی نداشته باشه چی برمی‌گردونه؟', en: 'What does a function without a `return` statement return?' },
      options: [{ fa: '`null`', en: '`null`' }, { fa: '`undefined`', en: '`undefined`' }, { fa: '`0`', en: '`0`' }],
      correctIndex: 1,
      explanation: { fa: 'خروجی پیش‌فرض هر تابع بدون `return` مقدار `undefined` هست.', en: 'Functions return `undefined` by default.' },
    },
    quizzes: [
      {
        id: 'q-5-1-1',
        question: { fa: 'تابعی که هیچ `return`ی نداشته باشه چی برمی‌گردونه؟', en: 'What does a function without a `return` statement return?' },
        options: [{ fa: '`null`', en: '`null`' }, { fa: '`undefined`', en: '`undefined`' }, { fa: '`0`', en: '`0`' }],
        correctIndex: 1,
        explanation: { fa: 'خروجی پیش‌فرض هر تابع بدون `return` مقدار `undefined` هست.', en: 'Functions return `undefined` by default.' },
      },
      {
        id: 'q-5-1-2',
        question: { fa: 'اگه `function f(a = 5) { return a; }` رو با `f(undefined)` صدا بزنیم چی برمی‌گرده؟', en: 'What does `f(undefined)` return for `function f(a = 5) { return a; }`?' },
        options: [{ fa: '`undefined`', en: '`undefined`' }, { fa: '`null`', en: '`null`' }, { fa: '`5`', en: '`5`' }],
        correctIndex: 2,
        explanation: { fa: 'وقتی آرگومان `undefined` باشه (یا ارسال نشه)، مقدار پیش‌فرض جایگزین می‌شه.', en: 'Default values trigger when the argument is missing or `undefined`.' },
      },
    ],
    mdnPath: '/docs/Web/JavaScript/Guide/Functions',
  },
  {
    id: 'l-5-6',
    chapterId: 'ch-4',
    order: 18,
    minutes: 5,
    title: { fa: 'توابع فلشی (Arrow Functions)', en: 'Arrow functions' },
    shortTitle: { fa: 'توابع فلشی', en: 'Arrow functions' },
    objective: {
      fa: 'توابع کوتاه رو با نحو `=>` بنویسی و حواست به برگردوندن آبجکت با پرانتز باشه.',
      en: 'Write concise arrow functions and wrap returned object literals in parentheses.',
    },
    explanation: [
      {
        fa: 'وقتی می‌خوای یه تابع کوچیک بنویسی که فقط یه عدد رو دو برابر کنه یا یه تبدیل ساده انجام بده، نوشتن `function double(n) { return n * 2; }` طولانی و پرسر‌و‌صداست. **تابع فلشی (arrow function)** با علامت `=>` همون کار رو کوتاه‌تر و خواناتر می‌نویسه: `const double = (n) => n * 2;`.',
        en: 'When a helper simply doubles a number or formats one string, typing `function double(n) { return n * 2; }` feels verbose. An **arrow function** uses `=>` to cut the noise: `const double = (n) => n * 2;`.',
      },
      {
        fa: 'اگه بعد از `=>` آکولاد `{ }` نذاری، جاوااسکریپت اون عبارت تکی رو خودکار برمی‌گردونه؛ بهش می‌گن **implicit return** (برگشت ضمنی). به‌محض این‌که آکولاد بذاری، دوباره حتماً باید کلمهٔ `return` رو بنویسی.',
        en: 'Omitting curly braces `{ }` gives you an **implicit return**—the single expression returns automatically. Once you add braces, you must write `return` explicitly again.',
      },
      {
        fa: 'این‌جا یه تلهٔ معروف هست: اگه بخوای یه آبجکت مثل `{ x, y }` رو مستقیم بدون `return` برگردونی، جاوااسکریپت `{` رو با شروع بلوک کد اشتباه می‌گیره! راه‌حل خیلی ساده‌ست: دور آبجکت پرانتز بذار: `(x, y) => ({ x, y })`.',
        en: 'One classic pitfall: returning an object literal directly starts with `{`, which JavaScript parses as a code block. Wrap the object in parentheses: `(x, y) => ({ x, y })`.',
      },
      {
        fa: 'یه فرق رفتاری هم هست که توی فصل شیءها مفصل می‌بینیم: تابع فلشی **`this`** مستقل خودش رو نمی‌سازه و اون رو از محیط بیرونیش قرض می‌گیره. پس برای متدهایی که توی آبجکت‌ها به `this` نیاز دارن از روش معمولی استفاده کن.',
        en: 'One behavioral difference you will revisit with objects: arrow functions do not bind their own **`this`**—they inherit it from the surrounding scope, so avoid them as plain object methods needing `this`.',
      },
    ],
    keyTakeaways: [
      { fa: 'بدون آکولاد، خروجی به‌صورت خودکار برمی‌گرده (implicit return).', en: 'Omitting braces gives you an implicit return.' },
      { fa: 'برای برگردوندن مستقیم آبجکت دورش پرانتز بذار: `() => ({ ok: true })`.', en: 'Wrap directly returned object literals in parentheses.' },
      { fa: 'توابع فلشی `this` مستقل ندارن و برای متد آبجکت‌های ساده مناسب نیستن.', en: 'Arrow functions inherit `this` from outside, so avoid them as plain object methods.' },
    ],
    syntax: `const square = (n) => n * n;\nconst makeUser = (name) => ({ name, active: true });`,
    miniExamples: [
      {
        title: { fa: 'برگردوندن خودکار و بدون `return`', en: 'Implicit return' },
        code: `const toC = (f) => Math.round(((f - 32) * 5) / 9);\nconsole.log(toC(68));`,
        expectedOutput: '20',
      },
      {
        title: { fa: 'برگردوندن آبجکت با پرانتز', en: 'Returning an object literal' },
        code: `const pair = (a, b) => ({ a, b });\nconsole.log(pair(3, 7));`,
        expectedOutput: '{ a: 3, b: 7 }',
      },
    ],
    gotchas: [
      {
        title: { fa: 'آکولاد بدون پرانتز دور آبجکت', en: 'Braces mistaken for a function block' },
        bad: `const makeTag = (label) => { label };\nconsole.log(makeTag("js"));`,
        good: `const makeTag = (label) => ({ label });\nconsole.log(makeTag("js"));`,
        why: { fa: 'توی حالت اول `{ label }` مثل یه بلوک خالی از `return` اجرا می‌شه و `undefined` برمی‌گردونه.', en: 'Without parentheses, `{ label }` is parsed as a block statement that returns `undefined`.' },
      },
      {
        title: { fa: 'گذاشتن آکولاد و یاد رفتن `return`', en: 'Block body missing `return`' },
        bad: `const add = (a, b) => {\n  a + b;\n};\nconsole.log(add(2, 3)); // undefined`,
        good: `const add = (a, b) => {\n  return a + b;\n};\nconsole.log(add(2, 3)); // 5`,
        why: { fa: 'وقتی بدنه داخل `{ }` نوشته شه، دیگه برگشت خودکار وجود نداره.', en: 'Adding braces disables implicit return.' },
      },
    ],
    walkthrough: [
      { line: 1, note: { fa: 'پرانتز دور `({ x, y, sum: x + y })` به جاوااسکریپت می‌گه خروجی یه آبجکته، نه بلوک کد.', en: 'Parentheses signal an object literal instead of a block.' } },
      { line: 2, note: { fa: 'خروجی `{ x: 2, y: 5, sum: 7 }` مستقیم چاپ می‌شه.', en: 'Logs `{ x: 2, y: 5, sum: 7 }`.' } },
    ],
    starterCode: `// Write arrow function makePoint(x, y) returning { x, y, sum: x + y }\nconst makePoint = (x, y) => {};\nconsole.log(makePoint(2, 5));`,
    solutionCode: `const makePoint = (x, y) => ({ x, y, sum: x + y });\nconsole.log(makePoint(2, 5));`,
    breakItCode: `const add = (a, b) => {\n  a + b;\n};\nconsole.log(add(4, 5));`,
    breakItPrompt: { fa: 'ببین چرا `add(4, 5)` خروجی `undefined` می‌ده و درستش کن.', en: 'Spot why `add(4, 5)` logs `undefined`, and fix it either by adding `return` or removing braces.' },
    testCode: `expect(makePoint(2, 5)).toEqual({ x: 2, y: 5, sum: 7 });\nexpect(makePoint(-1, 4)).toEqual({ x: -1, y: 4, sum: 3 });`,
    hint: { fa: 'آبجکت برگشتی رو داخل پرانتز بذار: `({ x, y, sum: x + y })`.', en: 'Wrap the object in parentheses: `({ x, y, sum: x + y })`.' },
    quiz: {
      id: 'q-5-6-1',
      question: { fa: 'کدوم تابع فلشی آبجکت `{ ok: true }` رو درست برمی‌گردونه؟', en: 'Which arrow function returns `{ ok: true }`?' },
      options: [{ fa: '`() => { ok: true }`', en: '`() => { ok: true }`' }, { fa: '`() => ({ ok: true })`', en: '`() => ({ ok: true })`' }, { fa: '`() -> { ok: true }`', en: '`() -> { ok: true }`' }],
      correctIndex: 1,
      explanation: { fa: 'پرانتز دور آبجکت جلوی اشتباه گرفتن `{}` با بلوک کد رو می‌گیره.', en: 'Wrapping `{}` in `()` tells JavaScript to evaluate an object expression.' },
    },
    quizzes: [
      {
        id: 'q-5-6-1',
        question: { fa: 'کدوم تابع فلشی آبجکت `{ ok: true }` رو درست برمی‌گردونه؟', en: 'Which arrow function returns `{ ok: true }`?' },
        options: [{ fa: '`() => { ok: true }`', en: '`() => { ok: true }`' }, { fa: '`() => ({ ok: true })`', en: '`() => ({ ok: true })`' }, { fa: '`() -> { ok: true }`', en: '`() -> { ok: true }`' }],
        correctIndex: 1,
        explanation: { fa: 'پرانتز دور آبجکت جلوی اشتباه گرفتن `{}` با بلوک کد رو می‌گیره.', en: 'Wrapping `{}` in `()` tells JavaScript to evaluate an object expression.' },
      },
      {
        id: 'q-5-6-2',
        question: { fa: 'توابع فلشی چه زمانی `return` اجباری دارن؟', en: 'When does an arrow function require an explicit `return`?' },
        options: [{ fa: 'وقتی دوتا پارامتر داشته باشه', en: 'When it has two parameters' }, { fa: 'همیشه', en: 'Always' }, { fa: 'وقتی بدنه داخل `{ }` نوشته شه', en: 'When its body uses curly braces `{ }`' }],
        correctIndex: 2,
        explanation: { fa: 'هر وقت آکولاد بذاری، فقط با `return` مقدار برمی‌گرده.', en: 'Braces create a block body that needs an explicit `return`.' },
      },
    ],
    mdnPath: '/docs/Web/JavaScript/Reference/Functions/Arrow_functions',
  },
  {
    id: 'l-5-3',
    chapterId: 'ch-4',
    order: 19,
    minutes: 5,
    title: { fa: 'محدودهٔ متغیرها (Scope)', en: 'Scope' },
    shortTitle: { fa: 'محدوده (Scope)', en: 'Scope' },
    objective: {
      fa: 'بفهمی هر متغیر کجا دیده می‌شه و تفاوت `block`، `function` و `global` scope چیه.',
      en: 'Understand where variables are visible across global, function, and block scopes.',
    },
    explanation: [
      {
        fa: 'به **محدودهٔ دسترسی (scope)** مثل اتاق‌های یه خونه فکر کن. چیزی که توی پذیرایی بذاری (global scope) همه‌جای خونه دیده می‌شه؛ اما چیزی که داخل اتاق خودت بذاری (function یا block scope) از اتاق دیگه یا بیرون خونه در دسترس نیست.',
        en: 'Think of **scope** (visibility boundaries) like rooms in a house. Something left in the living room (**global scope**) is reachable everywhere, while something tucked inside your bedroom (**function** or **block scope**) stays hidden from outside.',
      },
      {
        fa: 'این جداسازی خیلی به دردت می‌خوره چون اسم‌های تکراری مثل `count` یا `label` توی دو تا تابع مختلف دیگه با هم قاطی نمی‌شن. محدوده‌های داخلی همیشه می‌تونن متغیرهای بیرونی رو بخونن، ولی بیرون نمی‌تونه داخل بلوک سرک بکشه.',
        en: 'That separation keeps everyday names like `count` or `label` from colliding across functions. Inner scopes can see outer variables, never the other way around.',
      },
      {
        fa: 'متغیرهای `let` و `const` محدود به هر جفت آکولاد **`{ ... }`** (مثل `if` و `for`) هستن. مثلاً اگه `const msg = "hi";` رو داخل `if` بنویسی، بیرون اون `if` دیگه وجود نداره و خوندنش `ReferenceError` می‌ده. اما `var` از بلوک نشت می‌کنه بیرون!',
        en: '`let` and `const` stay locked inside their enclosing **`{ ... }`** block (`if`, `for`, etc.). Declaring `const msg = "hi"` inside an `if` means it disappears at the closing brace—unlike legacy `var`, which leaks out.',
      },
      {
        fa: 'اگه داخل یه بلوک متغیری هم‌اسم متغیر بیرونی تعریف کنی، موقتاً متغیر بیرونی رو سایه می‌زنه؛ به این کار می‌گن **shadowing**. وقتی بلوک تموم شه، متغیر بیرونی دقیقاً با همون مقدار قبلیش سر جاشه.',
        en: 'Declaring the same variable name inside an inner block temporarily hides the outer one—called **shadowing**. Once the block ends, the outer variable remains untouched.',
      },
    ],
    keyTakeaways: [
      { fa: 'محدوده‌های داخلی به بیرونی دسترسی دارن، اما برعکسش نه.', en: 'Inner scopes can read outer variables, never the reverse.' },
      { fa: '`let` و `const` محدود به بلوک `{ }` هستن، اما `var` نیست.', en: '`let` and `const` respect `{ }` block scope; `var` leaks out.' },
      { fa: 'تعریف دوبارهٔ همون اسم داخل بلوک (shadowing) متغیر بیرونی رو مخفی می‌کنه.', en: 'Re-declaring the same name inside an inner scope shadows the outer one.' },
    ],
    syntax: `const globalVal = 1;\nif (true) {\n  const blockVal = 2;\n  console.log(globalVal, blockVal);\n}\n// blockVal is NOT visible here`,
    miniExamples: [
      {
        title: { fa: 'محدودهٔ بلوکی با `const`', en: 'Block scope with `const`' },
        code: `const level = "outer";\nif (true) {\n  const level = "inner";\n  console.log(level);\n}\nconsole.log(level);`,
        expectedOutput: 'inner\nouter',
      },
      {
        title: { fa: 'نشت کردن `var` از بلوک', en: '`var` leaks out of blocks' },
        code: `if (true) {\n  var leaked = "escaped";\n}\nconsole.log(leaked);`,
        expectedOutput: 'escaped',
      },
    ],
    gotchas: [
      {
        title: { fa: 'تلاش برای خوندن `let` بیرون از `if`', en: 'Reading a `let` variable outside its block' },
        bad: `if (true) {\n  let msg = "hi";\n}\nconsole.log(msg);`,
        good: `let msg = "";\nif (true) {\n  msg = "hi";\n}\nconsole.log(msg);`,
        why: { fa: 'چون `let` فقط داخل `{ }` وجود داره و بیرونش `ReferenceError` می‌ده.', en: '`msg` dies at the closing brace unless declared outside.' },
      },
      {
        title: { fa: 'خوندن شمارندهٔ `for` بیرون حلقه', en: 'Reading loop counter `i` after `for`' },
        bad: `for (let i = 0; i < 3; i++) {}\nconsole.log(i); // ReferenceError`,
        good: `for (let i = 0; i < 3; i++) {\n  console.log(i);\n}`,
        why: { fa: 'متغیر `let i` داخل هدر `for` متعلق به خود حلقه‌ست و بعد از `}` پاک می‌شه.', en: '`let i` belongs strictly to the loop scope.' },
      },
    ],
    walkthrough: [
      { line: 2, note: { fa: 'متغیر `let label` رو قبل از `if` تعریف می‌کنیم تا همهٔ خط‌های تابع ببیننش.', en: 'Declare `let label` before the `if` so the return line can read it.' } },
      { line: 3, note: { fa: 'فقط وقتی `active` درست باشه، مقدارش عوض می‌شه به `"ON"`.', en: 'Update it to `"ON"` when `active` is truthy.' } },
      { line: 6, note: { fa: 'بیرون `if` مقدار نهایی `label` بدون خطا برمی‌گرده.', en: 'Return `label` safely outside the `if` block.' } },
    ],
    starterCode: `function pickLabel(active) {\n  if (active) {\n    const label = "ON";\n  } else {\n    const label = "OFF";\n  }\n  return label; // Fix scope!\n}\nconsole.log(pickLabel(true));`,
    solutionCode: `function pickLabel(active) {\n  let label = "OFF";\n  if (active) {\n    label = "ON";\n  }\n  return label;\n}\nconsole.log(pickLabel(true));`,
    breakItCode: `for (let i = 0; i < 3; i++) {}\nconsole.log(i);`,
    breakItPrompt: { fa: 'ببین چه خطایی می‌گیری؛ `i` رو داخل حلقه چاپ کن.', en: 'Watch the `ReferenceError` happen, then print `i` inside the loop.' },
    testCode: `expect(pickLabel(true)).toBe("ON");\nexpect(pickLabel(false)).toBe("OFF");`,
    hint: { fa: 'متغیر `let label = "OFF";` رو قبل از `if` تعریف کن.', en: 'Declare `let label` before the `if` block.' },
    quiz: {
      id: 'q-5-3-1',
      question: { fa: 'کدوم کلمهٔ کلیدی محدود به بلوک `{ }` هست؟', en: 'Which keyword is block-scoped?' },
      options: [{ fa: 'فقط `var`', en: 'Only `var`' }, { fa: 'هیچ‌کدوم', en: 'None of them' }, { fa: '`let` و `const`', en: '`let` and `const`' }],
      correctIndex: 2,
      explanation: { fa: '`let` و `const` هر دو از بلوک بیرون نمی‌زنن.', en: 'Both `let` and `const` stay confined to their enclosing block.' },
    },
    quizzes: [
      {
        id: 'q-5-3-1',
        question: { fa: 'کدوم کلمهٔ کلیدی محدود به بلوک `{ }` هست؟', en: 'Which keyword is block-scoped?' },
        options: [{ fa: 'فقط `var`', en: 'Only `var`' }, { fa: 'هیچ‌کدوم', en: 'None of them' }, { fa: '`let` و `const`', en: '`let` and `const`' }],
        correctIndex: 2,
        explanation: { fa: '`let` و `const` هر دو از بلوک بیرون نمی‌زنن.', en: 'Both `let` and `const` stay confined to their enclosing block.' },
      },
      {
        id: 'q-5-3-2',
        question: { fa: 'وقتی داخل تابع متغیری هم‌اسم متغیر بیرونی تعریف کنی چی می‌شه؟', en: 'What happens when an inner scope re-declares an outer variable name?' },
        options: [{ fa: 'متغیر داخلی موقتاً متغیر بیرونی رو مخفی می‌کنه', en: 'The inner variable temporarily shadows the outer one' }, { fa: 'متغیر بیرونی پاک می‌شه', en: 'The outer variable is deleted' }, { fa: 'برنامه کرش می‌کنه', en: 'JavaScript throws a SyntaxError' }],
        correctIndex: 0,
        explanation: { fa: 'به این رفتار **shadowing** می‌گن و بعد از پایان بلوک، مقدار بیرونی دست‌نخورده می‌مونه.', en: 'This is shadowing; the outer variable remains unchanged outside.' },
      },
    ],
    mdnPath: '/docs/Web/JavaScript/Guide/Grammar_and_types#variables',
  },
  {
    id: 'l-8-2ho',
    chapterId: 'ch-4',
    order: 20,
    minutes: 5,
    title: { fa: 'بالاکشی (Hoisting) و TDZ', en: 'Hoisting & the TDZ' },
    shortTitle: { fa: 'Hoisting و TDZ', en: 'Hoisting' },
    objective: {
      fa: 'بفهمی چرا بعضی توابع قبل از تعریف اجرا می‌شن اما `let` و `const` قبل از خط تعریف خطا می‌دن.',
      en: 'Explain why function declarations work before their line while `let`/`const` hit the TDZ.',
    },
    explanation: [
      {
        fa: 'مثل معلمی که قبل از شروع امتحان کل برگه رو یه دور سریع ورق می‌زنه تا سؤال‌ها دستش بیاد، موتور جاوااسکریپت هم قبل از اجرای خط‌به‌خط کدت یه دور تعریف‌ها رو اسکن می‌کنه و توی حافظه ثبت می‌کنه. به این رفتار می‌گن **بالاکشی (hoisting)**.',
        en: 'Before reading line by line, the JavaScript engine takes a quick pass over your file to register declarations in memory—much like skimming an exam sheet before answering. That phase is called **hoisting**.',
      },
      {
        fa: 'این اسکن اولیه برای همهٔ تعریف‌ها یکسان نیست. وقتی تابع رو با `function ping() { return "pong"; }` می‌نویسی، هم اسمش و هم بدنش همون اول ثبت می‌شه؛ پس می‌تونی حتی بالاتر از خط تعریفش صداش بزنی.',
        en: 'Not every declaration hoists the same way. A **function declaration** like `function ping() { return "pong"; }` registers both its name and its full body immediately, so you can call it higher up in the file.',
      },
      {
        fa: 'اما `let` و `const` (از جمله توابع فلشی که توی `const` ذخیره می‌شن) تا وقتی اجرا به خط تعریفشون نرسه قابل استفاده نیستن. به فاصلهٔ بین شروع بلوک تا خط تعریفشون می‌گن **TDZ** (منطقهٔ مردهٔ موقت) و اگه اون وسط صداشون بزنی `ReferenceError` می‌گیری.',
        en: '`let` and `const` (including arrow functions stored in `const`) stay uninitialized until execution hits their line. That gap from the top of the block to the declaration is the **Temporal Dead Zone (TDZ)**, and touching them inside it throws a `ReferenceError`.',
      },
      {
        fa: 'متغیر قدیمی `var` هم یه رفتار گیج‌کننده داره: بالا کشیده می‌شه ولی مقدارش موقتاً `undefined` گذاشته می‌شه و خطا نمی‌ده. بهترین قانون اینه که همیشه `const`/`let` و توابع فلشی رو **بالاتر** از جایی که صداشون می‌زنی بنویسی.',
        en: 'Legacy `var` hoists initialized to `undefined`, silently hiding mistakes. The cleanest habit is simple: declare variables and arrow functions *before* you use them.',
      },
    ],
    keyTakeaways: [
      { fa: 'تعریف کامل تابع (`function hi() {}`) قبل از خطش هم قابل صدا زدنه.', en: 'Function declarations hoist with their full body.' },
      { fa: '`let` و `const` تا قبل از خط تعریفشون توی TDZ هستن و خطا می‌دن.', en: '`let` and `const` throw in the TDZ if read before their line.' },
      { fa: 'همیشه متغیرها و توابع فلشی رو قبل از استفاده تعریف کن.', en: 'Always declare variables and arrow functions before calling them.' },
    ],
    syntax: `sayHi(); // works for function declarations\nfunction sayHi() {\n  console.log("hi");\n}`,
    miniExamples: [
      {
        title: { fa: 'صدا زدن تابع قبل از تعریف', en: 'Calling a hoisted function declaration' },
        code: `console.log(ping());\nfunction ping() {\n  return "pong";\n}`,
        expectedOutput: 'pong',
      },
      {
        title: { fa: 'مقایسهٔ `var` قبل از مقداردهی', en: '`var` hoisted as `undefined`' },
        code: `console.log(count);\nvar count = 10;\nconsole.log(count);`,
        expectedOutput: 'undefined\n10',
      },
    ],
    gotchas: [
      {
        title: { fa: 'صدا زدن تابع `const` قبل از خط تعریفش', en: 'Calling a `const` arrow function before declaration' },
        bad: `console.log(add(1, 2));\nconst add = (a, b) => a + b;`,
        good: `const add = (a, b) => a + b;\nconsole.log(add(1, 2));`,
        why: { fa: '`const` توی TDZ قرار داره و قبل از رسیدن به خط تعریف خطا می‌ده.', en: '`const` bindings cannot be accessed in the Temporal Dead Zone.' },
      },
      {
        title: { fa: 'تکیه به مقدار `undefined` با `var` قبل از خط تعریف', en: 'Relying on hoisted `var` being `undefined`' },
        bad: `console.log(total); // undefined silently\nvar total = 100;`,
        good: `const total = 100;\nconsole.log(total); // 100`,
        why: { fa: '`var` خطا نمی‌ده و باگ رو قایم می‌کنه؛ `const` ترتیب درست رو تضمین می‌کنه.', en: '`var` hides ordering bugs by printing `undefined`.' },
      },
    ],
    walkthrough: [
      { line: 1, note: { fa: 'اول تابع فلشی `greet` رو با `const` تعریف می‌کنیم تا از TDZ رد شه.', en: 'Declare `greet` first so it is initialized before use.' } },
      { line: 2, note: { fa: 'حالا صدا زدن `greet("Sara")` بدون خطا نتیجهٔ `"Hi Sara"` رو برمی‌گردونه.', en: 'Now calling `greet("Sara")` returns `"Hi Sara"` cleanly.' } },
      { line: 3, note: { fa: 'نتیجه توی کنسول چاپ می‌شه.', en: 'Log the result.' } },
    ],
    starterCode: `// Fix hoisting order so greet works without error\nconst result = greet("Sara");\nconst greet = (name) => "Hi " + name;\nconsole.log(result);`,
    solutionCode: `const greet = (name) => "Hi " + name;\nconst result = greet("Sara");\nconsole.log(result);`,
    breakItCode: `console.log(score);\nlet score = 5;`,
    breakItPrompt: { fa: 'ببین چه خطایی دربارهٔ initialization می‌گیری و خط‌ها رو جابه‌جا کن.', en: 'Observe the TDZ `ReferenceError`, then swap the two lines.' },
    testCode: `expect(result).toBe("Hi Sara");\nexpect(greet("Ali")).toBe("Hi Ali");`,
    hint: { fa: 'تعریف `const greet` رو بیار بالاتر از `const result`.', en: 'Move `const greet` above `const result`.' },
    quiz: {
      id: 'q-8-2ho-1',
      question: { fa: 'کدوم مورد رو می‌شه قبل از خط تعریفش بدون خطا صدا زد؟', en: 'Which can be called before its line without throwing?' },
      options: [{ fa: '`const f = () => {}`', en: '`const f = () => {}`' }, { fa: '`function f() {}`', en: '`function f() {}`' }, { fa: '`let f = function() {}`', en: '`let f = function() {}`' }],
      correctIndex: 1,
      explanation: { fa: 'فقط `function` declaration کامل بالا کشیده می‌شه.', en: 'Only function declarations are hoisted with their body.' },
    },
    quizzes: [
      {
        id: 'q-8-2ho-1',
        question: { fa: 'کدوم مورد رو می‌شه قبل از خط تعریفش بدون خطا صدا زد؟', en: 'Which can be called before its line without throwing?' },
        options: [{ fa: '`const f = () => {}`', en: '`const f = () => {}`' }, { fa: '`function f() {}`', en: '`function f() {}`' }, { fa: '`let f = function() {}`', en: '`let f = function() {}`' }],
        correctIndex: 1,
        explanation: { fa: 'فقط `function` declaration کامل بالا کشیده می‌شه.', en: 'Only function declarations are hoisted with their body.' },
      },
      {
        id: 'q-8-2ho-2',
        question: { fa: 'مفهوم TDZ برای `let` و `const` یعنی چی؟', en: 'What does TDZ mean for `let` and `const`?' },
        options: [{ fa: 'زمان اجرای تابع', en: 'Function runtime' }, { fa: 'پاک کردن متغیرهای قدیمی', en: 'Garbage collection' }, { fa: 'فاصلهٔ بین شروع بلوک تا خط تعریف که دسترسی خطا می‌ده', en: 'The gap from block start to declaration where access throws' }],
        correctIndex: 2,
        explanation: { fa: 'توی این بازه متغیر وجود داره ولی هنوز مقداردهی اولیه نشده.', en: 'The binding exists in scope, yet accessing it throws until initialized.' },
      },
    ],
    mdnPath: '/docs/Web/JavaScript/Reference/Statements/let#temporal_dead_zone_tdz',
  },
  {
    id: 'l-5-4',
    chapterId: 'ch-4',
    order: 21,
    minutes: 6,
    title: { fa: 'کلوژر (Closure) به زبان ساده', en: 'Closures made simple' },
    shortTitle: { fa: 'کلوژر (Closure)', en: 'Closures' },
    objective: {
      fa: 'تابعی بسازی که متغیرهای محیط ساخته‌شدنش رو یادش بمونه (مثل شمارنده یا کیف‌پول خصوصی).',
      en: 'Build a function that remembers variables from the scope where it was created.',
    },
    explanation: [
      {
        fa: 'تا حالا به این فکر کردی چطور یه کیف‌پول دیجیتال می‌تونه موجودیت رو نگه داره ولی اجازه نده کسی از بیرون مستقیم بنویسه `wallet.balance = 999999`؟ اگه متغیر `balance` رو توی یه تابع بسازی و فقط متدهای مجاز رو برگردونی، این مشکل حل می‌شه.',
        en: 'How does a wallet helper remember your balance while stopping outside code from setting `wallet.balance = 999999`? By trapping `balance` inside a function and returning only controlled methods.',
      },
      {
        fa: 'تصور کن یه کوله‌پشتی کوچیک به یه تابع داخلی می‌دی که یادداشت‌های محیط تولدش (متغیرهای تابع بیرونی) توش هستن. حتی بعد از این‌که تابع بیرونی کارش تموم شد و بسته شد، تابع داخلی هنوز کوله‌پشتی رو با خودش داره! به این مکانیزم می‌گن **کلوژر (closure)**.',
        en: 'Imagine handing an inner function a small backpack containing the variables from its birthplace. Even after the outer function finishes, the inner function still reads and updates what is inside that backpack—that is a **closure**.',
      },
      {
        fa: 'یه نکتهٔ جالب: کلوژر **متغیر زنده** رو نگه می‌داره، نه یه عکس یخ‌زده از مقدارش! پس وقتی `a()` توی یه شمارنده `count` رو از `0` می‌بره به `1`، دفعهٔ بعد همون مقدار `1` رو می‌بینه و می‌کنه `2`.',
        en: 'Crucially, a closure holds the **live variable**, not a frozen snapshot. Calling `a()` once moves `count` from `0` to `1`, and the next call continues from `1` to `2`.',
      },
      {
        fa: 'هر بار تابع سازنده (مثل `makeCounter()`) رو صدا بزنی، یه کوله‌پشتی کاملاً مستقل ساخته می‌شه. پس اگه `const a = makeCounter(0)` و `const b = makeCounter(10)` بسازی، تغییر دادن `a` هیچ اثری روی `b` نداره.',
        en: 'Every call to the outer factory creates a brand-new backpack. So `a = makeCounter(0)` and `b = makeCounter(10)` maintain completely independent counts.',
      },
    ],
    keyTakeaways: [
      { fa: 'کلوژر یعنی تابعی که متغیرهای محیط ساخته‌شدنش رو همراه خودش نگه می‌داره.', en: 'A closure pairs a function with the lexical scope where it was created.' },
      { fa: 'هر بار تابع بیرونی رو صدا بزنی، یه کلوژر و حافظهٔ مستقل ساخته می‌شه.', en: 'Each call to the factory creates a separate closure with its own state.' },
      { fa: 'کلوژر مقدار زندهٔ متغیر رو نگه می‌داره، نه یه کپی ثابت.', en: 'Closures capture live variable bindings, not frozen copies.' },
    ],
    syntax: `function makeCounter(start = 0) {\n  let n = start;\n  return () => ++n;\n}`,
    miniExamples: [
      {
        title: { fa: 'دو شمارندهٔ مستقل', en: 'Two independent counters' },
        code: `function makeCounter(start = 0) {\n  let count = start;\n  return () => ++count;\n}\nconst a = makeCounter(0);\nconst b = makeCounter(10);\nconsole.log(a(), a(), b());`,
        expectedOutput: '1 2 11',
      },
      {
        title: { fa: 'کارخانهٔ ضرب', en: 'Multiplier factory' },
        code: `const makeTimes = (factor) => (n) => n * factor;\nconst triple = makeTimes(3);\nconsole.log(triple(4), triple(7));`,
        expectedOutput: '12 21',
      },
    ],
    gotchas: [
      {
        title: { fa: 'استفاده از `var` داخل حلقه با کلوژر', en: '`var` shared across closure callbacks' },
        bad: `const fns = [];\nfor (var i = 0; i < 3; i++) fns.push(() => i);\nconsole.log(fns.map((f) => f())); // [3, 3, 3]`,
        good: `const fns = [];\nfor (let i = 0; i < 3; i++) fns.push(() => i);\nconsole.log(fns.map((f) => f())); // [0, 1, 2]`,
        why: { fa: '`var` یه متغیر مشترک برای همهٔ دورهای حلقه‌ست و آخرش `3` می‌شه؛ `let` هر دور یه نسخهٔ جدا می‌سازه.', en: '`var` shares one binding across iterations; `let` creates a fresh binding per iteration.' },
      },
      {
        title: { fa: 'تلاش برای دسترسی مستقیم به متغیر خصوصی از بیرون', en: 'Expecting closed-over variables to be properties' },
        bad: `function make() { let secret = 7; return { get: () => secret }; }\nconsole.log(make().secret); // undefined`,
        good: `function make() { let secret = 7; return { get: () => secret }; }\nconsole.log(make().get()); // 7`,
        why: { fa: 'متغیر `secret` خاصیت آبجکت نیست؛ فقط از طریق تابعی که داخل کلوژره قابل دسترسیه.', en: 'Closed-over variables are private bindings, only readable via returned methods.' },
      },
    ],
    walkthrough: [
      { line: 2, note: { fa: 'مقدار `balance` داخل تابع خصوصی می‌مونه و از بیرون دیده نمی‌شه.', en: '`balance` stays private inside `createWallet`.' } },
      { line: 5, note: { fa: 'متد `deposit` مقدار زندهٔ `balance` رو توی کوله‌پشتیش داره و زیادش می‌کنه.', en: '`deposit` updates the closed-over live `balance`.' } },
      { line: 6, note: { fa: 'موجودی جدید برمی‌گرده.', en: 'Return the updated balance.' } },
      { line: 9, note: { fa: 'متد `getBalance` تنها راه خوندن موجودی از بیرونه.', en: '`getBalance` exposes read access without letting outside code mutate it.' } },
    ],
    starterCode: `function createWallet(initial = 0) {\n  let balance = initial;\n  return {\n    deposit(amount) {\n      // add amount and return new balance\n      return balance;\n    },\n    getBalance() {\n      return balance;\n    },\n  };\n}\nconst w = createWallet(50);\nconsole.log(w.deposit(25));`,
    solutionCode: `function createWallet(initial = 0) {\n  let balance = initial;\n  return {\n    deposit(amount) {\n      balance += amount;\n      return balance;\n    },\n    getBalance() {\n      return balance;\n    },\n  };\n}\nconst w = createWallet(50);\nconsole.log(w.deposit(25));`,
    breakItCode: `function makeAdder(x) {\n  return (y) => x + y;\n}\nconst add5 = makeAdder(5);\nconsole.log(add5(10));`,
    breakItPrompt: { fa: 'یه `add10 = makeAdder(10)` هم بساز و ببین آیا روی `add5` اثر می‌ذاره یا نه.', en: 'Create `add10 = makeAdder(10)` and verify `add5(10)` still returns `15`.' },
    testCode: `const wallet = createWallet(100);\nexpect(wallet.getBalance()).toBe(100);\nexpect(wallet.deposit(40)).toBe(140);\nexpect(wallet.getBalance()).toBe(140);\nexpect(wallet.balance).toBe(undefined);`,
    hint: { fa: 'داخل `deposit` بنویس `balance += amount;` و بعد `return balance;`.', en: 'Update `balance += amount;` before returning it.' },
    quiz: {
      id: 'q-5-4-1',
      question: { fa: 'چرا کلوژر برای ساختن شمارندهٔ خصوصی خوبه؟', en: 'Why are closures useful for private counters?' },
      options: [{ fa: 'سرعت CPU رو دو برابر می‌کنه', en: 'It doubles CPU clock speed' }, { fa: 'کد بیرونی نمی‌تونه مستقیم متغیر داخلی رو دستکاری کنه', en: 'External code cannot mutate the inner variable directly' }, { fa: 'هیچ حافظه‌ای مصرف نمی‌کنه', en: 'It uses zero memory' }],
      correctIndex: 1,
      explanation: { fa: 'تنها راه تغییر مقدار داخلی، صدا زدن توابعی هست که برگردونده شده.', en: 'Only the returned functions can read or update the closed-over variable.' },
    },
    quizzes: [
      {
        id: 'q-5-4-1',
        question: { fa: 'چرا کلوژر برای ساختن شمارندهٔ خصوصی خوبه؟', en: 'Why are closures useful for private counters?' },
        options: [{ fa: 'سرعت CPU رو دو برابر می‌کنه', en: 'It doubles CPU clock speed' }, { fa: 'کد بیرونی نمی‌تونه مستقیم متغیر داخلی رو دستکاری کنه', en: 'External code cannot mutate the inner variable directly' }, { fa: 'هیچ حافظه‌ای مصرف نمی‌کنه', en: 'It uses zero memory' }],
        correctIndex: 1,
        explanation: { fa: 'تنها راه تغییر مقدار داخلی، صدا زدن توابعی هست که برگردونده شده.', en: 'Only the returned functions can read or update the closed-over variable.' },
      },
      {
        id: 'q-5-4-2',
        question: { fa: 'اگه دو بار `makeCounter()` رو صدا بزنیم، مقدارشون مشترکه؟', en: 'Do two calls to `makeCounter()` share the same counter variable?' },
        options: [{ fa: 'بله، همیشه مشترکه', en: 'Yes, always shared' }, { fa: 'فقط توی حالت strict', en: 'Only in strict mode' }, { fa: 'نه، هر کدوم حافظهٔ مستقل خودشون رو دارن', en: 'No, each call gets its own independent binding' }],
        correctIndex: 2,
        explanation: { fa: 'هر اجرای تابع بیرونی یه محیط جدید می‌سازه.', en: 'Each invocation creates a fresh lexical environment.' },
      },
    ],
    mdnPath: '/docs/Web/JavaScript/Closures',
  },
  {
    id: 'l-5-5',
    chapterId: 'ch-4',
    order: 22,
    minutes: 5,
    title: { fa: 'کالبک (Callback) و توابع مرتبه‌بالا', en: 'Callbacks & higher-order functions' },
    shortTitle: { fa: 'کالبک (Callback)', en: 'Callbacks' },
    objective: {
      fa: 'یه تابع رو به‌عنوان ورودی به تابع دیگه بدی تا کار دلخواهت رو اجرا کنه.',
      en: 'Pass functions as arguments so other functions can invoke custom behavior.',
    },
    explanation: [
      {
        fa: 'تصور کن یه پیتزا سفارش می‌دی و شماره‌ت رو می‌ذاری تا وقتی آماده شد بهت زنگ بزنن. لازم نیست جلوی مغازه میخکوب شی! توی جاوااسکریپت دقیقاً همین کار رو با پاس دادن یه تابع انجام می‌دی تا بعداً اجرا شه.',
        en: 'Picture ordering pizza and leaving your phone number so they call you when it is ready instead of standing by the counter. In JavaScript, you pass a function so other code can call it back when needed.',
      },
      {
        fa: 'چون توابع توی جاوااسکریپت دقیقاً مثل عدد یا رشته یه مقدار معمولی هستن، می‌تونی بذاریشون توی متغیر یا بفرستی داخل تابع دیگه. به تابعی که به‌عنوان آرگومان می‌فرستی تا اجرا شه می‌گن **کالبک (callback)**، و به تابعی که کالبک می‌گیره (یا یه تابع برمی‌گردونه) می‌گن **تابع مرتبه‌بالا (higher-order function)**.',
        en: 'Because functions are regular values, you can store them in variables or pass them as arguments. The function handed in is a **callback**; the function accepting or returning one is a **higher-order function**.',
      },
      {
        fa: 'مثلاً `apply(5, (x) => x * x)` عدد `5` و یه قانون دلخواه رو می‌گیره و `25` برمی‌گردونه. خیلی از ابزارهای روزمرهٔ جاوااسکریپت مثل `map`، `filter`، `setTimeout` و `addEventListener` دقیقاً با همین الگو کار می‌کنن.',
        en: 'For example, `apply(5, (x) => x * x)` takes a value and a custom rule and returns `25`. Built-ins like `map`, `filter`, `setTimeout`, and `addEventListener` all rely on callbacks.',
      },
      {
        fa: 'یه اشتباه خیلی رایج اینه که موقع پاس دادن کالبک، ته اسمش پرانتز بذاری: `run(say())`. این کار تابع رو **همین الان** اجرا می‌کنه و فقط نتیجه‌ش رو می‌فرسته، نه خودِ تابع رو! همیشه اسم رو بدون پرانتز بفرست: `run(say)`.',
        en: 'Watch the #1 beginner mistake: adding `()` when passing a callback (`run(say())`) invokes it *immediately* and passes its return value instead of the function itself. Always pass the bare reference: `run(say)`.',
      },
    ],
    keyTakeaways: [
      { fa: 'اسم تابع رو بدون پرانتز پاس بده (`fn` نه `fn()`).', en: 'Pass the function reference without `()` unless you want to run it immediately.' },
      { fa: 'کالبک تابعی هست که به تابع دیگه فرستاده می‌شه تا اجرا شه.', en: 'A callback is a function passed into another function.' },
      { fa: 'تابعی که تابع دیگه می‌گیره یا برمی‌گردونه، **higher-order function** نام داره.', en: 'A function taking or returning another function is a higher-order function.' },
    ],
    syntax: `function runTwice(fn) {\n  fn();\n  fn();\n}`,
    miniExamples: [
      {
        title: { fa: 'اعمال یه عملیات روی هر مقدار', en: 'Applying a callback transform' },
        code: `function apply(value, fn) {\n  return fn(value);\n}\nconsole.log(apply(5, (x) => x * x));\nconsole.log(apply("js", (s) => s.toUpperCase()));`,
        expectedOutput: '25\nJS',
      },
      {
        title: { fa: 'فیلتر کردن دستی با کالبک', en: 'Custom predicate callback' },
        code: `function keep(list, test) {\n  const out = [];\n  for (const item of list) {\n    if (test(item)) out.push(item);\n  }\n  return out;\n}\nconsole.log(keep([1, 4, 7, 10], (n) => n >= 5));`,
        expectedOutput: '[ 7, 10 ]',
      },
    ],
    gotchas: [
      {
        title: { fa: 'گذاشتن پرانتز موقع پاس دادن کالبک', en: 'Calling the callback immediately with `()`' },
        bad: `function run(cb) { return cb(); }\nconst say = () => "ok";\nconsole.log(run(say()));`,
        good: `function run(cb) { return cb(); }\nconst say = () => "ok";\nconsole.log(run(say));`,
        why: { fa: '`say()` همون لحظه اجرا می‌شه و رشتهٔ `"ok"` رو پاس می‌ده که دیگه تابع نیست و `TypeError` می‌ده.', en: '`say()` passes the string `"ok"` instead of the function itself, causing a `TypeError`.' },
      },
      {
        title: { fa: 'فراموش کردن `return` موقع برگردوندن نتیجهٔ کالبک', en: 'Forgetting to return the transformed array' },
        bad: `function mapLite(items, fn) {\n  const out = [];\n  for (const x of items) out.push(fn(x));\n}`,
        good: `function mapLite(items, fn) {\n  const out = [];\n  for (const x of items) out.push(fn(x));\n  return out;\n}`,
        why: { fa: 'بدون `return out;`، کل نتیجهٔ حلقه دور ریخته می‌شه و خروجی `undefined` می‌شه.', en: 'Without `return out`, the collected results are discarded.' },
      },
    ],
    walkthrough: [
      { line: 2, note: { fa: 'آرایهٔ خالی `out` رو برای جمع کردن نتیجه‌ها می‌سازیم.', en: 'Create an empty array `out` to hold transformed values.' } },
      { line: 3, note: { fa: 'با `for...of` روی تک‌تک آیتم‌های ورودی می‌چرخیم.', en: 'Loop through every item in `items`.' } },
      { line: 4, note: { fa: 'تابع `fn` رو روی آیتم اجرا می‌کنیم و جوابش رو توی `out` می‌ریزیم.', en: 'Call `fn(item)` and push its result into `out`.' } },
      { line: 6, note: { fa: 'آرایهٔ جدید بدون دست زدن به آرایهٔ اصلی برمی‌گرده.', en: 'Return the new array without mutating `items`.' } },
    ],
    starterCode: `function transformList(items, fn) {\n  // Return a new array where fn(item) is pushed for each item\n  return [];\n}\nconsole.log(transformList([1, 2, 3], (n) => n * 10));`,
    solutionCode: `function transformList(items, fn) {\n  const out = [];\n  for (const item of items) {\n    out.push(fn(item));\n  }\n  return out;\n}\nconsole.log(transformList([1, 2, 3], (n) => n * 10));`,
    breakItCode: `function twice(fn, x) {\n  return fn(fn(x));\n}\nconsole.log(twice((n) => n + 3, 2));`,
    breakItPrompt: { fa: 'تغییر `n + 3` به `n * 2` رو امتحان کن تا خروجی `8` شه.', en: 'Change `n + 3` to `n * 2` and check that the result becomes `8`.' },
    testCode: `expect(transformList([1, 2, 3], (n) => n * 10)).toEqual([10, 20, 30]);\nexpect(transformList(["a", "b"], (s) => s.toUpperCase())).toEqual(["A", "B"]);`,
    hint: { fa: 'یه آرایهٔ خالی بساز و داخل `for (const item of items)` مقدار `fn(item)` رو `push` کن.', en: 'Loop over `items` and push `fn(item)` into a new array.' },
    quiz: {
      id: 'q-5-5-1',
      question: { fa: 'برای پاس دادن تابع `logDone` به‌عنوان کالبک، کدوم درسته؟', en: 'Which correctly passes `logDone` as a callback?' },
      options: [{ fa: '`run(logDone())`', en: '`run(logDone())`' }, { fa: '`run("logDone")`', en: '`run("logDone")`' }, { fa: '`run(logDone)`', en: '`run(logDone)`' }],
      correctIndex: 2,
      explanation: { fa: 'بدون پرانتز، خودِ تابع فرستاده می‌شه تا `run` هر وقت خواست اجراش کنه.', en: 'Passing `logDone` without `()` hands over the function reference.' },
    },
    quizzes: [
      {
        id: 'q-5-5-1',
        question: { fa: 'برای پاس دادن تابع `logDone` به‌عنوان کالبک، کدوم درسته؟', en: 'Which correctly passes `logDone` as a callback?' },
        options: [{ fa: '`run(logDone())`', en: '`run(logDone())`' }, { fa: '`run("logDone")`', en: '`run("logDone")`' }, { fa: '`run(logDone)`', en: '`run(logDone)`' }],
        correctIndex: 2,
        explanation: { fa: 'بدون پرانتز، خودِ تابع فرستاده می‌شه تا `run` هر وقت خواست اجراش کنه.', en: 'Passing `logDone` without `()` hands over the function reference.' },
      },
      {
        id: 'q-5-5-2',
        question: { fa: 'به تابعی که تابع دیگه‌ای رو به‌عنوان ورودی می‌گیره چی می‌گن؟', en: 'What do we call a function that accepts another function?' },
        options: [{ fa: 'متغیر سراسری', en: 'Global variable' }, { fa: 'تابع مرتبه‌بالا (Higher-order function)', en: 'Higher-order function' }, { fa: 'کلمهٔ رزروشده', en: 'Reserved keyword' }],
        correctIndex: 1,
        explanation: { fa: 'توابعی که با کالبک کار می‌کنن یا تابع برمی‌گردونن مرتبه‌بالا نام دارن.', en: 'Functions that take or return functions are higher-order functions.' },
      },
    ],
    mdnPath: '/docs/Glossary/Callback_function',
  },
];
