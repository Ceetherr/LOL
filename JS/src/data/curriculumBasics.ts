import type { PrimerCard, QuickStep } from '../types';

export const PRIMER_CARDS: PrimerCard[] = [
  {
    id: 'p-1',
    index: '01',
    title: { fa: 'جاوااسکریپت در برابر HTML و CSS', en: 'JavaScript vs HTML & CSS' },
    summary: {
      fa: 'HTML اسکلت صفحه رو می‌سازه، CSS ظاهر و رنگ‌ها رو مرتب می‌کنه، و JavaScript منطق و رفتار زندهٔ صفحه رو دستش می‌گیره.',
      en: 'HTML builds the page structure, CSS handles visual layout, and JavaScript adds logic, interactivity, and live state.',
    },
    analogy: {
      fa: 'مثل یه صفحه کتاب: HTML متن و تیترهاست، CSS فونت و فاصله‌ها، و JS مغزی که صفحه رو زنده نگه می‌داره.',
      en: 'Think of a notebook: HTML is the printed lines, CSS is the ink and spacing, JS is the brain updating the page.',
    },
  },
  {
    id: 'p-2',
    index: '02',
    title: { fa: 'متغیر (Variable)', en: 'Variables' },
    summary: {
      fa: 'متغیر یه اسم روی یه داده توی حافظه‌ست. توی جاوااسکریپت مدرن معمولاً `const` می‌ذاریم، مگه اینکه قرار باشه مقدارش عوض بشه که اون‌وقت `let` می‌نویسیم.',
      en: 'A variable is a named binding for a value in memory. Default to `const`; use `let` only when you plan to reassign.',
    },
    analogy: {
      fa: 'مثل یه جعبه که روش برچسب زدی: هر وقت محتواش رو خواستی، فقط اسمش رو صدا می‌زنی.',
      en: 'Like a labeled box: refer to the label whenever you need the value inside.',
    },
    codeExample: `const language = "JavaScript";\nlet score = 0;\nscore += 10;`,
  },
  {
    id: 'p-3',
    index: '03',
    title: { fa: 'موتور مرورگر (JS Engine)', en: 'The Browser Engine' },
    summary: {
      fa: 'لازم نیست چیز اضافه‌ای نصب کنی؛ کد جاوااسکریپت همین‌جا مستقیم با موتور داخلی مرورگر (مثل V8 توی Chrome یا SpiderMonkey توی Firefox) اجرا می‌شه.',
      en: 'Every browser ships with a JavaScript engine (like V8 or SpiderMonkey) that parses and runs your code instantly.',
    },
    analogy: {
      fa: 'یه مترجم آماده داخل مرورگر که کدهات رو می‌فهمه و همون لحظه اجرا می‌کنه.',
      en: 'An instant interpreter built right into the browser tab you already have open.',
    },
  },
  {
    id: 'p-4',
    index: '04',
    title: { fa: 'کنسول (Console)', en: 'The Console' },
    summary: {
      fa: 'کنسول جاییه که می‌تونی ببینی وسط اجرای برنامه چه خبره. با `console.log()`، `console.warn()` و `console.table()` مقدارها رو چاپ می‌کنی.',
      en: 'The console lets you inspect values during execution using `console.log()`, `console.warn()`, and `console.table()`.',
    },
    analogy: {
      fa: 'مثل یه دفترچه یادداشت که برنامه هر مرحله‌ش رو روش برات می‌نویسه.',
      en: 'Like a scratchpad where your program prints checkpoints as it runs.',
    },
    codeExample: `console.log("Hello!");\nconsole.table([{ topic: "JS", step: 1 }]);`,
  },
  {
    id: 'p-5',
    index: '05',
    title: { fa: 'DOM چیه؟', en: 'What is the DOM?' },
    summary: {
      fa: 'مرورگر کد HTML رو تبدیل به یه درخت زنده به اسم DOM می‌کنه. جاوااسکریپت می‌تونه این درخت رو بخونه، متن‌ها رو عوض کنه یا به کلیک‌ها جواب بده.',
      en: 'The browser turns HTML into a live tree called the DOM so JavaScript can read, update, and listen to elements.',
    },
    analogy: {
      fa: 'یه نقشه زنده از صفحه که کد می‌تونه هر دکمه یا تیتری رو توش پیدا و عوض کنه.',
      en: 'A live blueprint of the webpage that scripts can safely inspect and edit.',
    },
    codeExample: `const title = document.querySelector("h1");\ntitle.textContent = "Updated!";`,
  },
  {
    id: 'p-6',
    index: '06',
    title: { fa: 'قالب داده JSON', en: 'JSON' },
    summary: {
      fa: 'JSON یه قالب متنی سبک و استاندارده که برای ذخیرهٔ داده توی `localStorage` یا رد و بدل کردن اطلاعات با سرور استفاده می‌شه.',
      en: 'JSON is a plain-text format for storing structured data in `localStorage` or exchanging it over networks.',
    },
    analogy: {
      fa: 'مثل اینه که آبجکت‌های جاوااسکریپت رو تخت و مرتب بسته‌بندی کنی تا بشه به‌صورت متن ذخیره یا ارسال کرد.',
      en: 'Flat-packed text representation of JavaScript objects and arrays.',
    },
    codeExample: `const text = JSON.stringify({ user: "Sara", level: 3 });`,
  },
  {
    id: 'p-7',
    index: '07',
    title: { fa: 'کد ناهم‌زمان (Async)', en: 'Asynchronous Code' },
    summary: {
      fa: 'بعضی کارها مثل تایمر یا گرفتن داده از سرور یکم طول می‌کشن. با `Promise` و `async/await` این کارها طوری اجرا می‌شن که صفحه قفل نشه.',
      en: 'Slow tasks like timers or network calls run asynchronously with `Promise` and `async/await` so the UI never freezes.',
    },
    analogy: {
      fa: 'مثل گرفتن شماره توی کافه: تا قهوه‌ت آماده شه، می‌تونی کارای دیگه‌ت رو انجام بدی.',
      en: 'Like ordering coffee with a buzzer: you keep working until the result arrives.',
    },
  },
  {
    id: 'p-8',
    index: '08',
    title: { fa: 'API چیه؟', en: 'What is an API?' },
    summary: {
      fa: 'API یعنی یه سری دستور و مسیر مشخص که باهاش از یه ابزار یا سرویس (مثل امکانات مرورگر یا سرور) چیزی می‌خوای.',
      en: 'An API is a clear contract for asking a browser feature or external service for data or actions.',
    },
    analogy: {
      fa: 'مثل منوی رستوران: سفارشت رو می‌دی، بی‌اینکه لازم باشه بدونی پشت آشپزخونه چی می‌گذره.',
      en: 'Like a restaurant menu: a predictable list of requests and responses.',
    },
  },
  {
    id: 'p-9',
    index: '09',
    title: { fa: 'فرق `return` و `console.log`', en: '`return` vs `console.log`' },
    summary: {
      fa: '`console.log()` فقط یه چیزی رو روی صفحه نشون می‌ده. ولی `return` یه مقدار واقعی رو به بقیهٔ کد برمی‌گردونه تا بتونی روش محاسبه یا ذخیره انجام بدی.',
      en: '`console.log()` only prints text for humans. `return` hands a real value back to the caller for further work.',
    },
    analogy: {
      fa: 'گفتن مبلغ با صدای بلند (`console.log`) با اینکه رسید رو واقعی بدی دست طرف (`return`) فرق داره.',
      en: 'Announcing a total out loud vs actually handing the receipt back.',
    },
    codeExample: `const add = (a, b) => a + b;\nconst total = add(4, 6); // returns 10\nconsole.log(total);      // prints 10`,
  },
];

export const QUICK_STEPS: QuickStep[] = [
  {
    id: 'qs-1',
    stage: 1,
    stageTitle: { fa: 'مرحله ۱: اولین کدها', en: 'Stage 1: First Ink' },
    title: { fa: 'چاپ اولین پیام', en: 'Print your first line' },
    prompt: {
      fa: 'یه متغیر `const greeting = "سلام جاوااسکریپت"` بساز و با `console.log` چاپش کن.',
      en: 'Create `const greeting = "Hello JS"` and print it with `console.log`.',
    },
    starterCode: `const greeting = "";\nconsole.log(greeting);`,
    testCode: `expect(typeof greeting).toBe("string");\nassert(greeting.length > 0, "greeting must not be empty");`,
    hint: { fa: 'یه متن داخل کوتیشن بذار.', en: 'Put any non-empty text inside quotes.' },
  },
  {
    id: 'qs-2',
    stage: 1,
    stageTitle: { fa: 'مرحله ۱: اولین کدها', en: 'Stage 1: First Ink' },
    title: { fa: 'عوض کردن مقدار با `let`', en: 'Update a binding with `let`' },
    prompt: {
      fa: 'مقدار `score` رو از `10` برسون به `25`.',
      en: 'Update `score` so its final value equals `25`.',
    },
    starterCode: `let score = 10;\n// Add 15 to score\nconsole.log(score);`,
    testCode: `expect(score).toBe(25);`,
    hint: { fa: 'از `score += 15;` استفاده کن.', en: 'Use `score += 15;`.' },
  },
  {
    id: 'qs-3',
    stage: 1,
    stageTitle: { fa: 'مرحله ۱: اولین کدها', en: 'Stage 1: First Ink' },
    title: { fa: 'رشتهٔ قالبی (Template Literal)', en: 'Template literal' },
    prompt: {
      fa: 'با بک‌تیک رشته‌ای بساز که دقیقاً برابر `"JS v2023"` بشه.',
      en: 'Build `label` with backticks so it equals `"JS v2023"`.',
    },
    starterCode: `const lang = "JS";\nconst year = 2023;\nconst label = "";\nconsole.log(label);`,
    testCode: `expect(label).toBe("JS v2023");`,
    hint: { fa: 'بنویس: `` `${lang} v${year}` ``', en: 'Write `` `${lang} v${year}` ``' },
  },
  {
    id: 'qs-4',
    stage: 2,
    stageTitle: { fa: 'مرحله ۲: شرط و حلقه', en: 'Stage 2: Logic & Loops' },
    title: { fa: 'مقایسهٔ دقیق', en: 'Strict equality check' },
    prompt: {
      fa: '`isExact` رو طوری بنویس که `5` رو با `"5"` به صورت دقیق (`===`) مقایسه کنه.',
      en: 'Set `isExact` by comparing `5` and `"5"` using `===`.',
    },
    starterCode: `const isExact = true; // fix with 5 === "5"\nconsole.log(isExact);`,
    testCode: `expect(isExact).toBe(false);`,
    hint: { fa: 'جواب `5 === "5"` برابر `false` می‌شه.', en: '`5 === "5"` evaluates to `false`.' },
  },
  {
    id: 'qs-5',
    stage: 2,
    stageTitle: { fa: 'مرحله ۲: شرط و حلقه', en: 'Stage 2: Logic & Loops' },
    title: { fa: 'شرط `if/else`', en: 'Simple conditional' },
    prompt: {
      fa: 'اگه `temp >= 25` بود، `status` بشه `"warm"` وگرنه `"cool"`.',
      en: 'Set `status` to `"warm"` when `temp >= 25`, otherwise `"cool"`.',
    },
    starterCode: `const temp = 28;\nlet status = "";\n// write if/else\nconsole.log(status);`,
    testCode: `expect(status).toBe("warm");`,
    hint: { fa: 'می‌تونی از `if (temp >= 25)` یا شرط کوتاه استفاده کنی.', en: 'Use an `if (temp >= 25)` block.' },
  },
  {
    id: 'qs-6',
    stage: 2,
    stageTitle: { fa: 'مرحله ۲: شرط و حلقه', en: 'Stage 2: Logic & Loops' },
    title: { fa: 'جمع با حلقهٔ `for...of`', en: 'Loop with `for...of`' },
    prompt: {
      fa: 'همهٔ عددهای آرایهٔ `nums` رو با حلقهٔ `for...of` بریز توی `total`.',
      en: 'Sum all numbers in `nums` using a `for...of` loop.',
    },
    starterCode: `const nums = [4, 6, 10];\nlet total = 0;\nfor (const n of nums) {\n  // add n to total\n}\nconsole.log(total);`,
    testCode: `expect(total).toBe(20);`,
    hint: { fa: 'داخل حلقه بنویس `total += n;`.', en: 'Inside the loop add `total += n;`.' },
  },
  {
    id: 'qs-7',
    stage: 3,
    stageTitle: { fa: 'مرحله ۳: تابع و داده', en: 'Stage 3: Functions & Data' },
    title: { fa: 'تابع پیکانی کوتاه', en: 'Arrow function' },
    prompt: {
      fa: 'یه تابع پیکانی به اسم `double` بنویس که `n` رو دو برابر کنه و برگردونه.',
      en: 'Write an arrow function `double = (n) => ...` that returns `n * 2`.',
    },
    starterCode: `const double = (n) => 0;\nconsole.log(double(7));`,
    testCode: `expect(double(7)).toBe(14);\nexpect(double(0)).toBe(0);`,
    hint: { fa: 'بدنهٔ تابع رو بذار `n * 2`.', en: 'Return `n * 2`.' },
  },
  {
    id: 'qs-8',
    stage: 3,
    stageTitle: { fa: 'مرحله ۳: تابع و داده', en: 'Stage 3: Functions & Data' },
    title: { fa: 'فیلتر کردن آرایه', en: 'Filter an array' },
    prompt: {
      fa: 'فقط عددهای بزرگ‌تر از `10` رو توی آرایهٔ `big` نگه دار.',
      en: 'Keep only numbers greater than `10` in `big`.',
    },
    starterCode: `const values = [3, 12, 8, 25];\nconst big = values;\nconsole.log(big);`,
    testCode: `expect(big).toEqual([12, 25]);`,
    hint: { fa: 'از `values.filter((v) => v > 10)` استفاده کن.', en: 'Use `values.filter((v) => v > 10)`.' },
  },
  {
    id: 'qs-9',
    stage: 3,
    stageTitle: { fa: 'مرحله ۳: تابع و داده', en: 'Stage 3: Functions & Data' },
    title: { fa: 'جدا کردن مقدار از آبجکت', en: 'Object destructuring' },
    prompt: {
      fa: 'مقدار `city` رو با destructuring از آبجکت `user` دربیار.',
      en: 'Extract `city` from `user` using destructuring.',
    },
    starterCode: `const user = { name: "Dara", city: "Shiraz" };\nconst city = "";\nconsole.log(city);`,
    testCode: `expect(city).toBe("Shiraz");`,
    hint: { fa: 'بنویس `const { city } = user;`.', en: 'Write `const { city } = user;`.' },
  },
];
