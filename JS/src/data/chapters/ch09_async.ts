import type { Chapter, Lesson } from '../../types';

export const CH09_META: Chapter = {
  id: 'ch-9',
  number: '09',
  title: { fa: 'برنامه‌نویسی ناهمگام (Async)', en: 'Async JavaScript' },
  description: {
    fa: 'تایمرها، event loop، `Promise`، `async/await`، درخواست `fetch`، قالب JSON و Web Workers.',
    en: 'Work with timers, the event loop, Promises, `async/await`, `fetch`, JSON, and Web Workers.',
  },
};

export const CH09_LESSONS: Lesson[] = [
  {
    id: 'l-10-1',
    chapterId: 'ch-9',
    order: 51,
    minutes: 5,
    title: { fa: 'تایمرها (`setTimeout` و `setInterval`)', en: 'Timers: `setTimeout` & `setInterval`' },
    shortTitle: { fa: 'تایمرها', en: 'Timers' },
    objective: {
      fa: 'اجرای یه کار رو با تأخیر زمان‌بندی کنی، تکرار دوره‌ای بسازی و با `clearTimeout`/`clearInterval` لغوش کنی.',
      en: 'Schedule delayed or repeating tasks and cancel them cleanly with timer IDs.',
    },
    explanation: [
      {
        fa: 'فرض کن یه پیام «ذخیره شد» نمایش می‌دی و می‌خوای دو ثانیه بعد خودبه‌خود محو بشه، یا یه ساعت زنده می‌خوای که هر ثانیه آپدیت بشه. جاوااسکریپت بدون اینکه صفحه رو متوقف کنه، با **تایمرها** این زمان‌بندی رو انجام می‌ده.',
        en: 'Suppose you want a “Saved” banner to vanish after two seconds, or a clock that ticks every second. JavaScript **timers** schedule future work without freezing the rest of your page.',
      },
      {
        fa: 'تابع **`setTimeout(fn, ms)`** یه تابع (callback) رو **یک‌بار** بعد از حداقل `ms` میلی‌ثانیه اجرا می‌کنه. اگه قبلش `console.log("end")` داشته باشی، اول `"end"` چاپ می‌شه و بعد وقتی زمان تموم شد تایمر اجرا می‌شه.',
        en: '**`setTimeout(fn, ms)`** runs a callback function **once** after at least `ms` milliseconds. Code right after it keeps running immediately without waiting.',
      },
      {
        fa: 'تابع **`setInterval(fn, ms)`** همون کار رو هر `ms` میلی‌ثانیه تکرار می‌کنه. نکتهٔ مهم: هر دو تا یه **شناسه عددی (timer ID)** برمی‌گردونن تا هر وقت کار تموم شد بتونی با `clearTimeout(id)` یا `clearInterval(id)` خاموششون کنی و نشت حافظه نسازی.',
        en: '**`setInterval(fn, ms)`** repeats the callback every `ms` milliseconds. Both functions return a **timer ID** so you can cancel them cleanly via `clearTimeout(id)` or `clearInterval(id)`.',
      },
      {
        fa: 'یه نکتهٔ ریز ولی مهم: عدد `ms` حداقل زمان انتظار قبل از ورود به صفه، نه تضمین دقیق میلی‌ثانیه. حتی `setTimeout(fn, 0)` هم تا وقتی کدهای همگام فعلی تموم نشن، اجرا نمی‌شه.',
        en: 'Remember that `ms` is a minimum delay, not an exact stopwatch guarantee. Even `setTimeout(fn, 0)` waits until all current synchronous code finishes.',
      },
    ],
    keyTakeaways: [
      { fa: 'همیشه تایمرهای `setInterval` رو وقتی کارشون تموم شد پاک کن تا نشت حافظه نسازن.', en: 'Always clear intervals when done so they do not run forever.' },
      { fa: 'زمان `setTimeout` حداقل تأخیره، نه تضمین دقیق میلی‌ثانیه.', en: 'The delay is a minimum wait before queuing, not a real-time guarantee.' },
    ],
    syntax: `const id = setTimeout(() => console.log("done"), 100);\nclearTimeout(id); // cancels before running`,
    miniExamples: [
      {
        title: { fa: 'اجرای با تأخیر و ترتیب لاگ', en: 'Delayed execution order' },
        code: `console.log("start");\nsetTimeout(() => console.log("later"), 20);\nconsole.log("end");`,
        expectedOutput: 'start\nend\nlater',
      },
      {
        title: { fa: 'توقف `setInterval` بعد از ۳ بار', en: 'Clearing an interval after 3 ticks' },
        code: `let ticks = 0;\nconst id = setInterval(() => {\n  ticks++;\n  console.log("tick", ticks);\n  if (ticks === 3) clearInterval(id);\n}, 15);`,
        expectedOutput: 'tick 1\ntick 2\ntick 3',
      },
    ],
    gotchas: [
      {
        title: { fa: 'صدا زدن تابع به‌جای پاس دادن مرجع به `setTimeout`', en: 'Calling the callback immediately in `setTimeout`' },
        bad: `setTimeout(console.log("oops"), 100);`,
        good: `setTimeout(() => console.log("after 100ms"), 100);`,
        why: { fa: 'بدون `() => ...`، دستور `console.log` همون لحظهٔ صفر اجرا می‌شه.', en: 'Wrap calls in an arrow function so they wait for the timer.' },
      },
      {
        title: { fa: 'فراموش کردن `clearInterval` بعد از رسیدن به هدف', en: 'Forgetting to call `clearInterval`' },
        bad: `let n = 0;\nsetInterval(() => { n++; console.log(n); }, 1000);`,
        good: `let n = 0;\nconst id = setInterval(() => {\n  n++;\n  console.log(n);\n  if (n === 3) clearInterval(id);\n}, 10);`,
        why: { fa: 'تایمری که متوقف نشه برای همیشه توی پس‌زمینه اجرا می‌شه و منابع رو مصرف می‌کنه.', en: 'An un-cleared interval keeps firing indefinitely, leaking CPU and memory.' },
      },
    ],
    walkthrough: [
      { line: 1, note: { fa: 'تابع `runAfterDelay` یه تابع `fn` و یه زمان انتظار `ms` می‌گیره.', en: 'Accepts a callback `fn` and delay in milliseconds.' } },
      { line: 2, note: { fa: 'با `setTimeout(fn, ms)` اجرا رو زمان‌بندی می‌کنه و شناسهٔ تایمر رو برمی‌گردونه تا بشه لغوش کرد.', en: 'Schedules `fn` asynchronously and returns the timer ID for cancellation.' } },
      { line: 4, note: { fa: 'تست می‌کنه که `"hello"` با تأخیر چاپ بشه.', en: 'Schedules a delayed log to verify asynchronous execution.' } },
    ],
    starterCode: `function runAfterDelay(fn, ms) {\n  // Schedule fn after ms and return the timer id\n  fn();\n  return 0;\n}\nrunAfterDelay(() => console.log("hello"), 10);`,
    solutionCode: `function runAfterDelay(fn, ms) {\n  return setTimeout(fn, ms);\n}\nrunAfterDelay(() => console.log("hello"), 10);`,
    breakItCode: `const id = setTimeout(() => console.log("should NOT print"), 50);\nclearTimeout(id);\nconsole.log("canceled");`,
    breakItPrompt: { fa: 'خط `clearTimeout(id)` رو کامنت کن تا ببینی تایمر اجرا می‌شه.', en: 'Comment out `clearTimeout(id)` to watch the timer fire.' },
    testCode: `let ranNow = false;\nconst id = runAfterDelay(() => { ranNow = true; }, 10);\nexpect(ranNow).toBe(false);\nclearTimeout(id);`,
    hint: { fa: 'فقط `return setTimeout(fn, ms);` بنویس.', en: 'Return the ID from `setTimeout(fn, ms)`.' },
    quiz: {
      id: 'q-10-1-1',
      question: { fa: 'خروجی `console.log(1); setTimeout(() => console.log(2), 0); console.log(3);` چیه؟', en: 'What order logs for `1`, `setTimeout(..., 0)` of `2`, and `3`?' },
      options: [{ fa: '`1`, `2`, `3`', en: '`1`, `2`, `3`' }, { fa: '`1`, `3`, `2`', en: '`1`, `3`, `2`' }, { fa: '`2`, `1`, `3`', en: '`2`, `1`, `3`' }],
      correctIndex: 1,
      explanation: { fa: 'حتی تایمر `0` هم باید صبر کنه تا کدهای همگام فعلی تموم بشن.', en: 'Timer callbacks always wait until the current call stack empties.' },
    },
    quizzes: [
      {
        id: 'q-10-1-1',
        question: { fa: 'خروجی `console.log(1); setTimeout(() => console.log(2), 0); console.log(3);` چیه؟', en: 'What order logs for `1`, `setTimeout(..., 0)` of `2`, and `3`?' },
        options: [{ fa: '`1`, `2`, `3`', en: '`1`, `2`, `3`' }, { fa: '`1`, `3`, `2`', en: '`1`, `3`, `2`' }, { fa: '`2`, `1`, `3`', en: '`2`, `1`, `3`' }],
        correctIndex: 1,
        explanation: { fa: 'حتی تایمر `0` هم باید صبر کنه تا کدهای همگام فعلی تموم بشن.', en: 'Timer callbacks always wait until the current call stack empties.' },
      },
      {
        id: 'q-10-1-2',
        question: { fa: 'با چه تابعی یه `setInterval` رو متوقف می‌کنی؟', en: 'Which function stops a running `setInterval`?' },
        options: [{ fa: '`stopInterval(id)`', en: '`stopInterval(id)`' }, { fa: '`breakInterval()`', en: '`breakInterval()`' }, { fa: '`clearInterval(id)`', en: '`clearInterval(id)`' }],
        correctIndex: 2,
        explanation: { fa: 'شناسهٔ برگشتی از `setInterval` رو به `clearInterval` بده.', en: 'Pass the ID returned by `setInterval` to `clearInterval`.' },
      },
    ],
    mdnPath: '/docs/Web/API/Window/setTimeout',
  },
  {
    id: 'l-10-2',
    chapterId: 'ch-9',
    order: 52,
    minutes: 5,
    title: { fa: 'حلقهٔ رویداد (Event Loop) و Microtaskها', en: 'The Event Loop & microtasks' },
    shortTitle: { fa: 'Event Loop', en: 'Event loop' },
    objective: {
      fa: 'بفهمی چرا `Promise.then` همیشه زودتر از `setTimeout(..., 0)` اجرا می‌شه.',
      en: 'Predict async execution order across synchronous code, microtasks, and macrotasks.',
    },
    explanation: [
      {
        fa: 'جاوااسکریپت مثل یه آشپز خیلی سریع ولی **تک‌نفره** هست (یه call stack داره و هر لحظه فقط یه کار همگام انجام می‌ده). اما کارهای منتظر مثل تایمر یا دانلود فایل رو به مرورگر می‌سپره تا خودش قفل نشه.',
        en: 'Think of JavaScript as one very fast chef working on a **single thread** (one call stack). Waiting work like timers or network calls gets handed off to the browser so the chef keeps moving.',
      },
      {
        fa: 'وقتی آشپز کار فعلیش تموم شد و call stack خالی شد، **حلقهٔ رویداد (Event Loop)** چک می‌کنه چه کارهایی آمادهٔ اجرا هستن و اون‌ها رو یکی‌یکی از دو تا صف جداگانه برمی‌داره.',
        en: 'Whenever the call stack empties, the **event loop** picks ready callbacks from two separate waiting queues.',
      },
      {
        fa: 'صف اول **صف فوری (Microtask queue)** هست که کارهای `Promise.then` و `queueMicrotask` توش می‌رن. صف دوم **صف معمولی (Task / Macrotask queue)** هست که `setTimeout` و کلیک‌ها توش منتظر می‌مونن. تا وقتی صف microtask کاملاً خالی نشه، نوبت به صف تایمرها نمی‌رسه!',
        en: 'First comes the high-priority **microtask queue** (`Promise.then`, `queueMicrotask`). Second comes the **macrotask queue** (`setTimeout`, UI events). The event loop drains every microtask before running the next timer task.',
      },
      {
        fa: 'پس ترتیب اولویت همیشه ثابته: ۱) کد همگام فعلی، ۲) همهٔ microtaskها، ۳) اولین task از صف تایمر. به‌همین خاطر `Promise.resolve().then(...)` همیشه جلوتر از `setTimeout(..., 0)` چاپ می‌شه.',
        en: 'So the order is always: 1) current synchronous code, 2) all queued microtasks, 3) the next macrotask. That is why `Promise.resolve().then(...)` beats `setTimeout(..., 0)` every time.',
      },
    ],
    keyTakeaways: [
      { fa: 'همهٔ microtaskهای صف قبل از اولین `setTimeout` اجرا می‌شن.', en: 'All queued microtasks drain before the next timer task runs.' },
      { fa: 'هیچ‌وقت حلقهٔ سنگین همگام اجرا نکن چون صفحه رو قفل می‌کنه.', en: 'Long synchronous loops block both timers and UI painting.' },
    ],
    syntax: `console.log("sync");\nsetTimeout(() => console.log("timeout"), 0);\nPromise.resolve().then(() => console.log("promise"));`,
    miniExamples: [
      {
        title: { fa: 'مسابقهٔ `Promise` و `setTimeout`', en: 'Sync vs microtask vs timer' },
        code: `console.log("1 sync");\nsetTimeout(() => console.log("4 timeout"), 0);\nPromise.resolve().then(() => console.log("3 microtask"));\nconsole.log("2 sync");`,
        expectedOutput: '1 sync\n2 sync\n3 microtask\n4 timeout',
      },
      {
        title: { fa: 'استفاده از `queueMicrotask`', en: 'Using `queueMicrotask`' },
        code: `const order = [];\nsetTimeout(() => { order.push("timer"); console.log(order); }, 0);\nqueueMicrotask(() => order.push("micro"));\norder.push("sync");`,
        expectedOutput: '[ "sync", "micro", "timer" ]',
      },
    ],
    gotchas: [
      {
        title: { fa: 'فکر کردن که `setTimeout(fn, 0)` زودتر از `Promise.then` اجرا می‌شه', en: 'Expecting `setTimeout(0)` to beat `Promise.then`' },
        bad: `setTimeout(() => console.log("first?"), 0);\nPromise.resolve().then(() => console.log("second?"));`,
        good: `Promise.resolve().then(() => console.log("first"));\nsetTimeout(() => console.log("second"), 0);`,
        why: { fa: 'صف microtask همیشه اولویت بالاتری نسبت به تایمرها داره.', en: 'Microtasks always flush before macrotasks like `setTimeout`.' },
      },
      {
        title: { fa: 'ساختن حلقهٔ بی‌نهایت از microtaskها', en: 'Starving timers with endless nested microtasks' },
        bad: `function loop() { Promise.resolve().then(loop); }`,
        good: `let count = 0;\nPromise.resolve().then(function step() {\n  if (++count < 3) Promise.resolve().then(step);\n  else console.log("done", count);\n});`,
        why: { fa: 'چون صف microtask باید کامل خالی بشه، microtaskهای بی‌پایان اجازه نمی‌دن تایمر و رندر صفحه اصلاً اجرا بشن.', en: 'Recursively queuing microtasks indefinitely blocks timers and browser painting.' },
      },
    ],
    walkthrough: [
      { line: 2, note: { fa: 'ترتیب همیشگی حلقهٔ رویداد: اول `"sync"`، بعد `"micro"` و آخر `"task"`.', en: 'Returns the exact execution order: sync, microtask, then macrotask.' } },
      { line: 4, note: { fa: 'خروجی آرایهٔ `[ "sync", "micro", "task" ]` چاپ می‌شه.', en: 'Logs the ordered phases.' } },
    ],
    starterCode: `function predictOrder() {\n  // Return ["sync", "micro", "task"] in the exact event-loop execution order\n  return [];\n}\nconsole.log(predictOrder());`,
    solutionCode: `function predictOrder() {\n  return ["sync", "micro", "task"];\n}\nconsole.log(predictOrder());`,
    breakItCode: `Promise.resolve().then(() => {\n  console.log("A");\n  Promise.resolve().then(() => console.log("B"));\n});\nsetTimeout(() => console.log("C"), 0);`,
    breakItPrompt: { fa: 'ببین حتی `B` (که داخل `A` زمان‌بندی شده) بازم قبل از `C` چاپ می‌شه!', en: 'Even the nested microtask `B` finishes before timer `C` runs.' },
    testCode: `expect(predictOrder()).toEqual(["sync", "micro", "task"]);`,
    hint: { fa: 'به ترتیب اول کد همگام، بعد microtask و آخر task.', en: 'Order is `["sync", "micro", "task"]`.' },
    quiz: {
      id: 'q-10-2-1',
      question: { fa: 'کدوم صف بعد از تموم شدن کد همگام **اول** خالی می‌شه؟', en: 'Which queue drains immediately after synchronous code?' },
      options: [{ fa: 'Microtask queue (`Promise.then`)', en: 'Microtask queue (`Promise.then`)' }, { fa: 'Macrotask queue (`setTimeout`)', en: 'Macrotask queue (`setTimeout`)' }, { fa: 'صف انیمیشن', en: 'Animation queue' }],
      correctIndex: 0,
      explanation: { fa: 'موتور اول همهٔ microtaskها رو تموم می‌کنه و بعد می‌ره سراغ `setTimeout`.', en: 'The event loop flushes microtasks before taking the next macrotask.' },
    },
    quizzes: [
      {
        id: 'q-10-2-1',
        question: { fa: 'کدوم صف بعد از تموم شدن کد همگام **اول** خالی می‌شه؟', en: 'Which queue drains immediately after synchronous code?' },
        options: [{ fa: 'Microtask queue (`Promise.then`)', en: 'Microtask queue (`Promise.then`)' }, { fa: 'Macrotask queue (`setTimeout`)', en: 'Macrotask queue (`setTimeout`)' }, { fa: 'صف انیمیشن', en: 'Animation queue' }],
        correctIndex: 0,
        explanation: { fa: 'موتور اول همهٔ microtaskها رو تموم می‌کنه و بعد می‌ره سراغ `setTimeout`.', en: 'The event loop flushes microtasks before taking the next macrotask.' },
      },
      {
        id: 'q-10-2-2',
        question: { fa: 'چرا یه حلقهٔ همگام سنگین مرورگر رو فریز می‌کنه؟', en: 'Why does a heavy synchronous loop freeze the browser?' },
        options: [{ fa: 'چون حافظه پاک می‌شه', en: 'Memory gets cleared' }, { fa: 'چون call stack پر می‌مونه و event loop نمی‌تونه رندر یا کلیک رو پردازش کنه', en: 'The main thread stays busy, blocking events and paints' }, { fa: 'چون `let` کنده', en: '`let` is slow' }],
        correctIndex: 1,
        explanation: { fa: 'توی جاوااسکریپت رشتهٔ اصلی بین اجرا و رندر صفحه مشترکه.', en: 'JS execution shares the main thread with browser rendering.' },
      },
    ],
    mdnPath: '/docs/Web/JavaScript/Event_loop',
  },
  {
    id: 'l-10-3',
    chapterId: 'ch-9',
    order: 53,
    minutes: 6,
    title: { fa: 'پرامیس‌ها (`Promise`)', en: 'Promises' },
    shortTitle: { fa: 'Promises', en: 'Promises' },
    objective: {
      fa: 'وعدهٔ یه نتیجهٔ آینده رو با `new Promise` بسازی و با `.then`، `.catch` و `Promise.all` مدیریتش کنی.',
      en: 'Represent future values with `Promise`, chain `.then`/`.catch`, and coordinate parallel work with `Promise.all`.',
    },
    explanation: [
      {
        fa: 'تصور کن یه غذا سفارش دادی و یه رسید بهت دادن. الان هنوز غذا آماده نیست، ولی همین رسید نشون‌دهندهٔ **نتیجه‌ایه که توی آینده می‌رسه**. توی جاوااسکریپت **`Promise`** دقیقاً همین رسیده.',
        en: 'Picture ordering food and receiving a ticket. The meal is not ready yet, but the ticket represents a **value arriving in the future**. A **`Promise`** is that ticket in JavaScript.',
      },
      {
        fa: 'هر `Promise` همیشه توی یکی از ۳ حالته: **pending** (در حال انتظار)، **fulfilled** (موفق، همراه با یه مقدار) یا **rejected** (رد‌شده، همراه با خطا). وقتی از `pending` خارج شد، دیگه برای همیشه روی همون نتیجه قفل می‌شه.',
        en: 'Every Promise lives in one of three states: **pending**, **fulfilled** (resolved with a value), or **rejected** (failed with an error). Once settled, its state never changes again.',
      },
      {
        fa: 'با **`.then(fn)`** می‌گی «هر وقت موفق شد، این کار رو با نتیجه بکن». چون هر `.then` خودش یه `Promise` جدید برمی‌گردونه، می‌تونی چند مرحله رو تمیز پشت هم زنجیر کنی. برای گرفتن خطا هم **`.catch(fn)`** بذار تا برنامه با خطای unhandled rejection منفجر نشه.',
        en: 'Attach **`.then(fn)`** to run when the Promise fulfills—each `.then()` returns a new Promise so steps chain cleanly. Attach **`.catch(fn)`** to handle any rejection gracefully.',
      },
      {
        fa: 'اگه چند تا کار مستقل داری (مثلاً گرفتن پروفایل و پیام‌ها)، به‌جای منتظر موندن دونه به دونه، هم‌زمان با **`Promise.all([p1, p2])`** اجراشون کن تا وقتی همشون آماده شدن، آرایهٔ جواب‌ها رو به همون ترتیب تحویل بگیری.',
        en: 'When several async tasks are independent, launch them in parallel with **`Promise.all([p1, p2])`**. It resolves with an array of results in the same order once all finish.',
      },
    ],
    keyTakeaways: [
      { fa: 'هر `.then()` یه Promise جدید برمی‌گردونه، پس می‌تونی تمیز زنجیرشون کنی.', en: 'Every `.then()` returns a new Promise for clean chaining.' },
      { fa: 'همیشه برای خطاها یه `.catch()` یا `try/catch` بذار تا unhandled rejection نگیری.', en: 'Always attach `.catch()` or `try/catch` to handle rejections.' },
    ],
    syntax: `const p = new Promise((resolve) => {\n  setTimeout(() => resolve("ok"), 50);\n});\np.then(console.log);`,
    miniExamples: [
      {
        title: { fa: 'پرامیس با تأخیر واقعی', en: 'Delayed Promise resolving' },
        code: `const delay = (ms, val) => new Promise((res) => setTimeout(() => res(val), ms));\ndelay(20, "ready").then((v) => console.log("got:", v));`,
        expectedOutput: 'got: ready',
      },
      {
        title: { fa: 'اجرای موازی با `Promise.all`', en: 'Parallel work with `Promise.all`' },
        code: `Promise.all([\n  Promise.resolve("A"),\n  Promise.resolve("B"),\n]).then((vals) => console.log(vals));`,
        expectedOutput: '[ "A", "B" ]',
      },
    ],
    gotchas: [
      {
        title: { fa: 'فراموش کردن `return` داخل `.then()`', en: 'Forgetting `return` inside `.then()`' },
        bad: `Promise.resolve(5)\n  .then((n) => { n * 2; })\n  .then((v) => console.log(v));`,
        good: `Promise.resolve(5)\n  .then((n) => n * 2)\n  .then((v) => console.log(v));`,
        why: { fa: 'بدون `return`، مرحلهٔ بعدی مقدار `undefined` می‌گیره.', en: 'Without `return`, the next `.then` receives `undefined`.' },
      },
      {
        title: { fa: 'نداشتن `.catch()` برای خطای `Promise`', en: 'Missing `.catch()` on a rejected Promise' },
        bad: `Promise.reject(new Error("network"));`,
        good: `Promise.reject(new Error("network")).catch((e) => console.log("handled:", e.message));`,
        why: { fa: 'رد شدن بدون `.catch()` باعث خطای unhandled rejection توی کنسول می‌شه.', en: 'Unhandled rejections crash modern Node processes and pollute browser logs.' },
      },
    ],
    walkthrough: [
      { line: 2, note: { fa: '`Promise.resolve(n * 2)` سریع یه Promise موفق با مقدار دو برابر برمی‌گردونه.', en: '`Promise.resolve(n * 2)` wraps the doubled value in a fulfilled Promise.' } },
      { line: 4, note: { fa: 'با `.then((v) => console.log(v))` نتیجهٔ `14` چاپ می‌شه.', en: 'Reads the resolved value `14` and logs it.' } },
    ],
    starterCode: `function doubleAsync(n) {\n  // Return a Promise that resolves to n * 2\n  return Promise.resolve(0);\n}\ndoubleAsync(7).then((v) => console.log(v));`,
    solutionCode: `function doubleAsync(n) {\n  return Promise.resolve(n * 2);\n}\ndoubleAsync(7).then((v) => console.log(v));`,
    breakItCode: `Promise.reject(new Error("fail"))\n  .catch((e) => console.log("handled:", e.message));`,
    breakItPrompt: { fa: 'تغییر `.catch` به یه مقدار جایگزین مثل `"fallback"` رو امتحان کن و یه `.then` بعدش بذار.', en: 'Return `"fallback"` from `.catch` and chain a `.then(console.log)` to recover.' },
    testCode: `const p = doubleAsync(7);\nexpect(typeof p.then).toBe("function");\nexpect(await p).toBe(14);\nexpect(await doubleAsync(0)).toBe(0);`,
    hint: { fa: 'از `return Promise.resolve(n * 2);` استفاده کن.', en: 'Return `Promise.resolve(n * 2)`.' },
    quiz: {
      id: 'q-10-3-1',
      question: { fa: 'سه حالت ممکن یه `Promise` چی هستن؟', en: 'What are the three possible states of a `Promise`?' },
      options: [{ fa: '`start`، `pause`، `stop`', en: '`start`, `pause`, `stop`' }, { fa: '`open`، `read`، `close`', en: '`open`, `read`, `close`' }, { fa: '`pending`، `fulfilled`، `rejected`', en: '`pending`, `fulfilled`, `rejected`' }],
      correctIndex: 2,
      explanation: { fa: 'یه Promise بعد از خارج شدن از `pending` دیگه تغییر حالت نمی‌ده.', en: 'Once settled (`fulfilled` or `rejected`), a Promise never changes again.' },
    },
    quizzes: [
      {
        id: 'q-10-3-1',
        question: { fa: 'سه حالت ممکن یه `Promise` چی هستن؟', en: 'What are the three possible states of a `Promise`?' },
        options: [{ fa: '`start`، `pause`، `stop`', en: '`start`, `pause`, `stop`' }, { fa: '`open`، `read`، `close`', en: '`open`, `read`, `close`' }, { fa: '`pending`، `fulfilled`، `rejected`', en: '`pending`, `fulfilled`, `rejected`' }],
        correctIndex: 2,
        explanation: { fa: 'یه Promise بعد از خارج شدن از `pending` دیگه تغییر حالت نمی‌ده.', en: 'Once settled (`fulfilled` or `rejected`), a Promise never changes again.' },
      },
      {
        id: 'q-10-3-2',
        question: { fa: 'کدوم متد همهٔ Promiseها رو هم‌زمان اجرا می‌کنه و صبر می‌کنه همه تموم بشن؟', en: 'Which waits for multiple Promises in parallel?' },
        options: [{ fa: '`Promise.all()`', en: '`Promise.all()`' }, { fa: '`Promise.single()`', en: '`Promise.single()`' }, { fa: '`Promise.loop()`', en: '`Promise.loop()`' }],
        correctIndex: 0,
        explanation: { fa: '`Promise.all` آرایه‌ای از جواب‌ها رو به همون ترتیب ورودی برمی‌گردونه.', en: '`Promise.all` resolves with an array matching the input order.' },
      },
    ],
    mdnPath: '/docs/Web/JavaScript/Reference/Global_Objects/Promise',
  },
  {
    id: 'l-10-4',
    chapterId: 'ch-9',
    order: 54,
    minutes: 5,
    title: { fa: 'کد ناهمگام خوانا با `async / await`', en: 'Clean async code with `async / await`' },
    shortTitle: { fa: 'async / await', en: 'async/await' },
    objective: {
      fa: 'زنجیره‌های `.then()` رو با `async/await` و `try/catch` مثل کد معمولی و خوانا بنویسی.',
      en: 'Write Promise workflows linearly using `async`/`await` and standard `try`/`catch`.',
    },
    explanation: [
      {
        fa: 'وقتی پنج تا `.then()` پشت سر هم می‌ذاری، خوندن کد شبیه مارپیچ می‌شه. **`async / await`** یه روش خیلی تمیزتر برای کار با همون `Promise`هاست که اجازه می‌ده کد ناهمگام دقیقاً مثل یه متن خط‌به‌خط و ساده خونده بشه.',
        en: 'Long `.then()` chains can feel nested and awkward to read. **`async / await`** is clean syntax on top of the exact same Promises, letting async workflows read top to bottom.',
      },
      {
        fa: 'گذاشتن **`async`** اول یه تابع باعث می‌شه اون تابع **همیشه یه `Promise`** برگردونه؛ حتی اگه توش فقط بنویسی `return 5;`. داخل تابع `async` هم با **`await`** می‌تونی روی یه `Promise` صبر کنی تا جوابش آماده بشه — و توی این فاصله، بقیهٔ مرورگر اصلاً قفل نمی‌شه.',
        en: 'Adding **`async`** before a function guarantees it returns a **`Promise`**. Inside it, **`await`** pauses only that function until the Promise settles while keeping the rest of the page responsive.',
      },
      {
        fa: 'خوبی دیگهٔ `async/await` اینه که برای خطاها دیگه `.catch()` جدا نمی‌خوای؛ همون **`try / catch`** آشنای قبلی خطای `await`های ناموفق رو دقیقاً مثل خطاهای عادی می‌گیره.',
        en: 'Best of all, error handling works with the familiar **`try / catch`** block—any rejected `await` jumps straight into `catch`.',
      },
      {
        fa: 'حواست به یه نکتهٔ سرعت هم باشه: اگه دو تا درخواست مستقل داری، به‌جای دو تا `await` پشت هم که زمان رو دو برابر می‌کنه، بنویس `const [a, b] = await Promise.all([getA(), getB()])`.',
        en: 'One performance tip: avoid putting two `await`s back to back when tasks do not depend on each other—launch them together with `await Promise.all([getA(), getB()])`.',
      },
    ],
    keyTakeaways: [
      { fa: 'برای کارهای مستقل از `await Promise.all([a(), b()])` استفاده کن تا کند نشه.', en: 'Avoid sequential `await`s for independent tasks—use `Promise.all`.' },
      { fa: 'یادت باشه هر تابع `async` همیشه یه `Promise` برمی‌گردونه.', en: 'An `async` function always wraps its return value in a `Promise`.' },
    ],
    syntax: `async function load() {\n  try {\n    const data = await getData();\n    return data;\n  } catch (err) {\n    return null;\n  }\n}`,
    miniExamples: [
      {
        title: { fa: 'صبر کردن روی نتیجه با `await`', en: 'Awaiting a delayed Promise' },
        code: `const wait = (ms, val) => new Promise((r) => setTimeout(() => r(val), ms));\nasync function run() {\n  const msg = await wait(15, "loaded");\n  console.log(msg);\n}\nrun();`,
        expectedOutput: 'loaded',
      },
      {
        title: { fa: 'گرفتن خطای `await` با `try/catch`', en: 'Catching rejected Promises' },
        code: `async function safe() {\n  try {\n    await Promise.reject(new Error("offline"));\n  } catch (err) {\n    console.log("recovered:", err.message);\n  }\n}\nsafe();`,
        expectedOutput: 'recovered: offline',
      },
    ],
    gotchas: [
      {
        title: { fa: 'فراموش کردن `await` قبل از تابع `async`', en: 'Forgetting `await` on an async call' },
        bad: `async function getNum() { return 42; }\nconsole.log(getNum());`,
        good: `async function getNum() { return 42; }\ngetNum().then((n) => console.log(n));`,
        why: { fa: 'بدون `await` یا `.then`، خودِ شیء `Promise` برمی‌گرده نه `42`.', en: 'Calling an `async` function without `await` returns a `Promise`.' },
      },
      {
        title: { fa: 'اجرای ترتیبی دو کار مستقل با دو تا `await`', en: 'Accidentally running independent requests sequentially' },
        bad: `async function load() {\n  const a = await Promise.resolve(1);\n  const b = await Promise.resolve(2);\n  return a + b;\n}`,
        good: `async function load() {\n  const [a, b] = await Promise.all([Promise.resolve(1), Promise.resolve(2)]);\n  return a + b;\n}\nload().then(console.log);`,
        why: { fa: 'وقتی `b` به `a` وابسته نیست، `await` کردن دونه به دونه سرعت برنامه رو بی‌دلیل نصف می‌کنه.', en: 'Sequential `await` waits unnecessarily when requests can run concurrently.' },
      },
    ],
    walkthrough: [
      { line: 1, note: { fa: 'کلمهٔ `async` اجازه می‌ده داخل تابع از `await` استفاده کنیم و خروجی همیشه توی `Promise` می‌ره.', en: '`async` enables `await` inside the function and wraps the return value in a Promise.' } },
      { line: 2, note: { fa: '`await` صبر می‌کنه تا متن `"Salam " + name` آماده بشه.', en: '`await` pauses this function until the greeting Promise resolves.' } },
      { line: 3, note: { fa: 'رشته رو بزرگ می‌کنه و برمی‌گردونه.', en: 'Returns the uppercased string.' } },
    ],
    starterCode: `async function fetchGreeting(name) {\n  // Wait for Promise.resolve("Salam " + name) and return it uppercased\n  return "";\n}\nfetchGreeting("Sara").then((g) => console.log(g));`,
    solutionCode: `async function fetchGreeting(name) {\n  const msg = await Promise.resolve("Salam " + name);\n  return msg.toUpperCase();\n}\nfetchGreeting("Sara").then((g) => console.log(g));`,
    breakItCode: `async function parallel() {\n  const [a, b] = await Promise.all([Promise.resolve(10), Promise.resolve(20)]);\n  console.log(a + b);\n}\nparallel();`,
    breakItPrompt: { fa: 'یه مقدار سوم هم به `Promise.all` اضافه کن و جمعش کن.', en: 'Add a third Promise to `Promise.all` and sum all three.' },
    testCode: `expect(typeof fetchGreeting("A").then).toBe("function");\nexpect(await fetchGreeting("Sara")).toBe("SALAM SARA");`,
    hint: { fa: 'بنویس `const msg = await Promise.resolve("Salam " + name); return msg.toUpperCase();`.', en: '`await` the resolved string and return `.toUpperCase()`.' },
    quiz: {
      id: 'q-10-4-1',
      question: { fa: 'یه تابع `async` که `return 5;` داره چی برمی‌گردونه؟', en: 'What does `async function f() { return 5; }` return?' },
      options: [{ fa: 'مستقیم عدد `5`', en: 'Plain number `5`' }, { fa: 'یه `Promise` که به `5` resolve می‌شه', en: 'A `Promise` fulfilled with `5`' }, { fa: '`undefined`', en: '`undefined`' }],
      correctIndex: 1,
      explanation: { fa: 'خروجی تابع `async` همیشه داخل `Promise` بسته‌بندی می‌شه.', en: 'Return values of `async` functions are automatically wrapped in Promises.' },
    },
    quizzes: [
      {
        id: 'q-10-4-1',
        question: { fa: 'یه تابع `async` که `return 5;` داره چی برمی‌گردونه؟', en: 'What does `async function f() { return 5; }` return?' },
        options: [{ fa: 'مستقیم عدد `5`', en: 'Plain number `5`' }, { fa: 'یه `Promise` که به `5` resolve می‌شه', en: 'A `Promise` fulfilled with `5`' }, { fa: '`undefined`', en: '`undefined`' }],
        correctIndex: 1,
        explanation: { fa: 'خروجی تابع `async` همیشه داخل `Promise` بسته‌بندی می‌شه.', en: 'Return values of `async` functions are automatically wrapped in Promises.' },
      },
      {
        id: 'q-10-4-2',
        question: { fa: 'با چه دستوری خطای یه `await` رو می‌گیری؟', en: 'How do you catch errors from an `await` expression?' },
        options: [{ fa: '`if / else`', en: '`if / else`' }, { fa: '`switch`', en: '`switch`' }, { fa: '`try / catch`', en: '`try / catch`' }],
        correctIndex: 2,
        explanation: { fa: 'اگه Promise داخل `try` رد بشه، کنترل به `catch` می‌ره.', en: 'Rejected awaited Promises jump straight into the `catch` block.' },
      },
    ],
    mdnPath: '/docs/Web/JavaScript/Reference/Statements/async_function',
  },
  {
    id: 'l-7-6',
    chapterId: 'ch-9',
    order: 55,
    minutes: 5,
    title: { fa: 'درخواست شبکه با `fetch`', en: 'HTTP requests with `fetch`' },
    shortTitle: { fa: '`fetch`', en: '`fetch`' },
    objective: {
      fa: 'ساختار `fetch`، چک کردن `res.ok` و ارسال درخواست `POST` با هدر JSON رو یاد بگیری.',
      en: 'Fetch JSON safely with `fetch`, always check `res.ok`, and send `POST` bodies properly.',
    },
    explanation: [
      {
        fa: 'اپ‌هایی که با سرور حرف می‌زنن (مثل هواشناسی یا فهرست خبرها)، از تابع **`fetch(url)`** برای گرفتن و فرستادن داده استفاده می‌کنن. `fetch` یه `Promise` برمی‌گردونه که جوابش یه آبجکت `Response` هست.',
        en: 'Whenever your app talks to a backend API, it calls **`fetch(url)`**. It returns a Promise resolving to a `Response` object.',
      },
      {
        fa: 'یه دام بزرگ که تقریباً همه توش می‌افتن: `fetch` روی خطای **`404` یا `500` وارد `catch` نمی‌شه**! فقط وقتی اینترنت قطع بشه reject می‌شه. پس همیشه بعد از `await fetch(...)` بنویس: `if (!res.ok) throw new Error("HTTP " + res.status);`.',
        en: 'One huge gotcha: **`fetch` does NOT reject on `404` or `500` responses**—it only rejects on network failures. Always check `if (!res.ok) throw new Error("HTTP " + res.status);` before reading the body.',
      },
      {
        fa: 'وقتی جواب سرور JSON باشه، برای خوندن بدنهٔ پاسخ یه `await` دیگه هم لازمه: `const data = await res.json();`. برای فرستادن داده با `POST` هم باید آبجکت رو با `JSON.stringify(data)` به متن تبدیل کنی و هدر `"Content-Type": "application/json"` بذاری.',
        en: 'Reading a JSON response takes a second await: `const data = await res.json()`. For `POST` requests, serialize the body with `JSON.stringify(data)` and set `"Content-Type": "application/json"`.',
      },
      {
        fa: 'برای ساختن پارامترهای جستجو توی URL هم به‌جای چسبوندن دستی متن، از **`URLSearchParams`** استفاده کن تا فاصله و کاراکترهای فارسی خودکار کدگذاری ایمن بشن.',
        en: 'When building URL query parameters, prefer **`URLSearchParams`** instead of string concatenation so spaces and special characters are encoded safely.',
      },
    ],
    keyTakeaways: [
      { fa: 'بدنهٔ پاسخ یه جریانه و با `await res.json()` خونده می‌شه.', en: 'Read JSON payloads with `await res.json()`.' },
      { fa: 'با `AbortController` می‌تونی درخواست‌های طولانی رو لغو کنی.', en: 'Cancel slow requests with `AbortController`.' },
    ],
    syntax: `const res = await fetch(url);\nif (!res.ok) throw new Error("HTTP " + res.status);\nconst data = await res.json();`,
    miniExamples: [
      {
        title: { fa: 'ساخت درخواست ایمن (الگوی `res.ok`)', en: 'Checking `res.ok` helper' },
        code: `function checkResponse(res) {\n  if (!res.ok) throw new Error("HTTP " + res.status);\n  return res.status;\n}\nconsole.log(checkResponse({ ok: true, status: 200 }));`,
        expectedOutput: '200',
      },
      {
        title: { fa: 'ساخت گزینه‌های درخواست `POST`', en: 'Building `POST` init options' },
        code: `function jsonPostInit(payload) {\n  return {\n    method: "POST",\n    headers: { "Content-Type": "application/json" },\n    body: JSON.stringify(payload),\n  };\n}\nconsole.log(jsonPostInit({ title: "Hi" }).body);`,
        expectedOutput: '{"title":"Hi"}',
      },
    ],
    gotchas: [
      {
        title: { fa: 'فراموش کردن `if (!res.ok)` بعد از `fetch`', en: 'Ignoring HTTP error status codes' },
        bad: `function handle(res) {\n  return res.json();\n}`,
        good: `function handle(res) {\n  if (!res.ok) return { error: res.status };\n  return { error: null };\n}\nconsole.log(handle({ ok: false, status: 404 }));`,
        why: { fa: '`fetch` فقط توی قطع شبکه reject می‌شه، نه روی پاسخ‌های `404` و `500`.', en: '`fetch` only rejects on network failure, not HTTP 4xx/5xx responses.' },
      },
      {
        title: { fa: 'فرستادن مستقیم آبجکت توی `body` بدون `JSON.stringify`', en: 'Passing a raw object as `fetch` `body`' },
        bad: `const opts = { method: "POST", body: { name: "JS" } };`,
        good: `const opts = {\n  method: "POST",\n  headers: { "Content-Type": "application/json" },\n  body: JSON.stringify({ name: "JS" }),\n};\nconsole.log(opts.body);`,
        why: { fa: 'بدون `JSON.stringify`، آبجکت تبدیل به متن بی‌معنی `"[object Object]"` می‌شه.', en: 'Raw objects coerce to `"[object Object]"` instead of valid JSON text.' },
      },
    ],
    walkthrough: [
      { line: 2, note: { fa: 'آبجکت تنظیمات درخواست با متد `POST` برگردونده می‌شه.', en: 'Returns the init configuration object for a JSON POST request.' } },
      { line: 4, note: { fa: 'هدر `Content-Type` به سرور می‌گه بدنه توی قالب JSON هست.', en: 'Tells the server the payload is JSON-formatted.' } },
      { line: 5, note: { fa: '`JSON.stringify(data)` آبجکت رو تبدیل به متن معتبر JSON می‌کنه.', en: 'Serializes the JavaScript object into a JSON string.' } },
    ],
    starterCode: `function buildPostOptions(data) {\n  // Return { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) }\n  return {};\n}\nconsole.log(buildPostOptions({ name: "JS" }));`,
    solutionCode: `function buildPostOptions(data) {\n  return {\n    method: "POST",\n    headers: { "Content-Type": "application/json" },\n    body: JSON.stringify(data),\n  };\n}\nconsole.log(buildPostOptions({ name: "JS" }));`,
    breakItCode: `const params = new URLSearchParams({ q: "js", page: "2" });\nconsole.log("https://api.example.com/search?" + params.toString());`,
    breakItPrompt: { fa: 'با `URLSearchParams` دیگه لازم نیست نگران فاصله و کاراکتر فارسی توی URL باشی.', en: 'Add a key with spaces to see `URLSearchParams` encode it safely.' },
    testCode: `const opts = buildPostOptions({ name: "JS" });\nexpect(opts.method).toBe("POST");\nexpect(opts.headers["Content-Type"]).toBe("application/json");\nexpect(opts.body).toBe('{"name":"JS"}');`,
    hint: { fa: 'آبجکت شامل `method`، `headers` و `body: JSON.stringify(data)` رو برگردون.', en: 'Return `{ method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) }`.' },
    quiz: {
      id: 'q-7-6-1',
      question: { fa: 'اگه سرور پاسخ `404 Not Found` بده، آیا `fetch()` وارد `catch` می‌شه؟', en: 'Does `fetch()` reject on a `404` HTTP response?' },
      options: [{ fa: 'نه، فقط `res.ok` برابر `false` می‌شه', en: 'No—`res.ok` is simply `false`' }, { fa: 'بله، همیشه reject می‌شه', en: 'Yes, it always rejects' }, { fa: 'صفحه رفرش می‌شه', en: 'It reloads the page' }],
      correctIndex: 0,
      explanation: { fa: 'همیشه خودت `if (!res.ok) throw ...` رو بررسی کن.', en: 'Always check `res.ok` before parsing the response body.' },
    },
    quizzes: [
      {
        id: 'q-7-6-1',
        question: { fa: 'اگه سرور پاسخ `404 Not Found` بده، آیا `fetch()` وارد `catch` می‌شه؟', en: 'Does `fetch()` reject on a `404` HTTP response?' },
        options: [{ fa: 'نه، فقط `res.ok` برابر `false` می‌شه', en: 'No—`res.ok` is simply `false`' }, { fa: 'بله، همیشه reject می‌شه', en: 'Yes, it always rejects' }, { fa: 'صفحه رفرش می‌شه', en: 'It reloads the page' }],
        correctIndex: 0,
        explanation: { fa: 'همیشه خودت `if (!res.ok) throw ...` رو بررسی کن.', en: 'Always check `res.ok` before parsing the response body.' },
      },
      {
        id: 'q-7-6-2',
        question: { fa: 'برای ساختن query string ایمن توی URL از چی استفاده می‌کنیم؟', en: 'Which built-in builds safe URL query strings?' },
        options: [{ fa: '`Math.random`', en: '`Math.random`' }, { fa: '`URLSearchParams`', en: '`URLSearchParams`' }, { fa: '`Object.freeze`', en: '`Object.freeze`' }],
        correctIndex: 1,
        explanation: { fa: '`URLSearchParams` کاراکترهای خاص رو خودکار encode می‌کنه.', en: '`URLSearchParams` handles encoding automatically.' },
      },
    ],
    mdnPath: '/docs/Web/API/Fetch_API',
  },
  {
    id: 'l-10-5',
    chapterId: 'ch-9',
    order: 56,
    minutes: 4,
    title: { fa: 'کار با `JSON`', en: 'Working with `JSON`' },
    shortTitle: { fa: 'JSON', en: 'JSON' },
    objective: {
      fa: 'آبجکت جاوااسکریپت رو به متن JSON تبدیل کنی (`stringify`) و دوباره برگردونی (`parse`).',
      en: 'Serialize data with `JSON.stringify`, parse safely with `JSON.parse`, and know what JSON drops.',
    },
    explanation: [
      {
        fa: 'وقتی می‌خوای یه آبجکت رو توی `localStorage` ذخیره کنی یا بفرستی سمت سرور، نمی‌تونی مستقیم خودِ آبجکت حافظه رو بفرستی؛ باید اول تبدیلش کنی به متن ساده. **JSON** دقیقاً همون قالب متنی استاندارده که همهٔ زبان‌ها می‌فهمندش.',
        en: 'Networks and `localStorage` only store text, not live JavaScript objects. **JSON** is the universal text format used to exchange structured data across browsers, servers, and languages.',
      },
      {
        fa: 'تبدیلش رفت‌وبرگشتیه: **`JSON.stringify(obj)`** آبجکت رو تبدیل به متن JSON می‌کنه، و **`JSON.parse(str)`** متن JSON رو دوباره تبدیل به آبجکت واقعی می‌کنه. برای چاپ مرتب و خوانا هم می‌تونی بنویسی `JSON.stringify(obj, null, 2)`.',
        en: 'Conversion goes both ways: **`JSON.stringify(obj)`** serializes data to text, and **`JSON.parse(str)`** parses text back into live JS values. Pass `(obj, null, 2)` for pretty-printed output.',
      },
      {
        fa: 'قوانین JSON از آبجکت عادی سخت‌گیرتره: کلیدها حتماً باید توی کوتیشن دوتایی (`"name"`) باشن و کامای آخر (trailing comma) مجاز نیست. یه اشتباه کوچیک توی این قوانین باعث می‌شه `JSON.parse` خطای `SyntaxError` بده — پس همیشه داخل `try / catch` بذارش.',
        en: 'JSON syntax is stricter than JS object literals: keys must use double quotes and trailing commas are forbidden. Always wrap `JSON.parse` in `try / catch` when reading untrusted or stored strings.',
      },
      {
        fa: 'نکتهٔ آخر: JSON فقط دادهٔ ساده نگه می‌داره! کلیدهایی که مقدارشون `undefined` باشه، توابع و `Symbol`ها موقع `stringify` بی‌صدا حذف می‌شن، و آبجکت `Date` تبدیل به رشتهٔ تاریخ ISO می‌شه.',
        en: 'JSON supports plain data only: `undefined` properties, functions, and symbols are silently dropped during `stringify`, and `Date` instances turn into ISO strings.',
      },
    ],
    keyTakeaways: [
      { fa: 'برای چاپ مرتب JSON بنویس `JSON.stringify(data, null, 2)`.', en: 'Pretty-print JSON with `JSON.stringify(data, null, 2)`.' },
      { fa: 'کلیدهای JSON حتماً باید توی کوتیشن دوتایی (`"..."`) باشن.', en: 'JSON requires double-quoted keys and no trailing commas.' },
    ],
    syntax: `const text = JSON.stringify({ ok: true });\nconst obj = JSON.parse(text);`,
    miniExamples: [
      {
        title: { fa: 'رفت‌وبرگشت با `JSON.stringify` و `JSON.parse`', en: 'Round-trip JSON conversion' },
        code: `const user = { name: "Ali", note: undefined, score: 10 };\nconst text = JSON.stringify(user);\nconsole.log(text);\nconsole.log(JSON.parse(text).score);`,
        expectedOutput: '{"name":"Ali","score":10}\n10',
      },
      {
        title: { fa: 'حذف فیلدهای حساس با replacer', en: 'Filtering fields with replacer' },
        code: `const raw = { user: "sara", pass: "1234" };\nconsole.log(JSON.stringify(raw, ["user"]));`,
        expectedOutput: '{"user":"sara"}',
      },
    ],
    gotchas: [
      {
        title: { fa: 'گذاشتن کامای آخر یا کوتیشن تکی توی JSON', en: 'Trailing commas or single quotes in JSON' },
        bad: `JSON.parse("{'a': 1,}");`,
        good: `console.log(JSON.parse('{"a": 1}'));`,
        why: { fa: 'JSON سخت‌گیرتر از سینتکس آبجکت جاوااسکریپته.', en: 'Strict JSON forbids single quotes and trailing commas.' },
      },
      {
        title: { fa: 'صدا زدن `JSON.parse` بدون `try/catch` روی ورودی خارجی', en: 'Calling `JSON.parse` without `try/catch`' },
        bad: `const data = JSON.parse("{broken}");`,
        good: `let data = null;\ntry { data = JSON.parse("{broken}"); } catch { data = {}; }\nconsole.log(data);`,
        why: { fa: 'یه کاراکتر اضافه یا خراب توی متن، بدون `try/catch` کل برنامه رو متوقف می‌کنه.', en: 'Malformed JSON throws a `SyntaxError` that crashes execution if uncaught.' },
      },
    ],
    walkthrough: [
      { line: 1, note: { fa: 'تابعی به اسم `safeLoadJson` می‌سازیم که متن خام `raw` و مقدار جایگزین `fallback` رو می‌گیره.', en: 'Declares `safeLoadJson` accepting the raw JSON string and a safe `fallback`.' } },
      { line: 2, note: { fa: 'بلوک `try` شروع می‌شه تا اگه متن خراب بود، خطا مهار بشه و کل برنامه نپره.', en: 'Opens a `try` block to catch malformed JSON without crashing.' } },
      { line: 3, note: { fa: 'با `JSON.parse(raw)` متن JSON رو تبدیل به مقدار واقعی جاوااسکریپت می‌کنیم و برمی‌گردونیم.', en: 'Parses `raw` into a live JavaScript value and returns it.' } },
      { line: 5, note: { fa: 'اگه `JSON.parse` خطای `SyntaxError` داد، `catch` اجرا می‌شه و به‌جای کرش، `fallback` برمی‌گرده.', en: 'When parsing throws, `catch` safely returns `fallback` instead of crashing.' } },
      { line: 8, note: { fa: 'هم یه ورودی سالم (`{"a":1}`) و هم یه ورودی خراب (`bad`) رو تست می‌کنیم تا هر دو مسیر دیده بشن.', en: 'Tests both a valid JSON string and malformed text to verify both branches.' } },
    ],
    starterCode: `function safeLoadJson(raw, fallback) {\n  // Parse raw JSON, returning fallback if parsing fails\n  return fallback;\n}\nconsole.log(safeLoadJson('{"a":1}', {}), safeLoadJson('bad', { ok: false }));`,
    solutionCode: `function safeLoadJson(raw, fallback) {\n  try {\n    return JSON.parse(raw);\n  } catch {\n    return fallback;\n  }\n}\nconsole.log(safeLoadJson('{"a":1}', {}), safeLoadJson('bad', { ok: false }));`,
    breakItCode: `console.log(JSON.stringify({ x: 1, y: 2 }, null, 2));`,
    breakItPrompt: { fa: 'آرگومان سوم `2` رو به `4` تغییر بده تا فاصله‌گذاری بیشتر بشه.', en: 'Change indentation from `2` to `4` spaces.' },
    testCode: `expect(safeLoadJson('{"a":1}', {})).toEqual({ a: 1 });\nexpect(safeLoadJson('{bad', { ok: false })).toEqual({ ok: false });`,
    hint: { fa: '`JSON.parse(raw)` رو توی `try` بذار و داخل `catch` مقدار `fallback` برگردون.', en: 'Wrap `JSON.parse(raw)` in `try / catch` and return `fallback` on error.' },
    quiz: {
      id: 'q-10-5-1',
      question: { fa: 'کدوم مورد موقع `JSON.stringify({ a: 1, b: undefined })` حذف می‌شه؟', en: 'What happens to `b: undefined` in `JSON.stringify({ a: 1, b: undefined })`?' },
      options: [{ fa: 'به `"undefined"` تبدیل می‌شه', en: 'It turns into `"undefined"`' }, { fa: 'به `0` تبدیل می‌شه', en: 'It turns into `0`' }, { fa: 'کلید `b` کلاً حذف می‌شه', en: 'Property `b` is dropped completely' }],
      correctIndex: 2,
      explanation: { fa: 'JSON مقدار `undefined` و توابع رو پشتیبانی نمی‌کنه.', en: 'JSON omits `undefined` and function properties.' },
    },
    quizzes: [
      {
        id: 'q-10-5-1',
        question: { fa: 'کدوم مورد موقع `JSON.stringify({ a: 1, b: undefined })` حذف می‌شه؟', en: 'What happens to `b: undefined` in `JSON.stringify({ a: 1, b: undefined })`?' },
        options: [{ fa: 'به `"undefined"` تبدیل می‌شه', en: 'It turns into `"undefined"`' }, { fa: 'به `0` تبدیل می‌شه', en: 'It turns into `0`' }, { fa: 'کلید `b` کلاً حذف می‌شه', en: 'Property `b` is dropped completely' }],
        correctIndex: 2,
        explanation: { fa: 'JSON مقدار `undefined` و توابع رو پشتیبانی نمی‌کنه.', en: 'JSON omits `undefined` and function properties.' },
      },
      {
        id: 'q-10-5-2',
        question: { fa: 'کدوم متن یه JSON **معتبر** هست؟', en: 'Which string is valid JSON?' },
        options: [{ fa: '`' + '{"ok": true}' + '`', en: '`' + '{"ok": true}' + '`' }, { fa: '`{ok: true}`', en: '`{ok: true}`' }, { fa: "`{'ok': true}`", en: "`{'ok': true}`" }],
        correctIndex: 0,
        explanation: { fa: 'کلیدهای JSON همیشه باید داخل کوتیشن دوتایی باشن.', en: 'JSON keys must use double quotes.' },
      },
    ],
    mdnPath: '/docs/Web/JavaScript/Reference/Global_Objects/JSON',
  },
  {
    id: 'l-13-4ww',
    chapterId: 'ch-9',
    order: 57,
    minutes: 4,
    title: { fa: 'محاسبات پس‌زمینه با Web Workers', en: 'Background threads: Web Workers' },
    shortTitle: { fa: 'Web Workers', en: 'Web Workers' },
    objective: {
      fa: 'بفهمی Web Worker چطور کارهای سنگین رو از رشتهٔ اصلی جدا می‌کنه و با `postMessage` ارتباط می‌گیره.',
      en: 'Understand how Web Workers offload heavy computation and communicate via `postMessage`.',
    },
    explanation: [
      {
        fa: 'تصور کن توی یه ویرایشگر عکس تحت وب، کاربر روی دکمهٔ «فیلتر سیاه‌سفید» کلیک می‌کنه و باید میلیون‌ها پیکسل پردازش بشن. اگه این کار سنگین روی رشتهٔ اصلی (همون‌جا که اسکرول و کلیک اداره می‌شه) اجرا بشه، صفحه تا چند ثانیه کامل یخ می‌زنه!',
        en: 'Imagine clicking “grayscale” on a huge photo in a browser editor. Processing millions of pixels on the main thread freezes scrolling, clicks, and animations until the loop finishes.',
      },
      {
        fa: '**Web Worker** یه کارگر کمکی توی یه **رشتهٔ (thread) پس‌زمینهٔ جداگانه** هست. کار سنگین رو می‌فرستی برای اون تا توی سکوت انجامش بده و رابط کاربری همچنان نرم و روان بمونه.',
        en: 'A **Web Worker** runs JavaScript on a separate background thread so heavy CPU work finishes quietly while the page stays responsive.',
      },
      {
        fa: 'برای جلوگیری از تداخل و باگ‌های هم‌زمانی، Worker اصلاً به صفحه و **`document` (DOM)** دسترسی نداره. تنها راه ارتباطش با صفحه، فرستادن پیام با **`postMessage(data)`** و گرفتن جواب توی **`onmessage`** هست. داده‌ها هم خودکار کپی (structured clone) می‌شن.',
        en: 'To prevent race conditions, workers cannot touch `document` or the DOM. Instead, the main thread and worker exchange cloned messages strictly through **`postMessage(data)`** and **`onmessage`**.',
      },
      {
        fa: 'یادت باشه وقتی دیگه به worker نیاز نداری، با **`worker.terminate()`** خاموشش کنی تا حافظه آزاد بشه. قبل از استفاده هم بهتره با `typeof Worker !== "undefined"` چک کنی محیط فعلی پشتیبانیش می‌کنه یا نه.',
        en: 'When a worker is no longer needed, shut it down with **`worker.terminate()`** to free resources. Always feature-detect with `typeof Worker !== "undefined"` in restricted environments.',
      },
    ],
    keyTakeaways: [
      { fa: 'پیام‌ها بین main thread و worker کپی می‌شن (structured clone).', en: 'Messages are cloned (or transferred) between threads.' },
      { fa: 'وقتی کار worker تموم شد با `worker.terminate()` خاموشش کن.', en: 'Call `worker.terminate()` when a worker is no longer needed.' },
    ],
    syntax: `const worker = new Worker("task.js");\nworker.postMessage({ count: 1000 });\nworker.onmessage = (e) => console.log(e.data);`,
    miniExamples: [
      {
        title: { fa: 'الگوی پیام‌رسانی دوطرفه', en: 'Message handler pattern' },
        code: `function workerOnMessage(data) {\n  if (data.type === "sum") {\n    return data.nums.reduce((a, b) => a + b, 0);\n  }\n  return null;\n}\nconsole.log(workerOnMessage({ type: "sum", nums: [3, 7, 10] }));`,
        expectedOutput: '20',
      },
      {
        title: { fa: 'تغییرناپذیری با `structuredClone`', en: 'Message cloning behavior' },
        code: `const payload = { task: "hash", items: [1, 2] };\nconst received = structuredClone(payload);\nreceived.items.push(3);\nconsole.log(payload.items.length, received.items.length);`,
        expectedOutput: '2 3',
      },
    ],
    gotchas: [
      {
        title: { fa: 'تلاش برای دسترسی به `document` داخل Worker', en: 'Touching `document` inside a Web Worker' },
        bad: `function workerTask() {\n  document.getElementById("out").textContent = "hi";\n}`,
        good: `// Inside worker.js: postMessage({ text: "hi" }) -> main thread updates DOM\nconst msg = { text: "hi" };\nconsole.log(msg.text);`,
        why: { fa: 'Workerها فقط پیام می‌فرستن و اجازهٔ دستکاری مستقیم DOM رو ندارن.', en: 'Only the main thread can read or update the DOM.' },
      },
      {
        title: { fa: 'روشن نگه داشتن Worker بعد از تموم شدن کارش', en: 'Forgetting to terminate unused workers' },
        bad: `function startJob() {\n  return new Worker("task.js"); // never terminated\n}`,
        good: `const canTerminate = (w) => typeof w?.terminate === "function";\nconsole.log(canTerminate({ terminate() {} }));`,
        why: { fa: 'هر worker حافظه و یه رشتهٔ سیستم‌عامل مصرف می‌کنه؛ موقع خروج یا پایان کار `terminate()` لازمه.', en: 'Each active worker occupies its own thread and memory until terminated.' },
      },
    ],
    walkthrough: [
      { line: 2, note: { fa: 'بر اساس فیلد `msg.cmd` نوع پیام ورودی تشخیص داده می‌شه و جواب حساب می‌شه.', en: 'Dispatches worker logic based on the `msg.cmd` field.' } },
      { line: 3, note: { fa: 'برای دستورهای ناشناخته مقدار ایمن `null` برمی‌گرده.', en: 'Returns `null` safely for unknown message types.' } },
    ],
    starterCode: `function handleWorkerMessage(msg) {\n  // If msg.cmd === "double", return msg.value * 2; else return null\n  return null;\n}\nconsole.log(handleWorkerMessage({ cmd: "double", value: 21 }));`,
    solutionCode: `function handleWorkerMessage(msg) {\n  if (msg.cmd === "double") return msg.value * 2;\n  return null;\n}\nconsole.log(handleWorkerMessage({ cmd: "double", value: 21 }));`,
    breakItCode: `const hasWorker = typeof Worker !== "undefined";\nconsole.log("Worker supported:", hasWorker);`,
    breakItPrompt: { fa: 'ببین توی محیط فعلی `Worker` موجوده یا نه (feature detection).', en: 'Always feature-detect browser APIs before calling them.' },
    testCode: `expect(handleWorkerMessage({ cmd: "double", value: 21 })).toBe(42);\nexpect(handleWorkerMessage({ cmd: "unknown" })).toBe(null);`,
    hint: { fa: 'چک کن `if (msg.cmd === "double") return msg.value * 2;`.', en: 'Check `if (msg.cmd === "double") return msg.value * 2;`.' },
    quiz: {
      id: 'q-13-4ww-1',
      question: { fa: 'آیا داخل یه Web Worker می‌تونی مستقیم `document.querySelector` صدا بزنی؟', en: 'Can a Web Worker access `document.querySelector` directly?' },
      options: [{ fa: 'بله، کامل آزاده', en: 'Yes, it has full DOM access' }, { fa: 'نه، باید با `postMessage` نتیجه رو به رشتهٔ اصلی بفرسته', en: 'No—it must send messages back via `postMessage`' }, { fa: 'فقط توی strict mode', en: 'Only in strict mode' }],
      correctIndex: 1,
      explanation: { fa: 'جدا بودن DOM از worker جلوی تداخل رشته‌ها رو می‌گیره.', en: 'DOM access is restricted to the main thread for safety.' },
    },
    quizzes: [
      {
        id: 'q-13-4ww-1',
        question: { fa: 'آیا داخل یه Web Worker می‌تونی مستقیم `document.querySelector` صدا بزنی؟', en: 'Can a Web Worker access `document.querySelector` directly?' },
        options: [{ fa: 'بله، کامل آزاده', en: 'Yes, it has full DOM access' }, { fa: 'نه، باید با `postMessage` نتیجه رو به رشتهٔ اصلی بفرسته', en: 'No—it must send messages back via `postMessage`' }, { fa: 'فقط توی strict mode', en: 'Only in strict mode' }],
        correctIndex: 1,
        explanation: { fa: 'جدا بودن DOM از worker جلوی تداخل رشته‌ها رو می‌گیره.', en: 'DOM access is restricted to the main thread for safety.' },
      },
      {
        id: 'q-13-4ww-2',
        question: { fa: 'روش اصلی ارتباط با Web Worker چیه؟', en: 'How do the main thread and Web Worker communicate?' },
        options: [{ fa: 'متغیرهای global مشترک', en: 'Shared global variables' }, { fa: '`localStorage` هم‌زمان', en: 'Synchronous `localStorage`' }, { fa: '`postMessage` و `onmessage`', en: '`postMessage` and `onmessage`' }],
        correctIndex: 2,
        explanation: { fa: 'ارسال پیام ساختاریافته تنها کانال استاندارد بین دو رشته‌ست.', en: 'Message passing keeps the two threads cleanly isolated.' },
      },
    ],
    mdnPath: '/docs/Web/API/Web_Workers_API/Using_web_workers',
  },
];
