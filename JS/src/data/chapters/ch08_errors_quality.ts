import type { Chapter, Lesson } from '../../types';

export const CH08_META: Chapter = {
  id: 'ch-8',
  number: '08',
  title: { fa: 'خطاها و کیفیت کد', en: 'Errors & Code Quality' },
  description: {
    fa: 'مدیریت خطا با `try/catch`، دیباگ کردن، `strict mode`، ماژول‌ها، سبک کدنویسی، اشتباهات رایج و کارایی.',
    en: 'Handle errors safely, debug systematically, use strict mode and modules, write clean code, and avoid common pitfalls.',
  },
};

export const CH08_LESSONS: Lesson[] = [
  {
    id: 'l-7-4',
    chapterId: 'ch-8',
    order: 44,
    minutes: 5,
    title: { fa: 'مدیریت خطا با `try / catch / finally`', en: 'Handling errors with `try / catch`' },
    shortTitle: { fa: 'try / catch', en: 'Errors' },
    objective: {
      fa: 'خطاهای قابل‌پیش‌بینی (مثل JSON خراب) رو بگیری تا کل برنامه متوقف نشه و با `throw` خطای واضح بدی.',
      en: 'Catch runtime errors gracefully, run cleanup in `finally`, and throw clear `Error` objects.',
    },
    explanation: [
      {
        fa: 'تصور کن یه اپ هواشناسی نوشتی و یه بار اینترنت یا پاسخ سرور خراب برمی‌گرده. اگه هیچ توری برای گرفتن خطا نداشته باشی، کل صفحه قفل می‌شه یا سفید می‌مونه. توی جاوااسکریپت بلوک **`try / catch`** دقیقاً همون تور ایمنیه.',
        en: 'Imagine a weather app receiving broken data from a server. Without a safety net, one bad response crashes the entire screen. In JavaScript, **`try / catch`** is that safety net.',
      },
      {
        fa: 'کدی که ممکنه خطا بده رو می‌ذاری داخل `try { ... }`. اگه مشکلی پیش اومد، اجرا فوراً می‌پره توی `catch (err) { ... }` و اونجا می‌تونی خطا رو گزارش بدی یا یه مقدار امن مثل `null` برگردونی: مثلاً `try { return JSON.parse(raw); } catch { return null; }`.',
        en: 'Put risky code inside `try { ... }`. If anything throws an error, execution jumps straight to `catch (err) { ... }` where you can log it or return a safe fallback like `null`.',
      },
      {
        fa: 'بلوک سومی هم به اسم **`finally`** هست که **چه خطا بیفته و چه نیفته** همیشه اجرا می‌شه. جای ایده‌آلیه برای کارهای تمیزکاری اجباری مثل خاموش کردن حالت لودینگ (spinner) یا بستن اتصال.',
        en: 'An optional **`finally`** block runs **no matter what**—whether `try` succeeded or threw. Use it for guaranteed cleanup such as hiding a loading spinner.',
      },
      {
        fa: 'برعکسش هم دست خودته: وقتی ورودی تابع نامعتبره، با **`throw new Error("پیام واضح")`** خودت یه خطا پرتاب کن. همیشه `new Error(...)` بنداز نه یه رشتهٔ ساده، چون آبجکت `Error` رد پای دقیق خطا (stack trace) رو هم نگه می‌داره.',
        en: 'You can also trigger errors intentionally with **`throw new Error("clear message")`** when inputs break your rules. Prefer `new Error(...)` over raw strings so the stack trace is preserved.',
      },
    ],
    keyTakeaways: [
      { fa: 'همیشه `throw new Error("message")` پرتاب کن، نه یه رشتهٔ ساده.', en: 'Throw `new Error("...")` so stack traces are preserved.' },
      { fa: 'هیچ‌وقت `catch` رو خالی نذار؛ لااقل لاگ کن یا مقدار ایمن برگردون.', en: 'Never swallow errors silently in an empty `catch` block.' },
    ],
    syntax: `try {\n  return JSON.parse(raw);\n} catch (err) {\n  return null;\n}`,
    miniExamples: [
      {
        title: { fa: 'خواندن ایمن JSON', en: 'Safe JSON parsing' },
        code: `function safeParse(str) {\n  try {\n    return JSON.parse(str);\n  } catch {\n    return null;\n  }\n}\nconsole.log(safeParse('{"ok":true}'), safeParse("{bad}"));`,
        expectedOutput: '{ ok: true } null',
      },
      {
        title: { fa: 'اجرای همیشگی `finally`', en: '`finally` always runs' },
        code: `try {\n  throw new Error("boom");\n} catch (e) {\n  console.log("caught:", e.message);\n} finally {\n  console.log("cleanup");\n}`,
        expectedOutput: 'caught: boom\ncleanup',
      },
    ],
    gotchas: [
      {
        title: { fa: 'بلعیدن بی‌صدای خطا توی `catch` خالی', en: 'Silent empty `catch` blocks' },
        bad: `try { JSON.parse("invalid"); } catch {}`,
        good: `try {\n  JSON.parse("invalid");\n} catch (err) {\n  console.log("Invalid JSON:", err.name);\n}`,
        why: { fa: '`catch` خالی باگ‌ها رو مخفی می‌کنه و پیدا کردن مشکل رو خیلی سخت می‌کنه.', en: 'Empty catches hide failures and make debugging painful.' },
      },
      {
        title: { fa: 'پرتاب رشتهٔ ساده به‌جای `new Error(...)`', en: 'Throwing a raw string instead of `Error`' },
        bad: `function check(x) {\n  if (x < 0) throw "negative!";\n}`,
        good: `function check(x) {\n  if (x < 0) throw new Error("negative!");\n}\nconsole.log(new Error("negative!").message);`,
        why: { fa: 'رشتهٔ ساده فیلدهای استاندارد `message` و `stack` رو نداره و موقع دیباگ دردسر می‌شه.', en: 'Raw strings lack `message` and `stack` metadata needed for debugging.' },
      },
    ],
    walkthrough: [
      { line: 2, note: { fa: 'ورودی متنی اول با `Number(raw)` تبدیل به عدد می‌شه.', en: 'Converts the raw input to a number before validating.' } },
      { line: 3, note: { fa: 'اگه نتیجه `NaN` یا کوچک‌تر مساوی صفر باشه، شرط خطا فعال می‌شه.', en: 'Guards against non-numeric, zero, or negative inputs.' } },
      { line: 4, note: { fa: 'یه آبجکت `Error` با پیام واضح پرتاب می‌شه تا خطا مشخص باشه.', en: 'Throws a descriptive `Error` preserving stack details.' } },
      { line: 6, note: { fa: 'اگه عدد معتبر باشه، مستقیم برگردونده می‌شه.', en: 'Returns the validated positive number.' } },
    ],
    starterCode: `function parsePositive(raw) {\n  // Throw new Error("Must be positive") if Number(raw) <= 0 or NaN\n  return Number(raw);\n}\nconsole.log(parsePositive("12"));`,
    solutionCode: `function parsePositive(raw) {\n  const n = Number(raw);\n  if (Number.isNaN(n) || n <= 0) {\n    throw new Error("Must be positive");\n  }\n  return n;\n}\nconsole.log(parsePositive("12"));`,
    breakItCode: `try {\n  JSON.parse("not-json");\n} catch (err) {\n  console.log(err.name, err instanceof Error);\n}`,
    breakItPrompt: { fa: 'ببین نوع خطای `JSON.parse` دقیقاً `SyntaxError` هست.', en: 'Check `err.name`—broken JSON throws a `SyntaxError`.' },
    testCode: `expect(parsePositive("12")).toBe(12);\nlet threw = false;\ntry { parsePositive("-3"); } catch (e) { threw = e instanceof Error; }\nexpect(threw).toBe(true);`,
    hint: { fa: 'با `if (Number.isNaN(n) || n <= 0) throw new Error("Must be positive");` بررسی کن.', en: 'Guard invalid numbers and `throw new Error("Must be positive")`.' },
    quiz: {
      id: 'q-7-4-1',
      question: { fa: 'بلوک `finally` کی اجرا می‌شه؟', en: 'When does a `finally` block execute?' },
      options: [{ fa: 'فقط وقتی خطا بیفته', en: 'Only when an error is thrown' }, { fa: 'همیشه، چه خطا بیفته چه نیفته', en: 'Always, whether an error occurred or not' }, { fa: 'فقط وقتی خطا نیفته', en: 'Only when `try` succeeds' }],
      correctIndex: 1,
      explanation: { fa: '`finally` برای تمیزکاری‌های اجباری مثل بستن حالت لودینگه.', en: '`finally` runs in both success and failure paths.' },
    },
    quizzes: [
      {
        id: 'q-7-4-1',
        question: { fa: 'بلوک `finally` کی اجرا می‌شه؟', en: 'When does a `finally` block execute?' },
        options: [{ fa: 'فقط وقتی خطا بیفته', en: 'Only when an error is thrown' }, { fa: 'همیشه، چه خطا بیفته چه نیفته', en: 'Always, whether an error occurred or not' }, { fa: 'فقط وقتی خطا نیفته', en: 'Only when `try` succeeds' }],
        correctIndex: 1,
        explanation: { fa: '`finally` برای تمیزکاری‌های اجباری مثل بستن حالت لودینگه.', en: '`finally` runs in both success and failure paths.' },
      },
      {
        id: 'q-7-4-2',
        question: { fa: 'کدوم روش پرتاب خطا بهتره؟', en: 'What is the best practice when throwing an error?' },
        options: [{ fa: '`throw "reason"`', en: '`throw "reason"`' }, { fa: '`throw 404`', en: '`throw 404`' }, { fa: '`throw new Error("reason")`', en: '`throw new Error("reason")`' }],
        correctIndex: 2,
        explanation: { fa: 'آبجکت `Error` دارای `message` و `stack` هست که موقع دیباگ حیاتی‌ان.', en: '`Error` instances preserve stack traces and standard fields.' },
      },
    ],
    mdnPath: '/docs/Web/JavaScript/Reference/Statements/try...catch',
  },
  {
    id: 'l-8-4',
    chapterId: 'ch-8',
    order: 45,
    minutes: 4,
    title: { fa: 'دیباگ کردن مثل حرفه‌ای‌ها', en: 'Debugging systematically' },
    shortTitle: { fa: 'دیباگ کردن', en: 'Debugging' },
    objective: {
      fa: 'با لاگ هدفمند، `console.table` و خواندن stack trace سریع‌تر باگ‌ها رو پیدا کنی.',
      en: 'Track down bugs quickly using structured logging, `console.table`, and stack traces.',
    },
    explanation: [
      {
        fa: 'یه روز یه کد می‌نویسی و خروجی می‌شه `NaN` یا `undefined` و اصلاً نمی‌فهمی چرا. به‌جای اینکه بی‌هدف خط‌ها رو عوض کنی، مثل یه کارآگاه عمل کن: یه حدس بزن، وسط راه مقدارها رو ببین و دقیقاً خطی رو پیدا کن که داده خراب می‌شه.',
        en: 'Every developer hits a moment where output turns into `NaN` or `undefined`. Instead of changing random lines, debug like a detective: form a hypothesis, inspect intermediate values, and isolate the exact line where state diverges.',
      },
      {
        fa: 'یه ترفند ساده ولی خیلی کارآمد: به‌جای `console.log(price, qty)`، بذارشون داخل آکولاد: `console.log({ price, qty })`. این‌جوری اسم هر متغیر کنار مقدارش چاپ می‌شه و دیگه قاطی نمی‌کنی کدوم عدد مال کدومه! برای آرایه از آبجکت‌ها هم `console.table(items)` جدول مرتب می‌سازه.',
        en: 'A small trick saves tons of time: wrap logged variables in braces like `console.log({ price, qty })` so both names and values print together. For arrays of objects, `console.table(items)` renders a clean grid.',
      },
      {
        fa: 'هر وقت خطای قرمز دیدی، به لیست خط‌هایی که زیرش چاپ می‌شه می‌گن **رد پای خطا (stack trace)** — یعنی ترتیب صدا زده شدن توابع تا لحظهٔ خطا. همیشه از اولین خط بالا شروع کن، چون دقیقاً همون‌جا ترکیده.',
        en: 'When an error prints a list of lines underneath it, that is the **stack trace**—the chain of function calls leading to the crash. Always read from the top line first to find where the failure occurred.',
      },
      {
        fa: 'توی مرورگر هم می‌تونی دستور `debugger;` بذاری تا اجرا همون‌جا متوقف بشه و توی DevTools مقدار همهٔ متغیرها رو زنده ببینی. بعد از پیدا کردن باگ، یادت نره لاگ‌های موقت و `debugger;` رو پاک کنی.',
        en: 'In browser DevTools, dropping a `debugger;` line pauses execution right there so you can step through line by line and inspect live variables. Just remember to remove temporary logs and `debugger;` statements once fixed.',
      },
    ],
    keyTakeaways: [
      { fa: 'لاگ کردن آبجکت `{ count, total }` هم اسم متغیر رو نشون می‌ده هم مقدارش رو.', en: 'Log `{ a, b }` shorthand to see both variable names and values.' },
      { fa: 'همیشه اولین خطِ خطا (بالای stack trace) رو بخون.', en: 'Read the top line of a stack trace to find the exact failing line.' },
    ],
    syntax: `console.log({ step: "filter", count: items.length });\nconsole.table(items);`,
    miniExamples: [
      {
        title: { fa: 'لاگ برچسب‌دار با آبجکت کوتاه', en: 'Labeled object logging' },
        code: `const price = 40;\nconst qty = 3;\nconsole.log({ price, qty, total: price * qty });`,
        expectedOutput: '{ price: 40, qty: 3, total: 120 }',
      },
      {
        title: { fa: 'شمارش یه خط با حلقه', en: 'Inspecting intermediate steps' },
        code: `let sum = 0;\nfor (const n of [2, 4, 6]) {\n  sum += n;\n  console.log("n=" + n + " sum=" + sum);\n}`,
        expectedOutput: 'n=2 sum=2\nn=4 sum=6\nn=6 sum=12',
      },
    ],
    gotchas: [
      {
        title: { fa: 'باگ off-by-one توی شرط حلقه (`<=` به‌جای `<`)', en: 'Off-by-one loop boundary (`<=` instead of `<`)' },
        bad: `const a = [10, 20];\nfor (let i = 0; i <= a.length; i++) console.log(a[i]);`,
        good: `const a = [10, 20];\nfor (let i = 0; i < a.length; i++) console.log(a[i]);`,
        why: { fa: 'آخرین اندیس آرایه همیشه `length - 1` هست؛ `a[length]` برابر `undefined` می‌شه.', en: 'The last valid index is `length - 1`, never `length`.' },
      },
      {
        title: { fa: 'حدس زدن علت باگ بدون دیدن مقدار واقعی', en: 'Guessing instead of inspecting actual values' },
        bad: `const total = "10" + 5;\nconsole.log(total);`,
        good: `const total = Number("10") + 5;\nconsole.log({ total, type: typeof total });`,
        why: { fa: 'چاپ کردن `{ total, type: typeof total }` سریع لو می‌ده که داده رشته‌ست نه عدد.', en: 'Logging both value and `typeof` immediately catches type surprises.' },
      },
    ],
    walkthrough: [
      { line: 2, note: { fa: 'متغیر `sum` با صفر شروع می‌شه تا مجموع رو نگه داره.', en: 'Initializes the running total at `0`.' } },
      { line: 3, note: { fa: 'شرط `i < nums.length` (نه `<=`) جلوی رفتن به اندیس ناموجود `nums[length]` رو می‌گیره.', en: '`i < nums.length` keeps the index strictly within valid bounds.' } },
      { line: 6, note: { fa: 'مجموع بر تعداد تقسیم می‌شه تا میانگین دقیق برگرده.', en: 'Divides the exact sum by `nums.length` for the average.' } },
    ],
    starterCode: `function average(nums) {\n  // Fix the off-by-one bug!\n  let sum = 0;\n  for (let i = 0; i <= nums.length; i++) {\n    sum += nums[i];\n  }\n  return sum / nums.length;\n}\nconsole.log(average([10, 20, 30]));`,
    solutionCode: `function average(nums) {\n  let sum = 0;\n  for (let i = 0; i < nums.length; i++) {\n    sum += nums[i];\n  }\n  return sum / nums.length;\n}\nconsole.log(average([10, 20, 30]));`,
    breakItCode: `const items = [1, 2, 3];\nconsole.log({ len: items.length, last: items.at(-1) });`,
    breakItPrompt: { fa: 'ببین چطور `items.at(-1)` جلوی خطای `items[items.length]` رو می‌گیره.', en: 'Notice `items.at(-1)` gives the last element cleanly.' },
    testCode: `expect(average([10, 20, 30])).toBe(20);\nexpect(average([5, 15])).toBe(10);`,
    hint: { fa: 'شرط `i <= nums.length` رو به `i < nums.length` تغییر بده.', en: 'Change `i <= nums.length` to `i < nums.length`.' },
    quiz: {
      id: 'q-8-4-1',
      question: { fa: 'چرا `console.log({ x, y })` از `console.log(x, y)` خواناتره؟', en: 'Why is `console.log({ x, y })` often clearer than `console.log(x, y)`?' },
      options: [{ fa: 'چون هم اسم متغیرها چاپ می‌شه هم مقدارشون', en: 'It prints both variable names and their values' }, { fa: 'چون برنامه رو سریع‌تر می‌کنه', en: 'It runs faster' }, { fa: 'چون خطاها رو پاک می‌کنه', en: 'It silences errors' }],
      correctIndex: 0,
      explanation: { fa: 'وقتی چند تا لاگ داری، دیدن اسم متغیر کنار مقدار خیلی سریع‌تر کمکت می‌کنه.', en: 'Labels eliminate confusion when inspecting several values.' },
    },
    quizzes: [
      {
        id: 'q-8-4-1',
        question: { fa: 'چرا `console.log({ x, y })` از `console.log(x, y)` خواناتره؟', en: 'Why is `console.log({ x, y })` often clearer than `console.log(x, y)`?' },
        options: [{ fa: 'چون هم اسم متغیرها چاپ می‌شه هم مقدارشون', en: 'It prints both variable names and their values' }, { fa: 'چون برنامه رو سریع‌تر می‌کنه', en: 'It runs faster' }, { fa: 'چون خطاها رو پاک می‌کنه', en: 'It silences errors' }],
        correctIndex: 0,
        explanation: { fa: 'وقتی چند تا لاگ داری، دیدن اسم متغیر کنار مقدار خیلی سریع‌تر کمکت می‌کنه.', en: 'Labels eliminate confusion when inspecting several values.' },
      },
      {
        id: 'q-8-4-2',
        question: { fa: 'چرا حلقهٔ `for (let i = 0; i <= arr.length; i++)` روی آرایه باگ می‌سازه؟', en: 'Why does `i <= arr.length` cause a bug?' },
        options: [{ fa: 'عنصر اول رو رد می‌کنه', en: 'It skips index 0' }, { fa: 'یه دور اضافی می‌ره و `arr[arr.length]` برابر `undefined` می‌شه', en: 'It reads one slot past the end (`undefined`)' }, { fa: 'آرایه رو خالی می‌کنه', en: 'It empties the array' }],
        correctIndex: 1,
        explanation: { fa: 'همیشه از `i < arr.length` یا `for...of` استفاده کن.', en: 'Use `< arr.length` or `for...of` to stay in bounds.' },
      },
    ],
    mdnPath: '/docs/Web/API/console',
  },
  {
    id: 'l-8-3sm',
    chapterId: 'ch-8',
    order: 46,
    minutes: 4,
    title: { fa: 'حالت سخت‌گیر (`"use strict"`)', en: 'Strict mode (`"use strict"`)' },
    shortTitle: { fa: 'Strict Mode', en: 'Strict mode' },
    objective: {
      fa: 'بفهمی حالت سخت‌گیر چه اشتباهات پنهانی رو به خطای روشن تبدیل می‌کنه.',
      en: 'Understand which silent JavaScript mistakes strict mode turns into clear errors.',
    },
    explanation: [
      {
        fa: 'تصور کن توی کد نوشته‌ای `let total = 0;` و دو خط پایین‌تر دستت می‌خوره می‌نویسی `totl = 10;`. توی حالت قدیمی جاوااسکریپت، هیچ هشداری نمی‌گیری و یه متغیر سراسری جدید به اسم `totl` بی‌صدا ساخته می‌شه! ساعت‌ها باید بگردی چرا `total` هنوز صفره.',
        en: 'Suppose you declare `let total = 0;` and mistype `totl = 10;` two lines later. In old sloppy mode, JavaScript silently invents a global variable named `totl` while `total` stays `0`—a nasty silent bug.',
      },
      {
        fa: '**حالت سخت‌گیر (`"use strict"`)** یه کلید امنیتی توی اول فایل یا تابعه که به موتور می‌گه: «اشتباهات مشکوک رو بی‌صدا رد نکن؛ همون لحظه خطای واضح بده.» مثلاً با `"use strict";`، نوشتن `totl = 10` فوراً `ReferenceError` می‌ده.',
        en: '**Strict mode (`"use strict"`)** turns those silent mistakes into loud, immediate errors. With `"use strict";` enabled, writing to an undeclared name like `totl = 10` immediately throws a `ReferenceError`.',
      },
      {
        fa: 'یه فرق دیگه هم توی آبجکت‌های قفل‌شده (`Object.freeze`) هست: توی حالت معمولی، نوشتن روی ویژگی قفل‌شده بی‌صدا نادیده گرفته می‌شه، ولی توی حالت سخت‌گیر خطای `TypeError` می‌ده تا فوراً بفهمی یه جای کار اشتباه بوده.',
        en: 'It also protects frozen objects: assigning to a property on an `Object.freeze()` object silently does nothing in sloppy mode, whereas strict mode throws a clear `TypeError`.',
      },
      {
        fa: 'خبر خوب اینه که توی جاوااسکریپت مدرن، هم **ES Modules** (`import`/`export`) و هم بدنهٔ **`class`** به‌صورت خودکار توی حالت سخت‌گیر اجرا می‌شن؛ پس بیشتر اوقات اصلاً لازم نیست خودت `"use strict";` رو دستی تایپ کنی.',
        en: 'The good news: modern **ES modules** (`import`/`export`) and **`class`** bodies run in strict mode automatically, so you rarely have to type the directive yourself in modern projects.',
      },
    ],
    keyTakeaways: [
      { fa: 'توی strict mode نوشتن روی متغیر تعریف‌نشده `ReferenceError` می‌ده.', en: 'Undeclared assignments throw `ReferenceError` in strict mode.' },
      { fa: 'تغییر دادن آبجکت `Object.freeze()` شده توی strict mode خطای `TypeError` می‌ده.', en: 'Mutating frozen objects throws `TypeError` in strict mode.' },
    ],
    syntax: `"use strict";\n// Now undeclared variables throw immediately`,
    miniExamples: [
      {
        title: { fa: 'تغییر روی آبجکت فریز‌شده توی strict mode', en: 'Caught mutation on frozen object' },
        code: `"use strict";\nconst cfg = Object.freeze({ a: 1 });\ntry {\n  cfg.a = 2;\n} catch (e) {\n  console.log(e.name);\n}`,
        expectedOutput: 'TypeError',
      },
      {
        title: { fa: 'گرفتن اشتباه تایپی متغیر', en: 'Catching undeclared typo' },
        code: `"use strict";\ntry {\n  missingVar = 10;\n} catch (e) {\n  console.log(e.name);\n}`,
        expectedOutput: 'ReferenceError',
      },
    ],
    gotchas: [
      {
        title: { fa: 'غلط املایی توی متغیر بدون `let`/`const`', en: 'Typo creating an accidental global' },
        bad: `let total = 0;\ntotl = 10; // typo!`,
        good: `"use strict";\nlet total = 0;\ntotal = 10;\nconsole.log(total);`,
        why: { fa: 'بدون strict mode، `totl` بی‌صدا متغیر global می‌سازه.', en: 'Strict mode flags `totl` right away instead of leaking a global.' },
      },
      {
        title: { fa: 'گذاشتن `"use strict"` وسط فایل به‌جای خط اول', en: 'Placing `"use strict"` after other statements' },
        bad: `const x = 1;\n"use strict";`,
        good: `"use strict";\nconst x = 1;\nconsole.log(x);`,
        why: { fa: 'دستور `"use strict"` فقط وقتی اولین عبارت فایل یا تابع باشه فعال می‌شه.', en: 'The directive only takes effect when placed at the very top of a script or function.' },
      },
    ],
    walkthrough: [
      { line: 1, note: { fa: '`"use strict";` بالای فایل حالت سخت‌گیر رو برای کل کد روشن می‌کنه.', en: '`"use strict";` enables strict checking for the entire script.' } },
      { line: 3, note: { fa: 'با `const tax = ...` متغیر به‌درستی اعلان می‌شه و خطای `ReferenceError` رخ نمی‌ده.', en: 'Declaring `tax` with `const` avoids accidental global assignment.' } },
      { line: 6, note: { fa: 'خروجی `20` چاپ می‌شه.', en: 'Logs `20` cleanly under strict mode.' } },
    ],
    starterCode: `"use strict";\nfunction computeTax(amount) {\n  // Declare tax properly with const or let\n  tax = amount * 0.1;\n  return tax;\n}\nconsole.log(computeTax(200));`,
    solutionCode: `"use strict";\nfunction computeTax(amount) {\n  const tax = amount * 0.1;\n  return tax;\n}\nconsole.log(computeTax(200));`,
    breakItCode: `"use strict";\nconst fn = function () { return this; };\nconsole.log(fn());`,
    breakItPrompt: { fa: 'ببین توی strict mode، `this` داخل یه تابع معمولیِ آزاد `undefined` هست.', en: 'Notice standalone `this` is `undefined` in strict mode.' },
    testCode: `expect(computeTax(200)).toBe(20);\nexpect(computeTax(50)).toBe(5);`,
    hint: { fa: 'کلمهٔ `const ` رو قبل از `tax = amount * 0.1;` اضافه کن.', en: 'Add `const` before `tax = amount * 0.1;`.' },
    quiz: {
      id: 'q-8-3sm-1',
      question: { fa: 'کدوم ساختار جاوااسکریپت خودش **به‌صورت پیش‌فرض** توی strict mode اجرا می‌شه؟', en: 'Which syntax enables strict mode automatically?' },
      options: [{ fa: 'فقط حلقه‌های `for`', en: 'Only `for` loops' }, { fa: 'فقط `var`', en: 'Only `var` declarations' }, { fa: 'ES Modules و `class`', en: 'ES Modules and `class`' }],
      correctIndex: 2,
      explanation: { fa: 'فایل‌های ماژول و کلاس‌ها نیازی به نوشتن دستی `"use strict"` ندارن.', en: 'Modules and classes are always strict by specification.' },
    },
    quizzes: [
      {
        id: 'q-8-3sm-1',
        question: { fa: 'کدوم ساختار جاوااسکریپت خودش **به‌صورت پیش‌فرض** توی strict mode اجرا می‌شه؟', en: 'Which syntax enables strict mode automatically?' },
        options: [{ fa: 'فقط حلقه‌های `for`', en: 'Only `for` loops' }, { fa: 'فقط `var`', en: 'Only `var` declarations' }, { fa: 'ES Modules و `class`', en: 'ES Modules and `class`' }],
        correctIndex: 2,
        explanation: { fa: 'فایل‌های ماژول و کلاس‌ها نیازی به نوشتن دستی `"use strict"` ندارن.', en: 'Modules and classes are always strict by specification.' },
      },
      {
        id: 'q-8-3sm-2',
        question: { fa: 'توی strict mode مقداردهی به متغیر تعریف‌نشده چه خطایی می‌ده؟', en: 'What happens when assigning to an undeclared variable in strict mode?' },
        options: [{ fa: 'بی‌صدا global می‌سازه', en: 'Creates a global silently' }, { fa: '`ReferenceError`', en: '`ReferenceError`' }, { fa: 'مقدار `0` می‌ذاره', en: 'Sets it to `0`' }],
        correctIndex: 1,
        explanation: { fa: 'این دقیقاً یکی از مهم‌ترین محافظت‌های strict mode هست.', en: 'Strict mode throws a `ReferenceError` immediately.' },
      },
    ],
    mdnPath: '/docs/Web/JavaScript/Reference/Strict_mode',
  },
  {
    id: 'l-8-7md',
    chapterId: 'ch-8',
    order: 47,
    minutes: 5,
    title: { fa: 'ماژول‌ها (`import` و `export`)', en: 'Modules (`import` & `export`)' },
    shortTitle: { fa: 'ماژول‌ها', en: 'Modules' },
    objective: {
      fa: 'کد رو به فایل‌های کوچک و منظم بشکنی و توابع رو با `export` و `import` به اشتراک بذاری.',
      en: 'Split code into focused files using named and default ES module exports.',
    },
    explanation: [
      {
        fa: 'تصور کن کل یه فروشگاه آنلاین رو توی یه فایل ۵٬۰۰۰ خطی بنویسی — پیدا کردن هر چیزی کابوس می‌شه! **ماژول (ES Module)** یعنی هر فایل کار خودش رو جدا انجام می‌ده: مثلاً `math.js` برای محاسبات، `cart.js` برای سبد خرید. هر چیزی که `export` نکنیش، داخل همون فایل خصوصی می‌مونه.',
        en: 'Putting an entire app inside one 5,000-line file quickly turns unmanageable. An **ES module** keeps each file focused on one job—anything you do not `export` stays private inside that file.',
      },
      {
        fa: 'دو نوع خروجی داریم: **named export** (خروجی با اسم مشخص) وقتی یه فایل چند تا ابزار داره: `export const add = (a, b) => a + b;`. توی فایل دیگه با آکولاد واردش می‌کنی: `import { add } from "./math.js"`.',
        en: 'There are two export styles. Use **named exports** when a file shares several helpers (`export const add = ...`) and import them with matching curly braces: `import { add } from "./math.js"`.',
      },
      {
        fa: 'نوع دوم **default export** (خروجی اصلی) هست که هر فایل حداکثر یکی ازش داره: `export default function App() {}`. موقع وارد کردنش آکولاد نمی‌ذاری: `import App from "./App.js"`.',
        en: 'A file may also have at most one **default export** (`export default function App() {}`), which you import without curly braces: `import App from "./App.js"`.',
      },
      {
        fa: 'توی مرورگر هم برای اینکه فایل جاوااسکریپتت بتونه از `import`/`export` استفاده کنه، روی تگ اسکریپت می‌نویسی `<script type="module" src="./main.js"></script>`. مزیت جانبی: ماژول‌ها خودشون خودکار توی `strict mode` اجرا می‌شن.',
        en: 'In HTML, load module scripts with `<script type="module" src="./main.js"></script>`. As a bonus, modules automatically run in strict mode and do not pollute the global scope.',
      },
    ],
    keyTakeaways: [
      { fa: 'متغیرهایی که `export` نشدن داخل همون فایل خصوصی می‌مونن.', en: 'Unexported bindings stay private to their module file.' },
      { fa: 'توی HTML برای ماژول بنویس `<script type="module" src="./main.js"></script>`.', en: 'Load modules in browsers with `<script type="module">`.' },
    ],
    syntax: `// math.js\nexport const add = (a, b) => a + b;\n// main.js\nimport { add } from "./math.js";`,
    miniExamples: [
      {
        title: { fa: 'شبیه‌سازی ساختار ماژول با Namespace object', en: 'Module namespace pattern' },
        code: `const mathModule = (() => {\n  const secret = 2;\n  const double = (n) => n * secret;\n  return { double };\n})();\nconsole.log(mathModule.double(9), mathModule.secret);`,
        expectedOutput: '18 undefined',
      },
      {
        title: { fa: 'تغییر نام موقع `import` (ساختار استاندارد)', en: 'Destructuring a module namespace' },
        code: `const strings = { upper: (s) => s.toUpperCase(), trim: (s) => s.trim() };\nconst { upper: shout } = strings;\nconsole.log(shout("ready"));`,
        expectedOutput: 'READY',
      },
    ],
    gotchas: [
      {
        title: { fa: 'گذاشتن آکولاد دور `default import`', en: 'Braces around a default import' },
        bad: `// math.js: export default function add(a, b) {}\nimport { add } from "./math.js";`,
        good: `// math.js: export default function add(a, b) {}\nimport add from "./math.js";`,
        why: { fa: 'آکولاد `{ }` فقط برای named export هست، نه `default`.', en: 'Default exports import without curly braces.' },
      },
      {
        title: { fa: 'فراموش کردن پسوند `.js` توی مرورگر', en: 'Omitting `.js` in native browser imports' },
        bad: `import { add } from "./math";`,
        good: `import { add } from "./math.js";`,
        why: { fa: 'مرورگرها برخلاف بعضی bundlerها، برای پیدا کردن فایل ماژول معمولاً پسوند دقیق `.js` می‌خوان.', en: 'Native browser ES module loaders require the full relative path including `.js`.' },
      },
    ],
    walkthrough: [
      { line: 2, note: { fa: 'متغیر `count` داخل تابع خصوصی می‌مونه، دقیقاً مثل یه متغیر export‌نشده توی ماژول.', en: '`count` stays private inside the closure, mirroring an unexported module binding.' } },
      { line: 3, note: { fa: 'فقط سه متد `inc`، `reset` و `value` مثل API عمومی ماژول بیرون داده می‌شن.', en: 'Returns only the public API (`inc`, `reset`, `value`).' } },
      { line: 8, note: { fa: 'مصرف‌کننده بدون دسترسی مستقیم به `count`، با متدهای ماژول کار می‌کنه.', en: 'Callers interact strictly through the exported methods.' } },
    ],
    starterCode: `function createCounterModule() {\n  let count = 0;\n  // Return an object exporting inc(), reset(), and value()\n  return {};\n}\nconst mod = createCounterModule();\nconsole.log(mod.inc?.(), mod.value?.());`,
    solutionCode: `function createCounterModule() {\n  let count = 0;\n  return {\n    inc() { return ++count; },\n    reset() { count = 0; },\n    value() { return count; },\n  };\n}\nconst mod = createCounterModule();\nconsole.log(mod.inc(), mod.value());`,
    breakItCode: `const mod = Object.freeze({ version: "1.0", add: (a, b) => a + b });\nconsole.log(mod.version, mod.add(3, 4));`,
    breakItPrompt: { fa: 'ببین چطور `Object.freeze` شبیه read-only بودن exportهای ES Module عمل می‌کنه.', en: 'Real ES module namespaces are read-only like this frozen object.' },
    testCode: `const m = createCounterModule();\nexpect(m.value()).toBe(0);\nexpect(m.inc()).toBe(1);\nexpect(m.inc()).toBe(2);\nm.reset();\nexpect(m.value()).toBe(0);`,
    hint: { fa: 'آبجکت برگشتی باید متدهای `inc`، `reset` و `value` رو روی متغیر خصوصی `count` داشته باشه.', en: 'Expose `inc()`, `reset()`, and `value()` reading/writing `count`.' },
    quiz: {
      id: 'q-8-7md-1',
      question: { fa: 'هر فایل ماژول چند تا `export default` می‌تونه داشته باشه؟', en: 'How many `default` exports can one module file have?' },
      options: [{ fa: 'بی‌نهایت', en: 'Unlimited' }, { fa: 'حداکثر یکی', en: 'At most one' }, { fa: 'هیچ‌کدام', en: 'Zero' }],
      correctIndex: 1,
      explanation: { fa: 'هر ماژول فقط یه default export داره اما می‌تونه ده‌ها named export داشته باشه.', en: 'A module allows one default export and any number of named exports.' },
    },
    quizzes: [
      {
        id: 'q-8-7md-1',
        question: { fa: 'هر فایل ماژول چند تا `export default` می‌تونه داشته باشه؟', en: 'How many `default` exports can one module file have?' },
        options: [{ fa: 'بی‌نهایت', en: 'Unlimited' }, { fa: 'حداکثر یکی', en: 'At most one' }, { fa: 'هیچ‌کدام', en: 'Zero' }],
        correctIndex: 1,
        explanation: { fa: 'هر ماژول فقط یه default export داره اما می‌تونه ده‌ها named export داشته باشه.', en: 'A module allows one default export and any number of named exports.' },
      },
      {
        id: 'q-8-7md-2',
        question: { fa: 'کدوم روش یه named export به اسم `sum` رو وارد می‌کنه؟', en: 'How do you import a named export `sum`?' },
        options: [{ fa: '`import sum from "./math.js"`', en: '`import sum from "./math.js"`' }, { fa: '`load("./math.js").sum`', en: '`load("./math.js").sum`' }, { fa: '`import { sum } from "./math.js"`', en: '`import { sum } from "./math.js"`' }],
        correctIndex: 2,
        explanation: { fa: 'نام‌های exported با آکولاد `{ }` import می‌شن.', en: 'Named imports require curly braces matching the export name.' },
      },
    ],
    mdnPath: '/docs/Web/JavaScript/Guide/Modules',
  },
  {
    id: 'l-8-9sg',
    chapterId: 'ch-8',
    order: 48,
    minutes: 4,
    title: { fa: 'سبک کدنویسی خوانا و تمیز', en: 'Clean code & style habits' },
    shortTitle: { fa: 'سبک کدنویسی', en: 'Code style' },
    objective: {
      fa: 'اسم‌گذاری معنادار، return زودهنگام و توابع کوتاه بنویسی تا کد مثل متن ساده خونده بشه.',
      en: 'Name variables clearly, use guard clauses, and keep functions short and easy to scan.',
    },
    explanation: [
      {
        fa: 'یه راز ساده توی برنامه‌نویسی: کد خیلی بیشتر از اینکه نوشته بشه، **خونده** می‌شه — هم توسط هم‌تیمی‌هات هم توسط خودت یه ماه بعد وقتی یادت رفته چی نوشته بودی! پس هدفت فقط این نیست که کامپیوتر کد رو بفهمه؛ باید آدم هم راحت بخوندش.',
        en: 'Code is read far more often than it is written—by teammates and by your future self a month later. Writing clear code means optimizing for human readers, not just the JavaScript engine.',
      },
      {
        fa: 'اولین عادت: **اسم‌های گویا**. به‌جای `const f = true` یا `const d = 86400000`، بنویس `const isLoggedIn = true` و `const DAY_MS = 86_400_000`. وقتی اسم خوب بذاری، خیلی از کامنت‌های اضافی خودبه‌خود بی‌نیاز می‌شن.',
        en: 'First habit: **descriptive names**. Prefer `isLoggedIn` over `f` and `DAY_MS` over an unexplained `86400000`. Clear names explain intent so well that many redundant comments disappear.',
      },
      {
        fa: 'دومین عادت: **شرط نگهبان (guard clause)** — یعنی حالت‌های خطا یا خالی رو همون اول تابع چک کن و زود `return` کن. به‌جای سه لایه `if` تودرتو، خط‌های اصلی کد صاف و خوانا سر جاشون می‌مونن: `if (!user) return false;`.',
        en: 'Second habit: **guard clauses**. Handle invalid or empty cases right at the top of a function and return early (`if (!user) return false;`). That eliminates deep `if/else` nesting and keeps the happy path flat.',
      },
      {
        fa: 'توی قرارداد استاندارد جاوااسکریپت، اسم متغیرها و توابع `camelCase` هست (مثل `canSubmit`)، کلاس‌ها `PascalCase` (مثل `UserCard`) و ثابت‌های مهم سراسری `UPPER_SNAKE_CASE` (مثل `MAX_RETRIES`).',
        en: 'Stick to standard JS casing: `camelCase` for variables and functions (`canSubmit`), `PascalCase` for classes (`UserCard`), and `UPPER_SNAKE_CASE` for module-level constants (`MAX_RETRIES`).',
      },
    ],
    keyTakeaways: [
      { fa: 'از اسم‌های تک‌حرفی مثل `d` یا `x` فقط توی اندیس حلقه‌های کوتاه استفاده کن.', en: 'Prefer descriptive names; keep single letters for tiny loop indexes.' },
      { fa: 'به‌جای `if` تودرتو، اول حالت‌های استثنا رو `return` کن.', en: 'Flatten nested `if` blocks using early returns.' },
    ],
    syntax: `const MAX_RETRIES = 3;\nfunction canEdit(user) {\n  if (!user) return false;\n  return user.role === "editor";\n}`,
    miniExamples: [
      {
        title: { fa: 'ساده‌سازی با guard clause', en: 'Flattening with guard clauses' },
        code: `function discountFor(user) {\n  if (!user) return 0;\n  if (user.vip) return 0.2;\n  return 0.05;\n}\nconsole.log(discountFor(null), discountFor({ vip: true }));`,
        expectedOutput: '0 0.2',
      },
      {
        title: { fa: 'نام‌گذاری شفاف برای boolean', en: 'Readable boolean helpers' },
        code: `const isAdult = (age) => age >= 18;\nconsole.log(isAdult(21), isAdult(14));`,
        expectedOutput: 'true false',
      },
    ],
    gotchas: [
      {
        title: { fa: 'اعداد جادویی (magic numbers) بدون اسم', en: 'Unexplained magic numbers' },
        bad: `if (status === 3 && elapsed > 86400000) console.log("expire");`,
        good: `const STATUS_ACTIVE = 3;\nconst DAY_MS = 86_400_000;\nconsole.log(STATUS_ACTIVE, DAY_MS);`,
        why: { fa: 'وقتی اسم ثابت بذاری، خواننده بدون حدس زدن هدف شرط رو می‌فهمه.', en: 'Named constants explain intent without needing a comment.' },
      },
      {
        title: { fa: 'چندین لایه `if` تودرتو به‌جای برگشت زودهنگام', en: 'Deeply nested `if` pyramids' },
        bad: `function check(u) {\n  if (u) {\n    if (u.active) {\n      return true;\n    }\n  }\n  return false;\n}`,
        good: `function check(u) {\n  if (!u || !u.active) return false;\n  return true;\n}\nconsole.log(check({ active: true }));`,
        why: { fa: 'برگشت زودهنگام عمق تورفتگی رو کم می‌کنه و خوندن تابع رو چند برابر آسون‌تر می‌کنه.', en: 'Early returns flatten indentation and make conditions quick to scan.' },
      },
    ],
    walkthrough: [
      { line: 2, note: { fa: 'اگه `form` اصلاً وجود نداشته باشه (`null`/`undefined`)، همون اول `false` برمی‌گرده.', en: 'Guards against missing `form` before accessing its properties.' } },
      { line: 3, note: { fa: 'اگه ایمیل خالی باشه، ادامهٔ کد لازم نیست.', en: 'Returns early when `email` is empty.' } },
      { line: 4, note: { fa: 'اگه قوانین تایید نشده باشن، بازم زود برمی‌گرده.', en: 'Returns early when terms are not accepted.' } },
      { line: 5, note: { fa: 'فقط وقتی همهٔ شرط‌ها برقرار باشن، به خط آخر (`return true`) می‌رسیم.', en: 'Reaches `return true` only when every check passes.' } },
    ],
    starterCode: `function canSubmit(form) {\n  // Refactor with clean early returns: false if !form, false if !form.email, false if !form.accepted\n  return true;\n}\nconsole.log(canSubmit({ email: "a@b.co", accepted: false }));`,
    solutionCode: `function canSubmit(form) {\n  if (!form) return false;\n  if (!form.email) return false;\n  if (!form.accepted) return false;\n  return true;\n}\nconsole.log(canSubmit({ email: "a@b.co", accepted: false }));`,
    breakItCode: `const MAX_ITEMS = 5;\nconst items = [1, 2, 3];\nconst hasSpace = items.length < MAX_ITEMS;\nconsole.log(hasSpace);`,
    breakItPrompt: { fa: 'ببین چطور اسم‌گذاری خوب نیاز به نوشتن کامنت اضافی رو کم می‌کنه.', en: 'Readable names often eliminate redundant comments.' },
    testCode: `expect(canSubmit(null)).toBe(false);\nexpect(canSubmit({ email: "", accepted: true })).toBe(false);\nexpect(canSubmit({ email: "a@b.co", accepted: false })).toBe(false);\nexpect(canSubmit({ email: "a@b.co", accepted: true })).toBe(true);`,
    hint: { fa: 'سه تا شرط guard clause بنویس که اگه نبودن `false` برگردونن.', en: 'Check `!form`, `!form.email`, and `!form.accepted` early.' },
    quiz: {
      id: 'q-8-9sg-1',
      question: { fa: 'قرارداد رایج نام‌گذاری برای کلاس‌ها چیه؟', en: 'Which naming style is standard for classes?' },
      options: [{ fa: '`PascalCase`', en: '`PascalCase`' }, { fa: '`snake_case`', en: '`snake_case`' }, { fa: '`kebab-case`', en: '`kebab-case`' }],
      correctIndex: 0,
      explanation: { fa: 'کلاس‌ها مثل `UserProfile` با حرف بزرگ شروع می‌شن.', en: 'Classes use `PascalCase` (e.g., `UserProfile`).' },
    },
    quizzes: [
      {
        id: 'q-8-9sg-1',
        question: { fa: 'قرارداد رایج نام‌گذاری برای کلاس‌ها چیه؟', en: 'Which naming style is standard for classes?' },
        options: [{ fa: '`PascalCase`', en: '`PascalCase`' }, { fa: '`snake_case`', en: '`snake_case`' }, { fa: '`kebab-case`', en: '`kebab-case`' }],
        correctIndex: 0,
        explanation: { fa: 'کلاس‌ها مثل `UserProfile` با حرف بزرگ شروع می‌شن.', en: 'Classes use `PascalCase` (e.g., `UserProfile`).' },
      },
      {
        id: 'q-8-9sg-2',
        question: { fa: 'مزیت اصلی guard clause چیه؟', en: 'What is the main benefit of a guard clause?' },
        options: [{ fa: 'تبدیل عدد به رشته', en: 'Converts numbers to strings' }, { fa: 'کاهش `if/else`های تودرتو و افزایش خوانایی', en: 'Reduces deep nesting and improves readability' }, { fa: 'ساخت آرایهٔ جدید', en: 'Creates a new array' }],
        correctIndex: 1,
        explanation: { fa: 'برگشت زودهنگام مسیر اصلی منطق رو صاف و شفاف نگه می‌داره.', en: 'Early returns keep the happy path unindented and clear.' },
      },
    ],
    mdnPath: '/docs/MDN/Writing_guidelines/Code_style_guides/JavaScript',
  },
  {
    id: 'l-8-11mk',
    chapterId: 'ch-8',
    order: 49,
    minutes: 5,
    title: { fa: 'دام‌های رایج جاوااسکریپت', en: 'Common JavaScript mistakes' },
    shortTitle: { fa: 'دام‌های رایج', en: 'Common pitfalls' },
    objective: {
      fa: 'پنج باگ معروف (شامل `==`، `=` داخل `if`، تغییر دادهٔ اصلی و نشت global) رو قبل از نوشتن بشناسی.',
      en: 'Spot and prevent the most common beginner bugs before they hit production.',
    },
    explanation: [
      {
        fa: 'بیشتر باگ‌های روزمرهٔ جاوااسکریپت تکراری‌ان و تقریباً همهٔ برنامه‌نویس‌ها یه بار توشون می‌افتن. شناختن این دام‌ها باعث می‌شه قبل از اینکه کد رو اجرا کنی، چشم‌ت سریع پیداشون کنه.',
        en: 'Most everyday JavaScript bugs come from a small handful of repeat traps. Knowing them upfront helps you spot bugs before even hitting Run.',
      },
      {
        fa: 'اولین دام: عملگر `+` دو کار می‌کنه — هم عدد جمع می‌زنه هم متن می‌چسبونه! اگه یکی از دو طرف رشته باشه، کل عبارت متن می‌شه: `"10" + 5` می‌شه `"105"` نه `15`. همیشه ورودی کاربر رو اول با `Number(...)` تبدیل کن.',
        en: 'Trap one: `+` both adds numbers and joins strings. If either side is a string, `"10" + 5` becomes `"105"`. Always convert user input with `Number(...)` before doing math.',
      },
      {
        fa: 'دومین دام: یه باگ قدیمی خودِ زبان! خروجی `typeof null` برابر `"object"` هست. همچنین `typeof []` هم برابر `"object"` هست. پس اگه فقط چک کنی `typeof val === "object"`، هم `null` و هم آرایه قبول می‌شن! برای تشخیص یه آبجکت ساده بنویس: `val !== null && typeof val === "object" && !Array.isArray(val)`.',
        en: 'Trap two: a famous legacy quirk—`typeof null` returns `"object"`, and so does `typeof []`. To match only plain objects, guard with `val !== null && typeof val === "object" && !Array.isArray(val)`.',
      },
      {
        fa: 'سومین دام: نوشتن `=` به‌جای `===` توی `if`، یا دستکاری آرایهٔ ورودی با `sort()` بدون کپی گرفتن (`[...arr].sort(...)`). همیشه موقع تست، مقدارهای مرزی مثل `""`، `0`، `[]` و `null` رو هم امتحان کن.',
        en: 'Trap three: writing `=` instead of `===` inside an `if`, or mutating shared arrays with `sort()`. Whenever you test a function, include edge values like `""`, `0`, `[]`, and `null`.',
      },
    ],
    keyTakeaways: [
      { fa: 'همیشه از `===` و `!==` استفاده کن.', en: 'Always prefer strict equality `===` and `!==`.' },
      { fa: 'قبل از `sort()` یا `reverse()` روی آرایهٔ ورودی کپی بگیر.', en: 'Copy input arrays (`[...arr]`) before sorting or reversing.' },
    ],
    syntax: `// Safe habits:\nconst n = Number("5") + 1; // 6\nconst ok = status === "done";`,
    miniExamples: [
      {
        title: { fa: 'جلوگیری از چسبیدن رشته و عدد', en: 'Avoiding string + number bugs' },
        code: `console.log("10" + 5, Number("10") + 5);`,
        expectedOutput: '105 15',
      },
      {
        title: { fa: 'بررسی `null` و `typeof`', en: '`typeof null` quirk' },
        code: `const x = null;\nconsole.log(typeof x, x === null);`,
        expectedOutput: 'object true',
      },
    ],
    gotchas: [
      {
        title: { fa: 'چک کردن آبجکت فقط با `typeof x === "object"`', en: 'Assuming `typeof x === "object"` rules out `null`' },
        bad: `const val = null;\nconsole.log(typeof val === "object");`,
        good: `const val = null;\nconsole.log(val !== null && typeof val === "object");`,
        why: { fa: '`typeof null` یه باگ قدیمی زبانه که `"object"` برمی‌گردونه!', en: '`typeof null` historically returns `"object"`, so guard with `val !== null`.' },
      },
      {
        title: { fa: 'استفاده از `==` به‌جای `===`', en: 'Using loose equality `==` instead of `===`' },
        bad: `console.log(0 == "", [] == false);`,
        good: `console.log(0 === "", [] === false);`,
        why: { fa: '`==` قبل از مقایسه نوع‌ها رو یواشکی تبدیل می‌کنه و نتیجه‌های عجیب و غافلگیرکننده می‌ده.', en: '`==` coerces mismatched types in surprising ways; `===` checks type and value.' },
      },
    ],
    walkthrough: [
      { line: 2, note: { fa: 'سه شرط کنار هم چک می‌شن: `null` نباشه، `typeof`ش `"object"` باشه و آرایه هم نباشه.', en: 'Combines three checks to exclude `null`, primitives, and arrays.' } },
      { line: 4, note: { fa: 'تست روی `null`، `[]` و `{}` خروجی `false false true` چاپ می‌کنه.', en: 'Confirms `null` and `[]` return `false` while `{}` returns `true`.' } },
    ],
    starterCode: `function isPlainObject(val) {\n  // Return true only for non-null, non-array objects\n  return typeof val === "object";\n}\nconsole.log(isPlainObject(null), isPlainObject([]), isPlainObject({}));`,
    solutionCode: `function isPlainObject(val) {\n  return val !== null && typeof val === "object" && !Array.isArray(val);\n}\nconsole.log(isPlainObject(null), isPlainObject([]), isPlainObject({}));`,
    breakItCode: `console.log(Boolean("false"), Boolean(0), Boolean([]));`,
    breakItPrompt: { fa: 'ببین چرا `"false"` و `[]` توی شرط `true` حساب می‌شن!', en: 'Notice non-empty string `"false"` and empty array `[]` are both truthy.' },
    testCode: `expect(isPlainObject({})).toBe(true);\nexpect(isPlainObject(null)).toBe(false);\nexpect(isPlainObject([])).toBe(false);\nexpect(isPlainObject("hi")).toBe(false);`,
    hint: { fa: 'هر سه شرط `val !== null && typeof val === "object" && !Array.isArray(val)` رو چک کن.', en: 'Check `val !== null`, `typeof val === "object"`, and `!Array.isArray(val)`.' },
    quiz: {
      id: 'q-8-11mk-1',
      question: { fa: 'مقدار `typeof null` توی جاوااسکریپت چیه؟', en: 'What does `typeof null` return?' },
      options: [{ fa: '`"null"`', en: '`"null"`' }, { fa: '`"undefined"`', en: '`"undefined"`' }, { fa: '`"object"`', en: '`"object"`' }],
      correctIndex: 2,
      explanation: { fa: 'برای تشخیص `null` همیشه از `val === null` استفاده کن.', en: 'Always check `null` directly with `=== null`.' },
    },
    quizzes: [
      {
        id: 'q-8-11mk-1',
        question: { fa: 'مقدار `typeof null` توی جاوااسکریپت چیه؟', en: 'What does `typeof null` return?' },
        options: [{ fa: '`"null"`', en: '`"null"`' }, { fa: '`"undefined"`', en: '`"undefined"`' }, { fa: '`"object"`', en: '`"object"`' }],
        correctIndex: 2,
        explanation: { fa: 'برای تشخیص `null` همیشه از `val === null` استفاده کن.', en: 'Always check `null` directly with `=== null`.' },
      },
      {
        id: 'q-8-11mk-2',
        question: { fa: 'خروجی `"5" + 2` چیه؟', en: 'What is `"5" + 2`?' },
        options: [{ fa: '`"52"`', en: '`"52"`' }, { fa: '`7`', en: '`7`' }, { fa: '`NaN`', en: '`NaN`' }],
        correctIndex: 0,
        explanation: { fa: 'وقتی یکی از عملوندها رشته باشه، `+` کار اتصال متن انجام می‌ده.', en: '`+` coerces the number to a string and concatenates.' },
      },
    ],
    mdnPath: '/docs/Web/JavaScript/Reference/Operators/typeof',
  },
  {
    id: 'l-8-12pf',
    chapterId: 'ch-8',
    order: 50,
    minutes: 5,
    title: { fa: 'کارایی و انتخاب ساختار داده', en: 'Performance essentials' },
    shortTitle: { fa: 'کارایی کد', en: 'Performance' },
    objective: {
      fa: 'با استفاده از `Set`/`Map` و کاهش کار تکراری، کدهای سریع‌تر و سبک‌تر بنویسی.',
      en: 'Avoid hidden O(n²) loops by choosing `Set`/`Map` and caching repeated lookups.',
    },
    explanation: [
      {
        fa: 'تصور کن یه لیست ۱۰٬۰۰۰ اسمی داری و می‌خوای ببینی کدوم‌ها توی لیست سیاه ۱۰٬۰۰۰ تایی هستن. اگه برای هر اسم از ابتدا تا انتهای لیست سیاه رو یکی‌یکی بگردی (`b.includes(x)` داخل حلقه)، ۱۰۰ میلیون مقایسه انجام می‌دی و برنامه می‌ایسته!',
        en: 'Picture checking 10,000 usernames against a 10,000-entry blocklist. Calling `b.includes(x)` inside a loop scans the entire blocklist for every user—100 million comparisons!',
      },
      {
        fa: 'بزرگ‌ترین قاتل سرعت توی کدهای واقعی ریزه‌کاری‌های ظاهری نیست؛ **انتخاب ساختار دادهٔ اشتباهه**. فقط با تبدیل لیست سیاه به یه **`Set`** (`const banned = new Set(b)`) و پرسیدن `banned.has(x)`، به‌جای گشتن کل لیست، تقریباً توی یه قدم جواب رو می‌گیری.',
        en: 'The biggest speed wins come from **picking the right data structure**, not micro-syntax tricks. Putting the blocklist in a **`Set`** lets `banned.has(x)` check membership in roughly constant time instead of scanning every item.',
      },
      {
        fa: 'یه مفهوم کاربردی دیگه: اگه یه محاسبهٔ سنگین رو بارها برای همون ورودی تکراری انجام می‌دی، نتیجه‌شو توی یه `Map` ذخیره کن تا دفعهٔ بعد فوری برش گردونی. به این تکنیک **کش کردن یا memoization** می‌گن.',
        en: 'Another useful pattern is caching expensive results inside a `Map` keyed by input so repeated calls return instantly—a technique called **memoization**.',
      },
      {
        fa: 'قانون طلایی بهینه‌سازی: اول کد تمیز و درست بنویس و بعد با **`performance.now()`** واقعاً اندازه بگیر کجا کنده. بهینه‌سازی حدسی فقط کد رو بی‌دلیل پیچیده می‌کنه.',
        en: 'Golden rule: write clear, correct code first, then measure with **`performance.now()`** before optimizing. Guessing bottlenecks only adds needless complexity.',
      },
    ],
    keyTakeaways: [
      { fa: 'اول کد تمیز و درست بنویس؛ بعد با `performance.now()` اندازه بگیر.', en: 'Measure with `performance.now()` before optimizing.' },
      { fa: 'کارهای ثابت (مثل ساخت `Set` یا `Intl.NumberFormat`) رو بیرون حلقه انجام بده.', en: 'Hoist invariant work (like building a `Set` or formatter) outside hot loops.' },
    ],
    syntax: `const allowed = new Set(allowedIds);\nconst matched = items.filter((i) => allowed.has(i.id));`,
    miniExamples: [
      {
        title: { fa: 'جستجوی سریع با `Set`', en: 'Fast lookup with `Set`' },
        code: `const banned = new Set(["spam", "bot"]);\nconst users = ["ali", "spam", "sara", "bot"];\nconsole.log(users.filter((u) => !banned.has(u)));`,
        expectedOutput: '[ "ali", "sara" ]',
      },
      {
        title: { fa: 'اندازه‌گیری زمان با `performance.now()`', en: 'Timing with `performance.now()`' },
        code: `const t0 = performance.now();\nlet sum = 0;\nfor (let i = 0; i < 10000; i++) sum += i;\nconst elapsed = performance.now() - t0;\nconsole.log(sum, elapsed >= 0);`,
        expectedOutput: '49995000 true',
      },
    ],
    gotchas: [
      {
        title: { fa: 'استفاده از `includes` روی آرایه داخل حلقهٔ بزرگ', en: 'Nested linear lookup with `includes`' },
        bad: `const common = (a, b) => a.filter((x) => b.includes(x));`,
        good: `const common = (a, b) => { const s = new Set(b); return a.filter((x) => s.has(x)); };\nconsole.log(common([1, 2, 3], [2, 3, 4]));`,
        why: { fa: 'با `Set` جستجوی هر عضو توی زمان ثابت O(1) انجام می‌شه.', en: '`Set.has` avoids rescanning `b` for every item in `a`.' },
      },
      {
        title: { fa: 'ساختن `new Set(b)` داخل خودِ حلقهٔ `filter`', en: 'Rebuilding the `Set` on every iteration' },
        bad: `const common = (a, b) => a.filter((x) => new Set(b).has(x));`,
        good: `const common = (a, b) => {\n  const setB = new Set(b);\n  return a.filter((x) => setB.has(x));\n};\nconsole.log(common([1, 2], [2, 3]));`,
        why: { fa: 'اگه `new Set(b)` رو داخل `filter` بذاری، برای هر آیتم دوباره از صفر ساخته می‌شه و سرعت رو نابود می‌کنه.', en: 'Constructing `new Set(b)` inside `.filter()` throws away the entire speedup.' },
      },
    ],
    walkthrough: [
      { line: 2, note: { fa: 'آرایهٔ `b` فقط یه بار بیرون حلقه تبدیل به `Set` می‌شه.', en: 'Converts `b` into a `Set` once before iterating.' } },
      { line: 3, note: { fa: 'برای هر عضو `a`، با `setB.has(item)` فوری چک می‌شه توی `b` هست یا نه.', en: '`setB.has(item)` checks membership in constant average time.' } },
    ],
    starterCode: `function intersect(a, b) {\n  // Use a Set for fast O(n) intersection (keep order from a)\n  return [];\n}\nconsole.log(intersect([1, 2, 3, 4], [2, 4, 6]));`,
    solutionCode: `function intersect(a, b) {\n  const setB = new Set(b);\n  return a.filter((item) => setB.has(item));\n}\nconsole.log(intersect([1, 2, 3, 4], [2, 4, 6]));`,
    breakItCode: `const cache = new Map();\nfunction double(n) {\n  if (cache.has(n)) return cache.get(n);\n  const res = n * 2;\n  cache.set(n, res);\n  return res;\n}\nconsole.log(double(5), double(5), cache.size);`,
    breakItPrompt: { fa: 'این الگوی ساده اسمش **memoization** هست: کش کردن خروجی برای ورودی‌های تکراری.', en: 'This pattern is memoization—caching computed results by input key.' },
    testCode: `expect(intersect([1, 2, 3, 4], [2, 4, 6])).toEqual([2, 4]);\nexpect(intersect(["x", "y"], ["z"])).toEqual([]);`,
    hint: { fa: 'از `const setB = new Set(b); return a.filter((item) => setB.has(item));` استفاده کن.', en: 'Store `b` in a `Set` and filter `a` with `setB.has(item)`.' },
    quiz: {
      id: 'q-8-12pf-1',
      question: { fa: 'برای بررسی وجود مقدار بین ۵۰٬۰۰۰ عضو داخل یه حلقه، کدوم سریع‌تره؟', en: 'Which is faster for repeated membership checks across 50,000 items?' },
      options: [{ fa: '`Array.prototype.includes()`', en: '`Array.prototype.includes()`' }, { fa: '`Set.prototype.has()`', en: '`Set.prototype.has()`' }, { fa: 'هر دو دقیقاً برابرن', en: 'Both are identical' }],
      correctIndex: 1,
      explanation: { fa: '`Set.has` توی زمان تقریباً ثابت O(1) جستجو می‌کنه.', en: '`Set.has` runs in O(1) average time vs O(n) for `Array.includes`.' },
    },
    quizzes: [
      {
        id: 'q-8-12pf-1',
        question: { fa: 'برای بررسی وجود مقدار بین ۵۰٬۰۰۰ عضو داخل یه حلقه، کدوم سریع‌تره؟', en: 'Which is faster for repeated membership checks across 50,000 items?' },
        options: [{ fa: '`Array.prototype.includes()`', en: '`Array.prototype.includes()`' }, { fa: '`Set.prototype.has()`', en: '`Set.prototype.has()`' }, { fa: 'هر دو دقیقاً برابرن', en: 'Both are identical' }],
        correctIndex: 1,
        explanation: { fa: '`Set.has` توی زمان تقریباً ثابت O(1) جستجو می‌کنه.', en: '`Set.has` runs in O(1) average time vs O(n) for `Array.includes`.' },
      },
      {
        id: 'q-8-12pf-2',
        question: { fa: 'بهترین کار قبل از بهینه‌سازی سرعت یه تکه کد چیه؟', en: 'What should you do before optimizing a piece of code?' },
        options: [{ fa: 'پاک کردن همهٔ اسم‌های متغیر', en: 'Shorten all variable names' }, { fa: 'حذف `try/catch`ها', en: 'Remove all error handling' }, { fa: 'اندازه‌گیری دقیق زمان اجرا', en: 'Measure where time is actually spent' }],
        correctIndex: 2,
        explanation: { fa: 'اول گلوگاه واقعی رو پیدا کن تا بی‌دلیل کد رو پیچیده نکنی.', en: 'Measure first so you optimize the real bottleneck.' },
      },
    ],
    mdnPath: '/docs/Web/API/Performance/now',
  },
];
