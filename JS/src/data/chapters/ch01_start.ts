import type { Chapter, Lesson } from '../../types';

export const CH01_META: Chapter = {
  id: 'ch-1',
  number: '01',
  title: { fa: 'شروع', en: 'Start' },
  description: {
    fa: 'ببین جاوااسکریپت دقیقاً چیکار می‌کنه، کد رو کجا می‌ذاریم، خروجی رو چطور ببینیم، دستورها چطور نوشته می‌شن و کامنت چیه.',
    en: 'See what JavaScript does, where code lives, how to observe output, write clean statements, and leave helpful comments.',
  },
};

export const CH01_LESSONS: Lesson[] = [
  {
    id: 'l-1-1',
    chapterId: 'ch-1',
    order: 1,
    minutes: 6,
    title: {
      fa: 'جاوااسکریپت دقیقاً چیکار می‌کنه؟',
      en: 'What JavaScript actually does',
    },
    shortTitle: { fa: 'کار جاوااسکریپت', en: 'What JS does' },
    objective: {
      fa: 'بفهمی نقش جاوااسکریپت کنار HTML و CSS توی یه صفحهٔ واقعی چیه و اولین تغییرو روی صفحه بدی.',
      en: 'Understand how JavaScript works beside HTML and CSS and make a real page update.',
    },
    explanation: [
      {
        fa: 'تصور کن یه صفحهٔ وب مثل یه کافهٔ آنلاینه. اگه فقط عکس فنجون و یه دکمهٔ سفارش داشته باشی و با کلیک روش هیچ اتفاقی نیفته، صفحه عملاً یه بروشور کاغذیه. جاوااسکریپت همون چیزیه که به صفحه جون می‌ده تا به کارهای کاربر واکنش نشون بده.',
        en: 'Picture a web page as an online coffee counter. If you only have a picture of a cup and an order button that does nothing when tapped, you really just have a static flyer. JavaScript is what turns that flyer into something that responds to the user.',
      },
      {
        fa: 'هر صفحهٔ وب از سه لایه ساخته می‌شه. **HTML** اسکلت صفحه رو می‌چینه (تیتر، پاراگراف، دکمه). **CSS** ظاهر، رنگ و فاصله‌ها رو مرتب می‌کنه. **جاوااسکریپت** منطق صفحه رو دستش می‌گیره؛ مثلاً با زدن دکمه، تعداد فنجون‌ها رو بیشتر می‌کنه و جمع حساب رو عوض می‌کنه.',
        en: 'Every web page rests on three layers. **HTML** builds the skeleton (headings, paragraphs, buttons). **CSS** styles colors and spacing. **JavaScript** handles behavior—counting the cups when you tap and recalculating the total.',
      },
      {
        fa: 'وقتی مرورگر HTML رو می‌خونه، از روی تگ‌ها یه درختی از عنصرها می‌سازه که بهش می‌گن **DOM** (مدل شییٔ صفحه). جاوااسکریپت از طریق یه شیء آماده به اسم `document` می‌تونه با این درخت حرف بزنه. مثلاً `document.getElementById("status")` عنصری رو پیدا می‌کنه که برچسب `id="status"` داره.',
        en: 'As the browser reads HTML, it turns the tags into a tree of elements called the **DOM** (Document Object Model). JavaScript talks to that tree through the built-in `document` object. For instance, `document.getElementById("status")` grabs the element whose `id` is `"status"`.',
      },
      {
        fa: 'بعد از این‌که عنصر رو گرفتی، می‌تونی متنش رو با ویژگی `textContent` عوض کنی. مثل این: `status.textContent = "Ready!"`. خوبیِ `textContent` اینه که متن رو خام و امن می‌ذاره توی صفحه و هیچ تگ HTMLای رو اجرا نمی‌کنه.',
        en: 'Once you hold a reference to an element, you can change its visible text using `textContent`, like `status.textContent = "Ready!"`. Using `textContent` keeps things safe because it inserts plain text without interpreting HTML tags.',
      },
      {
        fa: 'نکتهٔ باحال اینه که جاوااسکریپت مستقیم توی خودِ مرورگر اجرا می‌شه؛ یعنی برای شروع و امتحان کردن کدهات لازم نیست هیچ ابزار یا برنامهٔ سنگینی نصب کنی.',
        en: 'The best part is that JavaScript runs right inside every browser. You do not need to install extra compilers or heavy tools just to write and test your first lines.',
      },
    ],
    keyTakeaways: [
      { fa: 'HTML ساختار می‌سازه، CSS ظاهر می‌ده، جاوااسکریپت منطق و واکنش می‌سازه.', en: 'HTML structures, CSS styles, and JavaScript drives interaction.' },
      { fa: 'DOM همون نمایش زندهٔ HTML هست که جاوااسکریپت از طریق `document` تغییرش می‌ده.', en: 'The DOM is the live representation of HTML that JS updates through `document`.' },
      { fa: 'برای عوض کردن متن ساده، `textContent` امن‌تر و تمیزتر از `innerHTML` هست.', en: 'Prefer `textContent` over `innerHTML` when updating plain text.' },
    ],
    syntax: `const heading = document.getElementById("title");\nheading.textContent = "New text";`,
    hasDomPreview: true,
    htmlTemplate: `<div style="font-family:monospace;padding:16px;color:#e8dec5;background:#0a0a0a;">\n  <h3 id="status" style="color:#d1bc8c;margin:0 0 8px;">Order: 0 cups</h3>\n  <p id="note" style="margin:0;color:#8a8a8a;">Waiting...</p>\n</div>`,
    cssTemplate: `body { margin: 0; background: #0a0a0a; }`,
    miniExamples: [
      {
        title: { fa: 'عوض کردن متن تیتر توی صفحه', en: 'Updating text on the page' },
        code: `const status = document.getElementById("status");\nstatus.textContent = "Order: 2 cups";\nconsole.log(status.textContent);`,
        note: { fa: 'اول عنصر رو می‌گیریم، بعد متنش رو عوض می‌کنیم و آخرش توی کنسول چاپش می‌کنیم.', en: 'Select the element first, update its text, and inspect it in the console.' },
        expectedOutput: 'Order: 2 cups',
      },
      {
        title: { fa: 'محاسبه و نمایش پیام تازه', en: 'Calculating a live total' },
        code: `const cups = 3;\nconst pricePerCup = 45;\nconst total = cups * pricePerCup;\ndocument.getElementById("note").textContent = "Total: " + total;\nconsole.log(document.getElementById("note").textContent);`,
        expectedOutput: 'Total: 135',
      },
    ],
    gotchas: [
      {
        title: { fa: 'فراموش کردن نقل‌قول دور اسم `id`', en: 'Forgetting quotes around an id' },
        bad: `const el = document.getElementById(status);`,
        good: `const el = document.getElementById("status");`,
        why: { fa: 'بدون نقل‌قول، جاوااسکریپت فکر می‌کنه `status` اسم یه متغیره و خطا می‌ده یا مقدار غلط برمی‌گردونه.', en: 'Without quotes, JavaScript looks up a variable named `status` instead of the text `"status"`.' },
      },
      {
        title: { fa: 'نوشتن علامت `#` توی `getElementById`', en: 'Adding `#` inside `getElementById`' },
        bad: `const el = document.getElementById("#status");`,
        good: `const el = document.getElementById("status");`,
        why: { fa: 'علامت `#` مال انتخابگرهای CSS و `querySelector` هست؛ توی `getElementById` فقط خودِ اسم رو بنویس.', en: 'The `#` prefix belongs to CSS selectors like `querySelector`; `getElementById` expects the bare id.' },
      },
    ],
    walkthrough: [
      { line: 1, note: { fa: 'عنصری که `id="status"` داره رو از صفحه پیدا می‌کنیم و می‌ریزیم توی `status`.', en: 'Find the element with `id="status"` and store it in `status`.' } },
      { line: 2, note: { fa: 'متن سادهٔ داخل اون عنصر رو عوض می‌کنیم.', en: 'Replace its plain text content.' } },
      { line: 3, note: { fa: 'متن نهایی رو توی کنسول چاپ می‌کنیم تا خیالمون راحت شه درست عوض شده.', en: 'Print the resulting text to verify the change.' } },
    ],
    starterCode: `const status = document.getElementById("status");\n// Change status.textContent to "Ready!"\nconsole.log(status.textContent);`,
    solutionCode: `const status = document.getElementById("status");\nstatus.textContent = "Ready!";\nconsole.log(status.textContent);`,
    breakItCode: `const missing = document.getElementById("does-not-exist");\nmissing.textContent = "Boom";`,
    breakItPrompt: { fa: 'یه `id` اشتباه نوشتیم تا `null` برگردونه. اجراش کن، خطای `TypeError` رو ببین و اسمش رو به `"status"` برگردون.', en: 'An invalid `id` returns `null`. Run it, read the `TypeError`, and fix the id to `"status"`.' },
    testCode: `expect(document.getElementById("status").textContent).toBe("Ready!");`,
    hint: { fa: 'خط `status.textContent = "Ready!";` رو قبل از `console.log` اضافه کن.', en: 'Set `status.textContent = "Ready!";` before logging.' },
    quiz: {
      id: 'q-1-1-1',
      question: { fa: 'کدوم ویژگی برای عوض کردن متن سادهٔ یه عنصر امن‌تره؟', en: 'Which property is safer for updating plain text?' },
      options: [{ fa: '`innerHTML`', en: '`innerHTML`' }, { fa: '`textContent`', en: '`textContent`' }, { fa: '`outerHTML`', en: '`outerHTML`' }],
      correctIndex: 1,
      explanation: { fa: '`textContent` متن رو همون‌جوری که هست نشون می‌ده و هیچ تگ HTMLای رو اجرا نمی‌کنه.', en: '`textContent` inserts plain text without parsing HTML tags.' },
    },
    quizzes: [
      {
        id: 'q-1-1-1',
        question: { fa: 'کدوم ویژگی برای عوض کردن متن سادهٔ یه عنصر امن‌تره؟', en: 'Which property is safer for updating plain text?' },
        options: [{ fa: '`innerHTML`', en: '`innerHTML`' }, { fa: '`textContent`', en: '`textContent`' }, { fa: '`outerHTML`', en: '`outerHTML`' }],
        correctIndex: 1,
        explanation: { fa: '`textContent` متن رو همون‌جوری که هست نشون می‌ده و هیچ تگ HTMLای رو اجرا نمی‌کنه.', en: '`textContent` inserts plain text without parsing HTML tags.' },
      },
      {
        id: 'q-1-1-2',
        question: { fa: 'اگه `document.getElementById("xyz")` عنصری پیدا نکنه، چی برمی‌گردونه؟', en: 'What does `document.getElementById("xyz")` return when nothing matches?' },
        options: [{ fa: 'یه رشتهٔ خالی `""`', en: 'An empty string `""`' }, { fa: '`undefined`', en: '`undefined`' }, { fa: '`null`', en: '`null`' }],
        correctIndex: 2,
        explanation: { fa: 'وقتی عنصری با اون `id` توی صفحه نباشه، خروجی `null` هست.', en: 'When no element matches the id, it returns `null`.' },
      },
    ],
    mdnPath: '/docs/Learn_web_development/Core/Scripting/What_is_JavaScript',
  },
  {
    id: 'l-1-2w',
    chapterId: 'ch-1',
    order: 2,
    minutes: 5,
    title: { fa: 'کد جاوااسکریپت رو کجا بذاریم؟', en: 'Where JavaScript code lives' },
    shortTitle: { fa: 'محل کد JS', en: 'Where code goes' },
    objective: {
      fa: 'بدونی کد رو داخل `<script>`، فایل خارجی `.js` و با صفت `defer` کجا بذاری که صفحه قفل نشه.',
      en: 'Know where to place inline `<script>`, external `.js` files, and why `defer` matters.',
    },
    explanation: [
      {
        fa: 'مثل آشپزخونه‌ای که وسایل پخت‌وپز رو وسط میز ناهارخوری نمی‌چینیم، توی پروژه‌های واقعی هم کد جاوااسکریپت رو قاطی HTML نمی‌ریزیم. برای یه تست دوخطی می‌شه کد رو بین تگ **`<script>` و `</script>`** نوشت، اما به‌محض بزرگ شدن پروژه می‌ذاریمش توی یه فایل جدا مثل `app.js`.',
        en: 'Just like you keep pots and knives in the kitchen rather than on the dining table, real projects separate scripts from markup. For a quick two-line experiment you can drop code between **`<script>` and `</script>`**, but real apps keep it inside an external `.js` file like `app.js`.',
      },
      {
        fa: 'مرورگر فایل HTML رو دقیقاً از بالا به پایین می‌خونه. اگه تگ `<script>` رو بدون هیچ تنظیمی بالای صفحه توی `<head>` بذاری، مرورگر وسط کار می‌ایسته، کد رو اجرا می‌کنه، و چون دکمه‌ها و تیترهای پایین صفحه هنوز ساخته نشدن، `getElementById` مقدار `null` برمی‌گردونه.',
        en: 'Browsers read HTML strictly from top to bottom. If you place a plain `<script>` inside `<head>`, parsing pauses right there to run the script—and because elements further down do not exist yet, `getElementById` returns `null`.',
      },
      {
        fa: 'راه‌حل مدرن خیلی تمیزه: روی تگ اسکریپت خارجی صفت **`defer`** (یعنی «فعلاً نگهش دار») رو بذار. مثلاً `<script src="app.js" defer></script>`. این‌طوری مرورگر فایل رو بی‌وقفه دانلود می‌کنه ولی اجرایش رو می‌ذاره دقیقاً بعد از تموم شدن خوندن HTML.',
        en: 'The modern solution is adding the **`defer`** attribute: `<script src="app.js" defer></script>`. The browser downloads the script in the background while finishing HTML parsing, and executes it only once the page structure is ready.',
      },
      {
        fa: 'دقت کن توی فایل خارجی مثل `app.js` هیچ‌وقت تگ `<script>` نمی‌نویسیم؛ اون فایل تماماً جاوااسکریپته. فقط HTML نیاز داره با تگ `<script src="app.js" defer></script>` بهش اشاره کنه.',
        en: 'Keep in mind that an external file like `app.js` must contain pure JavaScript with no `<script>` wrapper tags inside it. Only the HTML file uses `<script src="app.js" defer></script>` to link to it.',
      },
    ],
    keyTakeaways: [
      { fa: 'فایل خارجی `.js` نباید داخل خودش تگ `<script>` داشته باشه.', en: 'External `.js` files contain pure JavaScript—never `<script>` tags.' },
      { fa: 'صفت `defer` باعث می‌شه اسکریپت هم‌زمان دانلود شه و بعد از ساخته شدن کامل HTML اجرا شه.', en: '`defer` downloads in parallel and waits until HTML parsing finishes.' },
      { fa: 'برای یه تست ساده یا نمایش رشته، `textContent` حتی متن `<script>` رو امن و بدون اجرا نشون می‌ده.', en: '`textContent` displays literal `<script>` text safely without running it.' },
    ],
    syntax: `<script src="app.js" defer></script>`,
    hasDomPreview: true,
    htmlTemplate: `<div style="font-family:monospace;padding:16px;color:#e8dec5;background:#0a0a0a;">\n  <div id="greeting">Waiting for script...</div>\n</div>`,
    cssTemplate: `body { margin: 0; background: #0a0a0a; }`,
    miniExamples: [
      {
        title: { fa: 'اجرای واقعی بعد از آماده بودن عنصر', en: 'Updating an element once parsed' },
        code: `const box = document.getElementById("greeting");\nbox.textContent = "DOM is ready!";\nconsole.log(box.textContent);`,
        expectedOutput: 'DOM is ready!',
      },
      {
        title: { fa: 'بررسی وجود عنصر با شرط امن', en: 'Safely checking a closing script string' },
        code: `const sampleTag = '<script src="app.js" defer></script>';\nconsole.log("Has defer:", sampleTag.includes("defer"));`,
        note: { fa: 'حتی اگه متن `</script>` داخل رشته باشه، پیش‌نمایش صفحه دیگه خراب نمی‌شه.', en: 'Even when a string contains `</script>`, our preview escapes it safely.' },
        expectedOutput: 'Has defer: true',
      },
    ],
    gotchas: [
      {
        title: { fa: 'نوشتن تگ `<script>` داخل فایل `.js`', en: 'Putting `<script>` inside a `.js` file' },
        bad: `<script>\nconsole.log("hi");\n</script>`,
        good: `console.log("hi");`,
        why: { fa: 'فایل‌های `.js` فقط زبان جاوااسکریپت هستن، نه HTML. وجود تگ `<script>` داخلشون خطای نحوی می‌ده.', en: '`.js` files are parsed as JavaScript, not HTML, so `<script>` triggers a `SyntaxError`.' },
      },
      {
        title: { fa: 'فراموش کردن `defer` وقتی اسکریپت توی `<head>` هست', en: 'Omitting `defer` for scripts in `<head>`' },
        bad: `<script src="app.js"></script>`,
        good: `<script src="app.js" defer></script>`,
        why: { fa: 'بدون `defer`، اسکریپت قبل از ساخته شدن تگ‌های `<body>` اجرا می‌شه و عنصرها رو پیدا نمی‌کنه.', en: 'Without `defer`, the script runs before `<body>` elements exist and queries return `null`.' },
      },
    ],
    walkthrough: [
      { line: 1, note: { fa: 'عنصر `greeting` رو بعد از آماده بودن صفحه پیدا می‌کنیم.', en: 'Query the `greeting` element once the DOM is ready.' } },
      { line: 2, note: { fa: 'متن داخل عنصر رو به `"Loaded safely"` عوض می‌کنیم.', en: 'Update its text to `"Loaded safely"`.' } },
      { line: 3, note: { fa: 'مقدار جدید رو توی کنسول چاپ می‌کنیم تا نتیجه‌ش دیده شه.', en: 'Log the updated text.' } },
    ],
    starterCode: `const box = document.getElementById("greeting");\n// Update box.textContent to "Loaded safely"\nconsole.log(box.textContent);`,
    solutionCode: `const box = document.getElementById("greeting");\nbox.textContent = "Loaded safely";\nconsole.log(box.textContent);`,
    breakItCode: `const htmlText = "<script>console.log(1)</script>";\nconst box = document.getElementById("greeting");\nbox.textContent = htmlText;\nconsole.log(box.textContent);`,
    breakItPrompt: { fa: 'ببین چطور `textContent` حتی متن `<script>` رو به‌عنوان متن ساده نشون می‌ده و اجراش نمی‌کنه.', en: 'Notice how `textContent` prints literal `<script>` tags as plain text instead of running them.' },
    testCode: `expect(document.getElementById("greeting").textContent).toBe("Loaded safely");`,
    hint: { fa: 'یه خط `box.textContent = "Loaded safely";` بنویس.', en: 'Assign `"Loaded safely"` to `box.textContent`.' },
    quiz: {
      id: 'q-1-2w-1',
      question: { fa: 'صفت `defer` روی تگ `<script src="...">` چیکار می‌کنه؟', en: 'What does `defer` do on an external `<script>`?' },
      options: [
        { fa: 'کد رو کامل غیرفعال می‌کنه', en: 'Disables the script completely' },
        { fa: 'فایل CSS رو هم لود می‌کنه', en: 'Automatically loads CSS files' },
        { fa: 'صبر می‌کنه HTML کامل خونده شه، بعد کد رو اجرا می‌کنه', en: 'Waits for HTML parsing to finish before running' },
      ],
      correctIndex: 2,
      explanation: { fa: 'با `defer`، مرورگر دانلود رو هم‌زمان انجام می‌ده ولی اجرا رو نگه می‌داره تا DOM آماده شه.', en: '`defer` downloads in parallel and executes once the document is parsed.' },
    },
    quizzes: [
      {
        id: 'q-1-2w-1',
        question: { fa: 'صفت `defer` روی تگ `<script src="...">` چیکار می‌کنه؟', en: 'What does `defer` do on an external `<script>`?' },
        options: [
          { fa: 'کد رو کامل غیرفعال می‌کنه', en: 'Disables the script completely' },
          { fa: 'فایل CSS رو هم لود می‌کنه', en: 'Automatically loads CSS files' },
          { fa: 'صبر می‌کنه HTML کامل خونده شه، بعد کد رو اجرا می‌کنه', en: 'Waits for HTML parsing to finish before running' },
        ],
        correctIndex: 2,
        explanation: { fa: 'با `defer`، مرورگر دانلود رو هم‌زمان انجام می‌ده ولی اجرا رو نگه می‌داره تا DOM آماده شه.', en: '`defer` downloads in parallel and executes once the document is parsed.' },
      },
      {
        id: 'q-1-2w-2',
        question: { fa: 'آیا داخل فایل `main.js` باید تگ `<script>` نوشت؟', en: 'Should an external `main.js` file wrap code in `<script>` tags?' },
        options: [
          { fa: 'بله، همیشه لازمه', en: 'Yes, always' },
          { fa: 'نه، فقط کد خالص جاوااسکریپت', en: 'No—only raw JavaScript code' },
          { fa: 'فقط برای توابع', en: 'Only around functions' },
        ],
        correctIndex: 1,
        explanation: { fa: 'تگ `<script>` فقط مال فایل HTML هست؛ فایل `.js` باید خالص باشه.', en: '`<script>` belongs in HTML, never inside a `.js` file.' },
      },
    ],
    mdnPath: '/docs/Web/HTML/Reference/Elements/script',
  },
  {
    id: 'l-1-2',
    chapterId: 'ch-1',
    order: 3,
    minutes: 5,
    title: { fa: 'دیدن خروجی کد', en: 'Seeing output' },
    shortTitle: { fa: 'دیدن خروجی', en: 'Seeing output' },
    objective: {
      fa: 'با `console.log`، `console.warn`، `console.error` و `console.table` خروجی کدت رو دقیق ببینی.',
      en: 'Inspect values using `console.log`, `console.warn`, `console.error`, and `console.table`.',
    },
    explanation: [
      {
        fa: 'مثل مکانیکی که کاپوت رو بالا می‌زنه تا ببینه صدا از کجاست، برنامه‌نویس هم برای دیدن اتفاقات داخل کدش از **کنسول** استفاده می‌کنه. **کنسول** یه پنل متنی مخصوص توسعه‌دهنده‌ست که کاربر عادی نمی‌بینتش.',
        en: 'Like a mechanic popping the hood to see what is going on inside an engine, developers open the **console**—a hidden diagnostic panel that regular site visitors never see.',
      },
      {
        fa: 'پرکاربردترین دستور این بخش `console.log(...)` هست. هر مقداری رو که بین پرانتزش بذاری چاپ می‌کنه و اگه چند تا مقدار رو با کاما جدا کنی، همه رو کنار هم نشون می‌ده؛ مثل `console.log("Tea", 2, 60)`.',
        en: 'Your everyday tool is `console.log(...)`. Whatever you pass inside prints out, and comma-separated arguments print side by side—for example `console.log("Tea", 2, 60)`.',
      },
      {
        fa: 'برای وقتی که پیام مهم‌تره، کانال‌های جدا هم داریم: `console.warn(...)` برای هشدار زردرنگ و `console.error(...)` برای خطای قرمزرنگ. اگه یه لیست از شیءها داری (مثل لیست کالاها)، `console.table(...)` اون رو به‌صورت جدول مرتب می‌چینه.',
        en: 'When urgency differs, use dedicated channels: `console.warn(...)` for warnings and `console.error(...)` for errors. For lists of objects (such as a product list), `console.table(...)` renders neat columns.',
      },
      {
        fa: 'برعکسِ ابزارهای کنسول، روش‌های قدیمی مثل `alert()` صفحه رو قفل می‌کنن تا کاربر روی «باشه» بزنه، و `document.write()` اگه بعد از لود صفحه اجرا شه کل HTML رو پاک می‌کنه. توی برنامه‌های واقعی سراغ هیچ‌کدوم نرو.',
        en: 'Unlike console tools, old helpers like `alert()` freeze the page until dismissed, and `document.write()` wipes a finished page if called late. Leave both out of real projects.',
      },
    ],
    keyTakeaways: [
      { fa: 'برای دیدن مقدارها از `console.log(a, b)` استفاده کن؛ چند مقدار رو راحت کنار هم چاپ می‌کنه.', en: 'Pass one or multiple comma-separated values to `console.log`.' },
      { fa: '`console.table` برای خوندن آرایه‌ای از شیءها خیلی مرتب‌تره.', en: '`console.table` makes arrays of objects easy to scan.' },
      { fa: 'از `alert()` و `document.write()` برای خروجی روزمره دوری کن.', en: 'Skip `document.write()` and blocking `alert()` dialogs.' },
    ],
    syntax: `console.log("label:", value);\nconsole.table(items);`,
    miniExamples: [
      {
        title: { fa: 'چاپ چند مقدار با هم', en: 'Logging multiple values' },
        code: `const item = "Tea";\nconst qty = 2;\nconsole.log(item, qty, qty * 30);`,
        expectedOutput: 'Tea 2 60',
      },
      {
        title: { fa: 'هشدار و خطای کنسول', en: 'Warn and error channels' },
        code: `console.warn("Low battery");\nconsole.error("File missing");`,
        expectedOutput: 'Low battery\nFile missing',
      },
      {
        title: { fa: 'چاپ ساختارهای مدرن مثل Map و Set', en: 'Real console formatting' },
        code: `console.log(new Set(["a", "b"]));\nconsole.log([1, undefined, NaN]);`,
        expectedOutput: 'Set(2) { "a", "b" }\n[ 1, undefined, NaN ]',
      },
    ],
    gotchas: [
      {
        title: { fa: 'گذاشتن نقل‌قول دور عبارت ریاضی', en: 'Wrapping math in quotes inside `console.log`' },
        bad: `console.log("2 + 3");`,
        good: `console.log(2 + 3);`,
        why: { fa: 'وقتی `"2 + 3"` رو توی نقل‌قول می‌ذاری، عیناً همون متن چاپ می‌شه و اصلاً جمع حساب نمی‌شه.', en: 'Quotes print the literal text `"2 + 3"` instead of evaluating `5`.' },
      },
      {
        title: { fa: 'غلط املایی توی اسم `console` یا `log`', en: 'Typo in console method name' },
        bad: `console.lag("ready");`,
        good: `console.log("ready");`,
        why: { fa: 'متدی به اسم `lag` وجود نداره و بلافاصله خطای `TypeError: console.lag is not a function` می‌گیری.', en: '`lag` does not exist on `console`, so JS throws a `TypeError`.' },
      },
    ],
    walkthrough: [
      { line: 1, note: { fa: 'اسم شخص رو توی `name` نگه می‌داریم.', en: 'Store the name.' } },
      { line: 2, note: { fa: 'امتیاز عددی رو توی `score` می‌ذاریم.', en: 'Store the numeric score.' } },
      { line: 3, note: { fa: 'هر دو مقدار رو با کاما توی یه خط چاپ می‌کنیم.', en: 'Print both values in one call.' } },
      { line: 4, note: { fa: 'رشتهٔ ترکیبی `"Nima: 18"` رو توی `output` می‌سازیم.', en: 'Combine them into `"Nima: 18"` in `output`.' } },
    ],
    starterCode: `const name = "Nima";\nconst score = 18;\n// Print both name and score using console.log\nlet output = "";`,
    solutionCode: `const name = "Nima";\nconst score = 18;\nconsole.log(name, score);\nlet output = name + ": " + score;`,
    breakItCode: `console.lag("oops");`,
    breakItPrompt: { fa: 'یه غلط املایی توی اسم متد هست. اجراش کن، `TypeError` رو ببین و اسمش رو درست کن.', en: 'There is a typo in the console method. Run it, read the error, and fix it.' },
    testCode: `expect(output).toBe("Nima: 18");\nexpect(__logs.length).toBeGreaterThan(0);`,
    hint: { fa: 'هم `console.log(name, score)` بنویس و هم `output = name + ": " + score`.', en: 'Call `console.log(name, score)` and set `output` to `"Nima: 18"`.' },
    quiz: {
      id: 'q-1-2-1',
      question: { fa: 'خروجی `console.log("2 + 2")` چیه؟', en: 'What does `console.log("2 + 2")` print?' },
      options: [{ fa: '`4`', en: '`4`' }, { fa: 'خطا می‌ده', en: 'An error' }, { fa: '`2 + 2` (به‌عنوان متن)', en: '`2 + 2` (as text)' }],
      correctIndex: 2,
      explanation: { fa: 'چون بین نقل‌قوله، جاوااسکریپت اون رو متن خام می‌بینه و محاسبه‌ش نمی‌کنه.', en: 'Quotes create a string literal, so nothing is calculated.' },
    },
    quizzes: [
      {
        id: 'q-1-2-1',
        question: { fa: 'خروجی `console.log("2 + 2")` چیه؟', en: 'What does `console.log("2 + 2")` print?' },
        options: [{ fa: '`4`', en: '`4`' }, { fa: 'خطا می‌ده', en: 'An error' }, { fa: '`2 + 2` (به‌عنوان متن)', en: '`2 + 2` (as text)' }],
        correctIndex: 2,
        explanation: { fa: 'چون بین نقل‌قوله، جاوااسکریپت اون رو متن خام می‌بینه و محاسبه‌ش نمی‌کنه.', en: 'Quotes create a string literal, so nothing is calculated.' },
      },
      {
        id: 'q-1-2-2',
        question: { fa: 'برای دیدن تمیزِ یه آرایه از آبجکت‌ها کدوم متد بهتره؟', en: 'Which method displays an array of objects in columns?' },
        options: [{ fa: '`console.table()`', en: '`console.table()`' }, { fa: '`console.clear()`', en: '`console.clear()`' }, { fa: '`alert()`', en: '`alert()`' }],
        correctIndex: 0,
        explanation: { fa: '`console.table` داده‌های جدولی رو با ستون و ردیف مرتب نشون می‌ده.', en: '`console.table` formats structured data as rows and columns.' },
      },
    ],
    mdnPath: '/docs/Web/API/console/log_static',
  },
  {
    id: 'l-1-3',
    chapterId: 'ch-1',
    order: 4,
    minutes: 5,
    title: { fa: 'دستورها و قواعد نوشتن', en: 'Statements & syntax' },
    shortTitle: { fa: 'دستورها و نحو', en: 'Statements & syntax' },
    objective: {
      fa: 'بفهمی دستور (statement) چیه، فرقش با عبارت (expression) چیه و قواعد اسم‌گذاری متغیرها کدومان.',
      en: 'Tell statements from expressions and follow identifier, whitespace, and case-sensitivity rules.',
    },
    explanation: [
      {
        fa: 'یه برنامهٔ جاوااسکریپت دقیقاً مثل یه دستور پخت غذاست که مرحله‌به‌مرحله از بالا به پایین خونده می‌شه. به هر خط کاری که یه اتفاق می‌ندازه (مثلاً ذخیره کردن یه عدد یا چاپ کردن یه پیام)، می‌گیم **دستور (statement)**.',
        en: 'A JavaScript program works like a recipe read top to bottom. Every step that performs an action—such as storing a number or printing a message—is a **statement**.',
      },
      {
        fa: 'داخل دستورها معمولاً تکه‌هایی داریم که خودشون یه مقدار حساب می‌کنن؛ بهشون می‌گن **عبارت (expression)**. مثلاً `5 + 3` یه عبارته چون آخرش می‌شه `8`، اما `const total = 5 + 3;` کلش یه دستوره.',
        en: 'Inside statements sit pieces that compute a value, called **expressions**. For example, `5 + 3` is an expression because it yields `8`, while the whole line `const total = 5 + 3;` is a statement.',
      },
      {
        fa: 'به اسم‌هایی که برای متغیرها و توابع می‌ذاری می‌گن **شناسه (identifier)**. جاوااسکریپت به بزرگ و کوچیک بودن حروف حساسه: یعنی `score` و `Score` دو تا اسم کاملاً جدان. اسم شناسه هم نمی‌تونه با عدد شروع شه یا وسطش خط تیره `-` داشته باشه.',
        en: 'Names you give to variables and functions are **identifiers**. JavaScript is case-sensitive, so `score` and `Score` are completely separate. Identifiers cannot start with a digit or contain hyphens `-`.',
      },
      {
        fa: 'رسم رایج توی جاوااسکریپت روش **`camelCase`** هست: کلمهٔ اول با حروف کوچیک و اول کلمه‌های بعدی با حرف بزرگ، مثل `totalPrice` یا `firstName`. آخر دستورها هم گذاشتن سمی‌کالن `;` مرز هر دستور رو واضح نگه می‌داره.',
        en: 'The standard naming style is **`camelCase`**: start lowercase and capitalize each new word, as in `totalPrice` or `firstName`. Ending statements with semicolons `;` keeps boundaries unambiguous.',
      },
    ],
    keyTakeaways: [
      { fa: 'عبارت (expression) یه مقدار تولید می‌کنه؛ دستور (statement) یه کار انجام می‌ده.', en: 'Expressions produce values; statements perform actions.' },
      { fa: 'اسم‌گذاری رایج جاوااسکریپت `camelCase` هست (مثل `totalPrice`).', en: 'Use `camelCase` for variables and functions (e.g. `totalPrice`).' },
      { fa: 'حروف بزرگ و کوچیک فرق دارن: `city !== City`.', en: 'Identifiers are case-sensitive: `city` and `City` differ.' },
    ],
    syntax: `const price = 100;\nconst tax = 10;\nconst total = price + tax;`,
    miniExamples: [
      {
        title: { fa: 'چند دستور پشت سر هم', en: 'Sequential statements' },
        code: `const unit = 25;\nconst count = 3;\nconst subtotal = unit * count;\nconsole.log(subtotal);`,
        expectedOutput: '75',
      },
      {
        title: { fa: 'حساسیت به حروف بزرگ و کوچک', en: 'Case sensitivity in action' },
        code: `const name = "Sara";\nconst Name = "Reza";\nconsole.log(name, Name);`,
        expectedOutput: 'Sara Reza',
      },
    ],
    gotchas: [
      {
        title: { fa: 'شروع اسم متغیر با عدد', en: 'Starting an identifier with a digit' },
        bad: `const 1stPlace = "Sara";`,
        good: `const firstPlace = "Sara";`,
        why: { fa: 'اسم متغیر نمی‌تونه با عدد شروع شه؛ فقط حروف، `_` یا `$` برای کاراکتر اول مجازن.', en: 'Identifiers cannot start with a digit—start with a letter, `_`, or `$`.' },
      },
      {
        title: { fa: 'استفاده از خط تیره `-` توی اسم متغیر', en: 'Using a hyphen inside a variable name' },
        bad: `const user-age = 20;`,
        good: `const userAge = 20;`,
        why: { fa: 'جاوااسکریپت علامت `-` رو به‌عنوان منها می‌خونه، پس `user-age` براش معنی «`user` منهای `age`» می‌ده.', en: 'JavaScript reads `-` as subtraction, so `user-age` is invalid as a name.' },
      },
    ],
    walkthrough: [
      { line: 1, note: { fa: 'عرض مستطیل رو توی `width` ذخیره می‌کنیم.', en: 'Store the width.' } },
      { line: 2, note: { fa: 'ارتفاع رو توی `height` می‌ذاریم.', en: 'Store the height.' } },
      { line: 3, note: { fa: 'عبارت `width * height` حساب می‌شه و نتیجه توی `area` ذخیره می‌شه.', en: 'Evaluate the expression and store the product in `area`.' } },
      { line: 4, note: { fa: 'مقدار نهایی مساحت (`24`) رو چاپ می‌کنیم.', en: 'Log the computed area (`24`).' } },
    ],
    starterCode: `const width = 6;\nconst height = 4;\n// Compute area = width * height\nconst area = 0;\nconsole.log(area);`,
    solutionCode: `const width = 6;\nconst height = 4;\nconst area = width * height;\nconsole.log(area);`,
    breakItCode: `const total = 10;\nconsole.log(Total);`,
    breakItPrompt: { fa: 'توی خط دوم `T` بزرگ نوشته شده. اجراش کن و خطای `ReferenceError` رو ببین.', en: 'Line 2 capitalizes `Total`. Run it to see the `ReferenceError`, then match casing.' },
    testCode: `expect(area).toBe(24);`,
    hint: { fa: 'به‌جای `0` بنویس `width * height`.', en: 'Replace `0` with `width * height`.' },
    quiz: {
      id: 'q-1-3-1',
      question: { fa: 'کدوم اسم متغیر توی جاوااسکریپت معتبره؟', en: 'Which variable name is valid in JavaScript?' },
      options: [{ fa: '`1stItem`', en: '`1stItem`' }, { fa: '`firstItem`', en: '`firstItem`' }, { fa: '`first-item`', en: '`first-item`' }],
      correctIndex: 1,
      explanation: { fa: 'اسم متغیر نمی‌تونه با عدد شروع شه و خط تیره `-` هم علامت تفریق حساب می‌شه.', en: 'Names cannot start with a digit, and `-` is treated as subtraction.' },
    },
    quizzes: [
      {
        id: 'q-1-3-1',
        question: { fa: 'کدوم اسم متغیر توی جاوااسکریپت معتبره؟', en: 'Which variable name is valid in JavaScript?' },
        options: [{ fa: '`1stItem`', en: '`1stItem`' }, { fa: '`firstItem`', en: '`firstItem`' }, { fa: '`first-item`', en: '`first-item`' }],
        correctIndex: 1,
        explanation: { fa: 'اسم متغیر نمی‌تونه با عدد شروع شه و خط تیره `-` هم علامت تفریق حساب می‌شه.', en: 'Names cannot start with a digit, and `-` is treated as subtraction.' },
      },
      {
        id: 'q-1-3-2',
        question: { fa: 'تکه کد `5 + 3` چی هست؟', en: 'What is `5 + 3`?' },
        options: [{ fa: 'یه کامنت', en: 'A comment' }, { fa: 'یه خطای نحوی', en: 'A syntax error' }, { fa: 'یه عبارت (expression) چون مقدار تولید می‌کنه', en: 'An expression because it produces a value' }],
        correctIndex: 2,
        explanation: { fa: 'هر چیزی که به یه مقدار ختم شه (مثل `5 + 3` که می‌شه `8`) یه عبارته.', en: 'Anything that evaluates to a value is an expression.' },
      },
    ],
    mdnPath: '/docs/Web/JavaScript/Guide/Grammar_and_types',
  },
  {
    id: 'l-1-9c',
    chapterId: 'ch-1',
    order: 5,
    minutes: 4,
    title: { fa: 'کامنت گذاشتن توی کد', en: 'Writing useful comments' },
    shortTitle: { fa: 'کامنت‌ها', en: 'Comments' },
    objective: {
      fa: 'با `//` و `/* ... */` یادداشت‌های کوتاه و به‌دردبخور بنویسی که دلیل کد رو توضیح بدن.',
      en: 'Use `//` and `/* ... */` comments to explain *why*, not what obvious code already says.',
    },
    explanation: [
      {
        fa: 'حتماً برات پیش اومده دو هفته بعد یه برگه از جزوهٔ خودت رو برداری و ندونی چرا اون عدد خاص رو نوشتی. توی برنامه‌نویسی هم دقیقاً همینه! **کامنت** یادداشتیه که فقط برای آدم‌هاست و جاوااسکریپت موقع اجرا کامل نادیده‌ش می‌گیره.',
        en: 'Ever open old notes two weeks later and wonder why you wrote a strange number down? Code feels the exact same way. A **comment** is a note written for humans that JavaScript completely ignores when running.',
      },
      {
        fa: 'دو شکل کامنت داریم. دوتا اسلش `//` از همون‌جا تا آخر اون خط رو کامنت می‌کنه؛ مثل `// shipping is free over 500`. اگه توضیحت چند خط می‌شه یا می‌خوای وسط یه خط بیاد، از `/* ... */` استفاده کن.',
        en: 'You have two comment styles. Double slashes `//` comment out the rest of a single line, like `// shipping is free over 500`. When a note spans multiple lines, wrap it in `/* ... */`.',
      },
      {
        fa: 'کامنت یه کاربرد روزمرهٔ دیگه هم داره: وقتی وسط پیدا کردن یه باگ هستی، می‌تونی موقتاً قبل یه خط `//` بذاری تا اجرا نشه؛ بدون این‌که پاکش کنی. بعد که مطمئن شدی، اسلش‌ها رو برمی‌داری.',
        en: 'Comments also help while hunting bugs: put `//` in front of a line to temporarily skip it without deleting it, then uncomment it once you verify what changed.',
      },
      {
        fa: 'بهترین کامنت **چرا** رو می‌گه، نه **چی** رو. کنار `x += 1` نوشتن «یکی به x اضافه کن» فقط شلوغ‌کاریه؛ ولی نوشتن «ردیف‌ها برای کاربر از ۱ شروع می‌شن، نه ۰» واقعاً یه روز نجاتت می‌ده.',
        en: 'Strong comments explain **why**, not **what**. Writing "add 1 to x" beside `x += 1` just adds clutter, whereas noting "user row labels start at 1 instead of 0" saves real debugging time later.',
      },
    ],
    keyTakeaways: [
      { fa: '`//` تا آخر همون خط رو کامنت می‌کنه.', en: '`//` comments out the remainder of the line.' },
      { fa: '`/* ... */` می‌تونه چند خط رو پوشش بده؛ حتماً با `*/` ببندش.', en: '`/* ... */` spans multiple lines—always close it with `*/`.' },
      { fa: 'توی کامنت دلیل تصمیم یا قانون خاص رو بنویس، نه ترجمهٔ خط کد.', en: 'Document intent and edge cases rather than restating syntax.' },
    ],
    syntax: `// Single-line note\n/* Multi-line\n   note */`,
    miniExamples: [
      {
        title: { fa: 'کامنت برای توضیح دلیل', en: 'Explaining a rule' },
        code: `// Free shipping starts at 500\nconst subtotal = 520;\nconst shipping = subtotal >= 500 ? 0 : 40;\nconsole.log(shipping);`,
        expectedOutput: '0',
      },
      {
        title: { fa: 'موقتاً غیرفعال کردن یه خط', en: 'Disabling a line while testing' },
        code: `let count = 10;\n// count = 999;\nconsole.log(count);`,
        expectedOutput: '10',
      },
    ],
    gotchas: [
      {
        title: { fa: 'فراموش کردن بستن `/*`', en: 'Leaving a block comment open' },
        bad: `/* Start note\nconst a = 5;\nconsole.log(a);`,
        good: `/* Start note */\nconst a = 5;\nconsole.log(a);`,
        why: { fa: 'اگه `*/` رو نذاری، همهٔ خط‌های پایین‌تر هم کامنت حساب می‌شن و اجرا نمی‌شن.', en: 'An unclosed `/*` swallows the rest of the file or causes a `SyntaxError`.' },
      },
      {
        title: { fa: 'گذاشتن کامنت‌های اضافی که فقط کد رو تکرار می‌کنن', en: 'Using HTML comments inside JS' },
        bad: `<!-- old note -->\nconst total = 10;`,
        good: `// Keep starting balance at 10\nconst total = 10;`,
        why: { fa: 'تگ `<!-- -->` کامنت HTML هست، نه جاوااسکریپت؛ توی فایل `.js` خطای نحوی می‌سازه.', en: '`<!-- -->` is HTML comment syntax and breaks inside JavaScript.' },
      },
    ],
    walkthrough: [
      { line: 1, note: { fa: 'متغیر `total` رو با مقدار اولیهٔ `100` تعریف می‌کنیم.', en: 'Initialize `total` to `100`.' } },
      { line: 2, note: { fa: 'خط `total = 0;` رو با `//` کامنت می‌کنیم تا دیگه اجرا نشه.', en: 'Comment out `total = 0;` so it is skipped.' } },
      { line: 3, note: { fa: 'چون خط قبلی کامنت شده، همون `100` چاپ می‌شه.', en: 'Logs `100` since the reset line is commented out.' } },
    ],
    starterCode: `let total = 100;\n// Comment out the next line so total stays 100\ntotal = 0;\nconsole.log(total);`,
    solutionCode: `let total = 100;\n// total = 0;\nconsole.log(total);`,
    breakItCode: `/* missing closer\nconst x = 42;\nconsole.log(x);`,
    breakItPrompt: { fa: 'بلاک کامنت بسته نشده. اجراش کن، خطا رو ببین و `*/` رو بذار.', en: 'The block comment is unclosed. Run it and add the missing `*/`.' },
    testCode: `expect(total).toBe(100);`,
    hint: { fa: 'اول خط `total = 0;` دوتا اسلش `//` بذار.', en: 'Prefix `total = 0;` with `//`.' },
    quiz: {
      id: 'q-1-9c-1',
      question: { fa: 'کدوم نوع کامنت برای چند خط استفاده می‌شه؟', en: 'Which syntax starts a multi-line comment?' },
      options: [{ fa: '`// ... //`', en: '`// ... //`' }, { fa: '`<!-- ... -->`', en: '`<!-- ... -->`' }, { fa: '`/* ... */`', en: '`/* ... */`' }],
      correctIndex: 2,
      explanation: { fa: 'توی جاوااسکریپت کامنت چندخطی با `/*` شروع می‌شه و با `*/` تموم می‌شه.', en: 'Block comments in JS begin with `/*` and end with `*/`.' },
    },
    quizzes: [
      {
        id: 'q-1-9c-1',
        question: { fa: 'کدوم نوع کامنت برای چند خط استفاده می‌شه؟', en: 'Which syntax starts a multi-line comment?' },
        options: [{ fa: '`// ... //`', en: '`// ... //`' }, { fa: '`<!-- ... -->`', en: '`<!-- ... -->`' }, { fa: '`/* ... */`', en: '`/* ... */`' }],
        correctIndex: 2,
        explanation: { fa: 'توی جاوااسکریپت کامنت چندخطی با `/*` شروع می‌شه و با `*/` تموم می‌شه.', en: 'Block comments in JS begin with `/*` and end with `*/`.' },
      },
      {
        id: 'q-1-9c-2',
        question: { fa: 'یه کامنت خوب چی رو توضیح می‌ده؟', en: 'What should a good comment explain?' },
        options: [{ fa: 'ترجمهٔ خط‌به‌خط همهٔ دستورها', en: 'A word-for-word copy of the code' }, { fa: 'دلیلِ نوشتن اون کد یا نکتهٔ خاصش', en: 'Why the code exists or any subtle rule' }, { fa: 'تاریخ ویرایش فایل', en: 'The file edit date' }],
        correctIndex: 1,
        explanation: { fa: 'کد خودش نشون می‌ده چی داره انجام می‌شه؛ کامنت باید دلیل تصمیم رو روشن کنه.', en: 'Code shows what happens; comments explain why.' },
      },
    ],
    mdnPath: '/docs/Web/JavaScript/Guide/Grammar_and_types#comments',
  },
];
