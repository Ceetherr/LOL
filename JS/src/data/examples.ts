import type { ExamplePreset } from '../types';

export const EXAMPLE_PRESETS: ExamplePreset[] = [
  {
    id: 'ex-pipeline',
    title: { fa: 'خط لوله داده با map/filter/reduce', en: 'Data Pipeline (map / filter / reduce)' },
    category: { fa: 'آرایه‌ها', en: 'Arrays' },
    description: {
      fa: 'حساب کردن جمع سفارش‌های پرداخت‌شده و چاپ جدولش با `console.table`.',
      en: 'Filter paid orders, format labels, total revenue, and inspect with `console.table`.',
    },
    files: [
      {
        name: 'main.js',
        language: 'js',
        content: `const orders = [
  { id: 101, item: "Notebook", price: 18, paid: true },
  { id: 102, item: "Pen Set", price: 12, paid: false },
  { id: 103, item: "Desk Lamp", price: 45, paid: true },
  { id: 104, item: "Ink Bottle", price: 9, paid: true }
];

const paid = orders.filter((o) => o.paid);
const revenue = paid.reduce((sum, o) => sum + o.price, 0);

console.table(paid);
console.log(\`Paid orders: \${paid.length} | Revenue: $\${revenue}\`);
`,
      },
    ],
  },
  {
    id: 'ex-closure-counter',
    title: { fa: 'شمارنده با کلوژر', en: 'Closure Counter Factory' },
    category: { fa: 'توابع', en: 'Functions' },
    description: {
      fa: 'ساختن یه وضعیت خصوصی، بدون اینکه کلاس یا متغیر سراسری لازم باشه.',
      en: 'Encapsulate private state cleanly with lexical closures and default step size.',
    },
    files: [
      {
        name: 'main.js',
        language: 'js',
        content: `const createCounter = (start = 0, step = 1) => {
  let count = start;
  return {
    next: () => (count += step),
    prev: () => (count -= step),
    value: () => count
  };
};

const counter = createCounter(10, 5);
console.log("initial:", counter.value());
console.log("next:", counter.next());
console.log("next:", counter.next());
console.log("prev:", counter.prev());
`,
      },
    ],
  },
  {
    id: 'ex-dom-counter',
    title: { fa: 'دکمه تعاملی DOM', en: 'Interactive DOM Counter' },
    category: { fa: 'DOM و رویدادها', en: 'DOM & Events' },
    description: {
      fa: 'یه نمونه کامل HTML/CSS/JS که همین‌جا زنده توی تب DOM PREVIEW اجرا می‌شه.',
      en: 'Complete multi-file HTML, CSS, and JS demo running live in DOM PREVIEW.',
    },
    openDomPreview: true,
    files: [
      {
        name: 'main.js',
        language: 'js',
        content: `let count = 0;
const valueEl = document.querySelector("#value");
const incBtn = document.querySelector("#inc");
const decBtn = document.querySelector("#dec");
const resetBtn = document.querySelector("#reset");

const render = () => {
  valueEl.textContent = String(count);
};

incBtn.addEventListener("click", () => {
  count += 1;
  render();
});

decBtn.addEventListener("click", () => {
  count -= 1;
  render();
});

resetBtn.addEventListener("click", () => {
  count = 0;
  render();
});

render();
console.log("DOM counter ready.");
`,
      },
      {
        name: 'index.html',
        language: 'html',
        content: `<main class="card">
  <p class="label">PRESS COUNTER</p>
  <div id="value">0</div>
  <div class="row">
    <button id="dec">−1</button>
    <button id="reset">reset</button>
    <button id="inc">+1</button>
  </div>
</main>`,
      },
      {
        name: 'style.css',
        language: 'css',
        content: `body {
  margin: 0;
  min-height: 100vh;
  display: grid;
  place-items: center;
  background: #0a0a0a;
  color: #fff;
  font-family: monospace;
}
.card {
  border: 1px solid #262626;
  background: #141414;
  padding: 28px 36px;
  text-align: center;
}
.label {
  color: #8a8a8a;
  font-size: 11px;
  letter-spacing: 0.14em;
  margin: 0 0 8px;
}
#value {
  font-size: 48px;
  font-weight: 700;
  color: #d1bc8c;
  margin-bottom: 18px;
}
.row {
  display: flex;
  gap: 8px;
}
button {
  background: #0a0a0a;
  color: #e8dec5;
  border: 1px solid #303030;
  padding: 8px 16px;
  font-family: monospace;
  cursor: pointer;
}
button:hover {
  border-color: #d1bc8c;
  color: #d1bc8c;
}`,
      },
    ],
  },
  {
    id: 'ex-async-fetch',
    title: { fa: 'دریافت موازی داده با async/await', en: 'Parallel Async Fetch (Offline Mock)' },
    category: { fa: 'ناهم‌زمان', en: 'Async' },
    description: {
      fa: 'صدا زدن هم‌زمان دو تا اندپوینت آفلاین محلی با `Promise.all` و مدیریت خطا.',
      en: 'Fetch two offline mock endpoints concurrently with `Promise.all` and `try/catch`.',
    },
    files: [
      {
        name: 'main.js',
        language: 'js',
        content: `async function loadDashboard() {
  try {
    const [profileRes, notesRes] = await Promise.all([
      fetch("/api/profile"),
      fetch("/api/notes")
    ]);
    if (!profileRes.ok || !notesRes.ok) {
      throw new Error("Network response failed");
    }
    const profile = await profileRes.json();
    const notes = await notesRes.json();

    console.log(\`\${profile.name} (\${profile.city}) — streak: \${profile.streakDays}d\`);
    console.table(notes);
  } catch (err) {
    console.error("Failed to load:", err.message);
  }
}

await loadDashboard();
`,
      },
    ],
  },
  {
    id: 'ex-dom-theme-note',
    title: { fa: 'یادداشت زنده با پیش‌نمایش', en: 'Live Markdown-Style Note Pad' },
    category: { fa: 'DOM و رویدادها', en: 'DOM & Events' },
    description: {
      fa: 'شمردن لحظه‌ای کلمه‌ها و کاراکترها موقع تایپ کردن توی DOM.',
      en: 'Real-time word and character counter listening to the `input` event.',
    },
    openDomPreview: true,
    files: [
      {
        name: 'main.js',
        language: 'js',
        content: `const area = document.querySelector("#note");
const stats = document.querySelector("#stats");

const updateStats = () => {
  const text = area.value.trim();
  const words = text ? text.split(/\\s+/).length : 0;
  stats.textContent = \`\${words} words · \${area.value.length} chars\`;
};

area.addEventListener("input", updateStats);
updateStats();
`,
      },
      {
        name: 'index.html',
        language: 'html',
        content: `<div class="wrap">
  <textarea id="note" rows="6" placeholder="Start typing...">JavaScript runs everywhere in the browser.</textarea>
  <p id="stats">0 words</p>
</div>`,
      },
      {
        name: 'style.css',
        language: 'css',
        content: `body {
  margin: 0;
  padding: 24px;
  background: #0a0a0a;
  color: #fff;
  font-family: monospace;
}
.wrap {
  max-width: 480px;
  margin: 0 auto;
}
textarea {
  width: 100%;
  background: #141414;
  color: #e8dec5;
  border: 1px solid #262626;
  padding: 12px;
  font-family: monospace;
  font-size: 13px;
  box-sizing: border-box;
}
#stats {
  color: #d1bc8c;
  font-size: 12px;
  margin-top: 8px;
}`,
      },
    ],
  },
  {
    id: 'ex-grouping',
    title: { fa: 'گروه‌بندی با Map و reduce', en: 'Grouping Records Safely' },
    category: { fa: 'ES2023+', en: 'ES2023+' },
    description: {
      fa: 'دسته‌بندی لیست زبان‌آموزها بر اساس سطحشون، بدون دست زدن به آرایه اصلی.',
      en: 'Group records by level into clean buckets with `reduce` and nullish defaults.',
    },
    files: [
      {
        name: 'main.js',
        language: 'js',
        content: `const learners = [
  { name: "Sara", level: "beginner" },
  { name: "Amir", level: "intermediate" },
  { name: "Hana", level: "beginner" },
  { name: "Dara", level: "advanced" }
];

const grouped = learners.reduce((acc, person) => {
  acc[person.level] ??= [];
  acc[person.level].push(person.name);
  return acc;
}, {});

console.log(grouped);
`,
      },
    ],
  },
];
