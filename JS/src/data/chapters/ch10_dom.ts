import type { Chapter, Lesson } from '../../types';

export const CH10_META: Chapter = {
  id: 'ch-10',
  number: '10',
  title: { fa: 'کار با صفحه (DOM)', en: 'The Page (DOM)' },
  description: {
    fa: 'انتخاب و تغییر عناصر HTML، ساخت المان جدید، رویدادها، event delegation، فرم‌ها و انیمیشن.',
    en: 'Select, update, and create elements, handle events and delegation, validate forms, and animate UI.',
  },
};

const BASE_CSS = `body { background: #141414; color: #f4f4f4; font-family: system-ui, sans-serif; padding: 14px; font-size: 13px; }\n.badge { display: inline-block; padding: 2px 8px; border: 1px solid #d1bc8c; color: #d1bc8c; border-radius: 2px; }\nbutton { background: #1f1f1f; color: #fff; border: 1px solid #3a3a3a; padding: 5px 10px; border-radius: 2px; cursor: pointer; }\nbutton:hover { border-color: #d1bc8c; }\nul { padding-inline-start: 18px; }\n.done { text-decoration: line-through; color: #8a8a8a; }\n.box { width: 48px; height: 24px; background: #d1bc8c; border-radius: 2px; transition: transform 0.25s; }`;

export const CH10_LESSONS: Lesson[] = [
  {
    id: 'l-9-1',
    chapterId: 'ch-10',
    order: 58,
    minutes: 5,
    title: { fa: 'انتخاب عناصر با `querySelector`', en: 'Selecting elements in the DOM' },
    shortTitle: { fa: 'انتخاب عناصر', en: 'Select elements' },
    objective: {
      fa: 'با `querySelector` و `querySelectorAll` هر عنصری رو توی صفحه پیدا کنی و بخونی.',
      en: 'Locate single elements or node lists reliably using CSS selectors.',
    },
    explanation: [
      {
        fa: 'تصور کن یه صفحهٔ HTML مثل شجره‌نامهٔ یه خونواده‌ست: `<body>` پدربزرگه و تیترها، دکمه‌ها و لیست‌ها همگی بچه‌ها و نوه‌هاش هستن. وقتی مرورگر HTML رو می‌خونه، ازش یه درخت زنده می‌سازه به اسم **DOM** (Document Object Model). جاوااسکریپت از طریق شیء **`document`** می‌تونه هر شاخه‌ای از این درخت رو پیدا کنه و تغییر بده.',
        en: 'Picture an HTML page as a family tree: `<body>` is the root and every heading, button, and list item branches off it. When the browser loads HTML, it builds that live tree—the **DOM**—and exposes it to JavaScript through **`document`**.',
      },
      {
        fa: 'برای پیدا کردن اولین عنصر، از **`document.querySelector(selector)`** استفاده کن و همون سلکتورهای آشنای CSS رو بده: `#heading` برای `id`، `.item` برای کلاس و `li` برای نام تگ.',
        en: 'To grab the first matching element, call **`document.querySelector(selector)`** using any CSS selector you already know: `#heading` for an ID, `.item` for a class, or `li` for a tag name.',
      },
      {
        fa: 'اگه همهٔ موارد مطابق رو می‌خوای (مثلاً کل آیتم‌های یه لیست)، **`document.querySelectorAll(".item")`** یه لیست گره (NodeList) برمی‌گردونه که می‌تونی با `for...of` یا `.length` روش کار کنی. همچنین می‌تونی روی یه عنصر خاص هم جستجو کنی (`list.querySelector(".item")`) تا فقط داخل همون بخش بگرده.',
        en: 'To grab every match, use **`document.querySelectorAll(".item")`**. You can read `.length` or loop over it with `for...of`. You can also scope searches to a parent element (`list.querySelector(".item")`) to search only inside that section.',
      },
      {
        fa: 'یه قانون ایمنی خیلی مهم: اگه عنصر موردنظرت توی صفحه نباشه، `querySelector` خطا نمی‌ده؛ **`null`** برمی‌گردونه! پس قبل از خوندن `el.textContent` همیشه با `if (el)` یا `el?.textContent` مطمئن شو که واقعاً پیداش کرده.',
        en: 'One essential safety rule: when nothing matches, `querySelector` returns **`null`** rather than throwing. Always guard access with `if (el)` or optional chaining (`el?.textContent`).',
      },
    ],
    keyTakeaways: [
      { fa: 'اگه عنصری پیدا نشه، `querySelector` مقدار `null` برمی‌گردونه — پس قبل از استفاده چکش کن.', en: 'Always check for `null` before reading properties off a selected element.' },
      { fa: 'روی نتیجهٔ `querySelectorAll` می‌تونی با `for...of` یا `Array.from()` پیمایش کنی.', en: 'Iterate `querySelectorAll` results cleanly with `for...of` or `[...nodes]`.' },
    ],
    syntax: `const title = document.querySelector("#heading");\nconst items = document.querySelectorAll(".item");`,
    hasDomPreview: true,
    htmlTemplate: `<h3 id="heading">Daily Notes</h3>\n<ul id="list">\n  <li class="item">Read docs</li>\n  <li class="item">Write code</li>\n</ul>`,
    cssTemplate: BASE_CSS,
    miniExamples: [
      {
        title: { fa: 'انتخاب با `id` و کلاس', en: 'Selecting by ID and class' },
        code: `const h = document.querySelector("#heading");\nconst items = document.querySelectorAll(".item");\nconsole.log(h?.textContent, items.length);`,
        expectedOutput: 'Daily Notes 2',
      },
      {
        title: { fa: 'انتخاب داخل یه عنصر مشخص', en: 'Scoped selection' },
        code: `const list = document.getElementById("list");\nconst first = list.querySelector(".item");\nconsole.log(first?.textContent);`,
        expectedOutput: 'Read docs',
      },
    ],
    gotchas: [
      {
        title: { fa: 'جا انداختن `#` یا `.` توی `querySelector`', en: 'Forgetting `#` or `.` in `querySelector`' },
        bad: `const el = document.querySelector("heading");\nconsole.log(el);`,
        good: `const el = document.querySelector("#heading");\nconsole.log(el?.textContent);`,
        why: { fa: 'بدون `#`، مرورگر دنبال تگ `<heading>` می‌گرده و `null` برمی‌گردونه.', en: 'Without `#`, `querySelector` searches for a tag name instead of an ID.' },
      },
      {
        title: { fa: 'نوشتن `#` توی `getElementById`', en: 'Adding `#` inside `getElementById`' },
        bad: `const list = document.getElementById("#list");\nconsole.log(list);`,
        good: `const list = document.getElementById("list");\nconsole.log(list?.tagName);`,
        why: { fa: '`getElementById` خودش می‌دونه دنبال `id` می‌گرده، پس علامت `#` رو نباید بذاری.', en: '`getElementById` takes a bare ID name with no leading `#`.' },
      },
    ],
    walkthrough: [
      { line: 2, note: { fa: '`querySelectorAll(".item")` همهٔ تگ‌های دارای کلاس `item` رو جمع می‌کنه و `.length` تعدادشون رو برمی‌گردونه.', en: 'Collects all `.item` elements and returns their count via `.length`.' } },
      { line: 4, note: { fa: 'خروجی `items: 2` چاپ می‌شه.', en: 'Logs the matched item count (`2`).' } },
    ],
    starterCode: `function countItems() {\n  // Return the count of elements matching ".item"\n  return 0;\n}\nconsole.log("items:", countItems());`,
    solutionCode: `function countItems() {\n  return document.querySelectorAll(".item").length;\n}\nconsole.log("items:", countItems());`,
    breakItCode: `const items = document.querySelectorAll(".item");\nfor (const el of items) console.log(el.textContent);`,
    breakItPrompt: { fa: 'سلکتور `".item"` رو به `"#heading"` تغییر بده و خروجی رو ببین.', en: 'Switch `".item"` to `"#heading"` and inspect its text.' },
    testCode: `expect(countItems()).toBe(2);`,
    hint: { fa: 'بنویس `return document.querySelectorAll(".item").length;`.', en: 'Return `document.querySelectorAll(".item").length`.' },
    quiz: {
      id: 'q-9-1-1',
      question: { fa: 'اگه `querySelector(".missing")` چیزی پیدا نکنه چی برمی‌گردونه؟', en: 'What does `querySelector(".missing")` return when nothing matches?' },
      options: [{ fa: 'یه آرایهٔ خالی `[]`', en: 'An empty array `[]`' }, { fa: '`null`', en: '`null`' }, { fa: 'خطای `SyntaxError`', en: 'Throws `SyntaxError`' }],
      correctIndex: 1,
      explanation: { fa: 'برای همین بهتره قبل از خوندن `el.textContent` وجودش رو چک کنی.', en: 'No match returns `null`, so guard with `if (el)` or `?.`.' },
    },
    quizzes: [
      {
        id: 'q-9-1-1',
        question: { fa: 'اگه `querySelector(".missing")` چیزی پیدا نکنه چی برمی‌گردونه؟', en: 'What does `querySelector(".missing")` return when nothing matches?' },
        options: [{ fa: 'یه آرایهٔ خالی `[]`', en: 'An empty array `[]`' }, { fa: '`null`', en: '`null`' }, { fa: 'خطای `SyntaxError`', en: 'Throws `SyntaxError`' }],
        correctIndex: 1,
        explanation: { fa: 'برای همین بهتره قبل از خوندن `el.textContent` وجودش رو چک کنی.', en: 'No match returns `null`, so guard with `if (el)` or `?.`.' },
      },
      {
        id: 'q-9-1-2',
        question: { fa: 'برای انتخاب همهٔ عناصر دارای کلاس `.card` کدوم درسته؟', en: 'Which selects all elements with class `card`?' },
        options: [{ fa: '`document.querySelector("card")`', en: '`document.querySelector("card")`' }, { fa: '`document.getElementById(".card")`', en: '`document.getElementById(".card")`' }, { fa: '`document.querySelectorAll(".card")`', en: '`document.querySelectorAll(".card")`' }],
        correctIndex: 2,
        explanation: { fa: '`querySelectorAll` با نقطه `.` همهٔ موارد مطابق رو برمی‌گردونه.', en: '`querySelectorAll(".card")` returns all matching elements.' },
      },
    ],
    mdnPath: '/docs/Web/API/Document/querySelector',
  },
  {
    id: 'l-9-2',
    chapterId: 'ch-10',
    order: 59,
    minutes: 5,
    title: { fa: 'تغییر متن، کلاس و ویژگی‌ها', en: 'Updating text, classes & attributes' },
    shortTitle: { fa: 'تغییر متن و کلاس', en: 'Update elements' },
    objective: {
      fa: 'متن رو امن با `textContent` عوض کنی و ظاهر عنصر رو با `classList` و `setAttribute` کنترل کنی.',
      en: 'Safely update text with `textContent` and toggle visual state via `classList` and attributes.',
    },
    explanation: [
      {
        fa: 'بعد از اینکه یه عنصر رو پیدا کردی، وقت تغییر دادنش می‌رسه: مثلاً متن «در حال انتظار» بشه «ذخیره شد» یا رنگ یه برچسب عوض بشه. مهم‌ترین قانون امنیتی DOM اینه: برای گذاشتن متن ساده همیشه **`textContent`** رو به `innerHTML` ترجیح بده.',
        en: 'Once you select an element, you usually want to change its text or visual state. The #1 safety rule in DOM scripting: always use **`textContent`** instead of `innerHTML` when inserting plain text.',
      },
      {
        fa: 'چرا؟ چون `innerHTML` هر تگ HTML یا اسکریپتی که توی متن باشه رو اجرا می‌کنه و اگه متن از کاربر بیاد، راه رو برای حملهٔ تزریق کد (**XSS**) باز می‌کنه. ولی `textContent` همه‌چیز رو فقط به‌شکل متن بی‌خطر نشون می‌ده و سریع‌تر هم هست.',
        en: '`innerHTML` parses HTML tags and can introduce cross-site scripting (**XSS**) bugs if data comes from users. `textContent` renders every character strictly as harmless text and runs faster too.',
      },
      {
        fa: 'برای تغییر ظاهر، به‌جای پر کردن کد جاوااسکریپت با رنگ و فونت، استایل‌ها رو توی CSS بذار و با **`classList`** فقط کلاس‌ها رو کم و زیاد کن: `el.classList.add("done")`، `el.classList.remove("done")` و `el.classList.toggle("done")` که اگه نباشه می‌ذاره و اگه باشه برمی‌داره.',
        en: 'To change appearance cleanly, keep visual rules in CSS and switch classes with **`classList.add`**, **`remove`**, and **`toggle`**. `toggle` adds the class if missing and removes it if already present.',
      },
      {
        fa: 'برای ویژگی‌های HTML (مثل `aria-busy` یا `data-state`) هم از **`setAttribute(name, value)`** و **`getAttribute(name)`** استفاده کن. برای ویژگی‌های `data-*` یه میانبر تمیز هم هست: `el.dataset.state`.',
        en: 'Use **`setAttribute(name, value)`** and **`getAttribute(name)`** for HTML attributes such as `aria-busy` or `data-state`. Custom `data-*` attributes also map cleanly to `el.dataset`.',
      },
    ],
    keyTakeaways: [
      { fa: '`element.dataset.id` به ویژگی `data-id="..."` توی HTML وصل می‌شه.', en: '`el.dataset.role` maps directly to `data-role` attributes.' },
      { fa: '`classList.toggle("done")` اگه کلاس باشه برش می‌داره و اگه نباشه اضافه‌ش می‌کنه.', en: '`classList.toggle` flips a class on and off in one call.' },
    ],
    syntax: `el.textContent = "Saved";\nel.classList.add("active");\nel.setAttribute("aria-busy", "false");`,
    hasDomPreview: true,
    htmlTemplate: `<p id="status">Waiting</p>\n<span id="badge" class="badge">draft</span>`,
    cssTemplate: BASE_CSS,
    miniExamples: [
      {
        title: { fa: 'به‌روزرسانی `textContent` و `classList`', en: 'Updating text & toggling classes' },
        code: `const status = document.querySelector("#status");\nstatus.textContent = "Ready";\nstatus.classList.add("done");\nconsole.log(status.textContent, status.classList.contains("done"));`,
        expectedOutput: 'Ready true',
      },
      {
        title: { fa: 'تنظیم `setAttribute` و خواندن `getAttribute`', en: 'Setting attributes' },
        code: `const badge = document.querySelector("#badge");\nbadge.setAttribute("data-state", "published");\nconsole.log(badge.getAttribute("data-state"));`,
        expectedOutput: 'published',
      },
    ],
    gotchas: [
      {
        title: { fa: 'استفاده از `innerHTML` برای متن خام کاربر', en: 'Using `innerHTML` for untrusted text' },
        bad: `const el = document.querySelector("#status");\nel.innerHTML = "<b>hi</b>"; // parses HTML`,
        good: `const el = document.querySelector("#status");\nel.textContent = "hi";\nconsole.log(el.textContent);`,
        why: { fa: '`innerHTML` تگ‌های HTML و اسکریپت رو تفسیر می‌کنه و امن نیست.', en: '`innerHTML` parses HTML markup, creating XSS risks for user data.' },
      },
      {
        title: { fa: 'گذاشتن نقطه `.` قبل از اسم کلاس توی `classList`', en: 'Passing a leading `.` to `classList.add`' },
        bad: `const el = document.querySelector("#badge");\nel.classList.add(".active");`,
        good: `const el = document.querySelector("#badge");\nel.classList.add("active");\nconsole.log(el.classList.contains("active"));`,
        why: { fa: 'برخلاف `querySelector`، متدهای `classList` اسم خالص کلاس می‌خوان، بدون نقطه.', en: '`classList` expects bare class names without CSS dot prefixes.' },
      },
    ],
    walkthrough: [
      { line: 2, note: { fa: 'عنصر `#badge` رو از صفحه می‌گیریم.', en: 'Selects the `#badge` element.' } },
      { line: 3, note: { fa: 'متن برچسب با `textContent` به‌صورت امن به `"published"` عوض می‌شه.', en: 'Safely replaces the badge text with `"published"`.' } },
      { line: 4, note: { fa: 'کلاس `"active"` به عنصر اضافه می‌شه.', en: 'Adds the `"active"` CSS class via `classList`.' } },
      { line: 5, note: { fa: 'خود عنصر برگردونده می‌شه تا تست بتونه مقدارش رو بررسی کنه.', en: 'Returns the updated element for verification.' } },
    ],
    starterCode: `function markPublished() {\n  const badge = document.querySelector("#badge");\n  // Set textContent to "published" and add class "active"\n  return badge;\n}\nmarkPublished();\nconsole.log(document.querySelector("#badge").textContent);`,
    solutionCode: `function markPublished() {\n  const badge = document.querySelector("#badge");\n  badge.textContent = "published";\n  badge.classList.add("active");\n  return badge;\n}\nmarkPublished();\nconsole.log(document.querySelector("#badge").textContent);`,
    breakItCode: `const p = document.querySelector("#status");\np.classList.toggle("done");\nconsole.log(p.classList.contains("done"));`,
    breakItPrompt: { fa: '`p.classList.toggle("done")` رو یه بار دیگه هم صدا بزن و ببین مقدارش برمی‌گرده به `false`.', en: 'Call `toggle("done")` a second time and verify it flips back to `false`.' },
    testCode: `const b = markPublished();\nexpect(b.textContent).toBe("published");\nexpect(b.classList.contains("active")).toBe(true);`,
    hint: { fa: 'بنویس `badge.textContent = "published";` و `badge.classList.add("active");`.', en: 'Set `badge.textContent = "published"` and call `badge.classList.add("active")`.' },
    quiz: {
      id: 'q-9-2-1',
      question: { fa: 'برای گذاشتن متن سادهٔ کاربر داخل صفحه کدوم خاصیت امن‌تره؟', en: 'Which property is safer for inserting plain user text?' },
      options: [{ fa: '`textContent`', en: '`textContent`' }, { fa: '`innerHTML`', en: '`innerHTML`' }, { fa: '`outerHTML`', en: '`outerHTML`' }],
      correctIndex: 0,
      explanation: { fa: '`textContent` هیچ تگ HTMLای رو اجرا نمی‌کنه.', en: '`textContent` always escapes markup as plain text.' },
    },
    quizzes: [
      {
        id: 'q-9-2-1',
        question: { fa: 'برای گذاشتن متن سادهٔ کاربر داخل صفحه کدوم خاصیت امن‌تره؟', en: 'Which property is safer for inserting plain user text?' },
        options: [{ fa: '`textContent`', en: '`textContent`' }, { fa: '`innerHTML`', en: '`innerHTML`' }, { fa: '`outerHTML`', en: '`outerHTML`' }],
        correctIndex: 0,
        explanation: { fa: '`textContent` هیچ تگ HTMLای رو اجرا نمی‌کنه.', en: '`textContent` always escapes markup as plain text.' },
      },
      {
        id: 'q-9-2-2',
        question: { fa: 'کار `el.classList.toggle("open")` چیه؟', en: 'What does `el.classList.toggle("open")` do?' },
        options: [{ fa: 'همهٔ کلاس‌ها رو پاک می‌کنه', en: 'Removes all classes' }, { fa: 'اگه کلاس نباشه اضافه می‌کنه و اگه باشه حذفش می‌کنه', en: 'Adds the class if absent, removes it if present' }, { fa: 'فقط رنگ متن رو عوض می‌کنه', en: 'Only changes text color' }],
        correctIndex: 1,
        explanation: { fa: 'یه میانبر تمیز برای دکمه‌ها، منوها و حالت‌های دووضعیتی هست.', en: 'Perfect for toggling menus, drawers, and active states.' },
      },
    ],
    mdnPath: '/docs/Web/API/Element/classList',
  },
  {
    id: 'l-9-3',
    chapterId: 'ch-10',
    order: 60,
    minutes: 5,
    title: { fa: 'ساخت و حذف عناصر DOM', en: 'Creating & removing elements' },
    shortTitle: { fa: 'ساخت عناصر', en: 'Create elements' },
    objective: {
      fa: 'با `document.createElement` و `append` عناصر جدید بسازی و با `remove()` پاکشون کنی.',
      en: 'Build DOM nodes programmatically, insert them efficiently, and remove obsolete ones.',
    },
    explanation: [
      {
        fa: 'فرض کن یه اپ یادداشت داری و کاربر یه کار جدید اضافه می‌کنه. نمی‌تونی همهٔ آیتم‌های آینده رو از قبل توی HTML بنویسی؛ باید با جاوااسکریپت گره (element) جدید بسازی و به صفحه بچسبونی.',
        en: 'In a dynamic todo app, you cannot hardcode future items in HTML. JavaScript lets you build fresh DOM nodes on demand and plug them into the page.',
      },
      {
        fa: 'روش استاندارد سه قدم ساده‌ست: ۱) با **`document.createElement("li")`** تگ رو توی حافظه بساز، ۲) متنش و کلاسش رو بذار (`li.textContent = text`)، ۳) با **`ul.append(li)`** وصلش کن به صفحه. یادت باشه تا قدم سوم انجام نشه، عنصر توی صفحه دیده نمی‌شه!',
        en: 'The standard recipe has three steps: 1) create the detached node with **`document.createElement("li")`**, 2) set its text and classes, 3) insert it into the DOM with **`ul.append(li)`**.',
      },
      {
        fa: 'اگه می‌خوای ۵۰ تا آیتم رو یه دفعه اضافه کنی، به‌جای ۵۰ بار دستکاری صفحه، اول همه‌شون رو بریز توی **`document.createDocumentFragment()`** (یه ظرف موقت سبک توی حافظه) و آخرش فقط یه بار `ul.append(frag)` بزن تا مرورگر فقط یه بار صفحه رو دوباره بچینه.',
        en: 'When inserting dozens of nodes at once, gather them inside a **`DocumentFragment`** first and call `ul.append(frag)` once—so the browser computes layout only one time.',
      },
      {
        fa: 'برای حذف یه عنصر هم خیلی ساده‌ست: **`el.remove()`**. اگه هم خواستی کل محتوای یه لیست رو یه جا خالی کنی، بنویس **`ul.replaceChildren()`**.',
        en: 'Removing a node is just **`el.remove()`**. To wipe every child inside a container cleanly, call **`ul.replaceChildren()`**.',
      },
    ],
    keyTakeaways: [
      { fa: 'برای خالی کردن یه لیست می‌تونی از `list.replaceChildren()` استفاده کنی.', en: 'Clear children cleanly with `list.replaceChildren()`.' },
      { fa: 'برای حذف یه عنصر فقط بنویس `el.remove()`.', en: 'Remove an element directly with `el.remove()`.' },
    ],
    syntax: `const li = document.createElement("li");\nli.textContent = "New task";\nlist.append(li);`,
    hasDomPreview: true,
    htmlTemplate: `<ul id="todos">\n  <li>Initial</li>\n</ul>`,
    cssTemplate: BASE_CSS,
    miniExamples: [
      {
        title: { fa: 'ساخت و اضافه کردن یه `<li>`', en: 'Creating and appending a list item' },
        code: `const ul = document.querySelector("#todos");\nconst li = document.createElement("li");\nli.textContent = "Practice DOM";\nul.append(li);\nconsole.log(ul.children.length, ul.children[1].textContent);`,
        expectedOutput: '2 Practice DOM',
      },
      {
        title: { fa: 'درج گروهی با `DocumentFragment`', en: 'Batch insert with `DocumentFragment`' },
        code: `const ul = document.querySelector("#todos");\nconst frag = document.createDocumentFragment();\nfor (const label of ["A", "B"]) {\n  const li = document.createElement("li");\n  li.textContent = label;\n  frag.append(li);\n}\nul.append(frag);\nconsole.log(ul.children.length);`,
        expectedOutput: '3',
      },
    ],
    gotchas: [
      {
        title: { fa: 'فراموش کردن `append` بعد از `createElement`', en: 'Creating an element without appending it' },
        bad: `const li = document.createElement("li");\nli.textContent = "Orphan";\nconsole.log(document.querySelectorAll("li").length);`,
        good: `const li = document.createElement("li");\nli.textContent = "Added";\ndocument.querySelector("#todos").append(li);\nconsole.log(document.querySelectorAll("li").length);`,
        why: { fa: 'عنصر جدید تا وقتی `append` نشه فقط توی حافظه‌ست و توی صفحه دیده نمی‌شه.', en: 'Newly created nodes stay detached until appended to the document.' },
      },
      {
        title: { fa: 'تکرار `appendChild` روی همون عنصر با تصور اینکه کپی می‌شه', en: 'Appending the same node twice expecting a copy' },
        bad: `const ul = document.querySelector("#todos");\nconst li = document.createElement("li");\nli.textContent = "Once";\nul.append(li);\nul.append(li);`,
        good: `const ul = document.querySelector("#todos");\nfor (const t of ["One", "Two"]) {\n  const li = document.createElement("li");\n  li.textContent = t;\n  ul.append(li);\n}\nconsole.log(ul.children.length);`,
        why: { fa: 'یه گره DOM فقط یه جا توی درخت می‌تونه باشه؛ دومین `append` اونو جابه‌جا می‌کنه نه کپی.', en: 'A DOM node can only exist in one place; appending it again moves it instead of cloning.' },
      },
    ],
    walkthrough: [
      { line: 2, note: { fa: 'لیست هدف `#todos` انتخاب می‌شه.', en: 'Selects the target `#todos` list.' } },
      { line: 3, note: { fa: 'یه عنصر `<li>` جدید توی حافظه ساخته می‌شه.', en: 'Creates a detached `<li>` element.' } },
      { line: 4, note: { fa: 'متن ورودی به‌صورت امن داخلش گذاشته می‌شه.', en: 'Assigns plain text safely via `textContent`.' } },
      { line: 5, note: { fa: 'عنصر جدید به انتهای `#todos` وصل می‌شه تا توی صفحه دیده بشه.', en: 'Inserts the new `<li>` into the visible DOM.' } },
    ],
    starterCode: `function addTodo(text) {\n  const ul = document.querySelector("#todos");\n  // Create an <li>, set its textContent to text, append it to ul, and return it\n  return null;\n}\nconst added = addTodo("Ship v1");\nconsole.log(document.querySelectorAll("li").length, added?.textContent);`,
    solutionCode: `function addTodo(text) {\n  const ul = document.querySelector("#todos");\n  const li = document.createElement("li");\n  li.textContent = text;\n  ul.append(li);\n  return li;\n}\nconst added = addTodo("Ship v1");\nconsole.log(document.querySelectorAll("li").length, added.textContent);`,
    breakItCode: `const ul = document.querySelector("#todos");\nconst first = ul.querySelector("li");\nfirst?.remove();\nconsole.log(ul.children.length);`,
    breakItPrompt: { fa: 'ببین چطور `first.remove()` تنها آیتم لیست رو پاک می‌کنه.', en: 'Notice `remove()` detaches the element cleanly.' },
    testCode: `const before = document.querySelectorAll("#todos li").length;\nconst node = addTodo("Test task");\nexpect(node.tagName).toBe("LI");\nexpect(node.textContent).toBe("Test task");\nexpect(document.querySelectorAll("#todos li").length).toBe(before + 1);`,
    hint: { fa: '`document.createElement("li")` بساز، `textContent` رو تنظیم کن و `ul.append(li)` بزن.', en: 'Create an `li`, assign `textContent`, append to `ul`, and return `li`.' },
    quiz: {
      id: 'q-9-3-1',
      question: { fa: 'مزیت استفاده از `DocumentFragment` چیه؟', en: 'Why use a `DocumentFragment` for batch inserts?' },
      options: [{ fa: 'خودکار CSS اضافه می‌کنه', en: 'It adds CSS styles automatically' }, { fa: 'ذخیره‌سازی توی سرور', en: 'It saves nodes to the server' }, { fa: 'همهٔ گره‌ها رو یه جا به صفحه وصل می‌کنه تا رندر اضافه نشه', en: 'It batches multiple nodes into a single DOM insertion' }],
      correctIndex: 2,
      explanation: { fa: 'کاهش تعداد دفعات دستکاری DOM سرعت صفحه رو بالا می‌بره.', en: 'Batching avoids repeated layout recalculations.' },
    },
    quizzes: [
      {
        id: 'q-9-3-1',
        question: { fa: 'مزیت استفاده از `DocumentFragment` چیه؟', en: 'Why use a `DocumentFragment` for batch inserts?' },
        options: [{ fa: 'خودکار CSS اضافه می‌کنه', en: 'It adds CSS styles automatically' }, { fa: 'ذخیره‌سازی توی سرور', en: 'It saves nodes to the server' }, { fa: 'همهٔ گره‌ها رو یه جا به صفحه وصل می‌کنه تا رندر اضافه نشه', en: 'It batches multiple nodes into a single DOM insertion' }],
        correctIndex: 2,
        explanation: { fa: 'کاهش تعداد دفعات دستکاری DOM سرعت صفحه رو بالا می‌بره.', en: 'Batching avoids repeated layout recalculations.' },
      },
      {
        id: 'q-9-3-2',
        question: { fa: 'برای پاک کردن یه عنصر `el` از DOM کدوم درسته؟', en: 'How do you remove an element `el` from the DOM?' },
        options: [{ fa: '`el.remove()`', en: '`el.remove()`' }, { fa: '`el.delete()`', en: '`el.delete()`' }, { fa: '`delete el`', en: '`delete el`' }],
        correctIndex: 0,
        explanation: { fa: 'متد استاندارد حذف گره از والدش `el.remove()` هست.', en: '`el.remove()` cleanly detaches the node.' },
      },
    ],
    mdnPath: '/docs/Web/API/Document/createElement',
  },
  {
    id: 'l-9-4',
    chapterId: 'ch-10',
    order: 61,
    minutes: 5,
    title: { fa: 'رویدادها (`addEventListener`)', en: 'Events & `addEventListener`' },
    shortTitle: { fa: 'رویدادها', en: 'Events' },
    objective: {
      fa: 'به کلیک و ورودی کاربر واکنش نشون بدی و رفتار پیش‌فرض رو با `event.preventDefault()` کنترل کنی.',
      en: 'Respond to user clicks and inputs with `addEventListener` and control default browser actions.',
    },
    explanation: [
      {
        fa: 'یه صفحهٔ HTML بدون رویداد مثل پوستر روی دیواره — دیده می‌شه ولی هیچ واکنشی نشون نمی‌ده. **رویداد (event)** هر اتفاقیه که توی صفحه می‌افته: کلیک کاربر، تایپ توی فیلد، ارسال فرم یا فشردن یه کلید.',
        en: 'HTML without events is just a static poster. An **event** is any signal the browser fires when something happens—a `click`, `input`, `submit`, or key press.',
      },
      {
        fa: 'بهترین راه گوش دادن به رویداد، متد **`el.addEventListener("click", handler)`** هست. برخلاف روش قدیمی `el.onclick = ...` که فقط یه تابع می‌گیره و قبلی رو پاک می‌کنه، با `addEventListener` می‌تونی هر چند تا شنونده مستقل خواستی وصل کنی.',
        en: 'Always attach handlers with **`el.addEventListener("click", handler)`**. Unlike `el.onclick`, which overwrites earlier handlers, `addEventListener` lets multiple listeners coexist cleanly.',
      },
      {
        fa: 'وقتی رویداد اتفاق بیفته، مرورگر یه آبجکت **`event`** به تابعت می‌ده. داخلش `event.target` عنصری رو نشون می‌ده که واقعاً روش کلیک شده، و **`event.preventDefault()`** جلوی کار پیش‌فرض مرورگر (مثل رفرش کردن صفحه موقع ارسال فرم) رو می‌گیره.',
        en: 'When an event fires, the browser passes an **`event`** object containing `event.target` and helpers like **`event.preventDefault()`** to cancel default actions such as reloading on form submit.',
      },
      {
        fa: 'اگه می‌خوای یه شنونده دقیقاً یک بار اجرا بشه و بعدش خودکار پاک بشه (مثلاً پیام خوش‌آمد اولیه)، یه آرگومان سوم بده: **`{ once: true }`**.',
        en: 'When a handler should run just a single time and clean itself up automatically, pass **`{ once: true }`** as the third argument.',
      },
    ],
    keyTakeaways: [
      { fa: 'برای اجرای فقط یه بار، گزینهٔ `{ once: true }` بده.', en: 'Pass `{ once: true }` for one-shot event listeners.' },
      { fa: 'از ویژگی‌های قدیمی مثل `onclick="..."` داخل HTML دوری کن.', en: 'Avoid inline HTML `onclick="..."` handlers.' },
    ],
    syntax: `btn.addEventListener("click", (e) => {\n  e.preventDefault();\n  count++;\n});`,
    hasDomPreview: true,
    htmlTemplate: `<button id="inc">+1</button>\n<span id="count">0</span>`,
    cssTemplate: BASE_CSS,
    miniExamples: [
      {
        title: { fa: 'شمارنده با `addEventListener`', en: 'Click counter' },
        code: `const btn = document.querySelector("#inc");\nconst out = document.querySelector("#count");\nlet n = 0;\nbtn.addEventListener("click", () => {\n  n++;\n  out.textContent = String(n);\n});\nbtn.click();\nbtn.click();\nconsole.log(out.textContent);`,
        expectedOutput: '2',
      },
      {
        title: { fa: 'شنوندهٔ یک‌باره با `{ once: true }`', en: 'One-time listener' },
        code: `const btn = document.querySelector("#inc");\nlet hits = 0;\nbtn.addEventListener("click", () => hits++, { once: true });\nbtn.click();\nbtn.click();\nconsole.log(hits);`,
        expectedOutput: '1',
      },
    ],
    gotchas: [
      {
        title: { fa: 'صدا زدن تابع به‌جای پاس دادن مرجع به `addEventListener`', en: 'Invoking the listener right away' },
        bad: `let count = 0;\nconst bump = () => count++;\ndocument.querySelector("#inc").addEventListener("click", bump());`,
        good: `let count = 0;\nconst bump = () => count++;\nconst btn = document.querySelector("#inc");\nbtn.addEventListener("click", bump);\nbtn.click();\nconsole.log(count);`,
        why: { fa: 'گذاشتن `()` تابع رو همون لحظه اجرا می‌کنه و مقدار برگشتی‌اش رو ثبت می‌کنه.', en: 'Pass `bump` without parentheses so it runs on each click.' },
      },
      {
        title: { fa: 'بازنویسی شنونده قبلی با `el.onclick`', en: 'Overwriting handlers with `el.onclick`' },
        bad: `const btn = document.querySelector("#inc");\nbtn.onclick = () => console.log("first");\nbtn.onclick = () => console.log("second");`,
        good: `const btn = document.querySelector("#inc");\nbtn.addEventListener("click", () => console.log("first"));\nbtn.addEventListener("click", () => console.log("second"));\nbtn.click();`,
        why: { fa: 'انتساب دوم روی `onclick` شنوندهٔ اول رو کامل پاک می‌کنه، ولی `addEventListener` هر دو رو نگه می‌داره.', en: 'Assigning `onclick` replaces the previous callback, while `addEventListener` stacks them.' },
      },
    ],
    walkthrough: [
      { line: 2, note: { fa: 'دکمه `#inc` و نمایشگر عدد `#count` انتخاب می‌شن.', en: 'Grabs the `#inc` button and `#count` readout.' } },
      { line: 5, note: { fa: 'شنوندهٔ کلیک وصل می‌شه تا هر بار `count` رو یکی زیاد کنه.', en: 'Attaches a click callback closing over `count`.' } },
      { line: 7, note: { fa: 'مقدار جدید شمارنده به‌شکل متن توی صفحه نشون داده می‌شه.', en: 'Updates the DOM text with the new count.' } },
      { line: 12, note: { fa: 'یه کلیک شبیه‌سازی می‌شه تا شمارنده به `1` برسه.', en: 'Triggers a click and verifies the updated output.' } },
    ],
    starterCode: `function attachCounter() {\n  const btn = document.querySelector("#inc");\n  const out = document.querySelector("#count");\n  let count = 0;\n  // Attach click listener to increment count and update out.textContent\n  return btn;\n}\nconst btn = attachCounter();\nbtn.click();\nconsole.log(document.querySelector("#count").textContent);`,
    solutionCode: `function attachCounter() {\n  const btn = document.querySelector("#inc");\n  const out = document.querySelector("#count");\n  let count = 0;\n  btn.addEventListener("click", () => {\n    count++;\n    out.textContent = String(count);\n  });\n  return btn;\n}\nconst btn = attachCounter();\nbtn.click();\nconsole.log(document.querySelector("#count").textContent);`,
    breakItCode: `const btn = document.querySelector("#inc");\nbtn.addEventListener("click", () => console.log("clicked!"));\nbtn.click();`,
    breakItPrompt: { fa: 'یه شنوندهٔ دوم هم اضافه کن تا ببینی هر دو اجرا می‌شن.', en: 'Add a second click listener and verify both fire.' },
    testCode: `const button = attachCounter();\ndocument.querySelector("#count").textContent = "0";\nbutton.click();\nbutton.click();\nexpect(document.querySelector("#count").textContent).toBe("2");`,
    hint: { fa: 'داخل `btn.addEventListener("click", ...)` مقدار `count++` و `out.textContent = String(count);` بذار.', en: 'Inside the click handler, increment `count` and update `out.textContent`.' },
    quiz: {
      id: 'q-9-4-1',
      question: { fa: 'گزینهٔ `{ once: true }` توی `addEventListener` چه کاری انجام می‌ده؟', en: 'What does `{ once: true }` do in `addEventListener`?' },
      options: [{ fa: 'جلوی همهٔ کلیک‌ها رو می‌گیره', en: 'Blocks all clicks' }, { fa: 'شنونده فقط یه بار اجرا می‌شه و خودکار حذف می‌شه', en: 'Runs the listener once and removes it automatically' }, { fa: 'رویداد رو دو بار اجرا می‌کنه', en: 'Fires the listener twice' }],
      correctIndex: 1,
      explanation: { fa: 'برای پیام‌های خوش‌آمد یا ثبت اولیه خیلی تمیزه.', en: 'Great for one-time setup actions without manual cleanup.' },
    },
    quizzes: [
      {
        id: 'q-9-4-1',
        question: { fa: 'گزینهٔ `{ once: true }` توی `addEventListener` چه کاری انجام می‌ده؟', en: 'What does `{ once: true }` do in `addEventListener`?' },
        options: [{ fa: 'جلوی همهٔ کلیک‌ها رو می‌گیره', en: 'Blocks all clicks' }, { fa: 'شنونده فقط یه بار اجرا می‌شه و خودکار حذف می‌شه', en: 'Runs the listener once and removes it automatically' }, { fa: 'رویداد رو دو بار اجرا می‌کنه', en: 'Fires the listener twice' }],
        correctIndex: 1,
        explanation: { fa: 'برای پیام‌های خوش‌آمد یا ثبت اولیه خیلی تمیزه.', en: 'Great for one-time setup actions without manual cleanup.' },
      },
      {
        id: 'q-9-4-2',
        question: { fa: 'چرا `addEventListener` از `el.onclick = fn` بهتره؟', en: 'Why prefer `addEventListener` over `el.onclick`?' },
        options: [{ fa: 'چون فقط توی Chrome کار می‌کنه', en: 'It is Chrome-only' }, { fa: 'چون بدون تابع کار می‌کنه', en: 'It needs no callback' }, { fa: 'چون اجازه می‌ده چند شنوندهٔ هم‌زمان روی یه عنصر داشته باشی', en: 'It allows multiple independent listeners on the same element' }],
        correctIndex: 2,
        explanation: { fa: 'انتساب `onclick` شنوندهٔ قبلی رو پاک می‌کنه.', en: 'Assigning `onclick` overwrites any previous handler.' },
      },
    ],
    mdnPath: '/docs/Web/API/EventTarget/addEventListener',
  },
  {
    id: 'l-9-5',
    chapterId: 'ch-10',
    order: 62,
    minutes: 5,
    title: { fa: 'حبابی شدن و تفویض رویداد (Event Delegation)', en: 'Bubbling & event delegation' },
    shortTitle: { fa: 'Event Delegation', en: 'Event delegation' },
    objective: {
      fa: 'به‌جای ۱۰۰ شنونده روی تک‌تک آیتم‌ها، یه شنونده روی والد بذاری و با `closest()` هدف رو پیدا کنی.',
      en: 'Attach one listener on a parent container and match dynamic children with `closest()`.',
    },
    explanation: [
      {
        fa: 'فرض کن یه لیست ۲۰۰ تایی از تسک‌ها داری که کاربر هی آیتم جدید هم بهش اضافه می‌کنه. اگه روی تک‌تک `<li>`ها شنوندهٔ کلیک بذاری، هم حافظهٔ زیادی می‌بره هم برای آیتم‌های جدیدی که بعداً ساخته می‌شن کار نمی‌کنه.',
        en: 'Suppose you render a 200-item task list where users keep adding new rows. Attaching a separate click listener to every `<li>` wastes memory and misses future elements.',
      },
      {
        fa: 'خوشبختانه رویدادهای مرورگر خاصیتی به اسم **حبابی شدن (bubbling)** دارن: وقتی روی یه `<li>` کلیک می‌کنی، کلیک مثل یه حباب توی آب به سمت والدهاش بالا می‌ره (`li` ← `ul` ← `body`).',
        en: 'Luckily, browser events **bubble**: clicking an `<li>` sends the event upward through its parent `<ul>`, `<body>`, and beyond.',
      },
      {
        fa: 'الگوی **تفویض رویداد (event delegation)** دقیقاً از همین بهره می‌بره: به‌جای ۲۰۰ تا شنونده، **فقط یه شنونده روی `<ul>`** می‌ذاری. داخلش با **`e.target.closest(".task")`** نزدیک‌ترین آیتم مطابق رو پیدا می‌کنی و روش کار انجام می‌دی.',
        en: '**Event delegation** puts **one listener on the parent `<ul>`**. Inside it, **`e.target.closest(".task")`** climbs upward to find the clicked task row—handling both existing and future items automatically.',
      },
      {
        fa: 'اگه کاربر روی فضای خالی بین آیتم‌ها کلیک کنه، `closest(".task")` مقدار `null` برمی‌گردونه؛ پس همیشه خط نگهبان `if (!item) return;` رو اول شنونده بذار.',
        en: 'If a click lands on empty padding inside the `<ul>`, `closest(".task")` returns `null`. Always start with the guard clause `if (!item) return;`.',
      },
    ],
    keyTakeaways: [
      { fa: 'همیشه چک کن که `const item = e.target.closest("li"); if (!item) return;` باشه.', en: 'Guard against clicks outside matching children with `if (!item) return;`.' },
      { fa: 'با `e.stopPropagation()` می‌تونی جلوی بالا رفتن رویداد رو بگیری.', en: '`e.stopPropagation()` stops bubbling when truly necessary.' },
    ],
    syntax: `list.addEventListener("click", (e) => {\n  const li = e.target.closest("li");\n  if (!li) return;\n  li.classList.toggle("done");\n});`,
    hasDomPreview: true,
    htmlTemplate: `<ul id="tasks">\n  <li class="task">Buy milk</li>\n  <li class="task">Walk</li>\n</ul>`,
    cssTemplate: BASE_CSS,
    miniExamples: [
      {
        title: { fa: 'یه شنونده برای همهٔ `<li>`ها', en: 'Single delegated listener on `<ul>`' },
        code: `const list = document.querySelector("#tasks");\nlist.addEventListener("click", (e) => {\n  const task = e.target.closest(".task");\n  if (task) task.classList.toggle("done");\n});\nconst first = list.querySelector(".task");\nfirst.click();\nconsole.log(first.classList.contains("done"));`,
        expectedOutput: 'true',
      },
      {
        title: { fa: 'پشتیبانی از آیتم‌های جدید بدون شنوندهٔ جدید', en: 'Works on dynamically added items' },
        code: `const list = document.querySelector("#tasks");\nlet lastText = "";\nlist.addEventListener("click", (e) => {\n  const task = e.target.closest(".task");\n  if (task) lastText = task.textContent;\n});\nconst fresh = document.createElement("li");\nfresh.className = "task";\nfresh.textContent = "Read";\nlist.append(fresh);\nfresh.click();\nconsole.log(lastText);`,
        expectedOutput: 'Read',
      },
    ],
    gotchas: [
      {
        title: { fa: 'استفاده از `e.target` بدون `closest()`', en: 'Checking `e.target` without `closest()`' },
        bad: `const ul = document.querySelector("#tasks");\nul.addEventListener("click", (e) => console.log(e.target.tagName));`,
        good: `const ul = document.querySelector("#tasks");\nul.addEventListener("click", (e) => {\n  const li = e.target.closest("li");\n  if (li) console.log(li.textContent);\n});`,
        why: { fa: 'اگه داخل `<li>` یه `<span>` یا آیکون باشه، `e.target` همون عنصر داخلیه نه `<li>`.', en: 'Nested spans/icons become `e.target`, so `closest()` safely finds the intended row.' },
      },
      {
        title: { fa: 'فراموش کردن بررسی `null` برای خروجی `closest()`', en: 'Skipping the `if (!item) return;` guard' },
        bad: `const ul = document.querySelector("#tasks");\nul.addEventListener("click", (e) => {\n  e.target.closest(".task").classList.toggle("done");\n});`,
        good: `const ul = document.querySelector("#tasks");\nul.addEventListener("click", (e) => {\n  const item = e.target.closest(".task");\n  if (!item) return;\n  item.classList.toggle("done");\n});\nconsole.log("safe");`,
        why: { fa: 'کلیک روی فضای خالی داخل `<ul>` باعث می‌شه `closest()` مقدار `null` برگردونه و برنامه کرش کنه.', en: 'Clicking outside a `.task` makes `closest()` return `null`, throwing a `TypeError`.' },
      },
    ],
    walkthrough: [
      { line: 2, note: { fa: 'تنها یه شنونده روی والد `list` ثبت می‌شه.', en: 'Only one click listener sits on the container `list`.' } },
      { line: 3, note: { fa: '`closest(".task")` نزدیک‌ترین آیتم تسک رو پیدا می‌کنه، حتی اگه روی تگ داخلی‌ش کلیک شده باشه.', en: '`closest(".task")` resolves the clicked task row reliably.' } },
      { line: 4, note: { fa: 'شرط نگهبان `if (!item) return;` جلوی خطای کلیک روی فضای خالی رو می‌گیره.', en: 'Guards against clicks outside matching task elements.' } },
      { line: 5, note: { fa: 'کلاس `"done"` روی آیتم روشن یا خاموش می‌شه.', en: 'Toggles the `"done"` visual state on the task.' } },
    ],
    starterCode: `function setupDelegation(list) {\n  // Delegate click on list: toggle class "done" on the closest ".task"\n  return list;\n}\nconst demoList = setupDelegation(document.querySelector("#tasks"));\nconst first = demoList.querySelector(".task");\nfirst.click();\nconsole.log(first.classList.contains("done"));`,
    solutionCode: `function setupDelegation(list) {\n  list.addEventListener("click", (e) => {\n    const item = e.target.closest(".task");\n    if (!item) return;\n    item.classList.toggle("done");\n  });\n  return list;\n}\nconst demoList = setupDelegation(document.querySelector("#tasks"));\nconst first = demoList.querySelector(".task");\nfirst.click();\nconsole.log(first.classList.contains("done"));`,
    breakItCode: `const list = document.querySelector("#tasks");\nlist.addEventListener("click", (e) => {\n  const item = e.target.closest(".task");\n  console.log("clicked:", item?.textContent);\n});\nlist.querySelectorAll(".task")[1].click();`,
    breakItPrompt: { fa: 'یه `<li>` جدید با کلاس `"task"` بساز و روش کلیک کن!', en: 'Append a brand-new `.task` element and click it—no extra listener needed.' },
    testCode: `const box = document.createElement("ul");\nsetupDelegation(box);\nconst t = document.createElement("li");\nt.className = "task";\nt.textContent = "Dynamic";\nbox.append(t);\nt.click();\nexpect(t.classList.contains("done")).toBe(true);`,
    hint: { fa: 'روی `list` یه `addEventListener("click", ...)` بذار و `e.target.closest(".task")?.classList.toggle("done")` رو صدا بزن.', en: 'Listen on `list`, find `e.target.closest(".task")`, and toggle `"done"`.' },
    quiz: {
      id: 'q-9-5-1',
      question: { fa: 'مزیت اصلی event delegation چیه؟', en: 'What is the main advantage of event delegation?' },
      options: [{ fa: 'کد بدون JavaScript اجرا می‌شه', en: 'It removes JavaScript completely' }, { fa: 'یه شنونده روی والد حتی آیتم‌های جدید آینده رو هم پوشش می‌ده', en: 'One parent listener handles existing and future child items' }, { fa: 'همهٔ خطاها رو پنهان می‌کنه', en: 'It silences all runtime errors' }],
      correctIndex: 1,
      explanation: { fa: 'هم مصرف حافظه کمتره هم برای لیست‌های پویا فوق‌العاده‌ست.', en: 'Delegation saves memory and automatically supports dynamic lists.' },
    },
    quizzes: [
      {
        id: 'q-9-5-1',
        question: { fa: 'مزیت اصلی event delegation چیه؟', en: 'What is the main advantage of event delegation?' },
        options: [{ fa: 'کد بدون JavaScript اجرا می‌شه', en: 'It removes JavaScript completely' }, { fa: 'یه شنونده روی والد حتی آیتم‌های جدید آینده رو هم پوشش می‌ده', en: 'One parent listener handles existing and future child items' }, { fa: 'همهٔ خطاها رو پنهان می‌کنه', en: 'It silences all runtime errors' }],
        correctIndex: 1,
        explanation: { fa: 'هم مصرف حافظه کمتره هم برای لیست‌های پویا فوق‌العاده‌ست.', en: 'Delegation saves memory and automatically supports dynamic lists.' },
      },
      {
        id: 'q-9-5-2',
        question: { fa: 'چرا توی delegation از `e.target.closest(".item")` استفاده می‌کنیم؟', en: 'Why use `e.target.closest(".item")` inside a delegated handler?' },
        options: [{ fa: 'سرعت CPU رو زیاد می‌کنه', en: 'It accelerates the CPU' }, { fa: 'عنصر رو حذف می‌کنه', en: 'It deletes the element' }, { fa: 'اگه کاربر روی بچهٔ داخلیِ آیتم کلیک کنه باز هم خود آیتم پیدا می‌شه', en: 'It still finds `.item` when a nested child inside it was clicked' }],
        correctIndex: 2,
        explanation: { fa: '`closest` به سمت بالا حرکت می‌کنه تا اولین والد منطبق رو پیدا کنه.', en: '`closest` walks upward to the nearest matching ancestor.' },
      },
    ],
    mdnPath: '/docs/Learn_web_development/Core/Scripting/Event_bubbling',
  },
  {
    id: 'l-11-5an',
    chapterId: 'ch-10',
    order: 63,
    minutes: 4,
    title: { fa: 'انیمیشن روان توی مرورگر', en: 'Smooth animations with JS' },
    shortTitle: { fa: 'انیمیشن', en: 'Animation' },
    objective: {
      fa: 'با `transform`، `requestAnimationFrame` و `classList` انیمیشن روان و بدون لگ بسازی.',
      en: 'Animate elements smoothly using CSS transforms and frame-synced scheduling.',
    },
    explanation: [
      {
        fa: 'دقت کرده‌ای بعضی‌ انیمیشن‌ها توی وب مثل ابریشم روانن و بعضیا تیک می‌زنن؟ دلیلش معمولاً اینه که انیمیشن‌های کند مدام عرض و ارتفاع یا فاصلهٔ عناصر (`width`, `left`, `margin`) رو تغییر می‌دن و مرورگر مجبور می‌شه کل صفحه رو دوباره بچینه (**reflow**).',
        en: 'Ever notice how some web animations feel silky smooth while others stutter? Janky animations usually animate `width`, `left`, or `margin`, forcing the browser to recalculate page layout (**reflow**) on every frame.',
      },
      {
        fa: 'برای انیمیشن روان ۶۰ فریم بر ثانیه، فقط **`transform`** (مثل `translateX(60px)` یا `scale`) و **`opacity`** رو انیمیت کن. این دو تا توی لایهٔ compositor و روی کارت گرافیک (GPU) اجرا می‌شن بدون اینکه چیدمان بقیهٔ صفحه تکون بخوره.',
        en: 'For smooth 60fps motion, animate **`transform`** and **`opacity`**. Browsers handle them on the GPU compositor layer without touching layout for surrounding elements.',
      },
      {
        fa: 'وقتی خودت با جاوااسکریپت حرکت فریم‌به‌فریم می‌سازی، به‌جای `setInterval` از **`requestAnimationFrame(step)`** استفاده کن. این تابع دقیقاً هم‌زمان با رفرش مانیتور اجرا می‌شه و اگه کاربر بره تب دیگه، خودکار مکث می‌کنه تا باتری هدر نره.',
        en: 'For JavaScript-driven frame loops, prefer **`requestAnimationFrame(step)`** over `setInterval`. It syncs cleanly with the display refresh rate and pauses automatically in hidden tabs.',
      },
      {
        fa: 'توی محاسبهٔ حرکت هم یه تابع ریاضی خیلی ساده کمکت می‌کنه: **`lerp(start, end, t)`** یعنی نقطهٔ میانی بین شروع و پایان به نسبت `t` (بین ۰ تا ۱). همچنین همیشه به تنظیمات **`prefers-reduced-motion`** کاربر احترام بذار.',
        en: 'A tiny helper called **`lerp(start, end, t)`** computes any in-between frame position for `t` from `0` to `1`. Always respect users who enable **`prefers-reduced-motion`**.',
      },
    ],
    keyTakeaways: [
      { fa: 'از انیمیت کردن `width`/`height`/`top`/`left` تا جای ممکن دوری کن.', en: 'Prefer `transform: translateX(...)` over animating `left` or `width`.' },
      { fa: 'به تنظیمات دسترس‌پذیری `prefers-reduced-motion` احترام بذار.', en: 'Respect users who prefer reduced motion.' },
    ],
    syntax: `box.style.transform = \`translateX(\${x}px)\`;`,
    hasDomPreview: true,
    htmlTemplate: `<div id="mover" class="box"></div>`,
    cssTemplate: BASE_CSS,
    miniExamples: [
      {
        title: { fa: 'جابه‌جایی با `style.transform`', en: 'Moving via `transform`' },
        code: `const box = document.querySelector("#mover");\nbox.style.transform = "translateX(80px)";\nconsole.log(box.style.transform);`,
        expectedOutput: 'translateX(80px)',
      },
      {
        title: { fa: 'محاسبهٔ فریم میانی (lerp)', en: 'Linear interpolation helper' },
        code: `const lerp = (start, end, t) => start + (end - start) * t;\nconsole.log(lerp(0, 100, 0), lerp(0, 100, 0.5), lerp(0, 100, 1));`,
        expectedOutput: '0 50 100',
      },
    ],
    gotchas: [
      {
        title: { fa: 'جابه‌جا کردن با `left` بدون `position`', en: 'Setting `style.left` without positioning' },
        bad: `const box = document.querySelector("#mover");\nbox.style.left = "80px"; // ignored on static elements!`,
        good: `const box = document.querySelector("#mover");\nbox.style.transform = "translateX(80px)";\nconsole.log(box.style.transform);`,
        why: { fa: '`left` روی عناصر `static` بی‌اثره و reflow هم می‌سازه؛ `transform` هم همیشه کار می‌کنه هم روان‌تره.', en: '`transform` works regardless of `position` and runs on the compositor.' },
      },
      {
        title: { fa: 'استفاده از `setInterval` برای انیمیشن فریم‌به‌فریم', en: 'Using `setInterval` for animation loops' },
        bad: `let x = 0;\nconst id = setInterval(() => { x += 5; if (x >= 10) clearInterval(id); }, 16);`,
        good: `const lerp = (a, b, t) => a + (b - a) * t;\nconsole.log(lerp(0, 100, 0.5));`,
        why: { fa: '`setInterval` با رفرش نمایشگر هماهنگ نیست و حتی توی تب‌های مخفی هم انرژی مصرف می‌کنه.', en: '`setInterval` drifts out of sync with display paints; `requestAnimationFrame` stays locked to frames.' },
      },
    ],
    walkthrough: [
      { line: 2, note: { fa: 'جعبه `#mover` از صفحه گرفته می‌شه.', en: 'Selects the `#mover` element.' } },
      { line: 3, note: { fa: '`translateX` جعبه رو بدون ایجاد reflow جابه‌جا می‌کنه.', en: 'Moves the box horizontally using compositor-friendly `transform`.' } },
      { line: 4, note: { fa: 'مقدار جدید `style.transform` برگردونده می‌شه.', en: 'Returns the applied transform string.' } },
    ],
    starterCode: `function moveBox(px) {\n  const box = document.querySelector("#mover");\n  // Set box.style.transform to "translateX(<px>px)" and return box.style.transform\n  return "";\n}\nconsole.log(moveBox(60));`,
    solutionCode: `function moveBox(px) {\n  const box = document.querySelector("#mover");\n  box.style.transform = \`translateX(\${px}px)\`;\n  return box.style.transform;\n}\nconsole.log(moveBox(60));`,
    breakItCode: `const lerp = (a, b, t) => a + (b - a) * t;\nconsole.log([0, 0.25, 0.5, 0.75, 1].map((t) => lerp(0, 200, t)));`,
    breakItPrompt: { fa: 'ببین چطور با یه تابع سادهٔ `lerp` می‌تونی موقعیت بین دو نقطه رو پیدا کنی.', en: 'Try changing `200` to `120` to see the interpolated steps.' },
    testCode: `expect(moveBox(60)).toBe("translateX(60px)");\nexpect(moveBox(0)).toBe("translateX(0px)");`,
    hint: { fa: 'از `box.style.transform = `translateX(${px}px)`;` استفاده کن.', en: 'Assign ``box.style.transform = `translateX(${px}px)` ``.' },
    quiz: {
      id: 'q-11-5an-1',
      question: { fa: 'کدوم جفت ویژگی CSS برای انیمیشن ۶۰ فریم روان‌تر هستن؟', en: 'Which CSS properties animate most smoothly?' },
      options: [{ fa: '`transform` و `opacity`', en: '`transform` and `opacity`' }, { fa: '`width` و `height`', en: '`width` and `height`' }, { fa: '`margin` و `padding`', en: '`margin` and `padding`' }],
      correctIndex: 0,
      explanation: { fa: 'این دو معمولاً مستقیم توسط لایهٔ compositor و بدون reflow اجرا می‌شن.', en: '`transform` and `opacity` skip layout recalculation.' },
    },
    quizzes: [
      {
        id: 'q-11-5an-1',
        question: { fa: 'کدوم جفت ویژگی CSS برای انیمیشن ۶۰ فریم روان‌تر هستن؟', en: 'Which CSS properties animate most smoothly?' },
        options: [{ fa: '`transform` و `opacity`', en: '`transform` and `opacity`' }, { fa: '`width` و `height`', en: '`width` and `height`' }, { fa: '`margin` و `padding`', en: '`margin` and `padding`' }],
        correctIndex: 0,
        explanation: { fa: 'این دو معمولاً مستقیم توسط لایهٔ compositor و بدون reflow اجرا می‌شن.', en: '`transform` and `opacity` skip layout recalculation.' },
      },
      {
        id: 'q-11-5an-2',
        question: { fa: 'برای حرکت فریم‌به‌فریم با جاوااسکریپت کدوم API بهتره؟', en: 'Which API syncs animation loops with the screen refresh rate?' },
        options: [{ fa: '`setInterval`', en: '`setInterval`' }, { fa: '`requestAnimationFrame`', en: '`requestAnimationFrame`' }, { fa: '`while (true)`', en: '`while (true)`' }],
        correctIndex: 1,
        explanation: { fa: '`requestAnimationFrame` با نرخ فریم نمایشگر هماهنگه و وقتی تب مخفیه متوقف می‌شه.', en: '`requestAnimationFrame` pauses automatically in background tabs.' },
      },
    ],
    mdnPath: '/docs/Web/API/Window/requestAnimationFrame',
  },
  {
    id: 'l-11-1in',
    chapterId: 'ch-10',
    order: 64,
    minutes: 5,
    title: { fa: 'فرم‌ها و اعتبارسنجی ورودی', en: 'Forms & input validation' },
    shortTitle: { fa: 'فرم‌ها', en: 'Forms' },
    objective: {
      fa: 'ارسال فرم رو با `e.preventDefault()` کنترل کنی و ورودی کاربر رو قبل از پذیرش بررسی کنی.',
      en: 'Intercept form submissions cleanly, trim values, and display inline validation feedback.',
    },
    explanation: [
      {
        fa: 'به‌طور پیش‌فرض، وقتی کاربر دکمهٔ ارسال (Submit) یه فرم HTML رو می‌زنه، مرورگر کل صفحه رو رفرش می‌کنه. توی اپ‌های مدرن معمولاً با گوش دادن به رویداد **`submit`** روی `<form>` و صدا زدن **`e.preventDefault()`** کنترل رو دست خودت می‌گیری.',
        en: 'By default, submitting an HTML form reloads the entire page. Modern apps listen for **`submit`** on `<form>` and call **`e.preventDefault()`** to validate and handle data in JavaScript.',
      },
      {
        fa: 'چرا رویداد `submit` روی خود فرم بهتر از `click` روی دکمه‌ست؟ چون اگه کاربر داخل فیلد ایمیل کلید **Enter** رو بزنه، `click` روی دکمه ممکنه اجرا نشه، ولی `submit` همیشه هر دو حالت رو پوشش می‌ده.',
        en: 'Listen for `submit` on `<form>` rather than `click` on the button so pressing **Enter** inside any text input triggers the exact same handler.',
      },
      {
        fa: 'قبل از هر بررسی روی متن ورودی، همیشه **`.trim()`** بزن! چون `"   "` (چند تا فاصلهٔ خالی) طولش مثبت حساب می‌شه ولی هیچ اسم یا ایمیل واقعی توش نیست.',
        en: 'Always **`.trim()`** text inputs before checking length or format—otherwise `"   "` passes a naive `.length > 0` test.',
      },
      {
        fa: 'وقتی فرمت نامعتبر بود، به‌جای پنجرهٔ مزاحم `alert`، پیام خطا رو همون‌جا کنار فرم توی صفحه بنویس (`msg.textContent = ...`). اگه چند تا فیلد داشتی هم **`new FormData(form)`** همهٔ مقدارها رو یه جا می‌خونه.',
        en: 'Display validation messages inline next to the form rather than using `alert()`. For multi-field forms, **`new FormData(form)`** reads every named input in one step.',
      },
    ],
    keyTakeaways: [
      { fa: 'روی `<form>` رویداد `submit` بگیر، نه فقط `click` روی دکمه (تا کلید Enter هم کار کنه).', en: 'Listen to `submit` on the form so pressing Enter works too.' },
      { fa: 'برای خواندن چند فیلد با هم می‌تونی از `new FormData(form)` استفاده کنی.', en: '`new FormData(form)` reads named fields cleanly in one step.' },
    ],
    syntax: `form.addEventListener("submit", (e) => {\n  e.preventDefault();\n  const val = input.value.trim();\n});`,
    hasDomPreview: true,
    htmlTemplate: `<form id="signup">\n  <input id="email" type="email" placeholder="you@site.com" />\n  <button type="submit">Join</button>\n</form>\n<p id="feedback"></p>`,
    cssTemplate: BASE_CSS,
    miniExamples: [
      {
        title: { fa: 'توقف ارسال و بررسی ورودی', en: 'Preventing reload & validating input' },
        code: `const input = document.querySelector("#email");\nconst msg = document.querySelector("#feedback");\ninput.value = "  sara@site.com  ";\nconst clean = input.value.trim();\nmsg.textContent = clean.includes("@") ? "Valid" : "Invalid";\nconsole.log(clean, msg.textContent);`,
        expectedOutput: 'sara@site.com Valid',
      },
      {
        title: { fa: 'اعتبارسنجی با تابع خالص', en: 'Pure validation helper' },
        code: `function validateEmail(raw) {\n  const v = raw.trim();\n  return v.length >= 5 && v.includes("@") && v.includes(".");\n}\nconsole.log(validateEmail("a@b.co"), validateEmail("nope"));`,
        expectedOutput: 'true false',
      },
    ],
    gotchas: [
      {
        title: { fa: 'فراموش کردن `trim()` قبل از چک کردن خالی بودن', en: 'Forgetting `.trim()` on text inputs' },
        bad: `const val = "   ";\nconsole.log(val.length > 0);`,
        good: `const val = "   ";\nconsole.log(val.trim().length > 0);`,
        why: { fa: 'چند تا فاصلهٔ خالی طول مثبت دارن ولی متن واقعی نیستن!', en: 'Whitespace-only strings pass `.length > 0` unless trimmed.' },
      },
      {
        title: { fa: 'فراموش کردن `e.preventDefault()` توی شنوندهٔ `submit`', en: 'Forgetting `e.preventDefault()` on submit' },
        bad: `const form = document.querySelector("#signup");\nform.addEventListener("submit", () => { console.log("reloads page!"); });`,
        good: `const form = document.querySelector("#signup");\nform.addEventListener("submit", (e) => {\n  e.preventDefault();\n  console.log("handled in JS");\n});\nconsole.log("ready");`,
        why: { fa: 'بدون `preventDefault()` مرورگر بلافاصله صفحه رو رفرش می‌کنه و کد جاوااسکریپت نیمه‌کاره می‌مونه.', en: 'Without `preventDefault()`, native form submission reloads the page.' },
      },
    ],
    walkthrough: [
      { line: 2, note: { fa: 'فاصله‌های اضافهٔ اول و آخر ورودی با `trim()` حذف می‌شن.', en: 'Strips accidental leading and trailing whitespace.' } },
      { line: 3, note: { fa: 'سه شرط با هم بررسی می‌شن: حداقل ۳، حداکثر ۱۶ کاراکتر و بدون فاصلهٔ داخلی.', en: 'Checks length bounds (`3..16`) and rejects internal spaces.' } },
    ],
    starterCode: `function validateUsername(raw) {\n  // Trimmed value must be 3..16 chars and contain no spaces\n  return false;\n}\nconsole.log(validateUsername("  ali_99  "), validateUsername("a b"));`,
    solutionCode: `function validateUsername(raw) {\n  const clean = raw.trim();\n  return clean.length >= 3 && clean.length <= 16 && !clean.includes(" ");\n}\nconsole.log(validateUsername("  ali_99  "), validateUsername("a b"));`,
    breakItCode: `const form = document.querySelector("#signup");\nform.addEventListener("submit", (e) => {\n  e.preventDefault();\n  console.log("intercepted");\n});\nform.dispatchEvent({ type: "submit" });`,
    breakItPrompt: { fa: 'ببین چطور `e.preventDefault()` جلوی رفرش صفحه رو می‌گیره.', en: 'Check `e.defaultPrevented` inside the listener.' },
    testCode: `expect(validateUsername("  ali_99  ")).toBe(true);\nexpect(validateUsername("ab")).toBe(false);\nexpect(validateUsername("bad name")).toBe(false);\nexpect(validateUsername("a".repeat(20))).toBe(false);`,
    hint: { fa: 'اول `const clean = raw.trim();` و بعد سه شرط طول و نبود فاصله رو چک کن.', en: 'Trim `raw`, then check `length >= 3 && length <= 16 && !clean.includes(" ")`.' },
    quiz: {
      id: 'q-11-1in-1',
      question: { fa: 'چرا بهتره روی `<form>` رویداد `submit` بگیریم نه `click` روی دکمه؟', en: 'Why listen for `submit` on `<form>` instead of `click` on the button?' },
      options: [{ fa: 'چون `click` روی دکمه کار نمی‌کنه', en: 'Buttons cannot emit click events' }, { fa: 'تا JSON خودکار ساخته بشه', en: 'To auto-create JSON' }, { fa: 'تا ارسال فرم با کلید Enter هم کار کنه', en: 'So pressing Enter also triggers validation and handling' }],
      correctIndex: 2,
      explanation: { fa: 'رویداد `submit` هم کلیک دکمه و هم فشردن Enter داخل فیلدها رو پوشش می‌ده.', en: '`submit` captures both button clicks and Enter key presses.' },
    },
    quizzes: [
      {
        id: 'q-11-1in-1',
        question: { fa: 'چرا بهتره روی `<form>` رویداد `submit` بگیریم نه `click` روی دکمه؟', en: 'Why listen for `submit` on `<form>` instead of `click` on the button?' },
        options: [{ fa: 'چون `click` روی دکمه کار نمی‌کنه', en: 'Buttons cannot emit click events' }, { fa: 'تا JSON خودکار ساخته بشه', en: 'To auto-create JSON' }, { fa: 'تا ارسال فرم با کلید Enter هم کار کنه', en: 'So pressing Enter also triggers validation and handling' }],
        correctIndex: 2,
        explanation: { fa: 'رویداد `submit` هم کلیک دکمه و هم فشردن Enter داخل فیلدها رو پوشش می‌ده.', en: '`submit` captures both button clicks and Enter key presses.' },
      },
      {
        id: 'q-11-1in-2',
        question: { fa: 'کدوم متد جلوی رفرش شدن صفحه موقع ارسال فرم رو می‌گیره؟', en: 'Which call prevents the default form page reload?' },
        options: [{ fa: '`event.preventDefault()`', en: '`event.preventDefault()`' }, { fa: '`event.stopTimer()`', en: '`event.stopTimer()`' }, { fa: '`form.cancel()`', en: '`form.cancel()`' }],
        correctIndex: 0,
        explanation: { fa: '`preventDefault()` رفتار پیش‌فرض مرورگر رو متوقف می‌کنه.', en: '`preventDefault()` cancels native navigation on submit.' },
      },
    ],
    mdnPath: '/docs/Web/API/HTMLFormElement/submit_event',
  },
];
