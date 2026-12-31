import type { Chapter, Lesson } from '../../types';

export const CH11_META: Chapter = {
  id: 'ch-11',
  number: '11',
  title: { fa: 'مرورگر و APIهای وب', en: 'The Browser & Web APIs' },
  description: {
    fa: '`window`، `location`، `history`، `localStorage`، کوکی‌ها، موقعیت‌یابی، دیالوگ‌های دسترس‌پذیر و `Canvas`.',
    en: 'Explore `window`, `location`, `history`, `localStorage`, cookies, geolocation, dialogs, and Canvas 2D.',
  },
};

const BROWSER_CSS = `body { background: #141414; color: #f4f4f4; font-family: system-ui, sans-serif; padding: 14px; font-size: 13px; }\ncanvas { border: 1px solid #262626; background: #0a0a0a; border-radius: 2px; display: block; }\ndialog { background: #141414; color: #fff; border: 1px solid #d1bc8c; border-radius: 2px; padding: 12px; }`;

export const CH11_LESSONS: Lesson[] = [
  {
    id: 'l-12-1wn',
    chapterId: 'ch-11',
    order: 65,
    minutes: 4,
    title: { fa: 'شیء `window` و ابعاد پنجره', en: 'The `window` object & viewport' },
    shortTitle: { fa: '`window`', en: '`window`' },
    objective: {
      fa: 'تفاوت `globalThis` و `window` رو بدونی و اندازهٔ صفحه و تم سیستم کاربر رو بخونی.',
      en: 'Read viewport info safely and understand why `globalThis` works across browsers and Node.',
    },
    explanation: [
      {
        fa: 'توی مرورگر، هر تب یه محیط بزرگ به اسم **`window`** داره که همهٔ ابزارهای مرورگر داخلشن: `document`، `setTimeout`، `localStorage` و حتی عرض و ارتفاع پنجره (`window.innerWidth` و `window.innerHeight`).',
        en: 'Inside a browser tab, **`window`** is the top-level host exposing `document`, timers, storage, and viewport dimensions (`innerWidth`, `innerHeight`).',
      },
      {
        fa: 'مثلاً اگه بخوای بدونی کاربر روی موبایله یا دسکتاپ، می‌تونی عرض پنجره رو چک کنی: `const isMobile = window.innerWidth < 768`. همچنین با `window.matchMedia("(prefers-color-scheme: dark)")` می‌فهمی سیستم کاربر تم تاریک داره یا روشن.',
        en: 'Check viewport size via `window.innerWidth < 768`, or read OS theme preference with `window.matchMedia("(prefers-color-scheme: dark)")`.',
      },
      {
        fa: 'یه مشکل وقتی پیش میاد که کدت بیرون مرورگر (توی Node.js یا Web Worker) هم اجرا بشه — اونجا اصلاً `window` وجود نداره! راه استاندارد اینه که به‌جای `window` از **`globalThis`** استفاده کنی که توی همهٔ محیط‌های جاوااسکریپت کار می‌کنه.',
        en: 'Outside a browser—such as inside Node.js or a Web Worker—`window` does not exist. Reach for **`globalThis`** whenever you need the portable global object across runtimes.',
      },
      {
        fa: 'هر وقت هم خواستی فقط توی مرورگر یه API خاص رو صدا بزنی، اول با **`typeof window !== "undefined"`** وجودش رو بررسی کن تا برنامه با `ReferenceError` متوقف نشه.',
        en: 'Whenever code is strictly browser-only, guard it with **`typeof window !== "undefined"`** so non-browser runtimes never crash with a `ReferenceError`.',
      },
    ],
    keyTakeaways: [
      { fa: 'برای بررسی وجود API مرورگر بنویس `typeof window !== "undefined"`.', en: 'Feature-detect browser globals with `typeof window !== "undefined"`.' },
      { fa: 'با `matchMedia("(prefers-color-scheme: dark)")` می‌تونی تم سیستم کاربر رو تشخیص بدی.', en: 'Detect OS theme preferences via `window.matchMedia`.' },
    ],
    syntax: `const isMobile = window.innerWidth < 768;\nconst root = globalThis;`,
    miniExamples: [
      {
        title: { fa: 'بررسی امن `globalThis`', en: 'Checking `globalThis`' },
        code: `console.log(typeof globalThis, typeof globalThis.setTimeout);`,
        expectedOutput: 'object function',
      },
      {
        title: { fa: 'دسته‌بندی اندازهٔ صفحه', en: 'Responsive breakpoint helper' },
        code: `function breakpoint(width) {\n  if (width < 640) return "mobile";\n  if (width < 1024) return "tablet";\n  return "desktop";\n}\nconsole.log(breakpoint(390), breakpoint(800), breakpoint(1440));`,
        expectedOutput: 'mobile tablet desktop',
      },
    ],
    gotchas: [
      {
        title: { fa: 'دسترسی مستقیم به `window` بدون بررسی توی کد مشترک', en: 'Touching `window` unguarded in universal code' },
        bad: `const width = window.innerWidth;`,
        good: `const hasWindow = typeof window !== "undefined";\nconsole.log(typeof hasWindow);`,
        why: { fa: 'توی Node.js یا Web Worker شیء `window` وجود نداره و `ReferenceError` می‌ده.', en: '`window` is browser-only; check `typeof window !== "undefined"` first.' },
      },
      {
        title: { fa: 'ریختن متغیرهای عادی توی `window` (آلوده کردن محیط سراسری)', en: 'Attaching app state to `window`' },
        bad: `globalThis.currentUser = "Ali";\nglobalThis.count = 1;`,
        good: `const state = { currentUser: "Ali", count: 1 };\nconsole.log(state.currentUser);`,
        why: { fa: 'متغیرهای سراسری ممکنه با اسکریپت‌ها و کتابخونه‌های دیگه قاطی بشن و باگ‌های سخت بسازن.', en: 'Global variables collide easily with other scripts; keep state scoped cleanly.' },
      },
    ],
    walkthrough: [
      { line: 2, note: { fa: 'اگه عرض صفحه کمتر از ۷۶۸ پیکسل باشه، `true` برمی‌گرده (نمای فشرده/موبایل).', en: 'Returns `true` when the viewport width is under `768px`.' } },
      { line: 4, note: { fa: 'دو اندازهٔ موبایل (`360`) و دسکتاپ (`1280`) تست می‌شن.', en: 'Checks both compact (`360`) and wide (`1280`) widths.' } },
    ],
    starterCode: `function isCompactViewport(width) {\n  // Return true when width < 768\n  return false;\n}\nconsole.log(isCompactViewport(360), isCompactViewport(1280));`,
    solutionCode: `function isCompactViewport(width) {\n  return width < 768;\n}\nconsole.log(isCompactViewport(360), isCompactViewport(1280));`,
    breakItCode: `console.log("globalThis exists:", typeof globalThis === "object");`,
    breakItPrompt: { fa: 'توی کنسول مرورگر خودت `window.innerWidth` و `window.innerHeight` رو چک کن!', en: 'Try reading `globalThis.Math.max(10, 20)`.' },
    testCode: `expect(isCompactViewport(360)).toBe(true);\nexpect(isCompactViewport(767)).toBe(true);\nexpect(isCompactViewport(768)).toBe(false);`,
    hint: { fa: 'فقط `return width < 768;` بنویس.', en: 'Return `width < 768`.' },
    quiz: {
      id: 'q-12-1wn-1',
      question: { fa: 'کدوم شیء سراسری هم توی مرورگر، هم توی Web Worker و هم توی Node.js کار می‌کنه؟', en: 'Which global reference works in browsers, workers, and Node?' },
      options: [{ fa: '`window`', en: '`window`' }, { fa: '`globalThis`', en: '`globalThis`' }, { fa: '`document`', en: '`document`' }],
      correctIndex: 1,
      explanation: { fa: '`globalThis` راه استاندارد و مستقل از محیط برای دسترسی به global هست.', en: '`globalThis` is the standard cross-runtime global object.' },
    },
    quizzes: [
      {
        id: 'q-12-1wn-1',
        question: { fa: 'کدوم شیء سراسری هم توی مرورگر، هم توی Web Worker و هم توی Node.js کار می‌کنه؟', en: 'Which global reference works in browsers, workers, and Node?' },
        options: [{ fa: '`window`', en: '`window`' }, { fa: '`globalThis`', en: '`globalThis`' }, { fa: '`document`', en: '`document`' }],
        correctIndex: 1,
        explanation: { fa: '`globalThis` راه استاندارد و مستقل از محیط برای دسترسی به global هست.', en: '`globalThis` is the standard cross-runtime global object.' },
      },
      {
        id: 'q-12-1wn-2',
        question: { fa: 'چطور بررسی می‌کنیم که آیا کدمون داخل مرورگر (با `window`) اجرا می‌شه؟', en: 'How do you safely check whether `window` exists?' },
        options: [{ fa: '`window === true`', en: '`window === true`' }, { fa: '`Boolean(window)`', en: '`Boolean(window)`' }, { fa: '`typeof window !== "undefined"`', en: '`typeof window !== "undefined"`' }],
        correctIndex: 2,
        explanation: { fa: 'عملگر `typeof` روی متغیر تعریف‌نشده خطای `ReferenceError` نمی‌ده.', en: '`typeof` never throws on undeclared identifiers.' },
      },
    ],
    mdnPath: '/docs/Web/API/Window',
  },
  {
    id: 'l-12-3lc',
    chapterId: 'ch-11',
    order: 66,
    minutes: 4,
    title: { fa: 'تحلیل و ساخت آدرس‌ها (`URL` و `location`)', en: 'URLs & `location`' },
    shortTitle: { fa: 'URL و `location`', en: 'URLs & location' },
    objective: {
      fa: 'به‌جای برش دستی رشته، آدرس‌های وب رو با `new URL()` و `searchParams` بخونی و بسازی.',
      en: 'Parse, inspect, and safely modify URLs and query parameters with `new URL()`.',
    },
    explanation: [
      {
        fa: 'یه آدرس اینترنتی مثل `https://example.com/docs?topic=async#top` چند تا تکهٔ مشخص داره: پروتکل، دامنه (`hostname`)، مسیر (`pathname`)، پارامترهای جستجو (`search`) و هش (`hash`). توی مرورگر آدرس صفحهٔ فعلی داخل `window.location` هست.',
        en: 'A web address like `https://example.com/docs?topic=async#top` contains distinct parts: protocol, `hostname`, `pathname`, query string (`search`), and `hash`. The current page’s parts live on `window.location`.',
      },
      {
        fa: 'به‌جای اینکه آدرس رو با `split("?")` و `split("&")` دستی بشکنی و باگ بسازی، از کلاس استاندارد **`new URL(str)`** استفاده کن: همه‌چیز رو تمیز و دقیق از هم جدا می‌کنه.',
        en: 'Avoid fragile `split("?")` string slicing. Parse any address reliably using the built-in **`new URL(str)`** constructor.',
      },
      {
        fa: 'برای خوندن یا عوض کردن پارامترها، **`url.searchParams`** فوق‌العاده‌ست: `.get("q")` مقدار رو می‌ده، `.set("page", "2")` اضافه یا جایگزین می‌کنه و خودش کاراکترهای خاص مثل فاصله یا `&` رو امن کدگذاری (encode) می‌کنه.',
        en: 'Manage query parameters through **`url.searchParams`**: `.get()` reads values, `.set()` updates or adds keys, and special characters like spaces or `&` are encoded automatically.',
      },
      {
        fa: 'دو نکتهٔ امنیتی: اگه آدرس نامعتبر باشه، `new URL()` خطای `TypeError` می‌ده — پس برای ورودی خارجی داخل `try / catch` بذارش. و قبل از هدایت کاربر به یه لینک خارجی، چک کن `u.protocol` حتماً `https:` یا `http:` باشه.',
        en: 'Two safety checks: wrap untrusted strings in `try / catch` because invalid URLs throw `TypeError`, and allow only `https:` or `http:` protocols before redirecting users.',
      },
    ],
    keyTakeaways: [
      { fa: 'آدرس خراب باعث خطای `TypeError` توی `new URL()` می‌شه — می‌تونی با `try/catch` چکش کنی.', en: 'Wrap untrusted URL parsing in `try / catch`.' },
      { fa: 'برای جابه‌جایی ایمن کاربر بین مسیرهای سایت فقط `https:` و `http:` رو بپذیر.', en: 'Validate protocol (`https:`/`http:`) before navigating to user-provided URLs.' },
    ],
    syntax: `const url = new URL("https://example.com/learn?lang=fa&page=1");\nurl.searchParams.set("page", "2");`,
    miniExamples: [
      {
        title: { fa: 'خواندن بخش‌های یه URL', en: 'Reading URL parts' },
        code: `const u = new URL("https://example.com/docs?topic=async#top");\nconsole.log(u.hostname, u.pathname, u.searchParams.get("topic"), u.hash);`,
        expectedOutput: 'example.com /docs async #top',
      },
      {
        title: { fa: 'ویرایش query parameter', en: 'Updating query params' },
        code: `const u = new URL("https://example.com/search?q=js");\nu.searchParams.set("page", "3");\nconsole.log(u.search);`,
        expectedOutput: '?q=js&page=3',
      },
    ],
    gotchas: [
      {
        title: { fa: 'چسباندن دستی `?` و `&` بدون encode', en: 'Concatenating raw user text into URLs' },
        bad: `const q = "a&b=c";\nconsole.log("/search?q=" + q);`,
        good: `const u = new URL("https://example.com/search");\nu.searchParams.set("q", "a&b=c");\nconsole.log(u.search);`,
        why: { fa: 'بدون encode، کاراکتر `&` پارامتر رو می‌شکنه و باگ امنیتی می‌سازه.', en: '`searchParams` encodes `&`, `=`, and spaces automatically.' },
      },
      {
        title: { fa: 'اعتماد به آدرس ورودی کاربر بدون بررسی پروتکل', en: 'Accepting any URL protocol without validation' },
        bad: `const u = new URL("javascript:void(0)");\nconsole.log(u.protocol);`,
        good: `const u = new URL("https://example.com");\nconst safe = u.protocol === "https:" || u.protocol === "http:";\nconsole.log(safe);`,
        why: { fa: 'پروتکل‌هایی مثل `javascript:` می‌تونن باعث اجرای کد ناخواسته (XSS) بشن.', en: 'Non-HTTP schemes like `javascript:` can execute injected script code.' },
      },
    ],
    walkthrough: [
      { line: 2, note: { fa: 'رشتهٔ ورودی با `new URL(urlStr)` به اجزای استاندارد تجزیه می‌شه.', en: 'Parses the input URL into structured components.' } },
      { line: 3, note: { fa: 'پارامتر `key` با مقدار `val` به‌شکل ایمن تنظیم یا جایگزین می‌شه.', en: 'Safely sets or updates the query parameter with encoding.' } },
      { line: 4, note: { fa: 'کل آدرس کامل جدید برگردونده می‌شه.', en: 'Returns the rebuilt URL string.' } },
    ],
    starterCode: `function setQueryParam(urlStr, key, val) {\n  // Return updated full URL string using new URL()\n  return urlStr;\n}\nconsole.log(setQueryParam("https://site.dev/learn?lang=fa", "tab", "docs"));`,
    solutionCode: `function setQueryParam(urlStr, key, val) {\n  const u = new URL(urlStr);\n  u.searchParams.set(key, val);\n  return u.toString();\n}\nconsole.log(setQueryParam("https://site.dev/learn?lang=fa", "tab", "docs"));`,
    breakItCode: `const u = new URL("https://site.dev/docs");\nconsole.log("safe:", u.protocol === "https:" || u.protocol === "http:");`,
    breakItPrompt: { fa: 'تست کن با `"javascript:alert(1)"` تا ببینی `protocol` برابر `"javascript:"` می‌شه و باید رد بشه.', en: 'Check what `new URL("javascript:void(0)").protocol` returns.' },
    testCode: `expect(setQueryParam("https://site.dev/learn?lang=fa", "tab", "docs")).toBe("https://site.dev/learn?lang=fa&tab=docs");\nexpect(setQueryParam("https://site.dev/?a=1", "a", "2")).toBe("https://site.dev/?a=2");`,
    hint: { fa: '`const u = new URL(urlStr); u.searchParams.set(key, val); return u.toString();`.', en: 'Parse with `new URL`, call `searchParams.set`, and return `u.toString()`.' },
    quiz: {
      id: 'q-12-3lc-1',
      question: { fa: 'کدوم روش برای خوندن پارامتر `?page=3` از آدرس استانداردتره؟', en: 'What is the cleanest way to read `?page=3` from a URL?' },
      options: [{ fa: '`new URL(str).searchParams.get("page")`', en: '`new URL(str).searchParams.get("page")`' }, { fa: '`str.split("=")[1]`', en: '`str.split("=")[1]`' }, { fa: '`str.slice(-1)`', en: '`str.slice(-1)`' }],
      correctIndex: 0,
      explanation: { fa: '`searchParams` همهٔ حالت‌های چندپارامتری و encoding رو درست مدیریت می‌کنه.', en: '`searchParams` handles multiple params and encoding properly.' },
    },
    quizzes: [
      {
        id: 'q-12-3lc-1',
        question: { fa: 'کدوم روش برای خوندن پارامتر `?page=3` از آدرس استانداردتره؟', en: 'What is the cleanest way to read `?page=3` from a URL?' },
        options: [{ fa: '`new URL(str).searchParams.get("page")`', en: '`new URL(str).searchParams.get("page")`' }, { fa: '`str.split("=")[1]`', en: '`str.split("=")[1]`' }, { fa: '`str.slice(-1)`', en: '`str.slice(-1)`' }],
        correctIndex: 0,
        explanation: { fa: '`searchParams` همهٔ حالت‌های چندپارامتری و encoding رو درست مدیریت می‌کنه.', en: '`searchParams` handles multiple params and encoding properly.' },
      },
      {
        id: 'q-12-3lc-2',
        question: { fa: 'قبل از هدایت کاربر به یه URL خارجی کدوم پروتکل‌ها امن هستن؟', en: 'Which URL protocols are safe for redirecting users?' },
        options: [{ fa: '`javascript:`', en: '`javascript:`' }, { fa: 'فقط `https:` و `http:`', en: 'Only `https:` and `http:`' }, { fa: 'همهٔ پروتکل‌ها', en: 'Any protocol' }],
        correctIndex: 1,
        explanation: { fa: 'رد کردن پروتکل‌هایی مثل `javascript:` جلوی XSS رو می‌گیره.', en: 'Rejecting `javascript:` prevents script injection attacks.' },
      },
    ],
    mdnPath: '/docs/Web/API/URL',
  },
  {
    id: 'l-12-4hs',
    chapterId: 'ch-11',
    order: 67,
    minutes: 4,
    title: { fa: 'تاریخچهٔ مرورگر (`history` و Hash Routing)', en: 'Navigation & `history` routing' },
    shortTitle: { fa: 'تاریخچه و Route', en: 'History & routing' },
    objective: {
      fa: 'بفهمی روترهای SPA مثل همین سایت چطور با `#hash` یا `history.pushState` دکمهٔ Back مرورگر رو زنده نگه می‌دارن.',
      en: 'See how single-page apps keep refresh and Back/Forward working using hashes or `history.pushState`.',
    },
    explanation: [
      {
        fa: 'توی وب‌سایت‌های تک‌صفحه‌ای (**SPA** — مثل همین سایتی که الان توشی)، وقتی روی یه درس کلیک می‌کنی کل صفحه دوباره از سرور دانلود نمی‌شه؛ فقط محتوا با جاوااسکریپت عوض می‌شه. اما اگه آدرس مرورگر تغییر نکنه، دکمهٔ **Back** خراب می‌شه و رفرش هم برت می‌گردونه صفحهٔ اول!',
        en: 'In a single-page app (**SPA**), clicking links swaps views in JavaScript without reloading the page. If the address bar never updates, though, Refresh loses your spot and Back stops working.',
      },
      {
        fa: 'یه راه ساده و بدون نیاز به تنظیم سرور، **hash routing** هست: آدرس می‌شه `#/learn/curriculum/l-1-1`. عوض کردن بخش بعد از `#` صفحه رو رفرش نمی‌کنه و توی تاریخچهٔ مرورگر ثبت می‌شه.',
        en: '**Hash routing** keeps URLs client-side with `#/learn/curriculum/l-1-1`. Changing the hash never triggers a server reload and still pushes an entry onto browser history.',
      },
      {
        fa: 'بعدش فقط کافیه به رویداد **`hashchange`** گوش بدی تا هر وقت کاربر دکمهٔ Back یا Forward رو زد، مسیر جدید رو بخونی و صفحهٔ درست رو نمایش بدی. توی برنامه‌هایی که سرور اختصاصی دارن هم **`history.pushState()`** و رویداد **`popstate`** همین کار رو با آدرس‌های بدون `#` انجام می‌دن.',
        en: 'Listening to **`hashchange`** lets your router respond to Back/Forward automatically. Apps with server fallback rules use **`history.pushState()`** and **`popstate`** for clean paths without `#`.',
      },
      {
        fa: 'همیشه موقع خوندن مسیرها از `decodeURIComponent` استفاده کن و برای مسیرهای ناشناخته یه fallback تمیز (مثل صفحهٔ `"home"`) داشته باش.',
        en: 'Always decode dynamic segments with `decodeURIComponent` and fall back gracefully to `"home"` for unknown routes.',
      },
    ],
    keyTakeaways: [
      { fa: 'همیشه از `decodeURIComponent` موقع خوندن بخش‌های URL استفاده کن.', en: 'Decode dynamic route segments with `decodeURIComponent`.' },
      { fa: 'حالت نامعتبر رو با fallback به صفحهٔ اصلی (`"home"`) مدیریت کن.', en: 'Fall back gracefully to home for unknown routes.' },
    ],
    syntax: `window.addEventListener("hashchange", () => {\n  const route = parseHash(window.location.hash);\n});`,
    miniExamples: [
      {
        title: { fa: 'تجزیهٔ یه مسیر Hash', en: 'Parsing a hash route' },
        code: `function parseRoute(hash) {\n  const parts = hash.replace(/^#\\/?/, "").split("/").filter(Boolean);\n  return { view: parts[0] || "home", id: parts[1] || null };\n}\nconsole.log(parseRoute("#/learn/l-1-1"), parseRoute(""));`,
        expectedOutput: '{ view: "learn", id: "l-1-1" } { view: "home", id: null }',
      },
      {
        title: { fa: 'ساخت آدرس hash تمیز', en: 'Building a hash string' },
        code: `const buildHash = (view, id) => id ? \`#/\${view}/\${encodeURIComponent(id)}\` : \`#/\${view}\`;\nconsole.log(buildHash("docs"), buildHash("learn", "ch 1"));`,
        expectedOutput: '#/docs #/learn/ch%201',
      },
    ],
    gotchas: [
      {
        title: { fa: 'تغییر `location.href` به‌جای `hash` توی SPA', en: 'Forcing full reload instead of updating hash' },
        bad: `function goDocs() {\n  location.href = "/docs";\n}`,
        good: `const nextHash = "#/docs";\nconsole.log(nextHash.startsWith("#/"));`,
        why: { fa: 'توی hash routing فقط بخش بعد از `#` عوض می‌شه و هیچ درخواستی به سرور نمی‌ره.', en: 'Hash changes keep navigation instant and client-side.' },
      },
      {
        title: { fa: 'باقی موندن رشتهٔ خالی بعد از `split("/")`', en: 'Leaving empty segments from leading/trailing slashes' },
        bad: `console.log("#/learn/".replace("#", "").split("/"));`,
        good: `console.log("#/learn/".replace(/^#\\/?/, "").split("/").filter(Boolean));`,
        why: { fa: '`.filter(Boolean)` اسلش‌های اضافهٔ اول و آخر رو پاک می‌کنه تا آرایهٔ تمیز بگیری.', en: '`.filter(Boolean)` strips empty strings produced by extra slashes.' },
      },
    ],
    walkthrough: [
      { line: 2, note: { fa: 'اول `#/` ابتدای مسیر حذف می‌شه، بعد با `/` شکسته می‌شه و بخش‌های خالی با `filter(Boolean)` پاک می‌شن.', en: 'Strips leading `#/`, splits on `/`, and removes empty segments.' } },
      { line: 4, note: { fa: 'آرایهٔ مرتب `["learn", "curriculum", "l-1-1"]` چاپ می‌شه.', en: 'Logs the clean route segments array.' } },
    ],
    starterCode: `function parseHashPath(hash) {\n  // Return array of clean segments: "#/learn/curriculum/l-1-1" -> ["learn", "curriculum", "l-1-1"]\n  return [];\n}\nconsole.log(parseHashPath("#/learn/curriculum/l-1-1"));`,
    solutionCode: `function parseHashPath(hash) {\n  return hash.replace(/^#\\/?/, "").split("/").filter(Boolean);\n}\nconsole.log(parseHashPath("#/learn/curriculum/l-1-1"));`,
    breakItCode: `console.log(parseHashPath("#/"));\nfunction parseHashPath(h) { return h.replace(/^#\\/?/, "").split("/").filter(Boolean); }`,
    breakItPrompt: { fa: 'تست کن با رشتهٔ خالی `""` و ببین آرایهٔ خالی برمی‌گرده.', en: 'Test `""` and `"#//docs//"` to verify empty segments are dropped.' },
    testCode: `expect(parseHashPath("#/learn/curriculum/l-1-1")).toEqual(["learn", "curriculum", "l-1-1"]);\nexpect(parseHashPath("#/")).toEqual([]);\nexpect(parseHashPath("")).toEqual([]);`,
    hint: { fa: 'از `hash.replace(/^#\\/?/, "").split("/").filter(Boolean)` استفاده کن.', en: 'Chain `.replace(/^#\\/?/, "").split("/").filter(Boolean)`.' },
    quiz: {
      id: 'q-12-4hs-1',
      question: { fa: 'وقتی کاربر دکمهٔ Back مرورگر رو روی یه مسیر `#hash` می‌زنه، کدوم رویداد شلیک می‌شه؟', en: 'Which event fires when the hash changes via Back/Forward?' },
      options: [{ fa: '`resize`', en: '`resize`' }, { fa: '`submit`', en: '`submit`' }, { fa: '`hashchange`', en: '`hashchange`' }],
      correctIndex: 2,
      explanation: { fa: 'همین سایت هم دقیقاً از `hashchange` برای پشتیبانی از دکمهٔ Back استفاده می‌کنه.', en: '`hashchange` lets SPA routers react to URL hash navigation.' },
    },
    quizzes: [
      {
        id: 'q-12-4hs-1',
        question: { fa: 'وقتی کاربر دکمهٔ Back مرورگر رو روی یه مسیر `#hash` می‌زنه، کدوم رویداد شلیک می‌شه؟', en: 'Which event fires when the hash changes via Back/Forward?' },
        options: [{ fa: '`resize`', en: '`resize`' }, { fa: '`submit`', en: '`submit`' }, { fa: '`hashchange`', en: '`hashchange`' }],
        correctIndex: 2,
        explanation: { fa: 'همین سایت هم دقیقاً از `hashchange` برای پشتیبانی از دکمهٔ Back استفاده می‌کنه.', en: '`hashchange` lets SPA routers react to URL hash navigation.' },
      },
      {
        id: 'q-12-4hs-2',
        question: { fa: 'مزیت `history.pushState` چیه؟', en: 'What does `history.pushState` accomplish?' },
        options: [{ fa: 'آدرس مرورگر رو بدون رفرش کامل صفحه عوض می‌کنه', en: 'Updates the URL without reloading the page' }, { fa: 'ذخیره‌سازی فایل روی دیسک', en: 'Writes files to disk' }, { fa: 'بستن تب مرورگر', en: 'Closes the browser tab' }],
        correctIndex: 0,
        explanation: { fa: 'این API پایهٔ روتینگ مدرن توی اپلیکیشن‌های تک‌صفحه‌ای هست.', en: '`pushState` enables clean client-side navigation history.' },
      },
    ],
    mdnPath: '/docs/Web/API/History_API',
  },
  {
    id: 'l-9-6',
    chapterId: 'ch-11',
    order: 68,
    minutes: 5,
    title: { fa: 'ذخیره‌سازی محلی (`localStorage`)', en: 'Client storage with `localStorage`' },
    shortTitle: { fa: '`localStorage`', en: '`localStorage`' },
    objective: {
      fa: 'پیشرفت کاربر یا تنظیمات رو با `JSON` داخل `localStorage` ذخیره و موقع رفرش بازیابی کنی.',
      en: 'Persist structured data safely in `localStorage` using JSON and `try/catch`.',
    },
    explanation: [
      {
        fa: 'تصور کن یه کاربر نصف درس‌های سایتت رو تیک زده و صفحه رو می‌بنده. اگه همه‌چیز فقط توی متغیرهای حافظه باشه، دفعهٔ بعد همه می‌پره! **`localStorage`** مثل یه کشوی یادداشت ماندگار داخل مرورگره که حتی بعد از بستن مرورگر هم داده‌ها رو نگه می‌داره.',
        en: 'Normal variables vanish the moment a user refreshes. **`localStorage`** acts like a persistent notebook inside the browser that survives page reloads and restarts.',
      },
      {
        fa: 'یه قانون مهم: `localStorage` **فقط رشته (string)** ذخیره می‌کنه! پس برای ذخیرهٔ آبجکت یا آرایه، اول با **`JSON.stringify`** متنش کن و موقع خوندن با **`JSON.parse`** برش گردون.',
        en: 'Important rule: `localStorage` stores **strings only**. Serialize arrays and objects with **`JSON.stringify`** on write and restore them with **`JSON.parse`** on read.',
      },
      {
        fa: 'همیشه خوندن و نوشتن رو داخل **`try / catch`** بذار. چرا؟ چون توی بعضی حالت‌های خصوصی مرورگر دسترسی مسدود می‌شه یا حافظه پره، و ممکنه متن ذخیره‌شده هم خراب باشه.',
        en: 'Always wrap calls in **`try / catch`**. Private browsing modes or full quotas can reject storage access, and corrupted stored strings cause `JSON.parse` to throw.',
      },
      {
        fa: 'اگه داده‌ای رو فقط برای همون یه تب باز لازم داری، برادر کوچیکترش **`sessionStorage`** همون متدها رو داره ولی با بستن تب خودکار پاک می‌شه. در ضمن هیچ‌وقت رمز عبور یا اطلاعات خیلی حساس رو توی `localStorage` نذار.',
        en: 'Need data only while the current tab stays open? **`sessionStorage`** shares the exact same API and clears on tab close. Never store passwords or sensitive secrets in browser storage.',
      },
    ],
    keyTakeaways: [
      { fa: 'هیچ‌وقت رمز عبور یا توکن حساس رو بدون بررسی امنیتی توی `localStorage` نذار.', en: 'Never store passwords or sensitive secrets in `localStorage`.' },
      { fa: 'تفاوت با `sessionStorage`: اولی دائمیه، دومی با بستن تب پاک می‌شه.', en: '`sessionStorage` clears when the tab closes.' },
    ],
    syntax: `localStorage.setItem("prefs", JSON.stringify({ lang: "fa" }));\nconst prefs = JSON.parse(localStorage.getItem("prefs") || "{}");`,
    miniExamples: [
      {
        title: { fa: 'ذخیره و بازیابی آبجکت', en: 'Saving & reading JSON' },
        code: `localStorage.setItem("demo_user", JSON.stringify({ name: "Mina", lvl: 3 }));\nconst u = JSON.parse(localStorage.getItem("demo_user") || "{}");\nconsole.log(u.name, u.lvl);`,
        expectedOutput: 'Mina 3',
      },
      {
        title: { fa: 'حذف کلید', en: 'Removing a key' },
        code: `localStorage.setItem("tmp", "yes");\nlocalStorage.removeItem("tmp");\nconsole.log(localStorage.getItem("tmp"));`,
        expectedOutput: 'null',
      },
    ],
    gotchas: [
      {
        title: { fa: 'ذخیره مستقیم آبجکت بدون `JSON.stringify`', en: 'Storing an object without `JSON.stringify`' },
        bad: `localStorage.setItem("bad", { a: 1 });\nconsole.log(localStorage.getItem("bad"));`,
        good: `localStorage.setItem("good", JSON.stringify({ a: 1 }));\nconsole.log(localStorage.getItem("good"));`,
        why: { fa: 'آبجکت خام تبدیل به رشتهٔ بی‌فایدهٔ `"[object Object]"` می‌شه!', en: 'Plain objects coerce to `"[object Object]"` unless serialized.' },
      },
      {
        title: { fa: 'خوندن مستقیم `JSON.parse(localStorage.getItem(k))` بدون بررسی `null` یا خطا', en: 'Parsing missing or corrupted storage values unguarded' },
        bad: `const data = JSON.parse("{broken");`,
        good: `let data = [];\ntry {\n  const raw = localStorage.getItem("missing_key");\n  data = raw ? JSON.parse(raw) : [];\n} catch {\n  data = [];\n}\nconsole.log(data);`,
        why: { fa: 'اگه دادهٔ ذخیره‌شده دستکاری یا ناقص شده باشه، بدون `try/catch` برنامه همون اول لود صفحه کرش می‌کنه.', en: 'A malformed stored string crashes startup unless guarded by `try / catch`.' },
      },
    ],
    walkthrough: [
      { line: 2, note: { fa: 'آرایه قبل از ذخیره با `JSON.stringify` به متن تبدیل می‌شه.', en: 'Serializes the array to JSON before saving.' } },
      { line: 6, note: { fa: 'اگه کلید موجود بود `JSON.parse` می‌شه و اگه نه، آرایهٔ خالی برمی‌گرده.', en: 'Parses stored JSON when present, otherwise returns `[]`.' } },
      { line: 8, note: { fa: 'اگه متن JSON خراب بود، `catch` بدون خطا `[]` برمی‌گردونه.', en: 'Safely recovers to `[]` if stored data is corrupted.' } },
    ],
    starterCode: `function saveList(key, items) {\n  // Save items array as JSON in localStorage\n}\nfunction loadList(key) {\n  // Return parsed array, or [] if missing/invalid\n  return [];\n}\nsaveList("notes", ["a", "b"]);\nconsole.log(loadList("notes"));`,
    solutionCode: `function saveList(key, items) {\n  localStorage.setItem(key, JSON.stringify(items));\n}\nfunction loadList(key) {\n  try {\n    const raw = localStorage.getItem(key);\n    return raw ? JSON.parse(raw) : [];\n  } catch {\n    return [];\n  }\n}\nsaveList("notes", ["a", "b"]);\nconsole.log(loadList("notes"));`,
    breakItCode: `localStorage.setItem("broken", "{not-json");\ntry {\n  JSON.parse(localStorage.getItem("broken"));\n} catch (e) {\n  console.log("caught:", e.name);\n}`,
    breakItPrompt: { fa: 'برای همینه که همیشه دور `JSON.parse` توی `loadList` بلوک `try/catch` می‌ذاریم!', en: 'Always protect `JSON.parse` against corrupted saved strings.' },
    testCode: `saveList("t_items", [1, 2, 3]);\nexpect(loadList("t_items")).toEqual([1, 2, 3]);\nexpect(loadList("t_missing_xyz")).toEqual([]);`,
    hint: { fa: 'توی `saveList` از `JSON.stringify(items)` و توی `loadList` از `try { return raw ? JSON.parse(raw) : []; } catch { return []; }` استفاده کن.', en: 'Serialize with `JSON.stringify` and guard `JSON.parse` in `try/catch`.' },
    quiz: {
      id: 'q-9-6-1',
      question: { fa: 'اگه بنویسی `localStorage.setItem("u", { a: 1 })` چی ذخیره می‌شه؟', en: 'What gets stored if you pass a plain object directly to `localStorage.setItem`?' },
      options: [{ fa: '`' + '{"a":1}' + '`', en: '`' + '{"a":1}' + '`' }, { fa: '`"[object Object]"`', en: '`"[object Object]"`' }, { fa: 'عدد `1`', en: 'The number `1`' }],
      correctIndex: 1,
      explanation: { fa: 'چون `localStorage` فقط رشته قبول می‌کنه، باید اول `JSON.stringify` بزنی.', en: '`localStorage` coerces non-strings using `toString()`.' },
    },
    quizzes: [
      {
        id: 'q-9-6-1',
        question: { fa: 'اگه بنویسی `localStorage.setItem("u", { a: 1 })` چی ذخیره می‌شه؟', en: 'What gets stored if you pass a plain object directly to `localStorage.setItem`?' },
        options: [{ fa: '`' + '{"a":1}' + '`', en: '`' + '{"a":1}' + '`' }, { fa: '`"[object Object]"`', en: '`"[object Object]"`' }, { fa: 'عدد `1`', en: 'The number `1`' }],
        correctIndex: 1,
        explanation: { fa: 'چون `localStorage` فقط رشته قبول می‌کنه، باید اول `JSON.stringify` بزنی.', en: '`localStorage` coerces non-strings using `toString()`.' },
      },
      {
        id: 'q-9-6-2',
        question: { fa: 'تفاوت `sessionStorage` با `localStorage` چیه؟', en: 'How does `sessionStorage` differ from `localStorage`?' },
        options: [{ fa: '`sessionStorage` روی سرور ذخیره می‌شه', en: '`sessionStorage` lives on the server' }, { fa: 'تفاوتی ندارن', en: 'There is no difference' }, { fa: '`sessionStorage` با بستن تب پاک می‌شه', en: '`sessionStorage` clears when the tab closes' }],
        correctIndex: 2,
        explanation: { fa: 'دادهٔ `localStorage` حتی بعد از بستن مرورگر هم باقی می‌مونه.', en: '`localStorage` persists across browser restarts.' },
      },
    ],
    mdnPath: '/docs/Web/API/Window/localStorage',
  },
  {
    id: 'l-12-8ck',
    chapterId: 'ch-11',
    order: 69,
    minutes: 4,
    title: { fa: 'کوکی‌ها (`document.cookie`) و امنیت', en: 'Cookies & security basics' },
    shortTitle: { fa: 'کوکی‌ها', en: 'Cookies' },
    objective: {
      fa: 'ساختار رشتهٔ کوکی‌ها رو تجزیه کنی و اهمیت ویژگی‌های `HttpOnly`، `Secure` و `SameSite` رو بشناسی.',
      en: 'Parse cookie strings cleanly and understand `HttpOnly`, `Secure`, and `SameSite`.',
    },
    explanation: [
      {
        fa: 'برخلاف `localStorage` که فقط توی مرورگر می‌مونه، **کوکی (cookie)** یه تکهٔ کوچک متنیه که مرورگر **خودکار همراه درخواست‌های HTTP** برای سرور می‌فرسته — دقیقاً به‌همین خاطر برای نگه‌داشتن نشست ورود (session) استفاده می‌شه.',
        en: 'Unlike `localStorage`, **cookies** are small key-value strings that the browser **automatically sends with HTTP requests** back to the server—making them standard for login sessions.',
      },
      {
        fa: 'توی جاوااسکریپت همهٔ کوکی‌های قابل‌دسترس یه جا به‌شکل یه رشته برمی‌گردن که با `; ` جدا شدن: `"theme=dark; lang=fa"`. وقتی می‌خوای یه کوکی رو بشکنی، حواست باشه روی **اولین علامت `=`** جدا کنی (`indexOf("=")`), چون بعضی مقدارها خودشون `=` دارن.',
        en: 'Readable cookies appear in `document.cookie` as one `; `-separated string (`"theme=dark; lang=fa"`). Split on the **first `=`** (`indexOf("=")`), because encoded values sometimes contain `=` signs.',
      },
      {
        fa: 'از سمت سرور، کوکی‌های حساس ورود همیشه باید سه تا پرچم امنیتی داشته باشن: **`HttpOnly`** (اجازه نمی‌ده جاوااسکریپت اصلاً کوکی رو بخونه)، **`Secure`** (فقط روی HTTPS فرستاده بشه) و **`SameSite=Lax`** (جلوی ارسال ناخواسته از سایت‌های دیگه رو می‌گیره).',
        en: 'Servers should always mark session cookies with three flags: **`HttpOnly`** (hidden from JavaScript), **`Secure`** (HTTPS only), and **`SameSite=Lax`** (blocks cross-site request leaks).',
      },
      {
        fa: 'و یه قانون ساده: اگه فقط می‌خوای تنظیمات ظاهری سمت کاربر (مثل تم یا زبان) رو نگه داری و سرور نیازی بهشون نداره، `localStorage` خیلی ساده‌تر و تمیزتره.',
        en: 'Rule of thumb: for client-only preferences such as theme or language, `localStorage` is simpler than cookies.',
      },
    ],
    keyTakeaways: [
      { fa: 'برای ذخیرهٔ تنظیمات غیرحساس سمت کاربر، `localStorage` خیلی ساده‌تر از کوکیه.', en: 'Prefer `localStorage` for client-only preferences.' },
      { fa: 'کوکی `document.cookie` به شکل `"a=1; b=2"` هست و با `; ` جدا می‌شه.', en: 'Parse `document.cookie` by splitting on `"; "`.' },
    ],
    syntax: `const map = Object.fromEntries(\n  cookieStr.split("; ").map((p) => p.split("="))\n);`,
    miniExamples: [
      {
        title: { fa: 'تجزیهٔ رشتهٔ کوکی', en: 'Parsing a cookie header' },
        code: `function readCookie(cookieStr, name) {\n  for (const part of cookieStr.split(";")) {\n    const [k, v] = part.trim().split("=");\n    if (k === name) return decodeURIComponent(v ?? "");\n  }\n  return null;\n}\nconsole.log(readCookie("theme=dark; lang=fa", "lang"));`,
        expectedOutput: 'fa',
      },
      {
        title: { fa: 'ساخت رشتهٔ کوکی با `SameSite`', en: 'Formatting a cookie attribute string' },
        code: `const entry = \`lang=\${encodeURIComponent("fa")}; Path=/; SameSite=Lax\`;\nconsole.log(entry);`,
        expectedOutput: 'lang=fa; Path=/; SameSite=Lax',
      },
    ],
    gotchas: [
      {
        title: { fa: 'فراموش کردن `=` دوم توی مقدار کوکی (مثل Base64)', en: 'Splitting cookie value on all `=` signs' },
        bad: `const part = "tok=abc=123";\nconst [k, v] = part.split("=");\nconsole.log(k, v);`,
        good: `const part = "tok=abc=123";\nconst idx = part.indexOf("=");\nconsole.log(part.slice(0, idx), part.slice(idx + 1));`,
        why: { fa: 'اگه مقدار کوکی خودش `=` داشته باشه، `split("=")` بخش بعدی رو قطع می‌کنه.', en: 'Split on the first `=` index so trailing `=` characters stay intact.' },
      },
      {
        title: { fa: 'گذاشتن مقدار بدون `encodeURIComponent` توی کوکی', en: 'Saving unencoded spaces or semicolons in cookies' },
        bad: `const raw = "note=hi; admin=true";\nconsole.log(raw.split(";").length);`,
        good: `const safe = "note=" + encodeURIComponent("hi; world");\nconsole.log(safe);`,
        why: { fa: 'وجود `;` یا فاصله توی مقدار خام می‌تونه ساختار کوکی رو بشکنه.', en: 'Encoding prevents special characters like `;` from breaking cookie parsing.' },
      },
    ],
    walkthrough: [
      { line: 4, note: { fa: 'رشتهٔ کوکی‌ها بر اساس جداکنندهٔ `;` به بخش‌های جدا شکسته می‌شه.', en: 'Splits the cookie string on semicolons.' } },
      { line: 5, note: { fa: 'فقط اولین `=` پیدا می‌شه تا علامت‌های `=` داخل مقدار حفظ بشن.', en: 'Locates the first `=` so values containing `=` remain intact.' } },
      { line: 8, note: { fa: 'مقدار با `decodeURIComponent` رمزگشایی و توی آبجکت `out` ذخیره می‌شه.', en: 'Decodes the value and stores it under the trimmed key.' } },
    ],
    starterCode: `function parseCookies(cookieStr) {\n  // Return plain object mapping cookie names to decoded values\n  return {};\n}\nconsole.log(parseCookies("theme=dark; token=a=b"));`,
    solutionCode: `function parseCookies(cookieStr) {\n  const out = {};\n  if (!cookieStr.trim()) return out;\n  for (const part of cookieStr.split(";")) {\n    const idx = part.indexOf("=");\n    if (idx === -1) continue;\n    const key = part.slice(0, idx).trim();\n    const val = decodeURIComponent(part.slice(idx + 1).trim());\n    out[key] = val;\n  }\n  return out;\n}\nconsole.log(parseCookies("theme=dark; token=a=b"));`,
    breakItCode: `console.log(encodeURIComponent("hello world=1"), decodeURIComponent("hello%20world%3D1"));`,
    breakItPrompt: { fa: 'همیشه مقدارهای کوکی رو با `encodeURIComponent` ذخیره کن.', en: 'Encode cookie values so spaces and semicolons never corrupt the header.' },
    testCode: `expect(parseCookies("theme=dark; token=a=b")).toEqual({ theme: "dark", token: "a=b" });\nexpect(parseCookies("")).toEqual({});`,
    hint: { fa: 'هر بخش رو با `part.indexOf("=")` فقط روی اولین `=` بشکن.', en: 'Use `indexOf("=")` so values containing `=` stay complete.' },
    quiz: {
      id: 'q-12-8ck-1',
      question: { fa: 'پرچم `HttpOnly` روی یه کوکی چه محافظتی می‌ده؟', en: 'What does the `HttpOnly` cookie flag prevent?' },
      options: [{ fa: 'جلوی خوندن کوکی توسط جاوااسکریپت (`document.cookie`) رو می‌گیره', en: 'Blocks JavaScript from reading the cookie via `document.cookie`' }, { fa: 'کوکی رو فشرده می‌کنه', en: 'Compresses the cookie' }, { fa: 'زمان انقضا رو صفر می‌کنه', en: 'Expires the cookie immediately' }],
      correctIndex: 0,
      explanation: { fa: 'این ویژگی خطر سرقت توکن نشست توی حملات XSS رو کم می‌کنه.', en: '`HttpOnly` keeps session tokens out of reach of XSS scripts.' },
    },
    quizzes: [
      {
        id: 'q-12-8ck-1',
        question: { fa: 'پرچم `HttpOnly` روی یه کوکی چه محافظتی می‌ده؟', en: 'What does the `HttpOnly` cookie flag prevent?' },
        options: [{ fa: 'جلوی خوندن کوکی توسط جاوااسکریپت (`document.cookie`) رو می‌گیره', en: 'Blocks JavaScript from reading the cookie via `document.cookie`' }, { fa: 'کوکی رو فشرده می‌کنه', en: 'Compresses the cookie' }, { fa: 'زمان انقضا رو صفر می‌کنه', en: 'Expires the cookie immediately' }],
        correctIndex: 0,
        explanation: { fa: 'این ویژگی خطر سرقت توکن نشست توی حملات XSS رو کم می‌کنه.', en: '`HttpOnly` keeps session tokens out of reach of XSS scripts.' },
      },
      {
        id: 'q-12-8ck-2',
        question: { fa: 'چطور مقدار کوکی `a=x=y` رو درست جدا کنی؟', en: 'How should you split a cookie string whose value contains `=`?' },
        options: [{ fa: 'با `split("=")[1]`', en: 'Take `split("=")[1]`' }, { fa: 'بر اساس اولین `indexOf("=")`', en: 'Split at the first `indexOf("=")`' }, { fa: 'با `slice(0, 3)`', en: 'Use `slice(0, 3)`' }],
        correctIndex: 1,
        explanation: { fa: 'این‌طوری کاراکترهای `=` داخل مقدار از بین نمی‌رن.', en: 'Everything after the first `=` belongs to the value.' },
      },
    ],
    mdnPath: '/docs/Web/HTTP/Cookies',
  },
  {
    id: 'l-13-6wg',
    chapterId: 'ch-11',
    order: 70,
    minutes: 4,
    title: { fa: 'موقعیت‌یابی (Geolocation) و اجازهٔ کاربر', en: 'Geolocation & permissions' },
    shortTitle: { fa: 'موقعیت‌یابی', en: 'Geolocation' },
    objective: {
      fa: 'بفهمی APIهای حساس مثل Geolocation نیاز به HTTPS و اجازهٔ کاربر دارن و خطای رد اجازه رو درست مدیریت کنی.',
      en: 'Check API support, handle permission denials gracefully, and format coordinates cleanly.',
    },
    explanation: [
      {
        fa: 'یه سایت آب‌وهوا یا نقشه می‌خواد موقعیت تقریبیت رو پیدا کنه تا شهر نزدیکت رو نشون بده. این اطلاعات جزو حریم خصوصیه؛ برای همین مرورگر فقط وقتی **`navigator.geolocation`** رو فعال می‌کنه که سایت روی **HTTPS** (یا `localhost`) باشه و کاربر **خودش اجازه بده**.',
        en: 'Maps and weather apps ask for your location through **`navigator.geolocation`**. Because location is private, browsers enforce **HTTPS** (or `localhost`) and require explicit user permission.',
      },
      {
        fa: 'قبل از صدا زدنش، همیشه با **`"geolocation" in navigator`** مطمئن شو مرورگر یا دستگاه کاربر پشتیبانیش می‌کنه — به این روش بررسی پشتیبانی می‌گن **feature detection**.',
        en: 'Before calling it, check **`"geolocation" in navigator`** (**feature detection**) so older or restricted environments fail gracefully.',
      },
      {
        fa: 'متد `getCurrentPosition(onSuccess, onError)` همیشه دو تا تابع می‌گیره: اگه موفق شد، عرض و طول جغرافیایی توی `pos.coords.latitude` و `longitude` میاد. اگه کاربر روی «Allow نده / Deny» زد یا GPS خاموش بود، **`onError(err)`** اجرا می‌شه.',
        en: 'Pass both callbacks to `getCurrentPosition(onSuccess, onError)`: success supplies `latitude` and `longitude`, while errors cover denied permissions (`1`), unavailable signal (`2`), and timeouts (`3`).',
      },
      {
        fa: 'یه طراحی خوب همیشه یه راه جایگزین تمیز داره: اگه کاربر اجازه نداد، به‌جای گیر کردن صفحه، بذار اسم شهرش رو دستی تایپ کنه.',
        en: 'Always design a fallback—if permission is denied, let the user type or pick their city manually.',
      },
    ],
    keyTakeaways: [
      { fa: 'قبل از فراخوانی، با `"geolocation" in navigator` پشتیبانی رو چک کن.', en: 'Feature-detect with `"geolocation" in navigator`.' },
      { fa: 'کدهای خطا: `1` رد اجازه، `2` عدم دسترسی، `3` اتمام زمان.', en: 'Handle codes `1` (denied), `2` (unavailable), and `3` (timeout).' },
    ],
    syntax: `navigator.geolocation?.getCurrentPosition(\n  (pos) => console.log(pos.coords.latitude),\n  (err) => console.log(err.code)\n);`,
    miniExamples: [
      {
        title: { fa: 'قالب‌بندی مختصات', en: 'Formatting coordinates' },
        code: `function fmtCoords(coords) {\n  return \`\${coords.latitude.toFixed(4)}, \${coords.longitude.toFixed(4)}\`;\n}\nconsole.log(fmtCoords({ latitude: 35.68924, longitude: 51.38901 }));`,
        expectedOutput: '35.6892, 51.3890',
      },
      {
        title: { fa: 'تبدیل کد خطای Geolocation به پیام خوانا', en: 'Human-readable error helper' },
        code: `function geoErrorText(code) {\n  if (code === 1) return "Permission denied";\n  if (code === 2) return "Position unavailable";\n  if (code === 3) return "Timed out";\n  return "Unknown error";\n}\nconsole.log(geoErrorText(1), geoErrorText(3));`,
        expectedOutput: 'Permission denied Timed out',
      },
    ],
    gotchas: [
      {
        title: { fa: 'نداشتن کالبک خطا برای Geolocation', en: 'Omitting the error callback' },
        bad: `navigator.geolocation.getCurrentPosition((pos) => {\n  console.log(pos.coords.latitude);\n});`,
        good: `const map = { 1: "denied", 2: "unavailable", 3: "timeout" };\nconsole.log(map[1]);`,
        why: { fa: 'کاربر ممکنه روی Deny بزنه و باید برنامه تجربهٔ جایگزین تمیز نشون بده.', en: 'Always provide a fallback when users deny permission.' },
      },
      {
        title: { fa: 'چک نکردن `null` بودن مختصات قبل از `toFixed`', en: 'Formatting missing coordinates without a guard' },
        bad: `function fmt(c) { return c.latitude.toFixed(2); }\nfmt(null);`,
        good: `function fmt(c) { return c ? c.latitude.toFixed(2) : "Unavailable"; }\nconsole.log(fmt(null));`,
        why: { fa: 'وقتی موقعیت در دسترس نیست، خوندن `.latitude` روی `null` برنامه رو متوقف می‌کنه.', en: 'Guard against missing coordinates before calling `.toFixed()`.' },
      },
    ],
    walkthrough: [
      { line: 2, note: { fa: 'اگه `coords` وجود نداشته باشه، پیام خوانای `"Unavailable"` برمی‌گرده.', en: 'Returns `"Unavailable"` cleanly when coordinates are missing.' } },
      { line: 3, note: { fa: 'عددهای طول و عرض با `toFixed(2)` گرد و توی قالب `"lat, lon"` برگردونده می‌شن.', en: 'Formats latitude and longitude to two decimal places.' } },
    ],
    starterCode: `function formatLocation(coords) {\n  // Return "lat, lon" rounded to 2 decimals, or "Unavailable" if !coords\n  return "";\n}\nconsole.log(formatLocation({ latitude: 35.6892, longitude: 51.389 }));`,
    solutionCode: `function formatLocation(coords) {\n  if (!coords) return "Unavailable";\n  return \`\${coords.latitude.toFixed(2)}, \${coords.longitude.toFixed(2)}\`;\n}\nconsole.log(formatLocation({ latitude: 35.6892, longitude: 51.389 }));`,
    breakItCode: `console.log("supported:", typeof navigator !== "undefined" && "geolocation" in navigator);`,
    breakItPrompt: { fa: 'ببین توی محیط فعلی `geolocation` فعال هست یا نه.', en: 'Check feature detection safely before calling browser APIs.' },
    testCode: `expect(formatLocation({ latitude: 35.6892, longitude: 51.389 })).toBe("35.69, 51.39");\nexpect(formatLocation(null)).toBe("Unavailable");`,
    hint: { fa: 'چک کن `if (!coords) return "Unavailable";` و بعد با `toFixed(2)` برگردون.', en: 'Guard `!coords`, then return `` `${lat}, ${lon}` `` using `.toFixed(2)`.' },
    quiz: {
      id: 'q-13-6wg-1',
      question: { fa: 'توی حالت عادی، `navigator.geolocation` روی چه اتصالی اجازهٔ اجرا داره؟', en: 'Which origin requirement applies to `navigator.geolocation`?' },
      options: [{ fa: 'فقط `http://` غیرامن', en: 'Plain HTTP only' }, { fa: 'بدون نیاز به اجازه', en: 'No permission needed' }, { fa: 'HTTPS (یا `localhost`)', en: 'HTTPS (or `localhost`)' }],
      correctIndex: 2,
      explanation: { fa: 'مرورگرها APIهای حساس حریم خصوصی رو محدود به secure context می‌کنن.', en: 'Sensitive APIs require a secure context and user consent.' },
    },
    quizzes: [
      {
        id: 'q-13-6wg-1',
        question: { fa: 'توی حالت عادی، `navigator.geolocation` روی چه اتصالی اجازهٔ اجرا داره؟', en: 'Which origin requirement applies to `navigator.geolocation`?' },
        options: [{ fa: 'فقط `http://` غیرامن', en: 'Plain HTTP only' }, { fa: 'بدون نیاز به اجازه', en: 'No permission needed' }, { fa: 'HTTPS (یا `localhost`)', en: 'HTTPS (or `localhost`)' }],
        correctIndex: 2,
        explanation: { fa: 'مرورگرها APIهای حساس حریم خصوصی رو محدود به secure context می‌کنن.', en: 'Sensitive APIs require a secure context and user consent.' },
      },
      {
        id: 'q-13-6wg-2',
        question: { fa: 'کد خطای `1` توی Geolocation معمولاً یعنی چی؟', en: 'What does Geolocation error code `1` mean?' },
        options: [{ fa: 'کاربر اجازهٔ دسترسی به موقعیت رو رد کرده', en: 'Permission denied by the user' }, { fa: 'اینترنت سرعتش زیاده', en: 'High bandwidth' }, { fa: 'فرمت JSON اشتباهه', en: 'Invalid JSON' }],
        correctIndex: 0,
        explanation: { fa: 'توی این حالت می‌تونی از کاربر بخوای شهرش رو دستی انتخاب کنه.', en: 'Offer manual city selection as a clean fallback.' },
      },
    ],
    mdnPath: '/docs/Web/API/Geolocation_API',
  },
  {
    id: 'l-12-6pa',
    chapterId: 'ch-11',
    order: 71,
    minutes: 4,
    title: { fa: 'دیالوگ‌های دسترس‌پذیر به‌جای `alert`', en: 'Accessible dialogs (not `alert`)' },
    shortTitle: { fa: 'دیالوگ‌ها', en: 'Dialogs' },
    objective: {
      fa: 'بفهمی چرا نباید از `window.alert`/`confirm` استفاده کنی و چطور دیالوگ استاندارد بسازی.',
      en: 'Replace blocking `alert()`/`confirm()` popups with clean `<dialog>` or state-driven modals.',
    },
    explanation: [
      {
        fa: 'شاید توی آموزش‌های قدیمی دیده باشی که با `alert("سلام")` یا `confirm("مطمئنی؟")` پیام نشون می‌دن. توی اپ‌های واقعی از این‌ها استفاده نکن! چون کل تب مرورگر رو **قفل می‌کنن**، ظاهرشون اصلاً با طراحیت نمی‌خونه و داخل iframeها هم معمولاً مسدود می‌شن.',
        en: 'Old tutorials often pop up `alert()` or `confirm()`. Avoid them in real apps: they freeze the entire tab, ignore your CSS styling, and are commonly blocked inside sandboxed iframes.',
      },
      {
        fa: 'جایگزین مدرن و استاندارد HTML تگ **`<dialog>`** هست. می‌تونی با گذاشتن یا برداشتن ویژگی `open` (`setAttribute("open", "")` / `removeAttribute("open")`) یا با متدهای `showModal()` و `close()` ظاهرش کنی و دقیقاً مثل بقیهٔ سایت استایلش بدی.',
        en: 'HTML’s built-in **`<dialog>`** element is the clean alternative. Control it via the `open` attribute or `showModal()`/`close()`, and style it seamlessly to match your app.',
      },
      {
        fa: 'برای **دسترس‌پذیری (accessibility)** دو عادت خیلی مهمه: کاربر باید همیشه بتونه با کلید **`Escape`** دیالوگ رو ببنده، و وقتی پنجره بسته شد فوکوس صفحه‌کلید برگرده سر دکمه‌ای که بازش کرده بود.',
        en: 'Two habits make dialogs truly accessible: always support closing with the **`Escape`** key, and restore keyboard focus back to the trigger button when closed.',
      },
      {
        fa: 'اگه هم فقط یه اعلان کوتاه مثل «تغییرات ذخیره شد» می‌خوای، اصلاً نیازی به دیالوگ نیست؛ یه نوار یا بنر غیرمسدودکننده (toast) گوشهٔ صفحه خیلی تجربهٔ راحت‌تری می‌ده.',
        en: 'For quick non-blocking notices like “Saved!”, skip modals entirely and render a subtle inline message or toast banner.',
      },
    ],
    keyTakeaways: [
      { fa: 'همیشه راه بستن دیالوگ با کلید `Escape` رو فراهم کن.', en: 'Always allow closing modals with the `Escape` key.' },
      { fa: 'بعد از بستن دیالوگ، فوکوس صفحه‌کلید رو به دکمهٔ بازکننده برگردون.', en: 'Restore keyboard focus cleanly when a modal closes.' },
    ],
    syntax: `dialog.setAttribute("open", "");\ndialog.removeAttribute("open");`,
    hasDomPreview: true,
    htmlTemplate: `<button id="openBtn">Open</button>\n<dialog id="modal">Confirm action?</dialog>`,
    cssTemplate: BROWSER_CSS,
    miniExamples: [
      {
        title: { fa: 'باز و بسته کردن `<dialog>` با ویژگی `open`', en: 'Toggling `<dialog>` open state' },
        code: `const modal = document.querySelector("#modal");\nmodal.setAttribute("open", "");\nconsole.log(modal.hasAttribute("open"));\nmodal.removeAttribute("open");\nconsole.log(modal.hasAttribute("open"));`,
        expectedOutput: 'true\nfalse',
      },
      {
        title: { fa: 'اتصال دکمه به باز شدن دیالوگ', en: 'Wiring a button to open a dialog' },
        code: `const btn = document.querySelector("#openBtn");\nconst modal = document.querySelector("#modal");\nbtn.addEventListener("click", () => modal.setAttribute("open", ""));\nbtn.click();\nconsole.log(modal.hasAttribute("open"));`,
        expectedOutput: 'true',
      },
    ],
    gotchas: [
      {
        title: { fa: 'قفل کردن صفحه با `window.alert`', en: 'Blocking execution with `alert()`' },
        bad: `function notifySaved() {\n  window.alert("Saved!");\n}`,
        good: `const modal = document.querySelector("#modal");\nmodal.textContent = "Saved!";\nconsole.log(modal.textContent);`,
        why: { fa: 'پیام‌های درون‌صفحه‌ای (toast/dialog) تجربهٔ کاربری و دسترس‌پذیری خیلی بهتری دارن.', en: 'In-page notifications never block the event loop.' },
      },
      {
        title: { fa: 'گذاشتن مقدار `"false"` برای ویژگی بولی `open`', en: 'Setting `open="false"` expecting a closed dialog' },
        bad: `const modal = document.querySelector("#modal");\nmodal.setAttribute("open", "false");\nconsole.log(modal.hasAttribute("open"));`,
        good: `const modal = document.querySelector("#modal");\nmodal.removeAttribute("open");\nconsole.log(modal.hasAttribute("open"));`,
        why: { fa: 'ویژگی‌های بولی HTML فقط با **وجود داشتن** فعال می‌شن؛ برای بستن حتماً `removeAttribute("open")` بزن.', en: 'Boolean HTML attributes are active whenever present—use `removeAttribute("open")` to close.' },
      },
    ],
    walkthrough: [
      { line: 2, note: { fa: 'عنصر `<dialog id="modal">` از صفحه گرفته می‌شه.', en: 'Selects the `<dialog>` element.' } },
      { line: 3, note: { fa: 'اگه `isOpen` درست باشه، ویژگی `open` اضافه می‌شه تا نمایش داده بشه.', en: 'Adds the `open` attribute to show the dialog.' } },
      { line: 4, note: { fa: 'اگه غلط باشه، ویژگی `open` کامل حذف می‌شه تا بسته بشه.', en: 'Removes `open` completely to hide the dialog.' } },
      { line: 5, note: { fa: 'وضعیت واقعی باز بودن با `hasAttribute("open")` برمی‌گرده.', en: 'Returns the live boolean open state.' } },
    ],
    starterCode: `function toggleDialog(isOpen) {\n  const modal = document.querySelector("#modal");\n  // If isOpen setAttribute("open", ""), else removeAttribute("open")\n  return modal.hasAttribute("open");\n}\nconsole.log(toggleDialog(true), toggleDialog(false));`,
    solutionCode: `function toggleDialog(isOpen) {\n  const modal = document.querySelector("#modal");\n  if (isOpen) modal.setAttribute("open", "");\n  else modal.removeAttribute("open");\n  return modal.hasAttribute("open");\n}\nconsole.log(toggleDialog(true), toggleDialog(false));`,
    breakItCode: `const modal = document.querySelector("#modal");\nmodal.setAttribute("aria-modal", "true");\nconsole.log(modal.getAttribute("aria-modal"));`,
    breakItPrompt: { fa: 'ویژگی `aria-label` هم به `#modal` اضافه کن تا برای صفحه‌خوان‌ها واضح باشه.', en: 'Add an `aria-label` for screen-reader accessibility.' },
    testCode: `expect(toggleDialog(true)).toBe(true);\nexpect(toggleDialog(false)).toBe(false);`,
    hint: { fa: 'با `if (isOpen) modal.setAttribute("open", ""); else modal.removeAttribute("open");` کنترلش کن.', en: 'Call `setAttribute("open", "")` when true and `removeAttribute("open")` when false.' },
    quiz: {
      id: 'q-12-6pa-1',
      question: { fa: 'چرا بهتره از `window.alert()` توی اپلیکیشن‌های مدرن استفاده نکنیم؟', en: 'Why avoid `window.alert()` in modern web apps?' },
      options: [{ fa: 'چون متن فارسی نشون نمی‌ده', en: 'It cannot render Persian text' }, { fa: 'مرورگر رو قفل می‌کنه و قابل استایل‌دهی یا اجرا توی iframe نیست', en: 'It blocks the main thread, cannot be styled, and fails in iframes' }, { fa: 'چون از ES5 حذف شده', en: 'It was removed in ES5' }],
      correctIndex: 1,
      explanation: { fa: 'از `<dialog>` یا پیام‌های غیرمسدودکننده داخل صفحه استفاده کن.', en: 'Use `<dialog>` or inline toast banners instead.' },
    },
    quizzes: [
      {
        id: 'q-12-6pa-1',
        question: { fa: 'چرا بهتره از `window.alert()` توی اپلیکیشن‌های مدرن استفاده نکنیم؟', en: 'Why avoid `window.alert()` in modern web apps?' },
        options: [{ fa: 'چون متن فارسی نشون نمی‌ده', en: 'It cannot render Persian text' }, { fa: 'مرورگر رو قفل می‌کنه و قابل استایل‌دهی یا اجرا توی iframe نیست', en: 'It blocks the main thread, cannot be styled, and fails in iframes' }, { fa: 'چون از ES5 حذف شده', en: 'It was removed in ES5' }],
        correctIndex: 1,
        explanation: { fa: 'از `<dialog>` یا پیام‌های غیرمسدودکننده داخل صفحه استفاده کن.', en: 'Use `<dialog>` or inline toast banners instead.' },
      },
      {
        id: 'q-12-6pa-2',
        question: { fa: 'کدوم کلید کیبورد باید همیشه دیالوگ باز رو ببنده؟', en: 'Which keyboard key should close an open modal dialog?' },
        options: [{ fa: '`Tab`', en: '`Tab`' }, { fa: '`Shift`', en: '`Shift`' }, { fa: '`Escape`', en: '`Escape`' }],
        correctIndex: 2,
        explanation: { fa: 'پشتیبانی از `Escape` جزو استانداردهای اصلی دسترس‌پذیریه.', en: 'Closing on `Escape` is an essential accessibility habit.' },
      },
    ],
    mdnPath: '/docs/Web/HTML/Element/dialog',
  },
  {
    id: 'l-14-2gr',
    chapterId: 'ch-11',
    order: 72,
    minutes: 5,
    title: { fa: 'نقاشی و نمودار با Canvas 2D', en: 'Drawing with Canvas 2D' },
    shortTitle: { fa: 'Canvas 2D', en: 'Canvas 2D' },
    objective: {
      fa: 'با `getContext("2d")` مستطیل، خط، دایره و نمودار ساده روی `<canvas>` بکشی.',
      en: 'Draw bars, shapes, and crisp 2D graphics using the Canvas 2D context.',
    },
    explanation: [
      {
        fa: 'تگ **`<canvas>`** مثل یه بوم نقاشی خالیه که جاوااسکریپت می‌تونه پیکسل‌به‌پیکسل روش شکل، نمودار یا حتی بازی دوبعدی رسم کنه. برای شروع فقط کافیه قلم‌موی دوبعدی رو ازش بگیری: **`const ctx = canvas.getContext("2d")`**.',
        en: 'The **`<canvas>`** element provides a blank pixel surface for charts, interactive sketches, and 2D games. Start by grabbing its drawing context: **`const ctx = canvas.getContext("2d")`**.',
      },
      {
        fa: 'مبدأ مختصات **`(0, 0)`** توی گوشهٔ **بالا-چپ** بوم قرار داره: محور `x` به سمت راست زیاد می‌شه و محور `y` برعکس نمودارهای ریاضی مدرسه، به سمت **پایین** زیاد می‌شه.',
        en: 'Origin **`(0, 0)`** lives at the **top-left** corner: `x` increases to the right and `y` increases **downward**.',
      },
      {
        fa: 'توی نمودارهای میله‌ای، همیشه ارتفاع‌ها رو نسبت به بیشترین مقدار آرایه مقیاس می‌دیم: `Math.round((v / max) * maxHeight)`. ولی یه نکتهٔ ریز: اگه همهٔ عددها صفر باشن، تقسیم بر صفر `NaN` می‌سازه — پس از `Math.max(...values, 1)` استفاده کن تا مخرج هیچ‌وقت صفر نشه.',
        en: 'To scale bar heights proportionally, divide each value by the maximum (`Math.round((v / max) * maxHeight)`). Pass `1` as a floor to `Math.max(...values, 1)` so all-zero data never divides by zero.',
      },
      {
        fa: 'قبل از رسم هر فریم جدید، بوم رو با **`ctx.clearRect(0, 0, w, h)`** پاک کن و بین دو شکل مختلف حتماً **`ctx.beginPath()`** بزن تا خط‌ها و رنگ‌های قبلی قاطی نشن.',
        en: 'Before each animation frame, wipe the canvas with **`ctx.clearRect(0, 0, w, h)`**, and call **`ctx.beginPath()`** before each independent path so styles never bleed across shapes.',
      },
    ],
    keyTakeaways: [
      { fa: 'قبل از هر فریم جدید با `ctx.clearRect(0, 0, w, h)` بوم رو پاک کن.', en: 'Clear previous frames with `ctx.clearRect(0, 0, w, h)`.' },
      { fa: 'به‌جای رسم شکل‌های ساده، برای آیکون‌های تیز توی همهٔ اندازه‌ها SVG اغلب بهتره.', en: 'Prefer SVG for crisp UI icons and Canvas for high-frequency pixel drawing.' },
    ],
    syntax: `const ctx = canvas.getContext("2d");\nctx.fillStyle = "#d1bc8c";\nctx.fillRect(10, 20, 40, 60);`,
    miniExamples: [
      {
        title: { fa: 'محاسبهٔ ارتفاع میله‌های نمودار', en: 'Bar chart height math' },
        code: `function barHeights(values, maxH) {\n  const max = Math.max(...values, 1);\n  return values.map((v) => Math.round((v / max) * maxH));\n}\nconsole.log(barHeights([25, 50, 100], 80));`,
        expectedOutput: '[ 20, 40, 80 ]',
      },
      {
        title: { fa: 'مختصات نقطهٔ شروع هر میله', en: 'Computing bar x positions' },
        code: `const bars = [10, 20, 30].map((v, i) => ({ x: i * 28, h: v }));\nconsole.log(bars[2]);`,
        expectedOutput: '{ x: 56, h: 30 }',
      },
    ],
    gotchas: [
      {
        title: { fa: 'فراموش کردن `beginPath()` بین دو شکل مختلف', en: 'Skipping `ctx.beginPath()` between shapes' },
        bad: `function drawTwoLines(ctx) {\n  ctx.moveTo(0, 0);\n  ctx.lineTo(40, 40);\n  ctx.stroke();\n  ctx.moveTo(0, 40);\n  ctx.lineTo(40, 0);\n  ctx.stroke();\n}`,
        good: `const cmds = ["beginPath", "moveTo", "lineTo", "stroke"];\nconsole.log(cmds[0]);`,
        why: { fa: 'همیشه قبل از هر مسیر جدید `ctx.beginPath()` بزن تا رنگ و خط قبلی روی جدید نریزه.', en: '`beginPath()` starts a clean path so styles do not leak into earlier shapes.' },
      },
      {
        title: { fa: 'تقسیم بر صفر وقتی همهٔ داده‌های نمودار صفرن', en: 'Dividing by zero when all values are `0`' },
        bad: `const values = [0, 0];\nconst max = Math.max(...values);\nconsole.log(values.map((v) => v / max));`,
        good: `const values = [0, 0];\nconst max = Math.max(...values, 1);\nconsole.log(values.map((v) => v / max));`,
        why: { fa: '`0 / 0` توی جاوااسکریپت `NaN` می‌سازه؛ گذاشتن حداقل `1` توی `Math.max` این باگ رو کامل برطرف می‌کنه.', en: 'Using `Math.max(...values, 1)` avoids `NaN` bar heights on zero-only datasets.' },
      },
    ],
    walkthrough: [
      { line: 2, note: { fa: 'از `Math.max(...values, 1)` استفاده می‌کنیم تا روی آرایهٔ صفر تقسیم بر صفر نشه.', en: 'Floors the maximum at `1` to prevent division by zero.' } },
      { line: 3, note: { fa: 'هر عدد نسبت به سقف `max` مقیاس می‌گیره و با `Math.round` به نزدیک‌ترین پیکسل گرد می‌شه.', en: 'Maps each datum proportionally onto `0..maxHeight` pixels.' } },
    ],
    starterCode: `function scaleBars(values, maxHeight) {\n  // Scale each number proportionally so the largest equals maxHeight (rounded)\n  return values;\n}\nconsole.log(scaleBars([10, 25, 50], 100));`,
    solutionCode: `function scaleBars(values, maxHeight) {\n  const max = Math.max(...values, 1);\n  return values.map((v) => Math.round((v / max) * maxHeight));\n}\nconsole.log(scaleBars([10, 25, 50], 100));`,
    breakItCode: `const data = [15, 40, 25, 80];\nconst max = Math.max(...data);\nconsole.log(data.map((v) => Math.round((v / max) * 100)));`,
    breakItPrompt: { fa: 'یه مقدار `120` به انتهای `data` اضافه کن و ببین بقیهٔ میله‌ها چطور دوباره مقیاس می‌گیرن.', en: 'Append `120` to `data` and see all bars rescale automatically.' },
    testCode: `expect(scaleBars([10, 25, 50], 100)).toEqual([20, 50, 100]);\nexpect(scaleBars([0, 0], 100)).toEqual([0, 0]);`,
    hint: { fa: 'اول `const max = Math.max(...values, 1);` و بعد `values.map((v) => Math.round((v / max) * maxHeight))`.', en: 'Divide each value by `Math.max(...values, 1)` and multiply by `maxHeight`.' },
    quiz: {
      id: 'q-14-2gr-1',
      question: { fa: 'مبدأ مختصات `(0, 0)` توی Canvas 2D کجاست؟', en: 'Where is `(0, 0)` on a Canvas 2D element?' },
      options: [{ fa: 'مرکز بوم', en: 'Center of the canvas' }, { fa: 'گوشهٔ بالا-چپ', en: 'Top-left corner' }, { fa: 'گوشهٔ پایین-چپ', en: 'Bottom-left corner' }],
      correctIndex: 1,
      explanation: { fa: 'توی گرافیک ۲ بعدی وب، محور `y` از بالا به سمت پایین زیاد می‌شه.', en: 'The `y` axis increases downward from the top edge.' },
    },
    quizzes: [
      {
        id: 'q-14-2gr-1',
        question: { fa: 'مبدأ مختصات `(0, 0)` توی Canvas 2D کجاست؟', en: 'Where is `(0, 0)` on a Canvas 2D element?' },
        options: [{ fa: 'مرکز بوم', en: 'Center of the canvas' }, { fa: 'گوشهٔ بالا-چپ', en: 'Top-left corner' }, { fa: 'گوشهٔ پایین-چپ', en: 'Bottom-left corner' }],
        correctIndex: 1,
        explanation: { fa: 'توی گرافیک ۲ بعدی وب، محور `y` از بالا به سمت پایین زیاد می‌شه.', en: 'The `y` axis increases downward from the top edge.' },
      },
      {
        id: 'q-14-2gr-2',
        question: { fa: 'برای پاک کردن کل بوم قبل از رسم فریم بعدی از چی استفاده می‌کنیم؟', en: 'Which method clears a Canvas before drawing the next frame?' },
        options: [{ fa: '`ctx.clearRect(0, 0, w, h)`', en: '`ctx.clearRect(0, 0, w, h)`' }, { fa: '`ctx.resetAll()`', en: '`ctx.resetAll()`' }, { fa: '`canvas.delete()`', en: '`canvas.delete()`' }],
        correctIndex: 0,
        explanation: { fa: '`clearRect` محدودهٔ مشخص‌شده رو کاملاً شفاف و خالی می‌کنه.', en: '`clearRect` erases pixels across the given rectangle.' },
      },
    ],
    mdnPath: '/docs/Web/API/Canvas_API',
  },
];
