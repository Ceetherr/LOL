import type { Chapter, Lesson } from '../../types';

export const CH06_META: Chapter = {
  id: 'ch-6',
  number: '06',
  title: { fa: 'آرایه‌ها و مجموعه‌ها', en: 'Collections' },
  description: {
    fa: 'آرایه‌ها و متدهاشون، `map`/`filter`/`reduce`، destructuring، `spread`، `Set`، `Map` و iterables.',
    en: 'Work with arrays, `map`/`filter`/`reduce`, destructuring, spread, `Set`, `Map`, and iterables.',
  },
};

export const CH06_LESSONS: Lesson[] = [
  {
    id: 'l-6-1',
    chapterId: 'ch-6',
    order: 30,
    minutes: 6,
    title: { fa: 'آرایه‌ها و متدهای پایه', en: 'Arrays & core methods' },
    shortTitle: { fa: 'آرایه‌ها', en: 'Arrays' },
    objective: {
      fa: 'لیست مرتب بسازی و با `push`، `pop`، `at`، `slice` و `includes` مدیریتش کنی.',
      en: 'Create ordered lists and read or edit them safely with core array methods.',
    },
    explanation: [
      {
        fa: 'تصور کن یه صف خرید یا فهرست پخش آهنگ داری که ترتیب توش مهمه. اگه بخوای ۵۰ تا اسم رو توی ۵۰ تا متغیر جدا نگه داری، دیوونه می‌شی! **آرایه (array)** مثل یه قفسهٔ شماره‌داره که همه رو یک‌جا مرتب نگه می‌داره: `["Ali", "Sara", "Reza"]`.',
        en: 'Think of a café queue or a playlist where order matters. Storing fifty names in fifty separate variables would be impossible; an **array** keeps them in one numbered shelf: `["Ali", "Sara", "Reza"]`.',
      },
      {
        fa: 'شمارهٔ خونه‌های آرایه (ایندکس) از `0` شروع می‌شه؛ مثلاً `queue[0]` می‌شه `"Ali"`. برای خوندن آخرین عضو، به‌جای عبارت دراز `queue[queue.length - 1]` می‌تونی تمیز بنویسی `queue.at(-1)`.',
        en: 'Array indices begin at `0`, so `queue[0]` is `"Ali"`. To grab the last item cleanly without `queue[queue.length - 1]`, use `queue.at(-1)`.',
      },
      {
        fa: 'یه فرق حیاتی بین متدهای آرایه هست: بعضیا آرایهٔ اصلی رو **عوض می‌کنن** (**mutate**) مثل `push()`، `pop()`، `splice()` و `sort()`. اما بعضیا مثل `slice()` یه کپی جدید می‌سازن و به آرایهٔ اصلی دست نمی‌زنن.',
        en: 'Always know whether a method **mutates** the original array. `push()`, `pop()`, `splice()`, and `sort()` modify it in place, while `slice()` returns a shallow copy and leaves the source untouched.',
      },
      {
        fa: 'معروف‌ترین تله توی **`sort()`** اینه که پیش‌فرض همه‌چیز رو مثل **حروف الفبا** مرتب می‌کنه! یعنی `[10, 2, 30].sort()` می‌شه `[10, 2, 30]` چون `"10"` قبل از `"2"` میاد. برای مرتب کردن عددها همیشه تابع مقایسه بده: `(a, b) => a - b` (یا برای نزولی `b - a`).',
        en: 'Watch out for **`sort()`**: by default it compares items as strings, so `"10"` comes before `"2"`. For numbers, always pass a comparator like `(a, b) => a - b` (or `b - a` for descending).',
      },
    ],
    keyTakeaways: [
      { fa: 'برای بررسی آرایه از `Array.isArray(x)` استفاده کن، چون `typeof []` می‌شه `"object"`.', en: 'Check arrays with `Array.isArray(x)`—`typeof []` is `"object"`.' },
      { fa: 'برای گرفتن آخرین عنصر از `.at(-1)` استفاده کن.', en: 'Use `.at(-1)` for the last item.' },
      { fa: 'توی `sort()` برای عدد حتماً `(a, b) => a - b` بذار و اگه نمی‌خوای اصلی عوض شه اول کپی بگیر.', en: 'Pass `(a, b) => a - b` for numeric sorts and copy first to avoid mutation.' },
    ],
    syntax: `const items = ["a", "b", "c"];\nitems.push("d");\nconst last = items.at(-1);`,
    miniExamples: [
      {
        title: { fa: 'اضافه، حذف و خوندن آخرین عضو', en: 'Push, slice, and `at(-1)`' },
        code: `const queue = ["Ali", "Sara"];\nqueue.push("Reza");\nconsole.log(queue.length, queue.at(-1), queue.slice(0, 2));`,
        expectedOutput: '3 Reza [ "Ali", "Sara" ]',
      },
      {
        title: { fa: 'مرتب‌سازی درست اعداد', en: 'Sorting numbers properly' },
        code: `const nums = [10, 2, 30, 5];\nnums.sort((a, b) => a - b);\nconsole.log(nums);`,
        expectedOutput: '[ 2, 5, 10, 30 ]',
      },
    ],
    gotchas: [
      {
        title: { fa: 'مرتب‌سازی عدد بدون مقایسهٔ عددی', en: 'Calling `.sort()` on numbers with no comparator' },
        bad: `console.log([10, 2, 30].sort()); // [10, 2, 30]`,
        good: `console.log([10, 2, 30].sort((a, b) => a - b)); // [2, 10, 30]`,
        why: { fa: 'بدون comparator، اعداد مثل متن مقایسه می‌شن و `"10"` قبل از `"2"` میاد!', en: 'Default `sort()` compares strings, placing `"10"` before `"2"`.' },
      },
      {
        title: { fa: 'تغییر تصادفی آرایهٔ اصلی با `sort()`', en: 'Mutating the caller’s array with `.sort()`' },
        bad: `const s = [3, 1, 2];\nconst desc = s.sort((a, b) => b - a); // mutates s too!`,
        good: `const s = [3, 1, 2];\nconst desc = [...s].sort((a, b) => b - a); // s stays [3, 1, 2]`,
        why: { fa: 'متد `sort()` روی همون آرایهٔ اصلی کار می‌کنه؛ اول با `[...s]` کپی بگیر.', en: '`sort()` mutates in place; copy with `[...s]` first.' },
      },
    ],
    walkthrough: [
      { line: 2, note: { fa: 'با `[...scores]` اول یه کپی تازه از آرایه می‌سازیم تا اصلی تغییر نکنه.', en: 'Clone `scores` with spread so the original array stays untouched.' } },
      { line: 2, note: { fa: 'مقایسهٔ `(a, b) => b - a` عددها رو از بزرگ به کوچیک مرتب می‌کنه.', en: 'Comparator `(a, b) => b - a` sorts descending numerically.' } },
      { line: 4, note: { fa: 'خروجی مرتب‌شده کنار آرایهٔ اصلی چاپ می‌شه تا فرقشون مشخص شه.', en: 'Log both the sorted copy and the untouched original.' } },
    ],
    starterCode: `function sortScoresDesc(scores) {\n  // Return a NEW array sorted highest to lowest (do not mutate scores)\n  return scores;\n}\nconst s = [45, 92, 70];\nconsole.log(sortScoresDesc(s), s);`,
    solutionCode: `function sortScoresDesc(scores) {\n  return [...scores].sort((a, b) => b - a);\n}\nconst s = [45, 92, 70];\nconsole.log(sortScoresDesc(s), s);`,
    breakItCode: `const list = [1, 2, 3];\nconsole.log(typeof list, Array.isArray(list));`,
    breakItPrompt: { fa: 'ببین چرا `typeof []` برابر `"object"` می‌شه و چرا `Array.isArray` لازمه.', en: 'Compare `typeof list` with `Array.isArray(list)`.' },
    testCode: `const orig = [45, 92, 70];\nexpect(sortScoresDesc(orig)).toEqual([92, 70, 45]);\nexpect(orig).toEqual([45, 92, 70]);`,
    hint: { fa: 'اول با `[...scores]` کپی بگیر، بعد `.sort((a, b) => b - a)` صدا بزن.', en: 'Copy first with `[...scores]`, then `.sort((a, b) => b - a)`.' },
    quiz: {
      id: 'q-6-1-1',
      question: { fa: 'کدوم متد آرایهٔ اصلی رو تغییر نمی‌ده؟', en: 'Which method does NOT mutate the original array?' },
      options: [{ fa: '`push()`', en: '`push()`' }, { fa: '`slice()`', en: '`slice()`' }, { fa: '`splice()`', en: '`splice()`' }],
      correctIndex: 1,
      explanation: { fa: '`slice()` همیشه یه کپی سطحی جدید برمی‌گردونه.', en: '`slice()` returns a new shallow copy.' },
    },
    quizzes: [
      {
        id: 'q-6-1-1',
        question: { fa: 'کدوم متد آرایهٔ اصلی رو تغییر نمی‌ده؟', en: 'Which method does NOT mutate the original array?' },
        options: [{ fa: '`push()`', en: '`push()`' }, { fa: '`slice()`', en: '`slice()`' }, { fa: '`splice()`', en: '`splice()`' }],
        correctIndex: 1,
        explanation: { fa: '`slice()` همیشه یه کپی سطحی جدید برمی‌گردونه.', en: '`slice()` returns a new shallow copy.' },
      },
      {
        id: 'q-6-1-2',
        question: { fa: 'مقدار `[10, 2, 1].sort()` چیه؟', en: 'What does `[10, 2, 1].sort()` return?' },
        options: [{ fa: '`[1, 2, 10]`', en: '`[1, 2, 10]`' }, { fa: '`[10, 2, 1]`', en: '`[10, 2, 1]`' }, { fa: '`[1, 10, 2]`', en: '`[1, 10, 2]`' }],
        correctIndex: 2,
        explanation: { fa: 'بدون comparator مقایسه بر اساس حروف انجام می‌شه.', en: 'Default sort converts items to strings first.' },
      },
    ],
    mdnPath: '/docs/Web/JavaScript/Reference/Global_Objects/Array',
  },
  {
    id: 'l-6-2',
    chapterId: 'ch-6',
    order: 31,
    minutes: 6,
    title: { fa: 'تبدیل داده‌ها با `map`، `filter` و `reduce`', en: '`map`, `filter` & `reduce`' },
    shortTitle: { fa: 'map / filter / reduce', en: 'map/filter/reduce' },
    objective: {
      fa: 'داده‌ها رو بدون حلقهٔ دستی و بدون تغییر آرایهٔ اصلی تبدیل، فیلتر و جمع‌بندی کنی.',
      en: 'Transform, filter, and summarize arrays cleanly without mutating the source list.',
    },
    explanation: [
      {
        fa: 'وقتی یه لیست سفارش داری، بیشتر وقت‌ها یکی از این سه کار رو می‌خوای: «قیمت هر سفارش رو تبدیل کن»، «فقط پرداخت‌شده‌ها رو نگه دار»، یا «جمع همه‌رو حساب کن». با `for` دستی کلی خط تکراری می‌نویسی، ولی این سه متد همه رو خوانا و کوتاه می‌کنن.',
        en: 'Most list work falls into three patterns: transform every item, keep only matching items, or combine everything into one summary. Three built-in array methods express those ideas cleanly without manual index loops.',
      },
      {
        fa: '**`map`** روی تک‌تک آیتم‌ها یه کالبک اجرا می‌کنه و همیشه یه آرایهٔ جدید با **همون طول** می‌سازه؛ مثلاً `[1, 2, 3].map((n) => n * 10)` می‌شه `[10, 20, 30]`. **`filter`** فقط اونایی رو نگه می‌داره که شرطشون `true` باشه؛ مثلاً `orders.filter((o) => o.paid)`.',
        en: '**`map`** transforms every element and always returns an array of the same length (`[1, 2, 3].map((n) => n * 10)` → `[10, 20, 30]`). **`filter`** keeps only elements whose callback returns truthy.',
      },
      {
        fa: '**`reduce`** کل آرایه رو به یه مقدار واحد جمع می‌کنه (عدد، رشته یا آبجکت). دو تا ورودی می‌گیره: اول کالبک `(acc, item) => ...` که `acc` همون جمع تا این لحظه‌ست، دوم مقدار اولیه (مثلاً `0`). بدون مقدار اولیه روی آرایهٔ خالی خطا می‌ده!',
        en: '**`reduce`** folds the entire array into one value (a number, string, or object). Pass a reducer `(acc, item) => ...` and an initial value like `0` so empty arrays never throw.',
      },
      {
        fa: 'چون هیچ کدوم آرایهٔ اصلی رو عوض نمی‌کنن، می‌تونی مثل یه خط تولید پشت هم زنجیرشون کنی: اول `filter` بزن، بعد `map`، آخرش `reduce`. اگه هم فقط دنبال اولین آیتمِ منطبق هستی، به‌جای `filter(...)[0]` از `find()` استفاده کن.',
        en: 'Because all three leave the original array untouched, they chain like a pipeline: `filter`, then `map`, then `reduce`. And when you only want the first match, prefer `find()` over `filter()[0]`.',
      },
    ],
    keyTakeaways: [
      { fa: '`map` طول رو عوض نمی‌کنه، `filter` انتخاب می‌کنه، `reduce` خلاصه می‌کنه.', en: '`map` transforms, `filter` selects, `reduce` summarizes.' },
      { fa: 'برای `reduce` همیشه مقدار اولیه (مثل `0` یا `{}`) بده.', en: 'Always pass an initial accumulator value to `reduce`.' },
      { fa: 'اگه فقط دنبال اولین عنصر هستی، از `find()` استفاده کن.', en: 'Use `find()` when you only need the first match.' },
    ],
    syntax: `const total = items\n  .filter((x) => x.active)\n  .map((x) => x.price)\n  .reduce((sum, p) => sum + p, 0);`,
    miniExamples: [
      {
        title: { fa: 'زنجیرهٔ `filter` و `map`', en: 'Chaining `filter` and `map`' },
        code: `const nums = [1, 2, 3, 4, 5, 6];\nconst res = nums.filter((n) => n % 2 === 0).map((n) => n * 10);\nconsole.log(res);`,
        expectedOutput: '[ 20, 40, 60 ]',
      },
      {
        title: { fa: 'جمع‌زدن با `reduce`', en: 'Summing with `reduce`' },
        code: `const prices = [12, 18, 20];\nconst total = prices.reduce((acc, p) => acc + p, 0);\nconsole.log(total);`,
        expectedOutput: '50',
      },
    ],
    gotchas: [
      {
        title: { fa: 'فراموش کردن `return` داخل کالبک `reduce`', en: 'Missing `return` inside `reduce`' },
        bad: `const sum = [1, 2, 3].reduce((acc, n) => { acc + n; }, 0);\nconsole.log(sum); // undefined!`,
        good: `const sum = [1, 2, 3].reduce((acc, n) => acc + n, 0);\nconsole.log(sum); // 6`,
        why: { fa: 'بدون `return`، مقدار `acc` توی دور بعدی `undefined` می‌شه!', en: 'Without returning the new accumulator, `acc` turns into `undefined`.' },
      },
      {
        title: { fa: 'فراخوانی `reduce` روی آرایهٔ خالی بدون مقدار اولیه', en: 'Calling `reduce` on `[]` without initial value' },
        bad: `const total = [].reduce((a, b) => a + b); // TypeError!`,
        good: `const total = [].reduce((a, b) => a + b, 0); // 0`,
        why: { fa: 'وقتی آرایه خالیه و مقدار اولیه هم ندادی، جاوااسکریپت نمی‌دونه چی برگردونه و خطا می‌ده.', en: 'An empty array with no initial value throws a `TypeError`.' },
      },
    ],
    walkthrough: [
      { line: 3, note: { fa: 'اول فقط سفارش‌هایی که `o.paid` برابر `true` هستن جدا می‌شن.', en: 'Filter down to orders with `o.paid === true`.' } },
      { line: 4, note: { fa: 'بعد با `reduce` قیمتشون از مقدار اولیهٔ `0` جمع زده می‌شه.', en: 'Sum their `price` fields starting from `0`.' } },
    ],
    starterCode: `function totalPaid(orders) {\n  // Sum price of orders where paid === true\n  return 0;\n}\nconsole.log(totalPaid([{ price: 30, paid: true }, { price: 15, paid: false }, { price: 20, paid: true }]));`,
    solutionCode: `function totalPaid(orders) {\n  return orders\n    .filter((o) => o.paid)\n    .reduce((sum, o) => sum + o.price, 0);\n}\nconsole.log(totalPaid([{ price: 30, paid: true }, { price: 15, paid: false }, { price: 20, paid: true }]));`,
    breakItCode: `const nums = [3, 8, 12, 20];\nconsole.log(nums.find((n) => n > 10), nums.some((n) => n > 15), nums.every((n) => n > 0));`,
    breakItPrompt: { fa: 'ببین تفاوت `find` و `some` و `every` چیه.', en: 'Compare `find`, `some`, and `every` by changing `n > 15` to `n > 50`.' },
    testCode: `expect(totalPaid([{ price: 30, paid: true }, { price: 15, paid: false }, { price: 20, paid: true }])).toBe(50);\nexpect(totalPaid([{ price: 10, paid: false }])).toBe(0);`,
    hint: { fa: 'اول `.filter((o) => o.paid)` و بعد `.reduce((sum, o) => sum + o.price, 0)`.', en: 'Chain `.filter((o) => o.paid).reduce((sum, o) => sum + o.price, 0)`.' },
    quiz: {
      id: 'q-6-2-1',
      question: { fa: 'کدوم متد طول آرایه رو تغییر نمی‌ده؟', en: 'Which method always returns an array of the same length?' },
      options: [{ fa: '`filter()`', en: '`filter()`' }, { fa: '`reduce()`', en: '`reduce()`' }, { fa: '`map()`', en: '`map()`' }],
      correctIndex: 2,
      explanation: { fa: '`map` دقیقاً یه خروجی به ازای هر عنصر ورودی می‌سازه.', en: '`map` produces one transformed item for every input item.' },
    },
    quizzes: [
      {
        id: 'q-6-2-1',
        question: { fa: 'کدوم متد طول آرایه رو تغییر نمی‌ده؟', en: 'Which method always returns an array of the same length?' },
        options: [{ fa: '`filter()`', en: '`filter()`' }, { fa: '`reduce()`', en: '`reduce()`' }, { fa: '`map()`', en: '`map()`' }],
        correctIndex: 2,
        explanation: { fa: '`map` دقیقاً یه خروجی به ازای هر عنصر ورودی می‌سازه.', en: '`map` produces one transformed item for every input item.' },
      },
      {
        id: 'q-6-2-2',
        question: { fa: 'چرا بهتره به `reduce` مقدار اولیه بدی؟', en: 'Why pass an initial value to `reduce`?' },
        options: [{ fa: 'روی آرایهٔ خالی خطا نمی‌ده و نوع خروجی روشنه', en: 'It prevents throwing on empty arrays and sets the return type' }, { fa: 'چون بدونش کلاً سینتکس غلطه', en: 'It is a SyntaxError otherwise' }, { fa: 'آرایه رو مرتب می‌کنه', en: 'It sorts the array' }],
        correctIndex: 0,
        explanation: { fa: '`[].reduce(fn)` بدون مقدار اولیه `TypeError` می‌ده.', en: 'Calling `reduce` on an empty array without an initial value throws.' },
      },
    ],
    mdnPath: '/docs/Web/JavaScript/Reference/Global_Objects/Array/map',
  },
  {
    id: 'l-6-3',
    chapterId: 'ch-6',
    order: 32,
    minutes: 5,
    title: { fa: 'بازکردن مقادیر (Destructuring)', en: 'Destructuring' },
    shortTitle: { fa: 'Destructuring', en: 'Destructuring' },
    objective: {
      fa: 'مقادیر داخل آرایه و آبجکت رو توی یه خط با اسم دلخواه و مقدار پیش‌فرض بیرون بکشی.',
      en: 'Unpack array items and object properties directly into variables with defaults and renaming.',
    },
    explanation: [
      {
        fa: 'مثل باز کردن یه جعبهٔ سفارش و چیدن وسایلش مستقیم روی میز: به‌جای این‌که پنج بار بنویسی `const name = user.name; const city = user.city;`، با **destructuring** همه‌رو توی یه خط بیرون می‌کشی: `const { name, city } = user;`.',
        en: 'Like unpacking a delivery box right onto your counter instead of reaching inside five times, **destructuring** extracts values from objects or arrays in a single line: `const { name, city } = user;`.',
      },
      {
        fa: 'توی **آرایه** ترتیب مهمه (`const [first, second] = arr`)؛ حتی می‌تونی با کامای خالی یه خونه رو رد کنی (`const [head, , third] = list`). توی **آبجکت** ترتیب مهم نیست، اسم کلید مهمه.',
        en: 'Arrays unpack by **position** (`const [first, second] = arr`; skip slots with empty commas). Objects unpack by **property name**, regardless of key order.',
      },
      {
        fa: 'می‌تونی هم‌زمان اسم متغیر رو عوض کنی و مقدار پیش‌فرض هم بذاری: `const { name: userName, role = "learner" } = user;`. این‌جا اگه `role` توی آبجکت نباشه (یا `undefined` باشه)، `"learner"` می‌شینه جاش.',
        en: 'Rename with `key: alias` and attach defaults with `=`: `const { name: userName, role = "learner" } = user;`. Defaults activate when the field is missing or `undefined`.',
      },
      {
        fa: 'این الگو توی پارامتر تابع‌ها فوق‌العاده تمیزه: `function summarize({ name = "Anonymous", city = "Unknown" } = {})`. اون `= {}` آخر باعث می‌شه اگه کسی تابع رو بدون آرگومان صدا زد، باز هم کرش نکنه!',
        en: 'Destructuring shines right inside function parameters: `function summarize({ name = "Anonymous", city = "Unknown" } = {})`. The trailing `= {}` prevents crashing if called with no arguments.',
      },
    ],
    keyTakeaways: [
      { fa: 'توی آبجکت اسم کلید مهمه؛ با `key: newName` می‌تونی تغییر نام بدی.', en: 'Objects match by key; rename with `key: newName`.' },
      { fa: 'توی آرایه ترتیب مهمه و جابه‌جایی دوتا متغیر می‌شه `[a, b] = [b, a]`.', en: 'Arrays match by position; swap variables with `[a, b] = [b, a]`.' },
      { fa: 'قبل از باز کردن یه مقدار شاید `null`، با `?? {}` از خطا جلوگیری کن.', en: 'Guard nullable sources with `?? {}` before destructuring.' },
    ],
    syntax: `const [first, ...rest] = [1, 2, 3];\nconst { name: userName, role = "member" } = user;`,
    miniExamples: [
      {
        title: { fa: 'تغییر نام و مقدار پیش‌فرض', en: 'Renaming & default values' },
        code: `const user = { name: "Nima" };\nconst { name: userName, role = "learner" } = user;\nconsole.log(userName, role);`,
        expectedOutput: 'Nima learner',
      },
      {
        title: { fa: 'جابه‌جایی دوتا متغیر', en: 'Swapping variables' },
        code: `let a = 1, b = 2;\n[a, b] = [b, a];\nconsole.log(a, b);`,
        expectedOutput: '2 1',
      },
    ],
    gotchas: [
      {
        title: { fa: 'باز کردن از `null` یا `undefined`', en: 'Destructuring `null` or `undefined`' },
        bad: `const data = null;\nconst { id } = data; // TypeError`,
        good: `const data = null;\nconst { id = 0 } = data ?? {};\nconsole.log(id);`,
        why: { fa: 'باز کردن از `null` باعث `TypeError` می‌شه؛ با `?? {}` امن می‌شه.', en: 'Guard nullable objects with `?? {}` before destructuring.' },
      },
      {
        title: { fa: 'استفاده از اسم کلید قبلی بعد از تغییر نام', en: 'Referencing old key name after aliasing' },
        bad: `const { name: fullName } = { name: "Ali" };\nconsole.log(name); // ReferenceError`,
        good: `const { name: fullName } = { name: "Ali" };\nconsole.log(fullName); // "Ali"`,
        why: { fa: 'بعد از `name: fullName` فقط متغیر `fullName` ساخته می‌شه، نه `name`.', en: 'Aliasing binds only the name after the colon (`fullName`).' },
      },
    ],
    walkthrough: [
      { line: 1, note: { fa: '`name` و `city` با مقدار پیش‌فرض مستقیم از ورودی باز می‌شن؛ `= {}` برای نبود ورودی امنش می‌کنه.', en: 'Destructure `name` and `city` with defaults right in the signature.' } },
      { line: 2, note: { fa: 'با template literal رشتهٔ `"Mina (Unknown)"` برمی‌گرده.', en: 'Return the formatted summary string.' } },
    ],
    starterCode: `function summarize(user) {\n  // Destructure name (default "Anonymous") and city (default "Unknown")\n  return "";\n}\nconsole.log(summarize({ name: "Mina" }));`,
    solutionCode: 'function summarize({ name = "Anonymous", city = "Unknown" } = {}) {\n  return `${name} (${city})`;\n}\nconsole.log(summarize({ name: "Mina" }));',
    breakItCode: `const [head, , third] = [10, 20, 30];\nconsole.log(head, third);`,
    breakItPrompt: { fa: 'ببین چطور با کامای خالی عنصر دوم رو رد کردیم.', en: 'Notice the skipped slot between commas that jumps over `20`.' },
    testCode: `expect(summarize({ name: "Mina", city: "Shiraz" })).toBe("Mina (Shiraz)");\nexpect(summarize({ name: "Mina" })).toBe("Mina (Unknown)");\nexpect(summarize({})).toBe("Anonymous (Unknown)");`,
    hint: { fa: 'پارامتر رو به شکل `{ name = "Anonymous", city = "Unknown" } = {}` بنویس.', en: 'Destructure `{ name = "Anonymous", city = "Unknown" } = {}` in the parameter.' },
    quiz: {
      id: 'q-6-3-1',
      question: { fa: 'توی `const { a: x } = { a: 7 }`، مقدار `x` چیه؟', en: 'In `const { a: x } = { a: 7 }`, what is `x`?' },
      options: [{ fa: '`undefined`', en: '`undefined`' }, { fa: '`7` (و متغیر `a` تعریف نمی‌شه)', en: '`7` (and `a` is not declared)' }, { fa: '`{ a: 7 }`', en: '`{ a: 7 }`' }],
      correctIndex: 1,
      explanation: { fa: 'علامت `:` بعد از نام کلید، اسم جدید متغیر رو مشخص می‌کنه.', en: 'The identifier after `:` becomes the local variable name.' },
    },
    quizzes: [
      {
        id: 'q-6-3-1',
        question: { fa: 'توی `const { a: x } = { a: 7 }`، مقدار `x` چیه؟', en: 'In `const { a: x } = { a: 7 }`, what is `x`?' },
        options: [{ fa: '`undefined`', en: '`undefined`' }, { fa: '`7` (و متغیر `a` تعریف نمی‌شه)', en: '`7` (and `a` is not declared)' }, { fa: '`{ a: 7 }`', en: '`{ a: 7 }`' }],
        correctIndex: 1,
        explanation: { fa: 'علامت `:` بعد از نام کلید، اسم جدید متغیر رو مشخص می‌کنه.', en: 'The identifier after `:` becomes the local variable name.' },
      },
      {
        id: 'q-6-3-2',
        question: { fa: 'توی آرایه، destructuring بر چه اساسی انجام می‌شه؟', en: 'How does array destructuring match values?' },
        options: [{ fa: 'بر اساس اسم متغیر', en: 'By variable name' }, { fa: 'به‌صورت تصادفی', en: 'Randomly' }, { fa: 'بر اساس ترتیب (موقعیت)', en: 'By position' }],
        correctIndex: 2,
        explanation: { fa: 'توی آرایه جایگاه عنصر تعیین می‌کنه که به کدوم متغیر می‌رسه.', en: 'Position determines which item lands in which variable.' },
      },
    ],
    mdnPath: '/docs/Web/JavaScript/Reference/Operators/Destructuring_assignment',
  },
  {
    id: 'l-6-4',
    chapterId: 'ch-6',
    order: 33,
    minutes: 5,
    title: { fa: 'گسترش و جمع‌کردن (`...spread` و `...rest`)', en: 'Spread & rest (`...`)' },
    shortTitle: { fa: 'Spread و Rest', en: 'Spread & rest' },
    objective: {
      fa: 'با `...` آرایه‌ها و آبجکت‌ها رو کپی و ترکیب کنی بدون این‌که دادهٔ اصلی خراب شه.',
      en: 'Copy, merge, and collect array items or object properties cleanly with `...`.',
    },
    explanation: [
      {
        fa: 'وقتی می‌خوای تنظیمات پیش‌فرض برنامه رو با تنظیمات دلخواه کاربر ترکیب کنی، نباید آبجکت پیش‌فرض اصلی رو تغییر بدی. عملگر سه‌نقطه **`...`** این کار رو خیلی شیک و بدون تغییر دادهٔ اصلی انجام می‌ده.',
        en: 'When merging default app settings with a user’s overrides, you never want to mutate the defaults. Three dots (**`...`**) let you copy and merge cleanly without touching source objects.',
      },
      {
        fa: 'این سه‌نقطه دوتا نقش داره. وقتی سمت راستِ `=` یا داخل آرگومان تابع می‌شینه اسمش **spread** (گسترش) هست و محتوا رو می‌ریزه بیرون: `{ ...defaults, ...custom }` یا `[...a, ...b]`. کلیدی که دیرتر بیاد، روی کلید قبلی می‌شینه.',
        en: 'Those dots play two roles. On the right side of `=` or inside calls, **spread** unpacks contents (`{ ...defaults, ...custom }`, `[...a, ...b]`), with later keys overriding earlier ones.',
      },
      {
        fa: 'وقتی سه‌نقطه توی پارامتر تابع یا سمت چپ destructuring می‌شینه اسمش **rest** (باقی‌مونده) هست و بقیهٔ آیتم‌ها رو توی یه آرایه جمع می‌کنه؛ مثل `const [first, ...others] = [10, 20, 30];`. پارامتر rest همیشه باید آخرین پارامتر باشه.',
        en: 'Inside function parameters or on the left side of destructuring, **rest** collects remaining items into a new array (`const [first, ...others] = [10, 20, 30]`). A rest element must always come last.',
      },
      {
        fa: 'فقط یه نکته رو هیچ‌وقت فراموش نکن: `...` فقط **کپی سطحی (shallow copy)** می‌سازه؛ یعنی فقط لایهٔ اول کپی می‌شه و اگه آبجکت تودرتو داشته باشی، هنوز به همون شیء قبلی **ارجاع (reference)** داره. برای کپی عمیق از `structuredClone()` استفاده کن.',
        en: 'Never forget that `...` creates a **shallow copy**—only the top level is duplicated, while nested objects still share a **reference** (pointer) to the same memory. Use `structuredClone()` for a deep clone.',
      },
    ],
    keyTakeaways: [
      { fa: 'توی ترکیب `{ ...a, ...b }`، کلیدهای `b` روی `a` می‌نشینن.', en: 'Later properties overwrite earlier ones in `{ ...a, ...b }`.' },
      { fa: 'پارامتر rest همیشه باید آخرین پارامتر باشه.', en: 'A rest parameter must always come last.' },
      { fa: '`...` فقط کپی سطحی می‌گیره؛ برای کپی عمیق `structuredClone()` بزن.', en: 'Spread is shallow; reach for `structuredClone()` for deep clones.' },
    ],
    syntax: `const merged = { ...defaults, ...overrides };\nconst combined = [...a, ...b];`,
    miniExamples: [
      {
        title: { fa: 'ترکیب دو آبجکت بدون تغییر اصلی', en: 'Merging objects immutably' },
        code: `const defaults = { theme: "dark", font: 14 };\nconst prefs = { ...defaults, font: 16 };\nconsole.log(defaults.font, prefs.font, prefs.theme);`,
        expectedOutput: '14 16 dark',
      },
      {
        title: { fa: 'جدا کردن سر و بقیهٔ آرایه', en: 'Head & rest pattern' },
        code: `const [first, ...others] = [10, 20, 30, 40];\nconsole.log(first, others);`,
        expectedOutput: '10 [ 20, 30, 40 ]',
      },
    ],
    gotchas: [
      {
        title: { fa: 'تصور کردن کپی عمیق از spread', en: 'Assuming spread deep-clones nested objects' },
        bad: `const a = { nested: { count: 1 } };\nconst b = { ...a };\nb.nested.count = 9;\nconsole.log(a.nested.count); // 9!`,
        good: `const a = { nested: { count: 1 } };\nconst b = structuredClone(a);\nb.nested.count = 9;\nconsole.log(a.nested.count); // 1`,
        why: { fa: 'spread فقط سطح اول رو کپی می‌کنه؛ برای کپی عمیق از `structuredClone()` استفاده کن.', en: 'Spread copies only one level; use `structuredClone()` for deep copies.' },
      },
      {
        title: { fa: 'گذاشتن پارامتر دیگه بعد از `...rest`', en: 'Placing a parameter after `...rest`' },
        bad: `function f(...args, last) { return last; } // SyntaxError`,
        good: `function f(first, ...rest) { return rest; }`,
        why: { fa: 'پارامتر rest همه‌چیز باقی‌مونده رو می‌بلعه، پس باید حتماً آخر لیست بیاد.', en: 'A rest parameter collects everything left and must be final.' },
      },
    ],
    walkthrough: [
      { line: 2, note: { fa: 'اول کلیدهای `base` و بعد `custom` توی یه آبجکت جدید ریخته می‌شن تا `custom` برنده شه.', en: 'Spread `base` then `custom` into a new object so `custom` overrides.' } },
      { line: 4, note: { fa: 'آبجکت جدید `{ a: 1, b: 9, c: 3 }` برمی‌گرده و `base` دست‌نخورده می‌مونه.', en: 'Prints `{ a: 1, b: 9, c: 3 }` while leaving `base` intact.' } },
    ],
    starterCode: `function mergeConfig(base, custom) {\n  // Return a new object merging base and custom (custom wins)\n  return base;\n}\nconsole.log(mergeConfig({ a: 1, b: 2 }, { b: 9, c: 3 }));`,
    solutionCode: `function mergeConfig(base, custom) {\n  return { ...base, ...custom };\n}\nconsole.log(mergeConfig({ a: 1, b: 2 }, { b: 9, c: 3 }));`,
    breakItCode: `const a = [1, 2];\nconst b = [...a, 3];\na.push(99);\nconsole.log(a, b);`,
    breakItPrompt: { fa: 'ببین تغییر `a` هیچ اثری روی `b` نمی‌ذاره.', en: 'Verify `b` stays `[1, 2, 3]` after mutating `a`.' },
    testCode: `const base = { a: 1, b: 2 };\nconst res = mergeConfig(base, { b: 9, c: 3 });\nexpect(res).toEqual({ a: 1, b: 9, c: 3 });\nexpect(base).toEqual({ a: 1, b: 2 });`,
    hint: { fa: 'از `return { ...base, ...custom };` استفاده کن.', en: 'Return `{ ...base, ...custom }`.' },
    quiz: {
      id: 'q-6-4-1',
      question: { fa: 'خروجی `{ ...{ a: 1, b: 2 }, b: 5 }` چیه؟', en: 'What is `{ ...{ a: 1, b: 2 }, b: 5 }`?' },
      options: [{ fa: '`{ a: 1, b: 2 }`', en: '`{ a: 1, b: 2 }`' }, { fa: 'خطا می‌ده', en: 'Throws a SyntaxError' }, { fa: '`{ a: 1, b: 5 }`', en: '`{ a: 1, b: 5 }`' }],
      correctIndex: 2,
      explanation: { fa: 'کلید آخری مقدار کلید قبلی رو بازنویسی می‌کنه.', en: 'Later properties overwrite earlier ones.' },
    },
    quizzes: [
      {
        id: 'q-6-4-1',
        question: { fa: 'خروجی `{ ...{ a: 1, b: 2 }, b: 5 }` چیه؟', en: 'What is `{ ...{ a: 1, b: 2 }, b: 5 }`?' },
        options: [{ fa: '`{ a: 1, b: 2 }`', en: '`{ a: 1, b: 2 }`' }, { fa: 'خطا می‌ده', en: 'Throws a SyntaxError' }, { fa: '`{ a: 1, b: 5 }`', en: '`{ a: 1, b: 5 }`' }],
        correctIndex: 2,
        explanation: { fa: 'کلید آخری مقدار کلید قبلی رو بازنویسی می‌کنه.', en: 'Later properties overwrite earlier ones.' },
      },
      {
        id: 'q-6-4-2',
        question: { fa: 'آیا `{ ...obj }` یه کپی عمیق (deep clone) می‌سازه؟', en: 'Does `{ ...obj }` make a deep clone?' },
        options: [{ fa: 'نه، فقط کپی سطحی (shallow) هست', en: 'No, it is a shallow copy' }, { fa: 'بله، تا هر عمقی', en: 'Yes, at any depth' }, { fa: 'فقط برای آرایه‌ها', en: 'Only for arrays' }],
        correctIndex: 0,
        explanation: { fa: 'برای کپی عمیق از `structuredClone()` استفاده کن.', en: 'Use `structuredClone()` when you need a true deep copy.' },
      },
    ],
    mdnPath: '/docs/Web/JavaScript/Reference/Operators/Spread_syntax',
  },
  {
    id: 'l-7-5',
    chapterId: 'ch-6',
    order: 34,
    minutes: 5,
    title: { fa: 'مجموعهٔ یکتا (`Set`)', en: 'Unique values with `Set`' },
    shortTitle: { fa: '`Set`', en: '`Set`' },
    objective: {
      fa: 'مقادیر تکراری رو سریع حذف کنی و با سرعت بالا وجود عضو رو چک کنی.',
      en: 'Remove duplicates effortlessly and check membership in constant time using `Set`.',
    },
    explanation: [
      {
        fa: 'تصور کن یه لیست تگ یا ایمیل داری که بعضی‌هاش چند بار تکرار شده. اگه بخوای با حلقه و `includes` همه‌رو یکتا کنی، روی لیست‌های بزرگ حسابی کند می‌شه. **`Set`** مثل یه باشگاهیه که هر عضو رو فقط یه بار راه می‌ده!',
        en: 'Imagine cleaning duplicate tags or email addresses from a big list. Checking `includes()` inside a loop grows slow fast. A **`Set`** works like a club that lets each unique value in only once.',
      },
      {
        fa: 'اگه `"js"` رو دوبار با `.add()` اضافه کنی، دفعهٔ دوم بی‌صدا نادیده گرفته می‌شه و ترتیب ورود اعضا هم حفظ می‌مونه. بنابراین حذف تکراری‌های یه آرایه فقط یه خط می‌شه: `[...new Set(arr)]`.',
        en: 'Adding `"js"` twice keeps just one copy while preserving insertion order. That turns deduplicating any array into a crisp one-liner: `[...new Set(arr)]`.',
      },
      {
        fa: 'برخلاف آرایه، توی `Set` تعداد اعضا با **`.size`** خونده می‌شه نه `.length`! متدهای اصلیش هم خیلی ساده‌ن: `add(v)`، `has(v)`، `delete(v)` و `clear()`.',
        en: 'Unlike arrays, a `Set` reports its count via **`.size`** (never `.length`). Core methods are `add(v)`, `has(v)`, `delete(v)`, and `clear()`.',
      },
      {
        fa: 'وقتی می‌خوای هزاران بار بپرسی «آیا این آیتم توی لیستم هست؟»، `set.has(val)` خیلی سریع‌تر از `arr.includes(val)` جواب می‌ده چون به‌جای گشتن دونه به دونه، مستقیم سراغش می‌ره.',
        en: 'When testing membership thousands of times, `set.has(val)` stays near-instant regardless of size instead of scanning every element like `arr.includes(val)`.',
      },
    ],
    keyTakeaways: [
      { fa: 'اندازهٔ `Set` با `.size` خونده می‌شه، نه `.length`.', en: 'Use `.size` (not `.length`) to get the count.' },
      { fa: 'یکتا کردن سریع آرایه: `[...new Set(arr)]`.', en: 'Deduplicate quickly with `[...new Set(arr)]`.' },
      { fa: '`set.has(val)` خیلی سریع‌تر از `arr.includes(val)` هست.', en: '`set.has(val)` is far faster than scanning arrays with `includes`.' },
    ],
    syntax: `const tags = new Set(["js", "css", "js"]);\nconsole.log(tags.size, [...tags]);`,
    miniExamples: [
      {
        title: { fa: 'حذف تکراری‌ها از آرایه', en: 'Deduplicating an array' },
        code: `const raw = [3, 1, 3, 2, 1, 4];\nconst unique = [...new Set(raw)];\nconsole.log(unique);`,
        expectedOutput: '[ 3, 1, 2, 4 ]',
      },
      {
        title: { fa: 'اضافه کردن و بررسی با `has`', en: 'Adding and checking membership' },
        code: `const s = new Set();\ns.add("a").add("b").add("a");\nconsole.log(s.size, s.has("b"), s);`,
        expectedOutput: '2 true Set(2) { "a", "b" }',
      },
    ],
    gotchas: [
      {
        title: { fa: 'استفاده از `.length` به‌جای `.size`', en: 'Reading `.length` instead of `.size`' },
        bad: `const s = new Set([1, 2, 3]);\nconsole.log(s.length); // undefined`,
        good: `const s = new Set([1, 2, 3]);\nconsole.log(s.size); // 3`,
        why: { fa: '`Set` خاصیت `.length` نداره و `undefined` برمی‌گردونه.', en: '`Set` exposes `.size`, not `.length`.' },
      },
      {
        title: { fa: 'تلاش برای دسترسی با ایندکس `s[0]`', en: 'Indexing a `Set` like an array' },
        bad: `const s = new Set(["a", "b"]);\nconsole.log(s[0]); // undefined`,
        good: `const s = new Set(["a", "b"]);\nconsole.log([...s][0]); // "a"`,
        why: { fa: '`Set` اندیس عددی نداره؛ اول با `[...s]` تبدیلش کن به آرایه.', en: 'Sets are not indexable; spread into an array first.' },
      },
    ],
    walkthrough: [
      { line: 2, note: { fa: '`new Set(nums)` همهٔ تکراری‌ها رو حذف می‌کنه و `[...]` برش می‌گردونه به آرایه.', en: 'Deduplicate with `new Set(nums)` and spread back into an array.' } },
      { line: 2, note: { fa: '`.sort((a, b) => a - b)` عددهای یکتا رو صعودی مرتب می‌کنه.', en: 'Sort the unique numbers ascending with a numeric comparator.' } },
    ],
    starterCode: `function uniqueSorted(nums) {\n  // Return unique numbers sorted ascending\n  return nums;\n}\nconsole.log(uniqueSorted([5, 2, 5, 1, 2, 9]));`,
    solutionCode: `function uniqueSorted(nums) {\n  return [...new Set(nums)].sort((a, b) => a - b);\n}\nconsole.log(uniqueSorted([5, 2, 5, 1, 2, 9]));`,
    breakItCode: `const seen = new Set(["a", "b"]);\nseen.delete("a");\nconsole.log(seen);`,
    breakItPrompt: { fa: 'یه `"c"` هم اضافه کن و `.size` رو لاگ کن.', en: 'Add `"c"` and log `seen.size`.' },
    testCode: `expect(uniqueSorted([5, 2, 5, 1, 2, 9])).toEqual([1, 2, 5, 9]);\nexpect(uniqueSorted([10, 2, 10])).toEqual([2, 10]);`,
    hint: { fa: '`[...new Set(nums)].sort((a, b) => a - b)` رو برگردون.', en: 'Return `[...new Set(nums)].sort((a, b) => a - b)`.' },
    quiz: {
      id: 'q-7-5-1',
      question: { fa: 'تعداد اعضای یه `Set` با چه خاصیتی خونده می‌شه؟', en: 'Which property returns the item count of a `Set`?' },
      options: [{ fa: '`.length`', en: '`.length`' }, { fa: '`.size`', en: '`.size`' }, { fa: '`.count`', en: '`.count`' }],
      correctIndex: 1,
      explanation: { fa: 'هم `Set` و هم `Map` از `.size` استفاده می‌کنن.', en: 'Both `Set` and `Map` use `.size`.' },
    },
    quizzes: [
      {
        id: 'q-7-5-1',
        question: { fa: 'تعداد اعضای یه `Set` با چه خاصیتی خونده می‌شه؟', en: 'Which property returns the item count of a `Set`?' },
        options: [{ fa: '`.length`', en: '`.length`' }, { fa: '`.size`', en: '`.size`' }, { fa: '`.count`', en: '`.count`' }],
        correctIndex: 1,
        explanation: { fa: 'هم `Set` و هم `Map` از `.size` استفاده می‌کنن.', en: 'Both `Set` and `Map` use `.size`.' },
      },
      {
        id: 'q-7-5-2',
        question: { fa: 'مقدار `new Set([1, 1, 2]).size` چنده؟', en: 'What is `new Set([1, 1, 2]).size`?' },
        options: [{ fa: '`3`', en: '`3`' }, { fa: '`1`', en: '`1`' }, { fa: '`2`', en: '`2`' }],
        correctIndex: 2,
        explanation: { fa: 'مقدار تکراری `1` فقط یه بار نگه داشته می‌شه.', en: 'Duplicates are ignored automatically.' },
      },
    ],
    mdnPath: '/docs/Web/JavaScript/Reference/Global_Objects/Set',
  },
  {
    id: 'l-7-2sm',
    chapterId: 'ch-6',
    order: 35,
    minutes: 5,
    title: { fa: 'دیکشنری واقعی با `Map`', en: 'Key-value maps with `Map`' },
    shortTitle: { fa: '`Map`', en: '`Map`' },
    objective: {
      fa: 'از `Map` برای ذخیرهٔ جفت‌های کلید-مقدار با هر نوع کلیدی و شمارش فراوانی استفاده کنی.',
      en: 'Store dynamic key-value pairs of any key type using `Map` without prototype clashes.',
    },
    explanation: [
      {
        fa: 'یه آبجکت معمولی (`{}`) مثل یه دفتر تلفن قدیمیه که فقط کلیدهای **رشته‌ای** قبول می‌کنه؛ یعنی اگه عدد `1` و رشتهٔ `"1"` رو بذاری جفتش یکی حساب می‌شن! علاوه‌بر اون، کلیدهای از پیش‌موجود مثل `toString` هم توش هستن که موقع شمارش کلمات ممکنه دردسر درست کنن.',
        en: 'Plain objects coerce every key to a string (so `1` and `"1"` collide) and carry inherited prototype keys like `toString`, which can break word-frequency counters.',
      },
      {
        fa: '**`Map`** یه دیکشنری واقعیه: هر مقداری (عدد، رشته، حتی یه آبجکت یا عنصر DOM) می‌تونه کلید باشه، ترتیب درج کلیدها دقیق حفظ می‌شه و با **`.size`** راحت تعداد کلیدها رو می‌دونی.',
        en: '**`Map`** is a purpose-built dictionary: any value—numbers, strings, even objects—can be a key, insertion order is preserved, and `.size` gives the entry count instantly.',
      },
      {
        fa: 'همیشه با متدهای مخصوص خودش کار کن: `set(key, val)` برای نوشتن، `get(key)` برای خوندن، `has(key)` برای چک کردن و `delete(key)` برای حذف. اگه به اشتباه بنویسی `map["x"] = 10`، اصلاً داخل حافظهٔ `Map` ثبت نمی‌شه!',
        en: 'Always interact via `set`, `get`, `has`, and `delete`. Writing `map["x"] = 10` attaches a stray object property instead of storing an entry inside the `Map`.',
      },
      {
        fa: 'الگوی کلاسیک شمارش تکرار با `Map` فوق‌العاده تمیزه: `counts.set(item, (counts.get(item) ?? 0) + 1)`. هر وقت هم خواستی تبدیلش کنی به آبجکت ساده، `Object.fromEntries(counts)` کارت رو راه می‌ندازه.',
        en: 'Frequency counting reads cleanly with `counts.set(item, (counts.get(item) ?? 0) + 1)`. Convert back to a plain object anytime with `Object.fromEntries(counts)`.',
      },
    ],
    keyTakeaways: [
      { fa: 'متدهای اصلی: `set(k, v)`، `get(k)`، `has(k)`، `delete(k)` و `.size`.', en: 'Use `set`, `get`, `has`, `delete`, and `.size`—never `map[k]`.' },
      { fa: '`Map` نوع کلیدها رو حفظ می‌کنه (`1 !== "1"`).', en: '`Map` preserves key types (`1` and `"1"` stay separate).' },
      { fa: 'تبدیل به آبجکت ساده: `Object.fromEntries(map)`.', en: 'Convert to a plain object with `Object.fromEntries(map)`.' },
    ],
    syntax: `const m = new Map();\nm.set("apple", 3);\nconsole.log(m.get("apple"), m.size);`,
    miniExamples: [
      {
        title: { fa: 'کار با `Map` و `size`', en: 'Setting and reading a `Map`' },
        code: `const scores = new Map();\nscores.set("Ali", 18).set("Sara", 20);\nconsole.log(scores.get("Sara"), scores.size, scores);`,
        expectedOutput: '20 2 Map(2) { "Ali" => 18, "Sara" => 20 }',
      },
      {
        title: { fa: 'شمارش فراوانی', en: 'Counting occurrences' },
        code: `const words = ["js", "css", "js", "html", "js"];\nconst freq = new Map();\nfor (const w of words) freq.set(w, (freq.get(w) ?? 0) + 1);\nconsole.log(Object.fromEntries(freq));`,
        expectedOutput: '{ js: 3, css: 1, html: 1 }',
      },
    ],
    gotchas: [
      {
        title: { fa: 'استفاده از `map[key]` به‌جای `map.get/set`', en: 'Using bracket syntax on a `Map`' },
        bad: `const m = new Map();\nm["x"] = 10;\nconsole.log(m.size, m.get("x")); // 0 undefined`,
        good: `const m = new Map();\nm.set("x", 10);\nconsole.log(m.size, m.get("x")); // 1 10`,
        why: { fa: '`m["x"]` روی آبجکت خام می‌نویسه و داخل خود `Map` ثبت نمی‌شه!', en: 'Bracket access skips the internal `Map` storage, leaving `.size` at `0`.' },
      },
      {
        title: { fa: 'جمع زدن مقدار کلیدی که هنوز نیست', en: 'Incrementing a missing key without fallback' },
        bad: `const m = new Map();\nm.set("a", m.get("a") + 1); // NaN!`,
        good: `const m = new Map();\nm.set("a", (m.get("a") ?? 0) + 1); // 1`,
        why: { fa: '`m.get("a")` اولش `undefined` برمی‌گردونه و `undefined + 1` می‌شه `NaN`.', en: 'Missing keys return `undefined`, and `undefined + 1` yields `NaN`.' },
      },
    ],
    walkthrough: [
      { line: 2, note: { fa: 'یه `Map` خالی برای نگه داشتن شمارش می‌سازیم.', en: 'Initialize an empty `Map`.' } },
      { line: 3, note: { fa: 'روی هر آیتم لیست می‌چرخیم.', en: 'Iterate through every item.' } },
      { line: 4, note: { fa: 'اگه قبلاً نبود `0` فرض می‌شه و یکی بهش اضافه و ذخیره می‌شه.', en: 'Default missing keys to `0`, add `1`, and store back.' } },
      { line: 6, note: { fa: 'در نهایت خود `Map` برمی‌گرده.', en: 'Return the completed `Map`.' } },
    ],
    starterCode: `function countItems(list) {\n  const counts = new Map();\n  // Count each item in list using counts.set/get\n  return counts;\n}\nconsole.log(countItems(["a", "b", "a"]));`,
    solutionCode: `function countItems(list) {\n  const counts = new Map();\n  for (const item of list) {\n    counts.set(item, (counts.get(item) ?? 0) + 1);\n  }\n  return counts;\n}\nconsole.log(countItems(["a", "b", "a"]));`,
    breakItCode: `const m = new Map([[1, "one"], ["1", "str-one"]]);\nconsole.log(m.get(1), m.get("1"));`,
    breakItPrompt: { fa: 'ببین چطور `Map` بین عدد `1` و رشتهٔ `"1"` فرق می‌ذاره!', en: 'Notice `Map` keeps number `1` and string `"1"` as distinct keys.' },
    testCode: `const r = countItems(["a", "b", "a", "a"]);\nexpect(r instanceof Map).toBe(true);\nexpect(r.get("a")).toBe(3);\nexpect(r.get("b")).toBe(1);`,
    hint: { fa: 'داخل `for (const item of list)` بنویس `counts.set(item, (counts.get(item) ?? 0) + 1);`.', en: 'Use `counts.set(item, (counts.get(item) ?? 0) + 1)` inside the loop.' },
    quiz: {
      id: 'q-7-2sm-1',
      question: { fa: 'چطور یه کلید و مقدار رو به `Map` اضافه می‌کنیم؟', en: 'How do you insert a key-value pair into a `Map`?' },
      options: [{ fa: '`map.push(key, value)`', en: '`map.push(key, value)`' }, { fa: '`map[key] = value`', en: '`map[key] = value`' }, { fa: '`map.set(key, value)`', en: '`map.set(key, value)`' }],
      correctIndex: 2,
      explanation: { fa: 'تنها روش استاندارد اضافه کردن به `Map` متد `.set()` هست.', en: 'Always use `.set()` and `.get()` on `Map` instances.' },
    },
    quizzes: [
      {
        id: 'q-7-2sm-1',
        question: { fa: 'چطور یه کلید و مقدار رو به `Map` اضافه می‌کنیم؟', en: 'How do you insert a key-value pair into a `Map`?' },
        options: [{ fa: '`map.push(key, value)`', en: '`map.push(key, value)`' }, { fa: '`map[key] = value`', en: '`map[key] = value`' }, { fa: '`map.set(key, value)`', en: '`map.set(key, value)`' }],
        correctIndex: 2,
        explanation: { fa: 'تنها روش استاندارد اضافه کردن به `Map` متد `.set()` هست.', en: 'Always use `.set()` and `.get()` on `Map` instances.' },
      },
      {
        id: 'q-7-2sm-2',
        question: { fa: 'آیا توی `Map` می‌شه عدد `1` و رشتهٔ `"1"` رو به‌عنوان دوتا کلید جدا داشت؟', en: 'Can a `Map` store both `1` and `"1"` as separate keys?' },
        options: [{ fa: 'بله، نوع کلید حفظ می‌شه', en: 'Yes, key types are preserved' }, { fa: 'نه، هر دو تبدیل به رشته می‌شن', en: 'No, keys coerce to strings' }, { fa: 'فقط با `JSON.stringify`', en: 'Only with `JSON.stringify`' }],
        correctIndex: 0,
        explanation: { fa: 'برخلاف آبجکت معمولی، `Map` کلیدها رو به رشته تبدیل نمی‌کنه.', en: 'Unlike plain objects, `Map` never coerces keys to strings.' },
      },
    ],
    mdnPath: '/docs/Web/JavaScript/Reference/Global_Objects/Map',
  },
  {
    id: 'l-6-16it',
    chapterId: 'ch-6',
    order: 36,
    minutes: 5,
    title: { fa: 'پیمایش‌گرها (Iterables) و Generatorها', en: 'Iterables & generators' },
    shortTitle: { fa: 'Iterables', en: 'Iterables' },
    objective: {
      fa: 'بفهمی `for...of` چطور روی آرایه، رشته، `Set` و `Map` کار می‌کنه و با `function*` دنباله بسازی.',
      en: 'Understand the iterable protocol and build lazy sequences with `function*` generators.',
    },
    explanation: [
      {
        fa: 'دقت کردی هم آرایه، هم رشته، هم `Set` و هم `Map` همگی با `for...of` و `...` کار می‌کنن؟ رازش اینه که همشون یه قرارداد مشترک به اسم **قابل پیمایش (iterable)** دارن؛ یعنی متد `[Symbol.iterator]` رو پیاده کردن.',
        en: 'Ever notice arrays, strings, `Set`, and `Map` all work with `for...of` and `...`? They all implement the **iterable** protocol—exposing a `[Symbol.iterator]` method.',
      },
      {
        fa: 'هر وقت یه iterable داشته باشی، می‌تونی خیلی راحت با `[...x]` یا `Array.from(x)` تبدیلش کنی به آرایه؛ مثلاً `[..."سلام"]` تک‌تک حرف‌ها رو توی یه آرایه می‌چینه.',
        en: 'Any iterable converts to an array in one step with `[...x]` or `Array.from(x)`. For example, `[..."hi"]` splits into `["h", "i"]`.',
      },
      {
        fa: 'حالا تصور کن می‌خوای یه دنبالهٔ خیلی بزرگ تولید کنی ولی نمی‌خوای همه‌رو یه‌جا توی حافظه بسازی. **ژنراتور (generator)** که با **`function*`** نوشته می‌شه، دقیقاً مثل یه دستگاه بلیت‌دهه: هر بار صداش بزنی، با **`yield`** فقط **یه** مقدار بیرون می‌ده و همون‌جا مکث می‌کنه.',
        en: 'When you need a huge (or infinite) sequence without allocating an entire array upfront, write a **generator** (`function*`). Each **`yield`** emits one value and pauses until the next request.',
      },
      {
        fa: 'هر فراخوانی `.next()` اجرا رو از آخرین `yield` ادامه می‌ده و شیء `{ value, done }` برمی‌گردونه. اگه هم کل خروجی ژنراتور رو بخوای، مستقیم با spread بخونش: `[...evensUpTo(6)]`.',
        en: 'Calling `.next()` resumes right after the last `yield`, returning `{ value, done }`. Spreading `[...evensUpTo(6)]` consumes the whole sequence into an array.',
      },
    ],
    keyTakeaways: [
      { fa: 'آرایه، رشته، `Set` و `Map` همگی iterable هستن، ولی آبجکت ساده نه.', en: 'Arrays, strings, `Set`, and `Map` are iterable; plain objects are not.' },
      { fa: 'با `Array.from(x)` یا `[...x]` هر iterable رو تبدیل به آرایه کن.', en: 'Turn any iterable into an array with `[...x]` or `Array.from(x)`.' },
      { fa: 'توی `function*` هر `yield` یه مقدار می‌ده و تا درخواست بعدی مکث می‌کنه.', en: 'Each `yield` pauses the generator until `.next()` is called again.' },
    ],
    syntax: `function* range(start, end) {\n  for (let i = start; i <= end; i++) yield i;\n}`,
    miniExamples: [
      {
        title: { fa: 'ساخت دنباله با `function*`', en: 'Range generator' },
        code: `function* countTo(n) {\n  for (let i = 1; i <= n; i++) yield i;\n}\nconsole.log([...countTo(4)]);`,
        expectedOutput: '[ 1, 2, 3, 4 ]',
      },
      {
        title: { fa: 'گام‌به‌گام با `.next()`', en: 'Stepping with `.next()`' },
        code: `function* steps() {\n  yield "A";\n  yield "B";\n}\nconst g = steps();\nconsole.log(g.next().value, g.next().value, g.next().done);`,
        expectedOutput: 'A B true',
      },
    ],
    gotchas: [
      {
        title: { fa: 'تلاش برای استفاده از `for...of` روی آبجکت ساده', en: 'Looping a plain object with `for...of`' },
        bad: `const obj = { a: 1, b: 2 };\nfor (const x of obj) console.log(x); // TypeError`,
        good: `const obj = { a: 1, b: 2 };\nfor (const [k, v] of Object.entries(obj)) console.log(k, v);`,
        why: { fa: 'آبجکت ساده iterable نیست؛ از `Object.entries(obj)` استفاده کن.', en: 'Plain objects are not iterable; convert them with `Object.entries()`.' },
      },
      {
        title: { fa: 'نوشتن `yield` توی تابع معمولی بدون `*`', en: 'Using `yield` outside `function*`' },
        bad: `function gen() { yield 1; } // SyntaxError`,
        good: `function* gen() { yield 1; }`,
        why: { fa: 'کلمهٔ `yield` فقط داخل تابع‌های ژنراتور (`function*`) معتبره.', en: '`yield` is only legal inside generator functions declared with `*`.' },
      },
    ],
    walkthrough: [
      { line: 1, note: { fa: 'علامت ستاره در `function*` تابع رو به ژنراتور تبدیل می‌کنه.', en: 'The `*` turns the function into a generator.' } },
      { line: 2, note: { fa: 'شمارنده `i` با گام `2` از `0` تا `max` می‌ره.', en: 'Loop even numbers from `0` up to `max`.' } },
      { line: 3, note: { fa: '`yield i` هر عدد زوج رو موقع درخواست تولید می‌کنه و مکث می‌کنه.', en: 'Yield each even value lazily.' } },
      { line: 6, note: { fa: 'spread همهٔ مقدارها رو توی `[0, 2, 4, 6]` جمع می‌کنه.', en: 'Spread collects all yielded values into `[0, 2, 4, 6]`.' } },
    ],
    starterCode: `function* evensUpTo(max) {\n  // yield even numbers from 0 up to max inclusive\n}\nconsole.log([...evensUpTo(6)]);`,
    solutionCode: `function* evensUpTo(max) {\n  for (let i = 0; i <= max; i += 2) {\n    yield i;\n  }\n}\nconsole.log([...evensUpTo(6)]);`,
    breakItCode: `console.log([..."سلام"]);`,
    breakItPrompt: { fa: 'ببین چطور رشته هم یه iterable هست و به حروف می‌شکنه.', en: 'Strings are iterable too—try spreading `"JS!"`.' },
    testCode: `expect([...evensUpTo(6)]).toEqual([0, 2, 4, 6]);\nexpect([...evensUpTo(5)]).toEqual([0, 2, 4]);`,
    hint: { fa: 'توی حلقهٔ `for (let i = 0; i <= max; i += 2)` بنویس `yield i;`.', en: 'Loop `i += 2` from `0` to `max` and `yield i`.' },
    quiz: {
      id: 'q-6-16it-1',
      question: { fa: 'کدوم نوع به‌صورت پیش‌فرض iterable **نیست**؟', en: 'Which value is NOT iterable by default?' },
      options: [{ fa: 'رشته `"hello"`', en: 'String `"hello"`' }, { fa: 'آبجکت ساده `{ a: 1 }`', en: 'Plain object `{ a: 1 }`' }, { fa: '`new Set([1, 2])`', en: '`new Set([1, 2])`' }],
      correctIndex: 1,
      explanation: { fa: 'برای پیمایش آبجکت ساده با `for...of` از `Object.keys` یا `Object.entries` استفاده کن.', en: 'Use `Object.keys/values/entries` to iterate over plain objects.' },
    },
    quizzes: [
      {
        id: 'q-6-16it-1',
        question: { fa: 'کدوم نوع به‌صورت پیش‌فرض iterable **نیست**؟', en: 'Which value is NOT iterable by default?' },
        options: [{ fa: 'رشته `"hello"`', en: 'String `"hello"`' }, { fa: 'آبجکت ساده `{ a: 1 }`', en: 'Plain object `{ a: 1 }`' }, { fa: '`new Set([1, 2])`', en: '`new Set([1, 2])`' }],
        correctIndex: 1,
        explanation: { fa: 'برای پیمایش آبجکت ساده با `for...of` از `Object.keys` یا `Object.entries` استفاده کن.', en: 'Use `Object.keys/values/entries` to iterate over plain objects.' },
      },
      {
        id: 'q-6-16it-2',
        question: { fa: 'کدوم کلمهٔ کلیدی مقدار بعدی رو از generator بیرون می‌ده؟', en: 'Which keyword emits the next value from a generator?' },
        options: [{ fa: '`emit`', en: '`emit`' }, { fa: '`break`', en: '`break`' }, { fa: '`yield`', en: '`yield`' }],
        correctIndex: 2,
        explanation: { fa: '`yield` اجرا رو متوقف می‌کنه و مقدار رو برمی‌گردونه.', en: '`yield` pauses the generator and sends back a value.' },
      },
    ],
    mdnPath: '/docs/Web/JavaScript/Reference/Iteration_protocols',
  },
];
