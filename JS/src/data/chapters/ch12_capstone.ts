import type { Chapter, Lesson } from '../../types';

export const CH12_META: Chapter = {
  id: 'ch-12',
  number: '12',
  title: { fa: 'پروژهٔ نهایی', en: 'Final Project' },
  description: {
    fa: 'ترکیب تمام مهارت‌های دوره در یک مدیر عادت و کارهای روزانه (Task Store) تمیز، تغییرناپذیر و قابل‌ذخیره.',
    en: 'Combine state, closures, arrays, JSON, and clean architecture in a complete Task Store capstone.',
  },
};

export const CH12_LESSONS: Lesson[] = [
  {
    id: 'l-14-4ta',
    chapterId: 'ch-12',
    order: 73,
    minutes: 12,
    title: { fa: 'پروژهٔ نهایی: مدیر کارها (Task Store)', en: 'Capstone: Task Store' },
    shortTitle: { fa: 'پروژهٔ نهایی', en: 'Final project' },
    objective: {
      fa: 'یه فروشگاه وضعیت (Store) برای مدیریت تسک‌ها با افزودن، تیک‌زدن، حذف، فیلتر و آمار خلاصه بسازی.',
      en: 'Build a complete immutable Task Store supporting add, toggle, remove, filter, and summary stats.',
    },
    explanation: [
      {
        fa: 'دمت گرم که تا آخر دوره اومدی! توی برنامه‌های واقعی هیچ‌کدوم از مهارت‌ها تنها استفاده نمی‌شن؛ همه‌شون مثل قطعات یه پازل کنار هم می‌شینن. توی این پروژهٔ نهایی قراره یه **مدیر کارها (Task Store)** بسازی که بدون وابستگی به HTML کار کنه.',
        en: 'You made it to the final project! Real applications never use one concept in isolation—everything fits together. Here you will build a pure **Task Store** with zero DOM dependencies.',
      },
      {
        fa: 'یه اصل طلایی توی معماری نرم‌افزار هست به اسم **جداسازی منطق از نمایش**: داده‌ها و قانون‌های تغییرشون رو توی یه ماژول جدا (`createTaskStore`) نگه دار تا هم تست کردنش خیلی آسون باشه و هم بتونی فردا همین منطق رو روی یه رابط کاربری جدید یا سرور استفاده کنی.',
        en: 'A core engineering habit is **separating data logic from UI rendering**. Keeping state rules inside `createTaskStore` makes the code easy to test, debug, and reuse anywhere.',
      },
      {
        fa: 'لیست `items` و شمارندهٔ `nextId` داخل یه **closure** (محیط خصوصی تابع) مخفی می‌شن تا هیچ کد بیرونی نتونه بی‌اجازه دستکاریشون کنه. متد `list()` هم همیشه کپی آیتم‌ها رو برمی‌گردونه (`items.map((t) => ({ ...t }))`) تا تغییر دادن خروجی، اصل لیست رو خراب نکنه.',
        en: 'The private `items` array and `nextId` counter stay protected inside a **closure**. Methods like `list()` return shallow-cloned items (`items.map((t) => ({ ...t }))`) so callers can never mutate internal state directly.',
      },
      {
        fa: 'هر کدوم از متدها یه مهارت قبلی رو زنده می‌کنه: `add` از `trim()` و guard clause استفاده می‌کنه، `toggle` با `map()` بدون دستکاری مستقیم آبجکت وضعیت رو برعکس می‌کنه، `remove` با `filter()` پاک می‌کنه و `stats()` خلاصهٔ کل، تمام‌شده و باقی‌مونده رو حساب می‌کنه. بعدش هم می‌تونی خروجی `list()` رو با `JSON.stringify` توی `localStorage` ذخیره کنی!',
        en: 'Every method puts earlier chapters to work: `add` trims and validates input, `toggle` flips `done` immutably with `map()`, `remove` deletes with `filter()`, and `stats()` summarizes totals. Serialize `list()` with `JSON.stringify` whenever you want to persist it in `localStorage`.',
      },
    ],
    keyTakeaways: [
      { fa: 'متد `list()` یه کپی می‌ده تا کد بیرونی نتونه لیست داخلی رو خراب کنه.', en: 'Return shallow clones from `list()` so callers cannot corrupt private state.' },
      { fa: 'ورودی‌های خالی رو با `trim()` رد کن تا تسک بی‌نام ساخته نشه.', en: 'Reject empty titles after trimming whitespace.' },
    ],
    syntax: `const store = createTaskStore();\nstore.add("Read chapter 12");\nstore.toggle(1);\nstore.stats(); // { total: 1, done: 1, remaining: 0 }`,
    miniExamples: [
      {
        title: { fa: 'مدل سادهٔ فیلتر و آمار تسک‌ها', en: 'Filtering and computing task stats' },
        code: `const tasks = [\n  { id: 1, title: "Write tests", done: true },\n  { id: 2, title: "Ship app", done: false },\n];\nconst done = tasks.filter((t) => t.done).length;\nconsole.log({ total: tasks.length, done, remaining: tasks.length - done });`,
        expectedOutput: '{ total: 2, done: 1, remaining: 1 }',
      },
      {
        title: { fa: 'ذخیرهٔ امن توی JSON', en: 'Serializing store state' },
        code: `const snapshot = JSON.stringify([{ id: 1, title: "Study", done: false }]);\nconsole.log(JSON.parse(snapshot)[0].title);`,
        expectedOutput: 'Study',
      },
    ],
    gotchas: [
      {
        title: { fa: 'برگرداندن ارجاع مستقیم به آرایهٔ خصوصی', en: 'Returning the internal array reference directly' },
        bad: `const items = [1, 2];\nconst getItems = () => items;\ngetItems().push(99);\nconsole.log(items.length);`,
        good: `const items = [1, 2];\nconst getItems = () => [...items];\ngetItems().push(99);\nconsole.log(items.length);`,
        why: { fa: 'اگه کپی برنگردونی، کد بیرونی می‌تونه مستقیم وضعیت خصوصی رو دستکاری کنه.', en: 'Returning `[...items]` keeps internal state encapsulated.' },
      },
      {
        title: { fa: 'ساختن تسک جدید وقتی عنوان فقط فاصلهٔ خالیه', en: 'Adding whitespace-only task titles' },
        bad: `function add(title) {\n  if (!title) return null;\n  return { title };\n}\nconsole.log(add("   "));`,
        good: `function add(title) {\n  const clean = String(title ?? "").trim();\n  if (!clean) return null;\n  return { title: clean };\n}\nconsole.log(add("   "));`,
        why: { fa: 'رشتهٔ `"   "` truthy هست و بدون `.trim()` تسک خالی توی لیست ثبت می‌شه.', en: 'A whitespace-only string is truthy and slips past `if (!title)` unless trimmed.' },
      },
    ],
    walkthrough: [
      { line: 2, note: { fa: '`nextId` از بزرگ‌ترین شناسهٔ موجود + ۱ شروع می‌شه تا حتی با دادهٔ اولیهٔ ذخیره‌شده هم شناسهٔ تکراری ساخته نشه.', en: 'Starts `nextId` above any pre-loaded task ID to avoid collisions.' } },
      { line: 6, note: { fa: 'توی `add`، عنوان با `trim()` تمیز می‌شه و اگه خالی بود `null` برمی‌گردونه.', en: 'Trims the title and rejects empty strings cleanly.' } },
      { line: 12, note: { fa: '`toggle(id)` با `map()` یه آرایهٔ جدید می‌سازه و فقط آیتم مطابق رو برعکس می‌کنه.', en: 'Updates the matching task immutably with `map()` and reports whether it was found.' } },
      { line: 21, note: { fa: '`remove(id)` با `filter()` تسک موردنظر رو بدون دستکاری مستقیم حذف می‌کنه.', en: 'Removes the matching task immutably using `filter()`.' } },
      { line: 24, note: { fa: '`list()` بر اساس فیلتر، فقط کپی آیتم‌ها رو برمی‌گردونه تا وضعیت داخلی امن بمونه.', en: 'Filters and returns shallow clones so external edits cannot leak into the store.' } },
      { line: 29, note: { fa: '`stats()` خلاصهٔ تعداد کل، انجام‌شده و باقی‌مونده رو حساب می‌کنه.', en: 'Computes summary counters derived directly from `items`.' } },
    ],
    starterCode: `function createTaskStore(initial = []) {\n  let nextId = 1;\n  let items = initial.map((t) => ({ ...t }));\n  return {\n    add(title) {\n      // Trim title; if empty return null; else push { id: nextId++, title: clean, done: false } and return it\n      return null;\n    },\n    toggle(id) {\n      // Flip done on matching task using map; return true if found else false\n      return false;\n    },\n    remove(id) {\n      // Remove task by id using filter\n    },\n    list(filter = "all") {\n      // "all" | "done" | "open" (return cloned items)\n      return [];\n    },\n    stats() {\n      const total = items.length;\n      const done = items.filter((t) => t.done).length;\n      return { total, done, remaining: total - done };\n    },\n  };\n}\nconst s = createTaskStore();\nconst t = s.add("  Finish JS course  ");\nif (t) s.toggle(t.id);\nconsole.log(s.stats());`,
    solutionCode: `function createTaskStore(initial = []) {\n  let nextId = initial.reduce((m, t) => Math.max(m, t.id), 0) + 1;\n  let items = initial.map((t) => ({ ...t }));\n  return {\n    add(title) {\n      const clean = String(title ?? "").trim();\n      if (!clean) return null;\n      const task = { id: nextId++, title: clean, done: false };\n      items = [...items, task];\n      return { ...task };\n    },\n    toggle(id) {\n      let found = false;\n      items = items.map((t) => {\n        if (t.id !== id) return t;\n        found = true;\n        return { ...t, done: !t.done };\n      });\n      return found;\n    },\n    remove(id) {\n      items = items.filter((t) => t.id !== id);\n    },\n    list(filter = "all") {\n      if (filter === "done") return items.filter((t) => t.done).map((t) => ({ ...t }));\n      if (filter === "open") return items.filter((t) => !t.done).map((t) => ({ ...t }));\n      return items.map((t) => ({ ...t }));\n    },\n    stats() {\n      const total = items.length;\n      const done = items.filter((t) => t.done).length;\n      return { total, done, remaining: total - done };\n    },\n  };\n}\nconst s = createTaskStore();\nconst t = s.add("  Finish JS course  ");\nif (t) s.toggle(t.id);\nconsole.log(s.stats());`,
    breakItCode: `const store = { items: [{ id: 1, title: "Demo", done: false }] };\nconst saved = JSON.stringify(store.items);\nconsole.log(JSON.parse(saved));`,
    breakItPrompt: { fa: 'بعد از حل کردن تمرین، خروجی `s.list()` رو با `JSON.stringify` ذخیره و دوباره به `createTaskStore` پاس بده!', en: 'Try serializing `s.list()` to JSON and feeding it back into a fresh `createTaskStore`.' },
    testCode: `const store = createTaskStore();\nexpect(store.add("   ")).toBe(null);\nconst a = store.add("  Learn JS  ");\nconst b = store.add("Build app");\nexpect(a.title).toBe("Learn JS");\nexpect(store.toggle(a.id)).toBe(true);\nexpect(store.toggle(999)).toBe(false);\nexpect(store.stats()).toEqual({ total: 2, done: 1, remaining: 1 });\nexpect(store.list("done").length).toBe(1);\nexpect(store.list("open").length).toBe(1);\nstore.remove(b.id);\nexpect(store.stats()).toEqual({ total: 1, done: 1, remaining: 0 });`,
    hint: { fa: 'توی `add` از `String(title ?? "").trim()`، توی `toggle` از `items.map(...)`، توی `remove` از `items.filter(...)` و توی `list` از کپی آبجکت‌ها (`{ ...t }`) استفاده کن.', en: 'Trim in `add`, use `map` in `toggle`, `filter` in `remove`, and return cloned objects in `list`.' },
    quiz: {
      id: 'q-14-4ta-1',
      question: { fa: 'چرا بهتره منطق مدیریت داده (Store) رو از کدهای DOM جدا نگه داریم؟', en: 'Why keep Task Store logic separate from DOM rendering?' },
      options: [{ fa: 'چون DOM با آرایه‌ها کار نمی‌کنه', en: 'DOM cannot work with arrays' }, { fa: 'تا هم تست و دیباگ راحت‌تر بشه هم بشه توی محیط‌های دیگه استفاده‌ش کرد', en: 'Easier testing, debugging, and reuse across UIs' }, { fa: 'تا `JSON.parse` حذف بشه', en: 'To remove `JSON.parse`' }],
      correctIndex: 1,
      explanation: { fa: 'جداسازی منطق از نمایش (Separation of Concerns) مهم‌ترین اصل معماری تمیزه.', en: 'Separating state logic from UI keeps applications maintainable.' },
    },
    quizzes: [
      {
        id: 'q-14-4ta-1',
        question: { fa: 'چرا بهتره منطق مدیریت داده (Store) رو از کدهای DOM جدا نگه داریم؟', en: 'Why keep Task Store logic separate from DOM rendering?' },
        options: [{ fa: 'چون DOM با آرایه‌ها کار نمی‌کنه', en: 'DOM cannot work with arrays' }, { fa: 'تا هم تست و دیباگ راحت‌تر بشه هم بشه توی محیط‌های دیگه استفاده‌ش کرد', en: 'Easier testing, debugging, and reuse across UIs' }, { fa: 'تا `JSON.parse` حذف بشه', en: 'To remove `JSON.parse`' }],
        correctIndex: 1,
        explanation: { fa: 'جداسازی منطق از نمایش (Separation of Concerns) مهم‌ترین اصل معماری تمیزه.', en: 'Separating state logic from UI keeps applications maintainable.' },
      },
      {
        id: 'q-14-4ta-2',
        question: { fa: 'چرا متد `list()` بهتره `[...items]` (یا کپی آیتم‌ها) برگردونه؟', en: 'Why should `list()` return cloned items instead of the internal array?' },
        options: [{ fa: 'چون `items` توی JS قابل برگشت نیست', en: 'Arrays cannot be returned directly' }, { fa: 'برای نصف کردن حافظه', en: 'To cut memory usage in half' }, { fa: 'تا کد بیرونی نتونه ناخواسته وضعیت داخلی store رو تغییر بده', en: 'To prevent callers from accidentally mutating internal state' }],
        correctIndex: 2,
        explanation: { fa: 'محافظت از وضعیت خصوصی باعث می‌شه تغییرات فقط از مسیر متدهای تعریف‌شده انجام بشن.', en: 'Defensively cloning protects store invariants.' },
      },
    ],
    mdnPath: '/docs/Web/JavaScript/Guide',
  },
];
