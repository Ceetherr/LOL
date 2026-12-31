import type { ProjectSpec } from '../types';

export const PROJECTS: ProjectSpec[] = [
  {
    id: 'proj-bill-splitter',
    title: { fa: '۱. تقسیم‌کننده صورتحساب و انعام', en: '1. Tip & Bill Splitter' },
    difficulty: { fa: 'ساده', en: 'Easy' },
    description: {
      fa: 'یه تابع بنویس که مبلغ فاکتور، درصد انعام و تعداد نفرات رو بگیره و سهم دقیق هر نفر رو برگردونه.',
      en: 'Write a function that calculates total tip, grand total, and each person’s share rounded to 2 decimals.',
    },
    requirements: [
      { fa: 'تابع `splitBill(amount, tipPercent, people)` رو تعریف کن.', en: 'Export/define `splitBill(amount, tipPercent, people)`.' },
      { fa: 'اگه `people <= 0` یا `amount < 0` بود، با `throw new Error` خطا پرتاب کنه.', en: 'Throw an `Error` if `people <= 0` or `amount < 0`.' },
      { fa: 'خروجی بشه `{ tip, total, perPerson }`، گردشده تا ۲ رقم اعشار.', en: 'Return `{ tip, total, perPerson }` rounded to 2 decimal places.' },
    ],
    starterCode: `function splitBill(amount, tipPercent, people) {
  // Guard invalid inputs, then compute tip, total, and perPerson
}

console.log(splitBill(120, 15, 3));`,
    solutionCode: `function splitBill(amount, tipPercent, people) {
  if (amount < 0 || people <= 0) {
    throw new Error("Invalid bill input");
  }
  const round2 = (n) => Math.round(n * 100) / 100;
  const tip = round2(amount * (tipPercent / 100));
  const total = round2(amount + tip);
  const perPerson = round2(total / people);
  return { tip, total, perPerson };
}

console.log(splitBill(120, 15, 3));`,
    testCode: `expect(splitBill(120, 15, 3)).toEqual({ tip: 18, total: 138, perPerson: 46 });
expect(splitBill(100, 10, 4)).toEqual({ tip: 10, total: 110, perPerson: 27.5 });
expect(splitBill(50, 0, 2)).toEqual({ tip: 0, total: 50, perPerson: 25 });
expect(() => splitBill(100, 10, 0)).toThrow();
expect(() => splitBill(-10, 10, 2)).toThrow();`,
    hint: {
      fa: 'از `Math.round(n * 100) / 100` استفاده کن که خروجی عدد (`number`) بمونه.',
      en: 'Use `Math.round(n * 100) / 100` so numbers stay numeric (unlike `toFixed` which returns a string).',
    },
  },
  {
    id: 'proj-todo-engine',
    title: { fa: '۲. موتور فیلتر کارها (Todo Engine)', en: '2. Todo Filter Engine' },
    difficulty: { fa: 'متوسط', en: 'Medium' },
    description: {
      fa: 'یه سری تابع خالص برای فیلتر و شمارش لیست کارها بنویس که به آرایه اصلی دست نزنن.',
      en: 'Build pure helper functions to filter tasks by status and search text without mutating the source list.',
    },
    requirements: [
      { fa: 'تابع `filterTodos(todos, { status, query })` با وضعیت‌های `all` / `active` / `done`.', en: '`filterTodos(todos, { status, query })` supporting `"all"`, `"active"`, `"done"`.' },
      { fa: 'جستجو روی `title`، بدون حساسیت به حروف بزرگ و کوچک.', en: 'Case-insensitive substring matching on `title`.' },
      { fa: 'تابع `getStats(todos)` که `{ total, done, active }` برگردونه.', en: '`getStats(todos)` returning `{ total, done, active }`.' },
    ],
    starterCode: `function filterTodos(todos, { status = "all", query = "" } = {}) {
  // Implement pure filtering
}

function getStats(todos) {
  // Return { total, done, active }
}`,
    solutionCode: `function filterTodos(todos, { status = "all", query = "" } = {}) {
  const q = query.trim().toLowerCase();
  return todos.filter((todo) => {
    const statusOk =
      status === "all" ||
      (status === "done" && todo.done) ||
      (status === "active" && !todo.done);
    const queryOk = !q || todo.title.toLowerCase().includes(q);
    return statusOk && queryOk;
  });
}

function getStats(todos) {
  const total = todos.length;
  const done = todos.filter((t) => t.done).length;
  return { total, done, active: total - done };
}`,
    testCode: `const sample = [
  { id: 1, title: "Read MDN docs", done: true },
  { id: 2, title: "Write JS tests", done: false },
  { id: 3, title: "Build DOM demo", done: false }
];
expect(filterTodos(sample, { status: "done" })).toHaveLength(1);
expect(filterTodos(sample, { status: "active" })).toHaveLength(2);
expect(filterTodos(sample, { query: "mdn" })).toEqual([sample[0]]);
expect(getStats(sample)).toEqual({ total: 3, done: 1, active: 2 });
expect(sample).toHaveLength(3);`,
    hint: {
      fa: 'از `filter()` همراه با `toLowerCase().includes(q)` استفاده کن.',
      en: 'Combine `todos.filter(...)` with `title.toLowerCase().includes(q)`.',
    },
  },
  {
    id: 'proj-quiz-scorer',
    title: { fa: '۳. سیستم نمره‌دهی آزمون', en: '3. Quiz Scorer' },
    difficulty: { fa: 'متوسط', en: 'Medium' },
    description: {
      fa: 'جواب‌های کاربر رو با کلید آزمون مقایسه کن و نمره، درصد، قبولی و لیست سوال‌های غلط رو برگردون.',
      en: 'Grade a list of user answers against an answer key and compute score, percentage, pass status, and missed indices.',
    },
    requirements: [
      { fa: 'تابع `scoreQuiz(answerKey, responses, passRate = 70)` رو تعریف کن.', en: 'Define `scoreQuiz(answerKey, responses, passRate = 70)`.' },
      { fa: 'خروجی: `{ correct, total, percent, passed, missed }`.', en: 'Return `{ correct, total, percent, passed, missed }`.' },
      { fa: '`missed` آرایه‌ای از شماره‌های (اندیس) سوال‌های غلطه.', en: '`missed` lists zero-based indices of wrong or missing answers.' },
    ],
    starterCode: `function scoreQuiz(answerKey, responses, passRate = 70) {
  // Compare each index using ===
}`,
    solutionCode: `function scoreQuiz(answerKey, responses, passRate = 70) {
  const total = answerKey.length;
  let correct = 0;
  const missed = [];

  for (let i = 0; i < total; i += 1) {
    if (responses[i] === answerKey[i]) {
      correct += 1;
    } else {
      missed.push(i);
    }
  }

  const percent = total === 0 ? 0 : Math.round((correct / total) * 100);
  return { correct, total, percent, passed: percent >= passRate, missed };
}`,
    testCode: `expect(scoreQuiz(["a", "b", "c", "d"], ["a", "x", "c", "d"])).toEqual({
  correct: 3, total: 4, percent: 75, passed: true, missed: [1]
});
expect(scoreQuiz(["a", "b"], ["x", "b"])).toEqual({
  correct: 1, total: 2, percent: 50, passed: false, missed: [0]
});
expect(scoreQuiz([], [])).toEqual({
  correct: 0, total: 0, percent: 0, passed: false, missed: []
});`,
    hint: {
      fa: 'حالت `total === 0` رو جدا حساب کن تا تقسیم بر صفر (`NaN`) پیش نیاد.',
      en: 'Handle `total === 0` explicitly to avoid dividing by zero.',
    },
  },
  {
    id: 'proj-form-validator',
    title: { fa: '۴. اعتبارسنج فرم ثبت‌نام', en: '4. Form Validator' },
    difficulty: { fa: 'متوسط', en: 'Medium' },
    description: {
      fa: 'اسم، ایمیل و رمز عبور رو چک کن و خطاها رو توی یه آبجکت برگردون.',
      en: 'Validate name, email, and password fields and return `{ valid, errors }`.',
    },
    requirements: [
      { fa: '`name`: بعد از `trim()` حداقل ۲ کاراکتر باشه.', en: '`name`: at least 2 trimmed characters.' },
      { fa: '`email`: هم `@` داشته باشه هم نقطه `.` توی بخش دامنه، بدون فاصله.', en: '`email`: must contain `@` and a `.` after `@`, with no spaces.' },
      { fa: '`password`: حداقل ۸ کاراکتر باشه و حداقل یه عدد هم داشته باشه.', en: '`password`: at least 8 characters and at least one digit.' },
    ],
    starterCode: `function validateSignup({ name = "", email = "", password = "" } = {}) {
  const errors = {};
  // Validate name, email, password
  return { valid: Object.keys(errors).length === 0, errors };
}`,
    solutionCode: `function validateSignup({ name = "", email = "", password = "" } = {}) {
  const errors = {};
  if (name.trim().length < 2) {
    errors.name = "Name must be at least 2 characters.";
  }
  const cleanEmail = email.trim();
  if (!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(cleanEmail)) {
    errors.email = "Invalid email address.";
  }
  if (password.length < 8 || !/\\d/.test(password)) {
    errors.password = "Password needs 8+ chars and a number.";
  }
  return { valid: Object.keys(errors).length === 0, errors };
}`,
    testCode: `const bad = validateSignup({ name: "A", email: "nope", password: "short" });
expect(bad.valid).toBe(false);
expect(Boolean(bad.errors.name)).toBe(true);
expect(Boolean(bad.errors.email)).toBe(true);
expect(Boolean(bad.errors.password)).toBe(true);

const good = validateSignup({ name: "Nima", email: "nima@example.com", password: "secret42" });
expect(good.valid).toBe(true);
expect(good.errors).toEqual({});`,
    hint: {
      fa: 'با `/\\d/.test(password)` می‌تونی چک کنی حداقل یه عدد توی رمز هست یا نه.',
      en: 'Use `/\\d/.test(password)` to verify at least one digit.',
    },
  },
  {
    id: 'proj-expense-tracker',
    title: { fa: '۵. ردیاب آفلاین هزینه‌ها', en: '5. Offline Mini Expense Tracker' },
    difficulty: { fa: 'چالشی', en: 'Capstone' },
    description: {
      fa: 'یه سری تابع کوچیک بنویس که هزینه‌ها رو توی `localStorage` ذخیره کنن و گزارش بگیرن.',
      en: 'Create a mini ledger that summarizes totals per category and persists entries in `localStorage` as JSON.',
    },
    requirements: [
      { fa: 'تابع `createLedger(storageKey)` که `{ add, list, total, byCategory }` برگردونه.', en: '`createLedger(storageKey)` returning `{ add, list, total, byCategory }`.' },
      { fa: '`add({ title, amount, category })` باید توی `localStorage` ذخیره بشه.', en: '`add({ title, amount, category })` persists JSON to `localStorage`.' },
      { fa: '`byCategory()` جمع هزینه هر دسته رو به شکل آبجکت برگردونه.', en: '`byCategory()` returns an object mapping each category to its numeric sum.' },
    ],
    starterCode: `function createLedger(storageKey = "expenses_v1") {
  function readAll() {
    // Parse JSON safely from localStorage
    return [];
  }

  function add(entry) {
    // Save new entry
  }

  return {
    add,
    list: readAll,
    total: () => 0,
    byCategory: () => ({})
  };
}`,
    solutionCode: `function createLedger(storageKey = "expenses_v1") {
  function readAll() {
    try {
      const raw = localStorage.getItem(storageKey);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function saveAll(items) {
    localStorage.setItem(storageKey, JSON.stringify(items));
  }

  function add({ title, amount, category }) {
    const items = [...readAll(), { title, amount: Number(amount), category }];
    saveAll(items);
    return items;
  }

  function total() {
    return readAll().reduce((sum, item) => sum + item.amount, 0);
  }

  function byCategory() {
    return readAll().reduce((acc, item) => {
      acc[item.category] = (acc[item.category] ?? 0) + item.amount;
      return acc;
    }, {});
  }

  return { add, list: readAll, total, byCategory };
}`,
    testCode: `localStorage.clear();
const ledger = createLedger("test_exp");
ledger.add({ title: "Coffee", amount: 5, category: "food" });
ledger.add({ title: "Lunch", amount: 15, category: "food" });
ledger.add({ title: "Book", amount: 25, category: "study" });
expect(ledger.list()).toHaveLength(3);
expect(ledger.total()).toBe(45);
expect(ledger.byCategory()).toEqual({ food: 20, study: 25 });

const reloaded = createLedger("test_exp");
expect(reloaded.total()).toBe(45);`,
    hint: {
      fa: 'برای جمع زدن روی هر دسته از `reduce()` و `acc[cat] = (acc[cat] ?? 0) + item.amount` استفاده کن.',
      en: 'Use `reduce()` to aggregate: `acc[item.category] = (acc[item.category] ?? 0) + item.amount`.',
    },
  },
];
