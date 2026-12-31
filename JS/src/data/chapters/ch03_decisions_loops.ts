import type { Chapter, Lesson } from '../../types';

export const CH03_META: Chapter = {
  id: 'ch-3',
  number: '03',
  title: { fa: 'تصمیم و تکرار', en: 'Decisions & Repetition' },
  description: {
    fa: 'شرط‌های `if`، مقدارهای truthy/falsy، `switch`، حلقه‌های `for` و `while` و کنترل جریان با `break` و `continue`.',
    en: 'Branch with `if` and `switch`, understand truthy/falsy values, and repeat work with loops.',
  },
};

export const CH03_LESSONS: Lesson[] = [
  {
    id: 'l-4-3',
    chapterId: 'ch-3',
    order: 10,
    minutes: 6,
    title: { fa: 'شرط‌های `if`، `else if` و عملگر سه‌تایی', en: '`if`, `else if`, and ternary' },
    shortTitle: { fa: 'شرط‌ها (`if`)', en: 'Conditions' },
    objective: {
      fa: 'بر اساس شرط، مسیرهای مختلف کد رو اجرا کنی و برای انتخاب کوتاه از `?:` استفاده کنی.',
      en: 'Branch code with `if` / `else if` / `else` and pick short values with `?:`.',
    },
    explanation: [
      {
        fa: 'زندگی پر از دوراهیه: اگه بارون بیاد چتر برمی‌داری، اگه هوا سرد باشه کاپشن، وگرنه با همون تی‌شرت می‌زنی بیرون. توی برنامه هم وقتی نمی‌خوای همیشه همهٔ خط‌ها اجرا شن، باید مسیر کد رو با شرط عوض کنی.',
        en: 'Real life constantly branches: if it rains, grab an umbrella; if it is chilly, wear a jacket; otherwise head out as you are. Programs also need to pick different paths based on data.',
      },
      {
        fa: 'توی جاوااسکریپت این کار رو با **`if`**، **`else if`** و **`else`** می‌نویسی. شرط‌ها از بالا به پایین یکی‌یکی چک می‌شن و به‌محض این‌که یکی درست دراومد، همون اجرا می‌شه و بقیه رد می‌شن. مثلاً `if (temp >= 30) { ... } else if (temp >= 18) { ... }`.',
        en: 'In JavaScript you express this with **`if`**, **`else if`**, and **`else`**. Conditions are tested top to bottom, and the first match wins—the rest are skipped.',
      },
      {
        fa: 'ترتیب شرط‌ها خیلی مهمه! اگه اول بنویسی `score >= 60` و بعدش `score >= 90`، یه نمرهٔ `95` هم توی شرط اول گیر می‌کنه و دیگه هیچ‌وقت به `90` نمی‌رسه. همیشه از شرط محدودتر و بزرگ‌تر شروع کن.',
        en: 'Order matters: if you check `score >= 60` before `score >= 90`, a score of `95` stops at the first branch and never reaches `90`. Check stricter ranges first.',
      },
      {
        fa: 'وقتی فقط می‌خوای بین دوتا مقدار کوتاه یکی رو انتخاب کنی، **عملگر سه‌تایی (ternary)** با شکل `condition ? a : b` خیلی جمع‌وجوره. مثلاً `const access = age >= 18 ? "allowed" : "blocked";`. فقط حواست باشه سه‌تایی‌ها رو تو در تو ننویسی که ناخوانا شه.',
        en: 'When choosing between two short values, the **ternary operator** `condition ? a : b` stays crisp—for instance `const access = age >= 18 ? "allowed" : "blocked";`. Avoid nesting ternaries inside each other.',
      },
    ],
    keyTakeaways: [
      { fa: 'شرط‌ها از بالا به پایین چک می‌شن و فقط اولین شرطِ درست اجرا می‌شه.', en: 'Branches run top-to-bottom; the first matching condition wins.' },
      { fa: 'ترتیب شرط‌های بازه‌ای رو از دقیق‌تر به عمومی‌تر بچین.', en: 'Order range checks from narrowest/highest to widest.' },
      { fa: 'عملگر سه‌تایی `?:` فقط برای انتخاب کوتاه بین دو مقدار مناسبه.', en: 'Use ternary for simple two-way values; avoid nesting.' },
    ],
    syntax: `if (score >= 90) {\n  grade = "A";\n} else if (score >= 60) {\n  grade = "Pass";\n} else {\n  grade = "Retry";\n}`,
    miniExamples: [
      {
        title: { fa: 'نمره‌دهی با `if / else if`', en: 'Branching with `if / else if`' },
        code: `const temp = 28;\nlet advice = "";\nif (temp >= 30) advice = "Drink water";\nelse if (temp >= 18) advice = "Nice weather";\nelse advice = "Bring a jacket";\nconsole.log(advice);`,
        expectedOutput: 'Nice weather',
      },
      {
        title: { fa: 'عملگر سه‌تایی `?:`', en: 'Compact ternary' },
        code: `const age = 20;\nconst access = age >= 18 ? "allowed" : "blocked";\nconsole.log(access);`,
        expectedOutput: 'allowed',
      },
    ],
    gotchas: [
      {
        title: { fa: 'نوشتن `=` به‌جای `===` داخل شرط', en: 'Assignment `=` inside an `if`' },
        bad: `let ok = false;\nif (ok = true) console.log("always runs!");`,
        good: `let ok = false;\nif (ok === true) console.log("safe");`,
        why: { fa: 'تک مساوی `=` مقدار متغیر رو عوض می‌کنه و شرط همیشه درست درمیاد.', en: 'Single `=` mutates the variable instead of comparing it.' },
      },
      {
        title: { fa: 'ترتیب برعکس توی شرط‌های نمره', en: 'Reversed range order' },
        bad: `function grade(s) {\n  if (s >= 60) return "C";\n  if (s >= 90) return "A";\n}`,
        good: `function grade(s) {\n  if (s >= 90) return "A";\n  if (s >= 60) return "C";\n}`,
        why: { fa: 'با ترتیب برعکس، نمرهٔ `95` همون خط اول شرط `>= 60` رو رد می‌کنه و `"C"` برمی‌گردونه.', en: 'With the broader check first, `95` returns `"C"` before reaching `>= 90`.' },
      },
    ],
    walkthrough: [
      { line: 2, note: { fa: 'اول بالاترین بازه (`>= 90`) رو چک می‌کنیم.', en: 'Check the highest threshold first (`>= 90`).' } },
      { line: 3, note: { fa: 'اگه کمتر از ۹۰ بود ولی `>= 75`، خروجی `"B"` برمی‌گرده.', en: 'Otherwise return `"B"` for scores `>= 75`.' } },
      { line: 4, note: { fa: 'برای `>= 60` خروجی `"C"` برمی‌گرده.', en: 'Return `"C"` for scores `>= 60`.' } },
      { line: 5, note: { fa: 'اگه هیچ‌کدوم نشد، حالت پیش‌فرض `"F"` اجرا می‌شه.', en: 'Fall back to `"F"` for anything lower.' } },
    ],
    starterCode: `function labelScore(score) {\n  if (score >= 90) return "A";\n  // Return "B" for >= 75, "C" for >= 60, else "F"\n  return "F";\n}\nconsole.log(labelScore(82));`,
    solutionCode: `function labelScore(score) {\n  if (score >= 90) return "A";\n  if (score >= 75) return "B";\n  if (score >= 60) return "C";\n  return "F";\n}\nconsole.log(labelScore(82));`,
    breakItCode: `const x = 5;\nif (x > 10) {\n  console.log("big");\n} else if (x > 1) {\n  console.log("medium");\n}`,
    breakItPrompt: { fa: 'تغییر `x` به `15` رو امتحان کن تا ببینی کدوم شاخه اجرا می‌شه.', en: 'Change `x` to `15` to watch the first branch take over.' },
    testCode: `expect(labelScore(95)).toBe("A");\nexpect(labelScore(82)).toBe("B");\nexpect(labelScore(65)).toBe("C");\nexpect(labelScore(40)).toBe("F");`,
    hint: { fa: 'دو شرط `if (score >= 75) return "B";` و `if (score >= 60) return "C";` اضافه کن.', en: 'Add branches for `>= 75` and `>= 60`.' },
    quiz: {
      id: 'q-4-3-1',
      question: { fa: 'وقتی `if` و `else if` هر دو درست باشن، کدوم اجرا می‌شه؟', en: 'When both `if` and `else if` are true, which runs?' },
      options: [{ fa: 'هر دو اجرا می‌شن', en: 'Both run' }, { fa: 'فقط اولین شرطِ درست', en: 'Only the first true branch' }, { fa: 'فقط آخری', en: 'Only the last one' }],
      correctIndex: 1,
      explanation: { fa: 'به‌محض پیدا شدن اولین شاخهٔ درست، بقیهٔ زنجیره رد می‌شه.', en: 'JavaScript skips the remaining branches once a match runs.' },
    },
    quizzes: [
      {
        id: 'q-4-3-1',
        question: { fa: 'وقتی `if` و `else if` هر دو درست باشن، کدوم اجرا می‌شه؟', en: 'When both `if` and `else if` are true, which runs?' },
        options: [{ fa: 'هر دو اجرا می‌شن', en: 'Both run' }, { fa: 'فقط اولین شرطِ درست', en: 'Only the first true branch' }, { fa: 'فقط آخری', en: 'Only the last one' }],
        correctIndex: 1,
        explanation: { fa: 'به‌محض پیدا شدن اولین شاخهٔ درست، بقیهٔ زنجیره رد می‌شه.', en: 'JavaScript skips the remaining branches once a match runs.' },
      },
      {
        id: 'q-4-3-2',
        question: { fa: 'خروجی `10 > 5 ? "yes" : "no"` چیه؟', en: 'What is `10 > 5 ? "yes" : "no"`?' },
        options: [{ fa: '`"no"`', en: '`"no"`' }, { fa: '`true`', en: '`true`' }, { fa: '`"yes"`', en: '`"yes"`' }],
        correctIndex: 2,
        explanation: { fa: 'چون شرط درسته، مقدار بعد از `?` برمی‌گرده.', en: 'When the condition is true, the expression after `?` wins.' },
      },
    ],
    mdnPath: '/docs/Web/JavaScript/Reference/Statements/if...else',
  },
  {
    id: 'l-2-5',
    chapterId: 'ch-3',
    order: 11,
    minutes: 5,
    title: { fa: 'مقدارهای `truthy` و `falsy`', en: '`truthy` & `falsy` values' },
    shortTitle: { fa: 'truthy و falsy', en: 'Truthy & falsy' },
    objective: {
      fa: 'فقط ۶ دسته مقدار `falsy` رو حفظ کنی و فرق دقیق `??` و `||` رو بفهمی.',
      en: 'Remember the falsy values and know when to use `??` instead of `||`.',
    },
    explanation: [
      {
        fa: 'توی کد واقعی همیشه لازم نیست بنویسی `if (username !== "")`. جاوااسکریپت خودش هر مقداری رو که توی شرط `if` بذاری به‌صورت `true` یا `false` تفسیر می‌کنه. به مقدارهایی که رفتار `true` دارن می‌گن **`truthy`** و به اونایی که رفتار `false` دارن می‌گن **`falsy`**.',
        en: 'In real code you often write `if (username)` instead of `if (username !== "")`. JavaScript converts whatever sits inside a condition to a boolean: values treated as true are **`truthy`**, and values treated as false are **`falsy`**.',
      },
      {
        fa: 'خوبیِ ماجرا اینه که لیست `falsy`ها خیلی کوتاهه و فقط کافیه اینا رو حفظ کنی: `false`، `0` (و `-0` / `0n`)، رشتهٔ خالی `""`، `null`، `undefined` و `NaN`. هر چیز دیگه‌ای — حتی آرایهٔ خالی `[]`، آبجکت خالی `{}` و رشتهٔ `"0"` یا `"false"` — **`truthy`** هست!',
        en: 'Thankfully the **falsy** list is tiny: `false`, `0` (`-0` / `0n`), `""`, `null`, `undefined`, and `NaN`. Everything else—including empty `[]`, empty `{}`, `"0"`, and `"false"`—is **truthy**.',
      },
      {
        fa: 'یه جا که این موضوع حسابی باگ می‌سازه، تعیین مقدار پیش‌فرضه. مثلاً اگه کاربر تخفیف `0` درصد داشته باشه و بنویسی `discount || 15`، چون `0` جزو `falsy`هاست، `||` دورش می‌ریزه و جاش `15` می‌ذاره!',
        en: 'This matters most when setting defaults. Suppose a discount is intentionally `0`. Writing `discount || 15` treats `0` as falsy and silently replaces it with `15`!',
      },
      {
        fa: 'برای همین جاوااسکریپت عملگر **`??`** (nullish coalescing) رو اضافه کرد. **`??`** فقط وقتی که مقدار سمت چپ `null` یا `undefined` باشه سراغ پیش‌فرض می‌ره؛ پس `0 ?? 15` همون `0` می‌مونه و `"" ?? "Guest"` هم همون `""` می‌مونه.',
        en: 'That is why modern JS introduced **`??`** (nullish coalescing). It falls back *only* on `null` or `undefined`, so `0 ?? 15` stays `0` and `"" ?? "Guest"` stays `""`.',
      },
    ],
    keyTakeaways: [
      { fa: 'آرایهٔ خالی `[]` و رشتهٔ `"0"` توی شرط `true` هستن.', en: 'Empty `[]` and string `"0"` are truthy.' },
      { fa: 'وقتی `0` یا `""` مقدار معتبریه، از `??` استفاده کن نه `||`.', en: 'Use `??` instead of `||` whenever `0` or `""` are valid values.' },
    ],
    syntax: `const count = input ?? 10;\nconst hasItems = items.length > 0;`,
    miniExamples: [
      {
        title: { fa: 'آزمایش چند مقدار با `Boolean()`', en: 'Testing with `Boolean()`' },
        code: `console.log(Boolean(""), Boolean("0"), Boolean([]), Boolean(0));`,
        expectedOutput: 'false true true false',
      },
      {
        title: { fa: 'فرق `||` و `??` روی عدد صفر', en: '`||` vs `??` with zero' },
        code: `const discount = 0;\nconsole.log(discount || 15, discount ?? 15);`,
        expectedOutput: '15 0',
      },
    ],
    gotchas: [
      {
        title: { fa: 'گذاشتن `if (items)` به‌جای بررسی طول آرایه', en: 'Checking `if (items)` instead of `.length`' },
        bad: `const items = [];\nif (items) console.log("has items");`,
        good: `const items = [];\nif (items.length > 0) console.log("has items");`,
        why: { fa: 'آرایهٔ خالی `[]` درسته (truthy)، پس اون شرط همیشه اجرا می‌شه.', en: 'An empty array is truthy; check `.length > 0` instead.' },
      },
      {
        title: { fa: 'استفاده از `||` برای مقدار پیش‌فرض عددی', en: 'Using `||` for a numeric default' },
        bad: `const volume = 0;\nconsole.log(volume || 50); // 50!`,
        good: `const volume = 0;\nconsole.log(volume ?? 50); // 0`,
        why: { fa: 'صدای صفر یعنی بی‌صدا و مقدار معتبریه، ولی `||` اون رو با `50` عوض می‌کنه.', en: '`0` is a valid muted volume, yet `||` overrides it with `50`.' },
      },
    ],
    walkthrough: [
      { line: 1, note: { fa: 'تعداد تلاش مجدد عمداً روی `0` تنظیم شده.', en: 'Retries is intentionally set to `0`.' } },
      { line: 2, note: { fa: 'عملگر `??` فقط روی `null`/`undefined` جایگزین می‌ذاره، پس `0` حفظ می‌شه.', en: '`??` only falls back for `null`/`undefined`, so `0` is preserved.' } },
    ],
    starterCode: `const retries = 0;\n// Keep 0 if retries is defined (fix operator)\nconst finalRetries = retries || 3;`,
    solutionCode: `const retries = 0;\nconst finalRetries = retries ?? 3;`,
    breakItCode: `console.log(Boolean("false"));`,
    breakItPrompt: { fa: 'ببین چرا `"false"` (داخل نقل‌قول) خروجی `true` می‌ده.', en: 'See why the non-empty string `"false"` evaluates to `true`.' },
    testCode: `expect(finalRetries).toBe(0);`,
    hint: { fa: 'عملگر `||` رو عوض کن به `??`.', en: 'Replace `||` with `??`.' },
    quiz: {
      id: 'q-2-5-1',
      question: { fa: 'کدوم یکی از اینا توی جاوااسکریپت `truthy` هست؟', en: 'Which of these is `truthy` in JavaScript?' },
      options: [{ fa: '`""` (رشتهٔ خالی)', en: '`""` (empty string)' }, { fa: '`NaN`', en: '`NaN`' }, { fa: '`[]` (آرایهٔ خالی)', en: '`[]` (empty array)' }],
      correctIndex: 2,
      explanation: { fa: 'همهٔ آبجکت‌ها و آرایه‌ها حتی وقتی خالین، `truthy` هستن.', en: 'All objects and arrays are truthy, even when empty.' },
    },
    quizzes: [
      {
        id: 'q-2-5-1',
        question: { fa: 'کدوم یکی از اینا توی جاوااسکریپت `truthy` هست؟', en: 'Which of these is `truthy` in JavaScript?' },
        options: [{ fa: '`""` (رشتهٔ خالی)', en: '`""` (empty string)' }, { fa: '`NaN`', en: '`NaN`' }, { fa: '`[]` (آرایهٔ خالی)', en: '`[]` (empty array)' }],
        correctIndex: 2,
        explanation: { fa: 'همهٔ آبجکت‌ها و آرایه‌ها حتی وقتی خالین، `truthy` هستن.', en: 'All objects and arrays are truthy, even when empty.' },
      },
      {
        id: 'q-2-5-2',
        question: { fa: 'خروجی `0 ?? 10` چنده؟', en: 'What is `0 ?? 10`?' },
        options: [{ fa: '`0`', en: '`0`' }, { fa: '`10`', en: '`10`' }, { fa: '`undefined`', en: '`undefined`' }],
        correctIndex: 0,
        explanation: { fa: '`??` فقط روی `null` و `undefined` سراغ مقدار پیش‌فرض می‌ره.', en: '`??` only falls back for `null` or `undefined`.' },
      },
    ],
    mdnPath: '/docs/Glossary/Truthy',
  },
  {
    id: 'l-4-1',
    chapterId: 'ch-3',
    order: 12,
    minutes: 5,
    title: { fa: 'دستور `switch`', en: 'The `switch` statement' },
    shortTitle: { fa: 'دستور `switch`', en: '`switch`' },
    objective: {
      fa: 'وقتی یه مقدار رو با چند گزینهٔ مشخص مقایسه می‌کنی، از `switch` تمیز و بدون جا انداختن `break` استفاده کنی.',
      en: 'Match a value against discrete cases using `switch` with `break` or `return`.',
    },
    explanation: [
      {
        fa: 'تصور کن یه چراغ راهنمایی داری و بر اساس رنگش می‌خوای بگی «وایسا»، «آروم شو» یا «برو». اگه همین چند تا حالت دقیق رو بخوای با ۵ تا `else if` پشت سر هم بنویسی، هی اسم متغیر `color` تکرار می‌شه و کد شلوغ به‌نظر میاد.',
        en: 'Picture a traffic light deciding between Stop, Slow, and Go based on its color. Writing five stacked `else if (color === ...)` checks repeats the variable name over and over.',
      },
      {
        fa: 'توی این موقعیت‌ها **`switch`** یه جدول مرتب از حالت‌ها می‌سازه. جاوااسکریپت مقدار داخل پرانتز رو با **`===`** (برابری سخت‌گیرانه) با تک‌تک `case`ها مقایسه می‌کنه. یعنی `switch (1)` با `case "1":` جفت نمی‌شه.',
        en: 'A **`switch`** statement lays out exact choices cleanly like a lookup table. JavaScript matches the expression against each `case` using strict **`===`**, so `1` will not match `"1"`.',
      },
      {
        fa: 'نکتهٔ مهم: اگه آخر یه `case` کلمهٔ **`break`** (یا داخل تابع **`return`**) رو نذاری، اجرا سر می‌خوره و وارد `case` بعدی هم می‌شه! به این رفتار می‌گن **fall-through**. گاهی هم عمداً دوتا `case` خالی پشت هم می‌ذاریم که یه جواب مشترک داشته باشن (مثل `"Thu"` و `"Fri"`).',
        en: 'Always end a `case` with **`break`** (or **`return`** inside a function). Otherwise execution slides straight into the next `case` (**fall-through**). Intentional grouping works well when two labels share the same result, like `"Thu"` and `"Fri"`.',
      },
      {
        fa: 'شاخهٔ **`default`** هم نقش `else` رو داره: هر وقت هیچ کدوم از `case`ها با مقدار نخوند، اون اجرا می‌شه تا حالت ناشناخته بی‌جواب نمونه.',
        en: 'The **`default`** branch acts like a final `else`: it catches any value that matched none of the listed cases.',
      },
    ],
    keyTakeaways: [
      { fa: '`switch` مقایسه‌ها رو با برابری سخت‌گیرانه (`===`) انجام می‌ده.', en: '`switch` compares cases using strict `===`.' },
      { fa: 'آخر هر `case` حتماً `break` یا `return` بذار مگه عمداً بخوای دوتا `case` مشترک باشن.', en: 'End each `case` with `break` or `return` unless intentionally grouping cases.' },
      { fa: '`default` برای پوشش دادن مقدارهای پیش‌بینی‌نشده هست.', en: 'Use `default` for unmatched values.' },
    ],
    syntax: `switch (key) {\n  case "a":\n    return 1;\n  default:\n    return 0;\n}`,
    miniExamples: [
      {
        title: { fa: 'انتخاب پیام بر اساس نقش', en: 'Switching on a role' },
        code: `function roleLabel(role) {\n  switch (role) {\n    case "admin": return "Full access";\n    case "editor": return "Can edit";\n    default: return "Read only";\n  }\n}\nconsole.log(roleLabel("editor"));`,
        expectedOutput: 'Can edit',
      },
      {
        title: { fa: 'گروه‌بندی دوتا `case` کنار هم', en: 'Grouping cases intentionally' },
        code: `const day = "Fri";\nlet kind = "";\nswitch (day) {\n  case "Thu":\n  case "Fri":\n    kind = "Weekend";\n    break;\n  default:\n    kind = "Workday";\n}\nconsole.log(kind);`,
        expectedOutput: 'Weekend',
      },
    ],
    gotchas: [
      {
        title: { fa: 'جا انداختن `break`', en: 'Missing `break` fall-through' },
        bad: `let out = "";\nswitch (1) {\n  case 1: out = "one";\n  case 2: out = "two";\n}`,
        good: `let out = "";\nswitch (1) {\n  case 1: out = "one"; break;\n  case 2: out = "two"; break;\n}`,
        why: { fa: 'بدون `break`، بعد از `"one"` مستقیم می‌ره سراغ `"two"` و مقدار قبلی رو پاک می‌کنه.', en: 'Without `break`, `case 2` overwrites `out` immediately.' },
      },
      {
        title: { fa: 'انتظار تطابق عدد با رشته توی `case`', en: 'Expecting loose type matching' },
        bad: `let label = "";\nswitch (1) {\n  case "1": label = "hit"; break;\n  default: label = "miss";\n}`,
        good: `let label = "";\nswitch (1) {\n  case 1: label = "hit"; break;\n  default: label = "miss";\n}`,
        why: { fa: '`switch` از `===` استفاده می‌کنه، پس عدد `1` با رشتهٔ `"1"` برابر نیست.', en: '`switch` checks with `===`, so `1` never matches `"1"`.' },
      },
    ],
    walkthrough: [
      { line: 2, note: { fa: 'مقدار `color` رو با `===` با حالت‌های پایین چک می‌کنیم.', en: 'Match `color` using strict equality.' } },
      { line: 3, note: { fa: 'چون `return` داریم همون‌جا از تابع خارج می‌شه و نیاز به `break` نیست.', en: '`return` exits immediately, so no `break` is needed.' } },
      { line: 4, note: { fa: 'حالت زرد مقدار `"Slow"` برمی‌گردونه.', en: 'Yellow returns `"Slow"`.' } },
      { line: 5, note: { fa: 'حالت سبز مقدار `"Go"` برمی‌گردونه.', en: 'Green returns `"Go"`.' } },
      { line: 6, note: { fa: 'اگه رنگ دیگه‌ای اومد، `default` جواب `"Unknown"` می‌ده.', en: 'Any other color hits `default` and returns `"Unknown"`.' } },
    ],
    starterCode: `function lightAction(color) {\n  switch (color) {\n    case "red": return "Stop";\n    // Add yellow -> "Slow" and green -> "Go"\n    default: return "Unknown";\n  }\n}\nconsole.log(lightAction("green"));`,
    solutionCode: `function lightAction(color) {\n  switch (color) {\n    case "red": return "Stop";\n    case "yellow": return "Slow";\n    case "green": return "Go";\n    default: return "Unknown";\n  }\n}\nconsole.log(lightAction("green"));`,
    breakItCode: `let msg = "";\nswitch ("a") {\n  case "a": msg = "A";\n  case "b": msg = "B";\n}\nconsole.log(msg);`,
    breakItPrompt: { fa: 'ببین چرا به‌جای `"A"` چاپ می‌شه `"B"`، بعد `break;` بذار.', en: 'Notice it prints `"B"` instead of `"A"`. Add `break;` to stop fall-through.' },
    testCode: `expect(lightAction("red")).toBe("Stop");\nexpect(lightAction("yellow")).toBe("Slow");\nexpect(lightAction("green")).toBe("Go");\nexpect(lightAction("blue")).toBe("Unknown");`,
    hint: { fa: 'دوتا `case "yellow"` و `case "green"` با `return` مناسب اضافه کن.', en: 'Add `case "yellow"` and `case "green"`.' },
    quiz: {
      id: 'q-4-1-1',
      question: { fa: '`switch` مقدارها رو با چی مقایسه می‌کنه؟', en: 'Which equality check does `switch` use?' },
      options: [{ fa: '`==`', en: '`==`' }, { fa: '`===` (برابری دقیق)', en: '`===` (strict equality)' }, { fa: '`>=`', en: '`>=`' }],
      correctIndex: 1,
      explanation: { fa: 'اگه `switch (1)` بزنی، با `case "1":` جفت نمی‌شه.', en: 'Case values must match both value and type.' },
    },
    quizzes: [
      {
        id: 'q-4-1-1',
        question: { fa: '`switch` مقدارها رو با چی مقایسه می‌کنه؟', en: 'Which equality check does `switch` use?' },
        options: [{ fa: '`==`', en: '`==`' }, { fa: '`===` (برابری دقیق)', en: '`===` (strict equality)' }, { fa: '`>=`', en: '`>=`' }],
        correctIndex: 1,
        explanation: { fa: 'اگه `switch (1)` بزنی، با `case "1":` جفت نمی‌شه.', en: 'Case values must match both value and type.' },
      },
      {
        id: 'q-4-1-2',
        question: { fa: 'اگه `break` رو فراموش کنی چی می‌شه؟', en: 'What happens if you omit `break`?' },
        options: [{ fa: 'خطای نحوی می‌ده', en: 'A syntax error is thrown' }, { fa: 'حلقه بی‌نهایت می‌شه', en: 'It loops forever' }, { fa: 'ادامه می‌ده و وارد `case` بعدی می‌شه', en: 'Execution falls through to the next `case`' }],
        correctIndex: 2,
        explanation: { fa: 'بدون `break` یا `return`، اجرا سر می‌خوره داخل حالت بعدی (fall-through).', en: 'Without `break` or `return`, execution falls through.' },
      },
    ],
    mdnPath: '/docs/Web/JavaScript/Reference/Statements/switch',
  },
  {
    id: 'l-4-4',
    chapterId: 'ch-3',
    order: 13,
    minutes: 6,
    title: { fa: 'حلقهٔ `for`', en: 'The `for` loop' },
    shortTitle: { fa: 'حلقهٔ `for`', en: '`for` loops' },
    objective: {
      fa: 'یه کار رو تعداد مشخصی بار تکرار کنی و از شمارندهٔ حلقه برای جمع‌بندی استفاده کنی.',
      en: 'Repeat a block a known number of times using a `for` loop counter.',
    },
    explanation: [
      {
        fa: 'فرض کن می‌خوای پیام تبریک رو برای ۱۰ تا دانش‌آموز یا جمع عددهای زوج ۱ تا ۱۰۰ رو حساب کنی. کپی‌پیست کردن یه خط کد ده بار یا صد بار هم خسته‌کننده‌ست هم پر از خطا؛ دقیقاً همین‌جا **حلقه (loop)** به کارت میاد.',
        en: 'Suppose you need to send a greeting to ten students or add up even numbers up to 100. Copy-pasting the same line ten or a hundred times is tedious and error-prone—that is what **loops** solve.',
      },
      {
        fa: 'وقتی از قبل می‌دونی دقیقاً چند بار قراره بچرخی، حلقهٔ **`for`** بهترین انتخابه چون هر سه تنظیم حلقه رو توی یه خط جمع می‌کنه: `for (let i = 0; i < 5; i++)`.',
        en: 'Whenever you know how many steps to run, a **`for`** loop keeps all three controls together on one line: `for (let i = 0; i < 5; i++)`.',
      },
      {
        fa: 'اون سه قسمت اینان: اول **شروع** (`let i = 0`) که فقط یه بار اول کار اجرا می‌شه؛ دوم **شرط ادامه** (`i < 5`) که قبل هر دور چک می‌شه؛ سوم **گام** (`i++`) که بعد هر دور اجرا می‌شه تا شمارنده حرکت کنه.',
        en: 'Those three parts are: **start** (`let i = 0`, runs once), **condition** (`i < 5`, checked before each turn), and **step** (`i++`, runs after each turn).',
      },
      {
        fa: 'روی آرایه‌ها چون شمارش خونه (ایندکس) از `0` شروع می‌شه، آخرین خونهٔ معتبر `arr.length - 1` هست. پس همیشه شرط رو `i < arr.length` بنویس، نه `<=`، تا دور آخر مقدار `undefined` نگیری.',
        en: 'Because array indices start at `0`, the last valid slot is `arr.length - 1`. Always loop while `i < arr.length` rather than `<=` to avoid reading `undefined` on an extra turn.',
      },
    ],
    keyTakeaways: [
      { fa: 'حلقهٔ `for` سه بخش داره: شروع، شرط ادامه، گام تغییر شمارنده.', en: 'A `for` header holds start, condition, and step.' },
      { fa: 'برای پیمایش آرایه از `i = 0` تا `i < arr.length` برو تا از آخر آرایه بیرون نزنی.', en: 'Loop from `0` while `i < arr.length` to avoid off-by-one bugs.' },
      { fa: 'با گام‌هایی مثل `i += 2` یا `i--` می‌تونی دوتا‌دوتا یا برعکس بشماری.', en: 'Use steps like `i += 2` or `i--` to skip values or count down.' },
    ],
    syntax: `for (let i = 0; i < count; i++) {\n  // repeated work\n}`,
    miniExamples: [
      {
        title: { fa: 'جمع کردن عددهای ۱ تا ۵', en: 'Summing 1 through 5' },
        code: `let sum = 0;\nfor (let i = 1; i <= 5; i++) {\n  sum += i;\n}\nconsole.log(sum);`,
        expectedOutput: '15',
      },
      {
        title: { fa: 'شمارش معکوس', en: 'Counting down' },
        code: `const steps = [];\nfor (let i = 3; i >= 1; i--) {\n  steps.push(i);\n}\nconsole.log(steps);`,
        expectedOutput: '[ 3, 2, 1 ]',
      },
    ],
    gotchas: [
      {
        title: { fa: 'خطای یکی اضافه (`<= arr.length`)', en: 'Off-by-one `<= arr.length`' },
        bad: `const a = [10, 20];\nfor (let i = 0; i <= a.length; i++) console.log(a[i]);`,
        good: `const a = [10, 20];\nfor (let i = 0; i < a.length; i++) console.log(a[i]);`,
        why: { fa: 'آخرین ایندکس `a.length - 1` هست؛ خوندن `a[a.length]` برمی‌گردونه `undefined`.', en: 'The last valid index is `length - 1`; `a[a.length]` is `undefined`.' },
      },
      {
        title: { fa: 'نوشتن سمی‌کالن اشتباهی بلافاصله بعد از پرانتز `for`', en: 'Stray semicolon right after `for (...)`' },
        bad: `for (let i = 0; i < 3; i++);\nconsole.log("runs once!");`,
        good: `for (let i = 0; i < 3; i++) {\n  console.log("runs 3 times");\n}`,
        why: { fa: 'سمی‌کالن بعد از پرانتز بدنهٔ حلقه رو خالی می‌کنه و خط بعدی فقط یه بار اجرا می‌شه.', en: 'A trailing semicolon ends the loop with an empty body so the next line runs only once.' },
      },
    ],
    walkthrough: [
      { line: 1, note: { fa: 'مجموع رو از صفر شروع می‌کنیم.', en: 'Start the running total at `0`.' } },
      { line: 2, note: { fa: 'شمارنده `i` از `2` تا `10` با گام دوتایی (`i += 2`) جلو می‌ره.', en: 'Step `i` from `2` through `10` in increments of `2`.' } },
      { line: 3, note: { fa: 'هر عدد زوج توی `total` جمع می‌شه تا بشه `30`.', en: 'Accumulate each even number to reach `30`.' } },
      { line: 5, note: { fa: 'خروجی نهایی چاپ می‌شه.', en: 'Print the final total.' } },
    ],
    starterCode: `let total = 0;\n// Sum all even numbers from 2 to 10 (2+4+6+8+10 = 30)\nconsole.log(total);`,
    solutionCode: `let total = 0;\nfor (let i = 2; i <= 10; i += 2) {\n  total += i;\n}\nconsole.log(total);`,
    breakItCode: `const nums = [1, 2, 3];\nfor (let i = 0; i <= nums.length; i++) {\n  console.log(nums[i]);\n}`,
    breakItPrompt: { fa: 'آخرین خروجی `undefined` می‌شه چون `<=` نوشتیم. تبدیلش کن به `<`.', en: 'Watch the extra `undefined` at the end, then replace `<=` with `<`.' },
    testCode: `expect(total).toBe(30);`,
    hint: { fa: 'حلقه رو از `i = 2` با گام `i += 2` تا `i <= 10` بنویس.', en: 'Loop from `2` to `10` stepping by `2`.' },
    quiz: {
      id: 'q-4-4-1',
      question: { fa: 'برای پیمایش آرایه‌ای با طول ۵، آخرین ایندکس معتبر چنده؟', en: 'For an array of length 5, what is the last valid index?' },
      options: [{ fa: '`5`', en: '`5`' }, { fa: '`6`', en: '`6`' }, { fa: '`4`', en: '`4`' }],
      correctIndex: 2,
      explanation: { fa: 'شمارش ایندکس آرایه از `0` شروع می‌شه: `0, 1, 2, 3, 4`.', en: 'Arrays are zero-indexed, so valid indices are `0..4`.' },
    },
    quizzes: [
      {
        id: 'q-4-4-1',
        question: { fa: 'برای پیمایش آرایه‌ای با طول ۵، آخرین ایندکس معتبر چنده؟', en: 'For an array of length 5, what is the last valid index?' },
        options: [{ fa: '`5`', en: '`5`' }, { fa: '`6`', en: '`6`' }, { fa: '`4`', en: '`4`' }],
        correctIndex: 2,
        explanation: { fa: 'شمارش ایندکس آرایه از `0` شروع می‌شه: `0, 1, 2, 3, 4`.', en: 'Arrays are zero-indexed, so valid indices are `0..4`.' },
      },
      {
        id: 'q-4-4-2',
        question: { fa: 'حلقهٔ `for (let i = 0; i < 3; i++)` چند بار اجرا می‌شه؟', en: 'How many times does `for (let i = 0; i < 3; i++)` run?' },
        options: [{ fa: '۴ بار', en: '4 times' }, { fa: '۳ بار', en: '3 times' }, { fa: '۲ بار', en: '2 times' }],
        correctIndex: 1,
        explanation: { fa: 'برای `i = 0, 1, 2` اجرا می‌شه و روی `3` متوقف می‌شه.', en: 'It runs for `0`, `1`, and `2`.' },
      },
    ],
    mdnPath: '/docs/Web/JavaScript/Reference/Statements/for',
  },
  {
    id: 'l-4-5',
    chapterId: 'ch-3',
    order: 14,
    minutes: 5,
    title: { fa: 'حلقه‌های `while` و `do...while`', en: '`while` & `do...while` loops' },
    shortTitle: { fa: '`while`', en: '`while`' },
    objective: {
      fa: 'وقتی تعداد دورها از قبل مشخص نیست، با `while` و `do...while` شرطی تکرار کنی.',
      en: 'Repeat until a condition becomes false using `while` and `do...while`.',
    },
    explanation: [
      {
        fa: 'بعضی کارها رو نمی‌دونی دقیقاً چند دور طول می‌کشن؛ مثل هم زدن چای «تا وقتی شکر حل شه» یا دو برابر کردن یه عدد «تا وقتی از ۱۰۰ رد شه». توی این حالت‌ها حلقهٔ **`while`** از `for` طبیعی‌تره.',
        en: 'Some jobs have an unknown step count—stirring tea *until* the sugar dissolves, or doubling a number *until* it passes 100. For those, **`while`** reads more naturally than `for`.',
      },
      {
        fa: 'حلقهٔ `while (condition)` اول شرط رو چک می‌کنه: اگه همون اول `false` باشه، بدنه حتی یه بار هم اجرا نمی‌شه. اگه `true` باشه، بدنه اجرا می‌شه و دوباره برمی‌گرده شرط رو چک می‌کنه.',
        en: '`while (condition)` tests the condition first: if it starts `false`, the body never runs at all. Otherwise it runs and re-checks the condition after every pass.',
      },
      {
        fa: 'مهم‌ترین قانون توی `while` اینه که حتماً داخل بدنه متغیر شرط رو تغییر بدی (مثلاً `n *= 2` یا `i++`). اگه فراموشش کنی، شرط تا ابد `true` می‌مونه و برنامه توی **حلقهٔ بی‌نهایت** گیر می‌کنه.',
        en: 'The golden rule of `while`: always update the variable tested by the condition inside the body (`n *= 2`, `i++`). Forget it and you trap yourself in an **infinite loop**.',
      },
      {
        fa: 'نسخهٔ **`do...while`** برعکس عمل می‌کنه: اول یه بار بدنه رو اجرا می‌کنه و **بعدش** شرط رو می‌سنجه. پس حتی اگه شرط از همون اول غلط باشه، بدنه حداقل یه بار اجرا می‌شه — مثل نمایش منو حداقل یه بار قبل از پرسیدن «ادامه می‌دی؟».',
        en: '**`do...while`** flips the check to the bottom: it runs the body once first and checks the condition afterward, guaranteeing at least one execution—useful for menus or retry prompts.',
      },
    ],
    keyTakeaways: [
      { fa: 'وقتی تعداد تکرار معلوم نیست، `while` از `for` گویاتر و ساده‌تره.', en: 'Reach for `while` when iteration count is unknown upfront.' },
      { fa: 'داخل `while` حتماً متغیر شرط رو تغییر بده تا حلقه بی‌نهایت نشه.', en: 'Update state inside the loop so the condition eventually becomes false.' },
      { fa: '`do...while` همیشه حداقل یه بار اجرا می‌شه.', en: '`do...while` guarantees at least one run.' },
    ],
    syntax: `while (condition) {\n  // update something!\n}`,
    miniExamples: [
      {
        title: { fa: 'دو برابر کردن تا رسیدن به ۱۰۰', en: 'Doubling until >= 100' },
        code: `let n = 1;\nwhile (n < 100) n *= 2;\nconsole.log(n);`,
        expectedOutput: '128',
      },
      {
        title: { fa: 'اجرای حداقل یک‌باره با `do...while`', en: 'Guaranteed single run' },
        code: `let tries = 0;\ndo {\n  tries += 1;\n} while (tries < 0);\nconsole.log(tries);`,
        expectedOutput: '1',
      },
    ],
    gotchas: [
      {
        title: { fa: 'فراموش کردن تغییر متغیر شرط', en: 'Forgetting to update the loop variable' },
        bad: `let i = 0;\nwhile (i < 3) { console.log(i); } // hangs!`,
        good: `let i = 0;\nwhile (i < 3) { console.log(i); i++; }`,
        why: { fa: 'اگه `i` زیاد نشه، شرط همیشه `true` می‌مونه و حلقه قفل می‌کنه.', en: 'Without incrementing `i`, the condition stays true forever.' },
      },
      {
        title: { fa: 'فراموش کردن سمی‌کالن یا شرط اشتباه توی `do...while`', en: 'Assuming `do...while` skips on false' },
        bad: `let x = 10;\ndo { x += 1; } while (x < 5); // x becomes 11, not 10!`,
        good: `let x = 10;\nwhile (x < 5) { x += 1; } // x stays 10`,
        why: { fa: 'توی `do...while` شرط آخر دور چک می‌شه، پس وقتی نمی‌خوای اصلاً اجرا شه باید `while` معمولی بزنی.', en: 'Use plain `while` if zero runs should happen when the condition starts false.' },
      },
    ],
    walkthrough: [
      { line: 1, note: { fa: 'شروع مقدار `value` از `3`.', en: 'Start `value` at `3`.' } },
      { line: 2, note: { fa: 'تا وقتی `value < 50` هست، حلقه ادامه پیدا می‌کنه.', en: 'Keep looping while `value` is below `50`.' } },
      { line: 3, note: { fa: 'توی هر دور سه‌برابر می‌شه (`9`، `27`، `81`).', en: 'Triple `value` each turn (`9`, `27`, `81`).' } },
      { line: 5, note: { fa: 'اولین مقداری که از ۵۰ رد می‌شه یعنی `81` چاپ می‌شه.', en: 'Log `81`, the first value `>= 50`.' } },
    ],
    starterCode: `let value = 3;\n// Triple value while it is less than 50\nconsole.log(value);`,
    solutionCode: `let value = 3;\nwhile (value < 50) {\n  value *= 3;\n}\nconsole.log(value);`,
    breakItCode: `let count = 0;\nwhile (count < 3) {\n  console.log("step", count);\n  count++;\n}`,
    breakItPrompt: { fa: 'تست کن اگه `count++` رو پاک کنی چه اتفاقی برای تایم‌اوت می‌افته و ببین لاگ‌های قبلی حفظ می‌شن.', en: 'Remove `count++` to test the timeout safety net—streamed logs stay visible.' },
    testCode: `expect(value).toBe(81);`,
    hint: { fa: 'توی `while (value < 50)` بنویس `value *= 3;`.', en: 'Loop with `while (value < 50) value *= 3;`.' },
    quiz: {
      id: 'q-4-5-1',
      question: { fa: 'فرق اصلی `do...while` با `while` چیه؟', en: 'What makes `do...while` different from `while`?' },
      options: [{ fa: 'سرعت اجرای بیشتری داره', en: 'It is faster' }, { fa: '`do...while` حداقل یه بار اجرا می‌شه', en: '`do...while` runs at least once' }, { fa: 'فقط روی آرایه کار می‌کنه', en: 'It only works on arrays' }],
      correctIndex: 1,
      explanation: { fa: 'چون شرط در انتهای دور چک می‌شه، دور اول همیشه اجرا می‌شه.', en: 'The condition is evaluated after the body runs.' },
    },
    quizzes: [
      {
        id: 'q-4-5-1',
        question: { fa: 'فرق اصلی `do...while` با `while` چیه؟', en: 'What makes `do...while` different from `while`?' },
        options: [{ fa: 'سرعت اجرای بیشتری داره', en: 'It is faster' }, { fa: '`do...while` حداقل یه بار اجرا می‌شه', en: '`do...while` runs at least once' }, { fa: 'فقط روی آرایه کار می‌کنه', en: 'It only works on arrays' }],
        correctIndex: 1,
        explanation: { fa: 'چون شرط در انتهای دور چک می‌شه، دور اول همیشه اجرا می‌شه.', en: 'The condition is evaluated after the body runs.' },
      },
      {
        id: 'q-4-5-2',
        question: { fa: 'توی کد `let i = 5; while (i < 5) { i++; }` مقدار `i` چیه؟', en: 'After `let i = 5; while (i < 5) { i++; }`, what is `i`?' },
        options: [{ fa: '`5`', en: '`5`' }, { fa: '`6`', en: '`6`' }, { fa: '`0`', en: '`0`' }],
        correctIndex: 0,
        explanation: { fa: 'شرط همون اول `false` هست، پس بدنه اصلاً اجرا نمی‌شه.', en: 'The condition starts false, so the body never executes.' },
      },
    ],
    mdnPath: '/docs/Web/JavaScript/Reference/Statements/while',
  },
  {
    id: 'l-6-12fi',
    chapterId: 'ch-3',
    order: 15,
    minutes: 5,
    title: { fa: 'حلقه‌های `for...of` و `for...in`', en: '`for...of` & `for...in`' },
    shortTitle: { fa: '`for...of` و `in`', en: '`for...of` / `in`' },
    objective: {
      fa: 'مقدارهای آرایه/رشته رو با `for...of` و کلیدهای آبجکت رو با `for...in` بپیمایی.',
      en: 'Iterate values with `for...of` and object property keys with `for...in`.',
    },
    explanation: [
      {
        fa: 'وقتی می‌خوای روی همهٔ آیتم‌های یه سبد خرید رد شی و قیمتشون رو جمع بزنی، واقعاً به متغیر `i` و `prices[i]` نیازی نداری. این شلوغی اضافه فقط جای اشتباه باز می‌کنه.',
        en: 'When walking a shopping basket just to sum its prices, managing `i` and indexing `prices[i]` is pure noise and invites typos.',
      },
      {
        fa: 'حلقهٔ **`for...of`** دقیقاً برای همین ساخته شده: روی **مقدارهای** هر چیز قابل پیمایش (**iterable**) مثل آرایه، رشته، `Set` و `Map` می‌چرخه. مثلاً `for (const p of prices) total += p;` مستقیم خودِ قیمت رو توی `p` می‌ذاره.',
        en: '**`for...of`** walks the **values** of any **iterable**—arrays, strings, `Set`, and `Map`. Writing `for (const p of prices) total += p;` hands you each price directly.',
      },
      {
        fa: 'اما یه آبجکت ساده مثل `{ name: "Ali", age: 24 }` قابل پیمایش با `for...of` نیست. برای چرخیدن روی **کلیدها** (اسم ویژگی‌ها) باید از **`for...in`** یا `Object.keys(user)` استفاده کنی.',
        en: 'Plain objects like `{ name: "Ali", age: 24 }` are not directly iterable with `for...of`. To visit their **property keys**, use **`for...in`** or `Object.keys(user)`.',
      },
      {
        fa: 'یه قاعدهٔ سرانگشتی ساده حفظ کن: **مقدارهای** آرایه و رشته ← `for...of`؛ **کلیدهای** آبجکت ساده ← `for...in`. هیچ‌وقت `for...in` رو روی آرایه نزن چون به‌جای مقدار، ایندکس رو به‌صورت رشته (`"0"`, `"1"`) تحویلت می‌ده!',
        en: 'Memorize one rule: array/string **values** → `for...of`; plain object **keys** → `for...in`. Avoid `for...in` on arrays because it yields string indices (`"0"`, `"1"`) instead of elements.',
      },
    ],
    keyTakeaways: [
      { fa: 'آرایه، رشته، `Set` و `Map` ← `for...of` (مقدار می‌ده).', en: 'Arrays, strings, `Set`, `Map` → `for...of` (yields values).' },
      { fa: 'آبجکت ساده ← `for...in` یا `Object.keys()` (کلید می‌ده).', en: 'Plain objects → `for...in` or `Object.keys()` (yields keys).' },
      { fa: 'روی آرایه از `for...in` استفاده نکن.', en: 'Do not use `for...in` on arrays.' },
    ],
    syntax: `for (const item of list) { ... }\nfor (const key in obj) { ... }`,
    miniExamples: [
      {
        title: { fa: 'جمع کردن عددهای آرایه با `for...of`', en: 'Summing array values' },
        code: `let sum = 0;\nfor (const n of [4, 6, 10]) sum += n;\nconsole.log(sum);`,
        expectedOutput: '20',
      },
      {
        title: { fa: 'خوندن کلیدها و مقدارهای آبجکت با `for...in`', en: 'Reading object keys' },
        code: `const user = { name: "Ali", age: 24 };\nconst keys = [];\nfor (const k in user) keys.push(k);\nconsole.log(keys);`,
        expectedOutput: '[ "name", "age" ]',
      },
    ],
    gotchas: [
      {
        title: { fa: 'استفاده از `for...in` روی آرایه', en: 'Using `for...in` on an array' },
        bad: `for (const v in ["a", "b"]) console.log(v); // prints "0", "1"!`,
        good: `for (const v of ["a", "b"]) console.log(v); // prints "a", "b"`,
        why: { fa: '`for...in` ایندکس رو به‌صورت رشته برمی‌گردونه، نه خودِ مقدار رو.', en: '`for...in` yields string indices rather than element values.' },
      },
      {
        title: { fa: 'استفاده از `for...of` روی آبجکت ساده', en: 'Using `for...of` on a plain object' },
        bad: `const obj = { a: 1 };\nfor (const x of obj) console.log(x); // TypeError!`,
        good: `const obj = { a: 1 };\nfor (const k in obj) console.log(k, obj[k]);`,
        why: { fa: 'آبجکت ساده iterable نیست و مستقیم با `for...of` خطای `TypeError` می‌ده.', en: 'Plain objects are not iterable, so `for...of` throws a `TypeError`.' },
      },
    ],
    walkthrough: [
      { line: 1, note: { fa: 'آرایهٔ قیمت‌ها رو داریم.', en: 'Define the array of prices.' } },
      { line: 2, note: { fa: 'جمع اولیه رو می‌ذاریم صفر.', en: 'Start the running sum at `0`.' } },
      { line: 3, note: { fa: 'توی هر دور مقدار واقعی قیمت داخل `p` قرار می‌گیره و به `total` اضافه می‌شه.', en: 'Each pass gives the real price in `p` and adds it to `total`.' } },
      { line: 4, note: { fa: 'مجموع نهایی (`50`) چاپ می‌شه.', en: 'Print the final total (`50`).' } },
    ],
    starterCode: `const prices = [10, 25, 15];\nlet total = 0;\n// Use for...of to sum prices into total\nconsole.log(total);`,
    solutionCode: `const prices = [10, 25, 15];\nlet total = 0;\nfor (const p of prices) total += p;\nconsole.log(total);`,
    breakItCode: `for (const x in ["pen", "book"]) {\n  console.log(x);\n}`,
    breakItPrompt: { fa: 'ببین `in` ایندکس‌ها رو چاپ می‌کنه؛ عوضش کن به `of`.', en: 'Notice `in` prints indices; switch it to `of`.' },
    testCode: `expect(total).toBe(50);`,
    hint: { fa: 'بنویس `for (const p of prices) total += p;`.', en: 'Use `for (const p of prices) total += p;`.' },
    quiz: {
      id: 'q-6-12fi-1',
      question: { fa: 'خروجی `for (const x of "hi")` به ترتیب چیه؟', en: 'What values does `for (const x of "hi")` yield?' },
      options: [{ fa: '`"0"` و بعد `"1"`', en: '`"0"` then `"1"`' }, { fa: 'خطا می‌ده', en: 'Throws an error' }, { fa: '`"h"` و بعد `"i"`', en: '`"h"` then `"i"`' }],
      correctIndex: 2,
      explanation: { fa: '`for...of` روی کاراکترهای رشته می‌چرخه.', en: 'Strings are iterable, so `for...of` yields each character.' },
    },
    quizzes: [
      {
        id: 'q-6-12fi-1',
        question: { fa: 'خروجی `for (const x of "hi")` به ترتیب چیه؟', en: 'What values does `for (const x of "hi")` yield?' },
        options: [{ fa: '`"0"` و بعد `"1"`', en: '`"0"` then `"1"`' }, { fa: 'خطا می‌ده', en: 'Throws an error' }, { fa: '`"h"` و بعد `"i"`', en: '`"h"` then `"i"`' }],
        correctIndex: 2,
        explanation: { fa: '`for...of` روی کاراکترهای رشته می‌چرخه.', en: 'Strings are iterable, so `for...of` yields each character.' },
      },
      {
        id: 'q-6-12fi-2',
        question: { fa: 'برای پیمایش کلیدهای یه آبجکت ساده کدوم ساخته شده؟', en: 'Which loop walks property keys of a plain object?' },
        options: [{ fa: '`for...of`', en: '`for...of`' }, { fa: '`for...in`', en: '`for...in`' }, { fa: '`do...while`', en: '`do...while`' }],
        correctIndex: 1,
        explanation: { fa: 'آبجکت ساده iterable نیست، ولی `for...in` کلیدهاش رو می‌ده.', en: 'Plain objects are not iterable, so `for...in` visits their keys.' },
      },
    ],
    mdnPath: '/docs/Web/JavaScript/Reference/Statements/for...of',
  },
  {
    id: 'l-4-6',
    chapterId: 'ch-3',
    order: 16,
    minutes: 5,
    title: { fa: 'کنترل حلقه با `break` و `continue`', en: '`break` & `continue`' },
    shortTitle: { fa: '`break` و `continue`', en: '`break` / `continue`' },
    objective: {
      fa: 'توی لحظهٔ مناسب از حلقه خارج شی (`break`) یا فقط همون دور رو رد کنی (`continue`).',
      en: 'Exit a loop early with `break` or skip just the current iteration with `continue`.',
    },
    explanation: [
      {
        fa: 'فرض کن توی کمدت دنبال یه جفت جوراب سفید می‌گردی. اگه توی کشوی دوم پیداش کردی، دیگه منطقی نیست بقیه کشوها رو هم بگردی — همون‌جا می‌بندی و می‌ری! توی حلقه هم دقیقاً همین کنترل رو لازم داری.',
        en: 'Suppose you look through drawers for white socks. Once you find them in drawer two, you stop searching—and when a sock is torn, you skip it and check the next one.',
      },
      {
        fa: 'کلمهٔ **`break`** مثل زدن دکمهٔ توقفه: کل حلقه رو فوراً تموم می‌کنه و اجرا می‌ره خط بعد از حلقه. مثلاً اگه دنبال اولین عدد بالای ۱۰ توی یه لیست میلیونی هستی، به‌محض پیدا کردنش `break` می‌زنی.',
        en: '**`break`** hits the emergency stop: it leaves the entire loop immediately and resumes after the closing brace.',
      },
      {
        fa: 'اما کلمهٔ **`continue`** کل حلقه رو نمی‌بنده؛ فقط همین دور فعلی رو نصفه می‌ذاره و می‌پره سر دور بعدی. مثلاً `if (n < 0) continue;` همه‌عددهای منفی رو بی‌دردسر رد می‌کنه تا بقیه کد پایین حلقه فقط برای مثبت‌ها اجرا شه.',
        en: '**`continue`** only abandons the *current* turn and jumps to the next iteration—great for skipping invalid or negative items without deep `if` nesting.',
      },
      {
        fa: 'یه نکتهٔ ریز توی حلقه‌های `while`: اگه `continue` رو قبل از خط تغییر شمارنده (`i++`) بذاری، حلقه دوباره می‌پره بالا با همون `i` قبلی و قفل می‌کنه! توی `for` این مشکل نیست چون گام آخر خط `for` همیشه اجرا می‌شه.',
        en: 'Be careful inside `while` loops: placing `continue` before the counter increment (`i++`) traps the loop on the same value forever. In `for` loops the step expression still runs.',
      },
    ],
    keyTakeaways: [
      { fa: '`break` کل حلقه رو می‌بنده.', en: '`break` exits the entire loop.' },
      { fa: '`continue` فقط همون دور فعلی رو رد می‌کنه.', en: '`continue` skips straight to the next iteration.' },
      { fa: 'توی `while` حواست باشه `continue` از روی خط تغییر شمارنده نپره.', en: 'In `while`, increment before calling `continue`.' },
    ],
    syntax: `if (skip) continue;\nif (found) break;`,
    miniExamples: [
      {
        title: { fa: 'رد کردن عددهای منفی با `continue`', en: 'Skipping negatives with `continue`' },
        code: `const out = [];\nfor (const n of [2, -5, 4, -1, 6]) {\n  if (n < 0) continue;\n  out.push(n);\n}\nconsole.log(out);`,
        expectedOutput: '[ 2, 4, 6 ]',
      },
      {
        title: { fa: 'توقف فوری با `break`', en: 'Stopping early with `break`' },
        code: `let found = null;\nfor (const n of [3, 7, 12, 19]) {\n  if (n > 10) { found = n; break; }\n}\nconsole.log(found);`,
        expectedOutput: '12',
      },
    ],
    gotchas: [
      {
        title: { fa: 'رد کردن افزایش شمارنده قبل از `continue`', en: '`continue` before incrementing in `while`' },
        bad: `let i = 0;\nwhile (i < 3) {\n  if (i === 1) continue; // infinite!\n  i++;\n}`,
        good: `let i = 0;\nwhile (i < 3) {\n  i++;\n  if (i === 2) continue;\n  console.log(i);\n}`,
        why: { fa: 'توی `while` اگه `continue` قبل از `i++` باشه، `i` هیچ‌وقت عوض نمی‌شه.', en: 'In a `while` loop, jumping over the increment traps the loop forever.' },
      },
      {
        title: { fa: 'استفاده از `break` به‌جای `continue` وقتی فقط رد کردن لازمه', en: 'Using `break` when you meant `continue`' },
        bad: `const res = [];\nfor (const n of [1, -2, 3]) {\n  if (n < 0) break;\n  res.push(n);\n} // [1]`,
        good: `const res = [];\nfor (const n of [1, -2, 3]) {\n  if (n < 0) continue;\n  res.push(n);\n} // [1, 3]`,
        why: { fa: '`break` کل حلقه رو می‌بنده، پس عدد `3` که بعد از `-2` اومده دیگه اصلاً دیده نمی‌شه.', en: '`break` quits the loop, so `3` after `-2` is never visited.' },
      },
    ],
    walkthrough: [
      { line: 3, note: { fa: 'روی عددهای آرایه یکی‌یکی می‌چرخیم.', en: 'Walk each number in `nums`.' } },
      { line: 4, note: { fa: 'عدد منفی با `continue` رد می‌شه ولی حلقه ادامه داره.', en: 'Skip negatives with `continue`.' } },
      { line: 5, note: { fa: 'به‌محض دیدن `99` با `break` کل حلقه متوقف می‌شه.', en: 'Stop the entire loop upon hitting `99`.' } },
      { line: 6, note: { fa: 'عددهای مجاز قبل از `99` داخل `kept` ذخیره می‌شن.', en: 'Push valid numbers before `99` into `kept`.' } },
    ],
    starterCode: `const nums = [5, -2, 8, 99, 10];\nconst kept = [];\n// Skip negatives, stop when hitting 99\nconsole.log(kept);`,
    solutionCode: `const nums = [5, -2, 8, 99, 10];\nconst kept = [];\nfor (const n of nums) {\n  if (n < 0) continue;\n  if (n === 99) break;\n  kept.push(n);\n}\nconsole.log(kept);`,
    breakItCode: `for (let i = 1; i <= 5; i++) {\n  if (i === 3) break;\n  console.log(i);\n}`,
    breakItPrompt: { fa: '`break` رو به `continue` عوض کن و فرق خروجی رو ببین.', en: 'Change `break` to `continue` and compare the output.' },
    testCode: `expect(kept).toEqual([5, 8]);`,
    hint: { fa: 'اگه `n < 0` بود `continue` بزن، اگه `n === 99` بود `break` بزن.', en: 'Use `continue` for `< 0` and `break` for `=== 99`.' },
    quiz: {
      id: 'q-4-6-1',
      question: { fa: 'کدوم دستور کل حلقه رو فوراً تموم می‌کنه؟', en: 'Which statement terminates the loop immediately?' },
      options: [{ fa: '`continue`', en: '`continue`' }, { fa: '`skip`', en: '`skip`' }, { fa: '`break`', en: '`break`' }],
      correctIndex: 2,
      explanation: { fa: '`break` از حلقه خارج می‌شه و کد بعد از حلقه اجرا می‌شه.', en: '`break` exits the enclosing loop immediately.' },
    },
    quizzes: [
      {
        id: 'q-4-6-1',
        question: { fa: 'کدوم دستور کل حلقه رو فوراً تموم می‌کنه؟', en: 'Which statement terminates the loop immediately?' },
        options: [{ fa: '`continue`', en: '`continue`' }, { fa: '`skip`', en: '`skip`' }, { fa: '`break`', en: '`break`' }],
        correctIndex: 2,
        explanation: { fa: '`break` از حلقه خارج می‌شه و کد بعد از حلقه اجرا می‌شه.', en: '`break` exits the enclosing loop immediately.' },
      },
      {
        id: 'q-4-6-2',
        question: { fa: 'اگه بخوای فقط آیتم‌های خالی رو رد کنی و حلقه ادامه داشته باشه چی می‌نویسی؟', en: 'To skip empty items while continuing the loop, use:' },
        options: [{ fa: '`continue`', en: '`continue`' }, { fa: '`break`', en: '`break`' }, { fa: '`throw`', en: '`throw`' }],
        correctIndex: 0,
        explanation: { fa: '`continue` فقط همون دور فعلی رو رد می‌کنه.', en: '`continue` moves straight to the next iteration.' },
      },
    ],
    mdnPath: '/docs/Web/JavaScript/Reference/Statements/break',
  },
];
