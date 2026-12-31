import type { Chapter, Lesson } from '../../types';

export const CH07_META: Chapter = {
  id: 'ch-7',
  number: '07',
  title: { fa: 'آبجکت‌ها و کلاس‌ها', en: 'Objects & Classes' },
  description: {
    fa: 'آبجکت‌ها، `this`، پروتوتایپ، کلاس‌ها، ارث‌بری، getter/setter، `static`، کپی کردن و قفل کردن آبجکت.',
    en: 'Model data with objects, `this`, prototypes, classes, inheritance, accessors, static helpers, copying, and freezing.',
  },
};

export const CH07_LESSONS: Lesson[] = [
  {
    id: 'l-7-1',
    chapterId: 'ch-7',
    order: 37,
    minutes: 6,
    title: { fa: 'آبجکت‌ها، کلیدها و دسترسی ایمن', en: 'Objects & safe access' },
    shortTitle: { fa: 'آبجکت‌ها', en: 'Objects' },
    objective: {
      fa: 'داده‌های مرتبط رو توی آبجکت گروه‌بندی کنی و با `?.` و `Object.entries` ایمن بخونی.',
      en: 'Group related fields inside objects and read nested values safely with optional chaining.',
    },
    explanation: [
      {
        fa: 'فرض کن می‌خوای مشخصات یه کاربر رو توی برنامه نگه داری: اسم، شهر، امتیاز و بیو. اگه هر کدوم رو توی یه متغیر جدا بذاری (`name`, `city`, `score`)، خیلی زود همه‌چیز قاطی می‌شه. آبجکت مثل یه کارت مشخصات مرتبه که اطلاعات مرتبط رو با **برچسب (کلید)** کنار هم نگه می‌داره: `{ name: "Sara", city: "Shiraz" }`.',
        en: 'Imagine tracking a user’s name, city, score, and bio in separate variables—things quickly get messy. An object works like a neat profile card grouping related values under named **keys**: `{ name: "Sara", city: "Shiraz" }`.',
      },
      {
        fa: 'برای خوندن یه مقدار دو راه داری: وقتی اسم کلید رو از قبل دقیق می‌دونی و فاصله نداره، نقطه بزن (`user.name`). وقتی اسم کلید توی یه متغیر ذخیره شده یا کاراکتر خاص داره، از براکت استفاده کن (`user[key]`). مثلاً اگه `const key = "city"` باشه، `user[key]` مقدار `"Shiraz"` رو می‌ده.',
        en: 'You have two ways to read properties. Use dot notation (`user.name`) when the key name is fixed and simple. Use bracket notation (`user[key]`) when the key lives in a variable or contains special characters: if `const key = "city"`, `user[key]` returns `"Shiraz"`.',
      },
      {
        fa: 'مشکل واقعی وقتی پیش میاد که داده از سرور میاد و یه بخش تودرتوش خالیه. اگه بنویسی `user.profile.city` ولی `profile` وجود نداشته باشه، برنامه با `TypeError` کرش می‌کنه. **دسترسی ایمن یا optional chaining (`?.`)** اول چک می‌کنه سمت چپ `null` یا `undefined` نباشه؛ اگه بود، بدون خطا `undefined` برمی‌گردونه.',
        en: 'Real data often arrives with missing nested pieces. Reading `user.profile.city` when `profile` is missing throws a `TypeError`. **Optional chaining (`?.`)** checks that the left side is not `null` or `undefined` first—if it is missing, the whole expression safely evaluates to `undefined`.',
      },
      {
        fa: 'معمولاً `?.` رو با **`??`** (جایگزین مقدار خالی) ترکیب می‌کنیم تا یه مقدار پیش‌فرض تمیز بذاریم: `user.profile?.city ?? "Unknown"`. اگه خواستی روی همهٔ کلیدها و مقدارهای یه آبجکت حلقه بزنی، از `Object.keys(obj)`، `Object.values(obj)` یا `Object.entries(obj)` استفاده کن تا تبدیل به آرایه بشن.',
        en: 'Pair `?.` with **`??`** (nullish coalescing) to supply a clean fallback: `user.profile?.city ?? "Unknown"`. When you want to loop over an object, convert it to an array using `Object.keys(obj)`, `Object.values(obj)`, or `Object.entries(obj)`.',
      },
      {
        fa: 'یه نکتهٔ آخر: بعضی کلیدها مال خود آبجکت نیستن و از قالب مادرش به ارث رسیدن. برای اینکه مطمئن بشی یه کلید واقعاً روی خودِ اون آبجکت تعریف شده، بنویس `Object.hasOwn(user, "city")` که `true` یا `false` برمی‌گردونه.',
        en: 'Finally, some properties are inherited from an object’s prototype rather than defined directly on it. To check whether a key belongs directly to the object itself, call `Object.hasOwn(user, "city")`.',
      },
    ],
    keyTakeaways: [
      { fa: '`Object.keys`، `Object.values` و `Object.entries` آبجکت رو تبدیل به آرایه می‌کنن.', en: '`Object.keys`, `Object.values`, and `Object.entries` turn objects into arrays.' },
      { fa: 'برای چک کردن وجود کلید اختصاصی از `Object.hasOwn(obj, key)` استفاده کن.', en: 'Check own keys with `Object.hasOwn(obj, key)`.' },
    ],
    syntax: `const user = { name: "Ali", profile: { bio: "JS" } };\nconst bio = user.profile?.bio ?? "No bio";`,
    miniExamples: [
      {
        title: { fa: 'خواندن ایمن با `?.` و `??`', en: 'Optional chaining & nullish fallback' },
        code: `const a = { profile: { city: "Tehran" } };\nconst b = {};\nconsole.log(a.profile?.city ?? "N/A", b.profile?.city ?? "N/A");`,
        expectedOutput: 'Tehran N/A',
      },
      {
        title: { fa: 'پیمایش با `Object.entries`', en: 'Iterating with `Object.entries`' },
        code: `const book = { title: "JS", pages: 120 };\nfor (const [k, v] of Object.entries(book)) {\n  console.log(k + "=" + v);\n}`,
        expectedOutput: 'title=JS\npages=120',
      },
    ],
    gotchas: [
      {
        title: { fa: 'نوشتن `obj.key` وقتی اسم کلید توی متغیر `key` هست', en: 'Using dot notation with a dynamic key name' },
        bad: `const key = "score";\nconst p = { score: 95 };\nconsole.log(p.key);`,
        good: `const key = "score";\nconst p = { score: 95 };\nconsole.log(p[key]);`,
        why: { fa: '`p.key` دنبال کلیدی به اسم واقعی `"key"` می‌گرده نه مقدار متغیر `key`، پس `undefined` چاپ می‌شه.', en: 'Dot notation looks up the literal property name `"key"` instead of reading the variable.' },
      },
      {
        title: { fa: 'خوندن مسیر تودرتو بدون `?.`', en: 'Reading nested properties without `?.`' },
        bad: `const user = { name: "Mina" };\nconsole.log(user.address.city);`,
        good: `const user = { name: "Mina" };\nconsole.log(user?.address?.city ?? "Unknown");`,
        why: { fa: 'وقتی `user.address` وجود نداره (`undefined`)، خوندن `.city` روش برنامه رو با خطای `TypeError` متوقف می‌کنه.', en: 'Accessing `.city` on `undefined` throws a `TypeError` unless guarded by `?.`.' },
      },
    ],
    walkthrough: [
      { line: 1, note: { fa: 'تابع `getCity` یه آبجکت `user` می‌گیره (که ممکنه حتی `null` یا ناقص باشه).', en: '`getCity` accepts a `user` object that might be incomplete or `null`.' } },
      { line: 2, note: { fa: 'با `?.` اول وجود `user` و `address` چک می‌شه؛ اگه هر کدوم خالی باشه، `??` مقدار `"Unknown"` برمی‌گردونه.', en: '`?.` short-circuits missing steps to `undefined`, letting `??` return `"Unknown"`.' } },
      { line: 4, note: { fa: 'تست روی آبجکت بدون `address` به‌جای خطا، `"Unknown"` چاپ می‌کنه.', en: 'Calling `getCity` without an `address` safely logs `"Unknown"`.' } },
    ],
    starterCode: `function getCity(user) {\n  // Safely return user.address.city or "Unknown"\n  return user.address.city;\n}\nconsole.log(getCity({ name: "Ali" }));`,
    solutionCode: `function getCity(user) {\n  return user?.address?.city ?? "Unknown";\n}\nconsole.log(getCity({ name: "Ali" }));`,
    breakItCode: `const cfg = { theme: "dark", font: 14 };\nconsole.log(Object.keys(cfg), Object.hasOwn(cfg, "theme"));`,
    breakItPrompt: { fa: 'یه کلید جدید به `cfg` اضافه کن و `Object.values(cfg)` رو هم لاگ کن.', en: 'Add another property to `cfg` and log `Object.values(cfg)`.' },
    testCode: `expect(getCity({ address: { city: "Rasht" } })).toBe("Rasht");\nexpect(getCity({ name: "Ali" })).toBe("Unknown");\nexpect(getCity(null)).toBe("Unknown");`,
    hint: { fa: 'از `user?.address?.city ?? "Unknown"` استفاده کن.', en: 'Return `user?.address?.city ?? "Unknown"`.' },
    quiz: {
      id: 'q-7-1-1',
      question: { fa: 'خروجی `const o = {}; o.user?.name ?? "guest"` چیه؟', en: 'What does `const o = {}; o.user?.name ?? "guest"` return?' },
      options: [{ fa: 'خطای `TypeError`', en: 'Throws `TypeError`' }, { fa: '`"guest"`', en: '`"guest"`' }, { fa: '`null`', en: '`null`' }],
      correctIndex: 1,
      explanation: { fa: '`?.` از خطا جلوگیری می‌کنه و `??` مقدار جایگزین `"guest"` رو برمی‌گردونه.', en: 'Optional chaining returns `undefined`, then `??` falls back to `"guest"`.' },
    },
    quizzes: [
      {
        id: 'q-7-1-1',
        question: { fa: 'خروجی `const o = {}; o.user?.name ?? "guest"` چیه؟', en: 'What does `const o = {}; o.user?.name ?? "guest"` return?' },
        options: [{ fa: 'خطای `TypeError`', en: 'Throws `TypeError`' }, { fa: '`"guest"`', en: '`"guest"`' }, { fa: '`null`', en: '`null`' }],
        correctIndex: 1,
        explanation: { fa: '`?.` از خطا جلوگیری می‌کنه و `??` مقدار جایگزین `"guest"` رو برمی‌گردونه.', en: 'Optional chaining returns `undefined`, then `??` falls back to `"guest"`.' },
      },
      {
        id: 'q-7-1-2',
        question: { fa: 'وقتی اسم کلید توی متغیر `k` باشه چطور مقدارش رو می‌خونی؟', en: 'How do you read a property whose name is stored in variable `k`?' },
        options: [{ fa: '`obj.k`', en: '`obj.k`' }, { fa: '`obj->k`', en: '`obj->k`' }, { fa: '`obj[k]`', en: '`obj[k]`' }],
        correctIndex: 2,
        explanation: { fa: 'براکت مقدار متغیر `k` رو به‌عنوان اسم کلید حساب می‌کنه.', en: 'Bracket notation evaluates the variable inside `[]`.' },
      },
    ],
    mdnPath: '/docs/Web/JavaScript/Guide/Working_with_objects',
  },
  {
    id: 'l-8-4th',
    chapterId: 'ch-7',
    order: 38,
    minutes: 5,
    title: { fa: 'کلمهٔ کلیدی `this` و `call`/`apply`/`bind`', en: 'Understanding `this` & binding' },
    shortTitle: { fa: '`this` و `bind`', en: '`this` & `bind`' },
    objective: {
      fa: 'بفهمی مقدار `this` توی لحظهٔ صدا زدن تابع مشخص می‌شه و با `bind` چطور ثابتش کنی.',
      en: 'Predict what `this` points to at call time and lock it down with `bind`, `call`, or `apply`.',
    },
    explanation: [
      {
        fa: 'تصور کن یه فرم پیام تبریک آماده داری که توش نوشته: «سلام، من [این شخص] هستم». کلمهٔ **`this`** توی جاوااسکریپت دقیقاً همون جای خالیه: اشاره می‌کنه به آبجکتی که الان متد رو صدا زده. پس توی `user.greet()`، `this` همون `user` هست.',
        en: 'Picture a reusable greeting template saying “Hi, I am [this person].” Inside a regular method, **`this`** points to the object calling the method—so in `user.greet()`, `this` is `user`.',
      },
      {
        fa: 'یه قانون مهم: برای توابع معمولی، مقدار `this` به این بستگی داره که تابع **کجا و چطور صدا زده می‌شه**، نه اینکه کجا نوشته شده. اگه متد رو از آبجکت جدا کنی (`const fn = user.greet`) و تنها صداش بزنی (`fn()`)، دیگه آبجکتی سمت چپ نقطه نیست و پیوند `this` قطع می‌شه!',
        en: 'The golden rule for regular functions: `this` is decided by **how the function is called**, not where it was written. If you detach a method (`const fn = user.greet`) and call `fn()`, there is no object before the dot, so `this` is lost.',
      },
      {
        fa: 'برای حل این مشکل سه تا متد کمکی روی هر تابع داری: **`call`** و **`apply`** همون لحظه تابع رو با یه `this` دلخواه اجرا می‌کنن (`intro.call(sara, "Hi")` آرگومان‌ها رو تکی می‌گیره و `apply` به‌صورت آرایه). ولی **`bind`** تابع رو اجرا نمی‌کنه؛ یه نسخهٔ جدید برمی‌گردونه که `this` همیشه توش قفل شده: `const fn = user.greet.bind(user)`.',
        en: 'Three helper methods let you control `this` explicitly. **`call`** and **`apply`** invoke the function immediately with a chosen `this` (`call` takes separate arguments; `apply` takes an array). **`bind`** returns a new function whose `this` is permanently locked to the object you pass.',
      },
      {
        fa: 'توابع فلشی (`() => ...`) داستانشون فرق داره: اصلاً `this` مخصوص به خودشون نمی‌سازن و `this` محیط اطرافشون (مثل متدی که توش نوشته شدن) رو قرض می‌گیرن. به‌همین خاطر داخل `.map()` توی یه متد عالین، ولی به‌عنوان خودِ متد آبجکت مناسب نیستن.',
        en: 'Arrow functions (`() => ...`) work differently: they never create their own `this` and instead borrow `this` from the surrounding scope. That makes them great for callbacks inside methods (like `.map()`), but wrong as top-level object methods.',
      },
    ],
    keyTakeaways: [
      { fa: 'توابع فلشی `this` جدید نمی‌سازن و `this` محیط اطراف رو به ارث می‌برن.', en: 'Arrow functions capture `this` lexically from their enclosing scope.' },
      { fa: '`call` آرگومان‌ها رو تکی می‌گیره؛ `apply` به‌صورت آرایه.', en: '`call(obj, a, b)` passes args separately; `apply(obj, [a, b])` takes an array.' },
    ],
    syntax: `const bound = user.greet.bind(user);\nuser.greet.call(otherUser, "Salam");`,
    miniExamples: [
      {
        title: { fa: 'متد معمولی روی آبجکت', en: 'Method call & `this`' },
        code: `const pet = {\n  name: "Milo",\n  speak() { return this.name + " says hi"; }\n};\nconsole.log(pet.speak());`,
        expectedOutput: 'Milo says hi',
      },
      {
        title: { fa: 'تثبیت `this` با `bind` و `call`', en: 'Fixing detached `this` with `bind` & `call`' },
        code: `function intro(prefix) { return prefix + " " + this.name; }\nconst person = { name: "Sara" };\nconsole.log(intro.call(person, "Hi"));\nconst bound = intro.bind(person, "Salam");\nconsole.log(bound());`,
        expectedOutput: 'Hi Sara\nSalam Sara',
      },
    ],
    gotchas: [
      {
        title: { fa: 'استفاده از تابع فلشی به‌عنوان متد آبجکت', en: 'Arrow function used as an object method' },
        bad: `const box = {\n  val: 42,\n  read: () => this.val\n};\nconsole.log(box.read());`,
        good: `const box = {\n  val: 42,\n  read() { return this.val; }\n};\nconsole.log(box.read());`,
        why: { fa: 'تابع فلشی `this` رو از `box` نمی‌گیره، پس `this.val` می‌شه `undefined`.', en: 'Arrow methods ignore the object receiver and read outer `this`.' },
      },
      {
        title: { fa: 'جدا کردن متد بدون `bind`', en: 'Detaching a method without `bind`' },
        bad: `const user = { name: "Ali", hi() { return this?.name; } };\nconst fn = user.hi;\nconsole.log(fn());`,
        good: `const user = { name: "Ali", hi() { return this?.name; } };\nconst fn = user.hi.bind(user);\nconsole.log(fn());`,
        why: { fa: 'وقتی `fn()` رو بدون آبجکت سمت چپ نقطه صدا بزنی، دیگه `this` به `user` اشاره نمی‌کنه.', en: 'Calling the detached function drops `user` as `this` unless bound.' },
      },
    ],
    walkthrough: [
      { line: 1, note: { fa: 'آبجکت `timer` یه ویژگی `label` و یه متد معمولی `describe` داره.', en: '`timer` holds a `label` field and a regular `describe` method.' } },
      { line: 4, note: { fa: '`this.label` موقع صدا زده شدن، نام برچسب آبجکت دریافت‌کننده رو می‌خونه.', en: '`this.label` reads `label` from whichever receiver calls `describe`.' } },
      { line: 7, note: { fa: '`.bind(timer)` یه تابع جدید می‌سازه که حتی وقتی جدا صدا زده بشه `this` توش همون `timer` می‌مونه.', en: '`.bind(timer)` locks `this` to `timer` even when invoked standalone.' } },
      { line: 8, note: { fa: 'خروجی `"Timer: Focus"` چاپ می‌شه بدون اینکه `this` گم بشه.', en: 'Calling `boundDescribe()` cleanly logs `"Timer: Focus"`.' } },
    ],
    starterCode: `const timer = {\n  label: "Focus",\n  describe() {\n    return "Timer: " + this.label;\n  }\n};\n// Create boundDescribe so calling boundDescribe() still returns "Timer: Focus"\nconst boundDescribe = timer.describe;\nconsole.log(boundDescribe());`,
    solutionCode: `const timer = {\n  label: "Focus",\n  describe() {\n    return "Timer: " + this.label;\n  }\n};\nconst boundDescribe = timer.describe.bind(timer);\nconsole.log(boundDescribe());`,
    breakItCode: `const team = {\n  name: "Core",\n  members: ["Ali", "Mina"],\n  list() {\n    return this.members.map((m) => this.name + ":" + m);\n  }\n};\nconsole.log(team.list());`,
    breakItPrompt: { fa: 'ببین چرا تابع فلشی توی `.map()` اینجا **خوب** کار کرد و `this` رو حفظ کرد!', en: 'Notice why the arrow callback inside `.map()` correctly preserves `team` as `this`.' },
    testCode: `expect(boundDescribe()).toBe("Timer: Focus");`,
    hint: { fa: 'متد `timer.describe` رو با `.bind(timer)` قفل کن.', en: 'Replace `timer.describe` with `timer.describe.bind(timer)`.' },
    quiz: {
      id: 'q-8-4th-1',
      question: { fa: 'مقدار `this` توی یه تابع فلشی از کجا میاد؟', en: 'Where does an arrow function get its `this` from?' },
      options: [{ fa: 'از محیط (scope) بیرونی‌ای که توش تعریف شده', en: 'From the enclosing scope where it was defined' }, { fa: 'از شیئی که صداش زده', en: 'From the object calling it' }, { fa: 'همیشه `null` هست', en: 'Always `null`' }],
      correctIndex: 0,
      explanation: { fa: 'توابع فلشی `this` مستقل خودشون رو ندارن.', en: 'Arrow functions inherit `this` lexically.' },
    },
    quizzes: [
      {
        id: 'q-8-4th-1',
        question: { fa: 'مقدار `this` توی یه تابع فلشی از کجا میاد؟', en: 'Where does an arrow function get its `this` from?' },
        options: [{ fa: 'از محیط (scope) بیرونی‌ای که توش تعریف شده', en: 'From the enclosing scope where it was defined' }, { fa: 'از شیئی که صداش زده', en: 'From the object calling it' }, { fa: 'همیشه `null` هست', en: 'Always `null`' }],
        correctIndex: 0,
        explanation: { fa: 'توابع فلشی `this` مستقل خودشون رو ندارن.', en: 'Arrow functions inherit `this` lexically.' },
      },
      {
        id: 'q-8-4th-2',
        question: { fa: 'کدوم متد یه تابع جدید با `this` ثابت برمی‌گردونه؟', en: 'Which method returns a new function with a fixed `this`?' },
        options: [{ fa: '`.call()`', en: '`.call()`' }, { fa: '`.bind()`', en: '`.bind()`' }, { fa: '`.apply()`', en: '`.apply()`' }],
        correctIndex: 1,
        explanation: { fa: '`call` و `apply` بلافاصله تابع رو اجرا می‌کنن؛ `bind` یه نسخهٔ جدید برمی‌گردونه.', en: '`bind` returns a new bound function without calling it immediately.' },
      },
    ],
    mdnPath: '/docs/Web/JavaScript/Reference/Operators/this',
  },
  {
    id: 'l-9-6pt',
    chapterId: 'ch-7',
    order: 39,
    minutes: 5,
    title: { fa: 'پروتوتایپ‌ها و زنجیرهٔ ارث‌بری', en: 'Prototypes & inheritance chain' },
    shortTitle: { fa: 'پروتوتایپ', en: 'Prototypes' },
    objective: {
      fa: 'بفهمی متدهای مشترک (مثل `arr.map`) از کجا میان و چطور `Object.create` زنجیره می‌سازه.',
      en: 'See how JavaScript looks up shared methods along the prototype chain.',
    },
    explanation: [
      {
        fa: 'فرض کن ۱٬۰۰۰ تا آرایه توی برنامه‌ات داری. اگه جاوااسکریپت متدهای `push` و `map` رو روی تک‌تک این ۱٬۰۰۰ تا کپی می‌کرد، حافظه سریع پر می‌شد. به‌جاش، همهٔ آرایه‌ها به یه آبجکت مشترک و مرجع وصل می‌شن که اسمش **پروتوتایپ (`prototype`)** هست.',
        en: 'Suppose your app creates 1,000 arrays. Duplicating `push` and `map` onto every single array would waste memory. Instead, JavaScript links all arrays to one shared fallback object called a **prototype** (`Array.prototype`).',
      },
      {
        fa: 'هر وقت یه متد یا کلید روی آبجکت صدا می‌زنی، موتور اول روی خودِ آبجکت می‌گرده. اگه پیدا نکرد، می‌ره سراغ پروتوتایپش، و اگه بازم نبود می‌ره سراغ پروتوتایپِ پروتوتایپ تا به `null` برسه. به این مسیر **زنجیرهٔ پروتوتایپ** می‌گن.',
        en: 'When you read a property, the engine checks the object itself first. If it is not found, JavaScript follows the link to its prototype, then the prototype’s prototype, all the way up until `null`. That lookup path is the **prototype chain**.',
      },
      {
        fa: 'خودت هم می‌تونی یه آبجکت بسازی که مستقیم به یه آبجکت پایه وصل باشه: با `Object.create(base)`! مثلاً `const dog = Object.create(animal)` یه آبجکت خالی می‌سازه که اگه متد `speak` رو روش صدا بزنی، از `animal` پیداش می‌کنه.',
        en: 'You can wire up that chain directly with `Object.create(base)`. Calling `const dog = Object.create(animal)` creates an object that delegates missing lookups—like `speak()`—to `animal`.',
      },
      {
        fa: 'با `Object.getPrototypeOf(obj)` می‌تونی پدر پروتوتایپی هر آبجکتی رو ببینی (مثلاً `Object.getPrototypeOf([]) === Array.prototype` برابر `true` هست). کلاس‌های مدرن جاوااسکریپت هم پشت صحنه دقیقاً روی همین پروتوتایپ‌ها کار می‌کنن.',
        en: 'Use `Object.getPrototypeOf(obj)` to inspect an object’s prototype (`Object.getPrototypeOf([]) === Array.prototype` is `true`). Modern ES6 `class` syntax is simply clean syntax built on top of prototypes.',
      },
    ],
    keyTakeaways: [
      { fa: 'برای ساخت آبجکت با پروتوتایپ دلخواه از `Object.create(proto)` استفاده کن.', en: 'Create an object inheriting from `proto` with `Object.create(proto)`.' },
      { fa: 'با `Object.getPrototypeOf(obj)` می‌تونی پدر پروتوتایپی هر آبجکتی رو ببینی.', en: 'Inspect an object’s prototype via `Object.getPrototypeOf(obj)`.' },
    ],
    syntax: `const base = { greet() { return "Hi " + this.name; } };\nconst user = Object.create(base);\nuser.name = "Ali";`,
    miniExamples: [
      {
        title: { fa: 'ارث‌بری با `Object.create`', en: 'Delegation with `Object.create`' },
        code: `const greeter = { hello() { return "Hello, " + this.name; } };\nconst dev = Object.create(greeter);\ndev.name = "Nima";\nconsole.log(dev.hello(), Object.hasOwn(dev, "name"), Object.hasOwn(dev, "hello"));`,
        expectedOutput: 'Hello, Nima true false',
      },
      {
        title: { fa: 'پروتوتایپ آرایه‌ها', en: 'Shared array prototype' },
        code: `console.log(Object.getPrototypeOf([]) === Array.prototype);`,
        expectedOutput: 'true',
      },
    ],
    gotchas: [
      {
        title: { fa: 'تغییر دادن پروتوتایپ داخلی (`Array.prototype`)', en: 'Mutating built-in prototypes' },
        bad: `Array.prototype.first = function () { return this[0]; };\nconsole.log([5, 6].first());`,
        good: `const first = (arr) => arr[0];\nconsole.log(first([5, 6]));`,
        why: { fa: 'دستکاری پروتوتایپ‌های داخلی می‌تونه با کتابخونه‌ها و نسخه‌های جدید جاوااسکریپت تداخل کنه.', en: 'Modifying built-ins risks collisions with libraries and future language features.' },
      },
      {
        title: { fa: 'فرض کردن اینکه `Object.create(proto)` کلیدهای `proto` رو کپی می‌کنه', en: 'Thinking `Object.create` copies properties' },
        bad: `const base = { tags: [] };\nconst a = Object.create(base);\nconst b = Object.create(base);\na.tags.push("js");\nconsole.log(b.tags);`,
        good: `const a = { tags: ["js"] };\nconst b = { tags: [] };\nconsole.log(a.tags, b.tags);`,
        why: { fa: '`a` و `b` به همون آرایهٔ `tags` روی `base` اشاره می‌کنن؛ تغییر توی یکی توی دومی هم دیده می‌شه.', en: 'Shared mutable properties on a prototype are seen by every child object.' },
      },
    ],
    walkthrough: [
      { line: 1, note: { fa: 'آبجکت `animal` نقش پروتوتایپ پایه رو داره و متد مشترک `speak` توش تعریف شده.', en: '`animal` serves as the shared prototype containing `speak()`.' } },
      { line: 6, note: { fa: '`Object.create(animal)` آبجکت `dog` رو مستقیم به `animal` وصل می‌کنه.', en: '`Object.create(animal)` links `dog` to `animal` along the prototype chain.' } },
      { line: 7, note: { fa: 'کلید `name` روی خودِ `dog` ذخیره می‌شه، نه روی `animal`.', en: '`name` is stored as an own property directly on `dog`.' } },
      { line: 8, note: { fa: 'موقع اجرای `dog.speak()`، متد از `animal` پیدا می‌شه ولی `this` همون `dog` هست.', en: '`speak` is resolved from `animal` while `this` points to `dog`.' } },
    ],
    starterCode: `const animal = {\n  speak() {\n    return this.name + " makes a sound";\n  }\n};\n// Create dog with Object.create(animal) and set dog.name = "Rex"\nconst dog = { name: "Rex" };\nconsole.log(dog.speak());`,
    solutionCode: `const animal = {\n  speak() {\n    return this.name + " makes a sound";\n  }\n};\nconst dog = Object.create(animal);\ndog.name = "Rex";\nconsole.log(dog.speak());`,
    breakItCode: `const a = Object.create(null);\na.key = "pure";\nconsole.log(a.key, Object.getPrototypeOf(a));`,
    breakItPrompt: { fa: 'آبجکت ساخته‌شده با `Object.create(null)` حتی `toString` هم نداره!', en: 'Verify `a.toString` is `undefined` on a null-prototype dictionary.' },
    testCode: `expect(dog.speak()).toBe("Rex makes a sound");\nexpect(Object.getPrototypeOf(dog)).toBe(animal);`,
    hint: { fa: 'بنویس `const dog = Object.create(animal); dog.name = "Rex";`.', en: 'Use `Object.create(animal)` and assign `dog.name = "Rex"`.' },
    quiz: {
      id: 'q-9-6pt-1',
      question: { fa: '`Object.getPrototypeOf([]) === Array.prototype` چه مقداری می‌ده؟', en: 'What does `Object.getPrototypeOf([]) === Array.prototype` evaluate to?' },
      options: [{ fa: '`false`', en: '`false`' }, { fa: '`undefined`', en: '`undefined`' }, { fa: '`true`', en: '`true`' }],
      correctIndex: 2,
      explanation: { fa: 'همهٔ آرایه‌ها به `Array.prototype` لینک هستن.', en: 'Every array delegates shared methods to `Array.prototype`.' },
    },
    quizzes: [
      {
        id: 'q-9-6pt-1',
        question: { fa: '`Object.getPrototypeOf([]) === Array.prototype` چه مقداری می‌ده؟', en: 'What does `Object.getPrototypeOf([]) === Array.prototype` evaluate to?' },
        options: [{ fa: '`false`', en: '`false`' }, { fa: '`undefined`', en: '`undefined`' }, { fa: '`true`', en: '`true`' }],
        correctIndex: 2,
        explanation: { fa: 'همهٔ آرایه‌ها به `Array.prototype` لینک هستن.', en: 'Every array delegates shared methods to `Array.prototype`.' },
      },
      {
        id: 'q-9-6pt-2',
        question: { fa: 'چرا بهتره از دستکاری `Array.prototype` خودداری کنیم؟', en: 'Why avoid mutating `Array.prototype`?' },
        options: [{ fa: 'ممکنه با کتابخونه‌ها یا ویژگی‌های جدید تداخل بسازه', en: 'It can collide with libraries or future JS methods' }, { fa: 'چون از ES6 ممنوعه', en: 'ES6 forbids it at parse time' }, { fa: 'فقط توی مرورگر کار می‌کنه', en: 'It only runs in browsers' }],
        correctIndex: 0,
        explanation: { fa: 'نوشتن تابع کمکی جدا همیشه امن‌تر و شفاف‌تره.', en: 'Standalone helper functions keep globals clean and predictable.' },
      },
    ],
    mdnPath: '/docs/Web/JavaScript/Inheritance_and_the_prototype_chain',
  },
  {
    id: 'l-5-2',
    chapterId: 'ch-7',
    order: 40,
    minutes: 5,
    title: { fa: 'کلاس‌ها (`class`) و فیلد خصوصی `#`', en: 'Classes & private fields (`#`)' },
    shortTitle: { fa: 'کلاس‌ها', en: 'Classes' },
    objective: {
      fa: 'با `class`، `constructor` و فیلد خصوصی `#` قالب‌های مرتب و امن برای ساخت آبجکت تعریف کنی.',
      en: 'Define reusable blueprints with `class`, `constructor`, methods, and private `#fields`.',
    },
    explanation: [
      {
        fa: 'وقتی می‌خوای ۵۰ تا حساب بانکی یا کارت محصول با ساختار مشابه بسازی، تکرار دستی `{ balance: 0, deposit() {} }` هم خسته‌کننده‌ست هم پرخطا. **کلاس (`class`)** مثل نقشهٔ ساختمونه: یه بار قالب رو می‌سازی و هر بار با **`new`** یه نمونهٔ تازه ازش تولید می‌کنی.',
        en: 'When you need 50 bank accounts or product cards with the same shape, copying object literals by hand is error-prone. A **`class`** works like a blueprint: define the shape once and stamp out fresh instances with **`new`**.',
      },
      {
        fa: 'توی هر کلاس یه متد ویژه به اسم **`constructor`** هست که هر وقت بنویسی `new Account(100)` خودکار اجرا می‌شه و مقادیر اولیه رو روی `this` می‌ذاره. بقیهٔ متدهای کلاس به‌طور مشترک روی پروتوتایپ قرار می‌گیرن تا حافظه هدر نره.',
        en: 'The special **`constructor`** method runs automatically whenever you call `new Account(100)`, initializing properties on `this`. Regular class methods live on the shared prototype automatically.',
      },
      {
        fa: 'یه مشکل کلاسیک توی برنامه‌های واقعی اینه که کد بیرون کلاس مستقیم بنویسه `acc.balance = -9999` و قانون‌ها رو به هم بزنه. با گذاشتن علامت **`#`** اول اسم فیلد (مثل `#balance = 0`)، اون فیلد **واقعاً خصوصی** می‌شه: فقط متدهای داخل خود همون کلاس می‌تونن بخوننش یا عوضش کنن.',
        en: 'To protect internal state from outside tampering—like `acc.balance = -9999`—prefix a field with **`#`** (such as `#balance = 0`). Private `#` fields can only be read or written inside the class body itself; touching them outside throws a `SyntaxError`.',
      },
      {
        fa: 'هر وقت خواستی مطمئن بشی یه متغیر از روی یه کلاس خاص ساخته شده، از **`instanceof`** استفاده کن: `p instanceof Point` اگه از همون قالب باشه `true` برمی‌گردونه.',
        en: 'Check whether an object came from a specific class using **`instanceof`**: `p instanceof Point` returns `true` for instances created from `Point`.',
      },
    ],
    keyTakeaways: [
      { fa: 'متد `constructor` خودکار موقع `new MyClass(...)` اجرا می‌شه.', en: '`constructor` runs automatically on `new MyClass(...)`.' },
      { fa: 'برای بررسی نوع نمونه می‌تونی بنویسی `item instanceof Counter`.', en: 'Check instance type with `instanceof`.' },
    ],
    syntax: `class Counter {\n  #count = 0;\n  inc() { return ++this.#count; }\n}`,
    miniExamples: [
      {
        title: { fa: 'کلاس با فیلد خصوصی `#`', en: 'Class with private `#balance`' },
        code: `class Account {\n  #balance;\n  constructor(start = 0) { this.#balance = start; }\n  deposit(n) { this.#balance += n; }\n  balance() { return this.#balance; }\n}\nconst acc = new Account(100);\nacc.deposit(50);\nconsole.log(acc.balance());`,
        expectedOutput: '150',
      },
      {
        title: { fa: 'بررسی نمونه با `instanceof`', en: 'Checking `instanceof`' },
        code: `class Point {\n  constructor(x, y) { this.x = x; this.y = y; }\n}\nconst p = new Point(3, 4);\nconsole.log(p instanceof Point, p.x + p.y);`,
        expectedOutput: 'true 7',
      },
    ],
    gotchas: [
      {
        title: { fa: 'فراموش کردن `new` موقع ساخت نمونه', en: 'Forgetting `new` when instantiating a class' },
        bad: `class Box { constructor(v) { this.v = v; } }\nconst b = Box(5);`,
        good: `class Box { constructor(v) { this.v = v; } }\nconst b = new Box(5);\nconsole.log(b.v);`,
        why: { fa: 'کلاس‌ها بدون `new` صدا زده نمی‌شن و `TypeError` می‌دن.', en: 'Classes must be invoked with `new`.' },
      },
      {
        title: { fa: 'تعریف نکردن فیلد خصوصی `#` قبل از استفاده توی `constructor`', en: 'Assigning a `#private` field without declaring it first' },
        bad: `class Vault {\n  constructor(pin) { this.#pin = pin; }\n}`,
        good: `class Vault {\n  #pin;\n  constructor(pin) { this.#pin = pin; }\n  check(v) { return v === this.#pin; }\n}\nconsole.log(new Vault(42).check(42));`,
        why: { fa: 'برخلاف فیلدهای معمولی، هر فیلد `#` حتماً باید اول توی بدنهٔ کلاس اعلان بشه.', en: 'Unlike regular properties, `#` fields must be declared at the top level of the class body.' },
      },
    ],
    walkthrough: [
      { line: 2, note: { fa: 'متد `constructor` مقدار عرض و ارتفاع رو روی نمونهٔ جدید ذخیره می‌کنه.', en: '`constructor` saves `width` and `height` onto the new instance.' } },
      { line: 6, note: { fa: 'متد `area()` مساحت مستطیل رو با `this.width * this.height` حساب می‌کنه.', en: '`area()` computes area from the instance dimensions.' } },
      { line: 9, note: { fa: 'متد `perimeter()` محیط مستطیل رو برمی‌گردونه.', en: '`perimeter()` computes the rectangle’s perimeter.' } },
      { line: 13, note: { fa: 'با `new Rectangle(4, 5)` یه نمونه ساخته می‌شه و دو تا متد روش تست می‌شن.', en: '`new Rectangle(4, 5)` creates an instance and logs both values.' } },
    ],
    starterCode: `class Rectangle {\n  constructor(width, height) {\n    this.width = width;\n    this.height = height;\n  }\n  // Add area() and perimeter() methods\n}\nconst r = new Rectangle(4, 5);\nconsole.log(r.area?.(), r.perimeter?.());`,
    solutionCode: `class Rectangle {\n  constructor(width, height) {\n    this.width = width;\n    this.height = height;\n  }\n  area() {\n    return this.width * this.height;\n  }\n  perimeter() {\n    return 2 * (this.width + this.height);\n  }\n}\nconst r = new Rectangle(4, 5);\nconsole.log(r.area(), r.perimeter());`,
    breakItCode: `class Secret {\n  #code = 1234;\n  reveal() { return this.#code; }\n}\nconst s = new Secret();\nconsole.log(s.reveal());`,
    breakItPrompt: { fa: 'امتحان کن `s.#code` رو بیرون کلاس بخونی تا ببینی موتور اجازه نمی‌ده!', en: 'Try logging `s.#code` directly to see the private-field protection.' },
    testCode: `const rect = new Rectangle(4, 5);\nexpect(rect.area()).toBe(20);\nexpect(rect.perimeter()).toBe(18);`,
    hint: { fa: 'دو متد `area() { return this.width * this.height; }` و `perimeter() { return 2 * (this.width + this.height); }` اضافه کن.', en: 'Add `area()` returning `width * height` and `perimeter()` returning `2 * (width + height)`.' },
    quiz: {
      id: 'q-5-2-1',
      question: { fa: 'علامت `#` اول یه فیلد داخل `class` چه معنی داره؟', en: 'What does a `#` prefix mean on a class field?' },
      options: [{ fa: 'یه رنگ هگز', en: 'A hex color literal' }, { fa: 'فیلد خصوصی که از بیرون کلاس در دسترس نیست', en: 'A private field inaccessible outside the class' }, { fa: 'یه متد static', en: 'A static method' }],
      correctIndex: 1,
      explanation: { fa: 'فیلدهای `#` فقط داخل بدنهٔ همون کلاس قابل خوندن و نوشتن هستن.', en: '`#` fields are strictly encapsulated inside their class.' },
    },
    quizzes: [
      {
        id: 'q-5-2-1',
        question: { fa: 'علامت `#` اول یه فیلد داخل `class` چه معنی داره؟', en: 'What does a `#` prefix mean on a class field?' },
        options: [{ fa: 'یه رنگ هگز', en: 'A hex color literal' }, { fa: 'فیلد خصوصی که از بیرون کلاس در دسترس نیست', en: 'A private field inaccessible outside the class' }, { fa: 'یه متد static', en: 'A static method' }],
        correctIndex: 1,
        explanation: { fa: 'فیلدهای `#` فقط داخل بدنهٔ همون کلاس قابل خوندن و نوشتن هستن.', en: '`#` fields are strictly encapsulated inside their class.' },
      },
      {
        id: 'q-5-2-2',
        question: { fa: 'اگه کلاسی رو بدون `new` صدا بزنی چی می‌شه؟', en: 'What happens if you call a class without `new`?' },
        options: [{ fa: 'خطای `TypeError` می‌ده', en: 'It throws a `TypeError`' }, { fa: 'خودکار `new` اضافه می‌کنه', en: 'JavaScript adds `new` automatically' }, { fa: '`null` برمی‌گردونه', en: 'Returns `null`' }],
        correctIndex: 0,
        explanation: { fa: 'کلاس‌های ES6 حتماً باید با `new` ساخته بشن.', en: 'ES6 classes cannot be invoked as regular functions.' },
      },
    ],
    mdnPath: '/docs/Web/JavaScript/Reference/Classes',
  },
  {
    id: 'l-9-13ci',
    chapterId: 'ch-7',
    order: 41,
    minutes: 5,
    title: { fa: 'ارث‌بری با `extends` و `super`', en: 'Inheritance with `extends` & `super`' },
    shortTitle: { fa: 'ارث‌بری (`extends`)', en: 'Inheritance' },
    objective: {
      fa: 'کلاس تخصصی بسازی که رفتار کلاس پایه رو با `extends` به ارث ببره و با `super()` تکمیلش کنه.',
      en: 'Extend a base class and call `super()` cleanly to reuse and specialize behavior.',
    },
    explanation: [
      {
        fa: 'فرض کن توی یه سایت هم کاربر معمولی (`User`) داری هم ادمین (`Admin`). هر دو اسم و ایمیل دارن و می‌تونن وارد بشن، فقط ادمین یه سطح دسترسی اضافه داره. به‌جای کپی کردن کل کد، بخش مشترک رو بذار توی کلاس پدر (`Vehicle` یا `User`) و کلاس فرزند رو با **`extends`** بساز.',
        en: 'Suppose your app has regular `User` accounts and `Admin` accounts. Both share name and email, while `Admin` adds permissions. Instead of duplicating code, put the shared base in one parent class and specialize it with **`extends`**.',
      },
      {
        fa: 'وقتی کلاس فرزند خودش یه `constructor` داره، جاوااسکریپت مجبورت می‌کنه قبل از اولین استفاده از `this` حتماً **`super(...)`** رو صدا بزنی. `super(...)` سازندهٔ کلاس پدر رو اجرا می‌کنه تا بخش پایهٔ آبجکت اول درست ساخته بشه.',
        en: 'If a subclass defines its own `constructor`, JavaScript requires calling **`super(...)`** before touching `this`. That runs the parent constructor first so the base object is initialized properly.',
      },
      {
        fa: 'کلاس فرزند می‌تونه یه متد پدر رو دوباره تعریف کنه — به این کار **بازنویسی (override)** می‌گن. اگه خواستی خروجی قبلی پدر رو هم نگه داری و یه چیزی بهش اضافه کنی، توش بنویس `super.info()` و بقیهٔ متن رو بچسبون.',
        en: 'A subclass can replace a parent method—called **overriding**. When you want to build on top of the parent’s behavior rather than replace it completely, call `super.methodName()` inside the override.',
      },
      {
        fa: 'یه قانون تجربی خوب: زنجیرهٔ ارث‌بری رو کوتاه نگه دار (نهایتاً یکی دو سطح). اگه کلاسی به پنج تا پدر مختلف وابسته بشه، خوندن و تغییر دادنش سخت می‌شه و معمولاً ترکیب چند آبجکت ساده (composition) خیلی تمیزتر از ارث‌بری عمیقه.',
        en: 'Keep inheritance hierarchies shallow—one or two levels at most. Deep chains become fragile and hard to follow; combining small helper objects (composition) is often simpler and easier to change.',
      },
    ],
    keyTakeaways: [
      { fa: 'کلاس فرزند می‌تونه متدهای والد رو بازنویسی (override) کنه.', en: 'Subclasses can override parent methods and still call `super.method()`.' },
      { fa: 'اگه ارث‌بری عمیق بشه پیچیده می‌شه؛ اغلب ترکیب (composition) ساده‌تره.', en: 'Keep inheritance shallow; prefer composition for complex designs.' },
    ],
    syntax: `class Admin extends User {\n  constructor(name, level) {\n    super(name);\n    this.level = level;\n  }\n}`,
    miniExamples: [
      {
        title: { fa: 'کلاس فرزند با `super`', en: 'Subclass calling `super()`' },
        code: `class Shape {\n  constructor(name) { this.name = name; }\n  label() { return "Shape: " + this.name; }\n}\nclass Circle extends Shape {\n  constructor(r) { super("circle"); this.r = r; }\n}\nconst c = new Circle(5);\nconsole.log(c.label(), c instanceof Shape);`,
        expectedOutput: 'Shape: circle true',
      },
      {
        title: { fa: 'بازنویسی متد و صدا زدن `super.method()`', en: 'Overriding with `super.method()`' },
        code: `class Logger {\n  format(msg) { return msg; }\n}\nclass TagLogger extends Logger {\n  format(msg) { return "[LOG] " + super.format(msg); }\n}\nconsole.log(new TagLogger().format("ready"));`,
        expectedOutput: '[LOG] ready',
      },
    ],
    gotchas: [
      {
        title: { fa: 'استفاده از `this` قبل از `super()`', en: 'Touching `this` before calling `super()`' },
        bad: `class Base {}\nclass Sub extends Base {\n  constructor(x) { this.x = x; super(); }\n}`,
        good: `class Base {}\nclass Sub extends Base {\n  constructor(x) { super(); this.x = x; }\n}`,
        why: { fa: 'تا وقتی `super()` اجرا نشه، `this` هنوز ساخته نشده و `ReferenceError` می‌گیری.', en: 'JavaScript initializes `this` inside `super()`.' },
      },
      {
        title: { fa: 'فراموش کردن `super()` توی `constructor` کلاس فرزند', en: 'Forgetting `super()` completely in a subclass' },
        bad: `class A { constructor(n) { this.n = n; } }\nclass B extends A { constructor(n) { this.extra = true; } }`,
        good: `class A { constructor(n) { this.n = n; } }\nclass B extends A { constructor(n) { super(n); this.extra = true; } }\nconsole.log(new B(3).n);`,
        why: { fa: 'توی کلاسی که `extends` داره، خروج از سازنده بدون صدا زدن `super()` خطای `ReferenceError` می‌ده.', en: 'Returning from a subclass constructor without calling `super()` throws a `ReferenceError`.' },
      },
    ],
    walkthrough: [
      { line: 9, note: { fa: '`extends Vehicle` باعث می‌شه `ElectricCar` همه‌چیز `Vehicle` رو به ارث ببره.', en: '`extends Vehicle` connects `ElectricCar` to `Vehicle`.' } },
      { line: 11, note: { fa: '`super(brand)` اول سازندهٔ `Vehicle` رو اجرا می‌کنه تا `this.brand` مقدار بگیره.', en: '`super(brand)` delegates parent initialization before touching `this`.' } },
      { line: 14, note: { fa: '`super.info()` خروجی کلاس پدر رو می‌گیره و `range` رو کنارش می‌چسبونه.', en: '`super.info()` reuses the parent method and appends the range.' } },
    ],
    starterCode: `class Vehicle {\n  constructor(brand) {\n    this.brand = brand;\n  }\n  info() {\n    return this.brand;\n  }\n}\n// Make ElectricCar extend Vehicle, accept (brand, range), and override info() -> "brand (range km)"\nclass ElectricCar {\n  constructor(brand, range) {\n    this.brand = brand;\n    this.range = range;\n  }\n}\nconsole.log(new ElectricCar("Volt", 400).info?.());`,
    solutionCode: `class Vehicle {\n  constructor(brand) {\n    this.brand = brand;\n  }\n  info() {\n    return this.brand;\n  }\n}\nclass ElectricCar extends Vehicle {\n  constructor(brand, range) {\n    super(brand);\n    this.range = range;\n  }\n  info() {\n    return super.info() + " (" + this.range + " km)";\n  }\n}\nconsole.log(new ElectricCar("Volt", 400).info());`,
    breakItCode: `class Animal { speak() { return "..."; } }\nclass Cat extends Animal { speak() { return "meow"; } }\nconsole.log(new Cat().speak(), new Cat() instanceof Animal);`,
    breakItPrompt: { fa: 'یه کلاس `Dog` هم اضافه کن که `"woof"` برگردونه.', en: 'Add a `Dog` subclass returning `"woof"`.' },
    testCode: `const e = new ElectricCar("Volt", 400);\nexpect(e instanceof Vehicle).toBe(true);\nexpect(e.info()).toBe("Volt (400 km)");`,
    hint: { fa: 'بنویس `class ElectricCar extends Vehicle`، توی سازنده `super(brand)` بذار و متد `info()` رو بازنویسی کن.', en: 'Extend `Vehicle`, call `super(brand)`, and override `info()`.' },
    quiz: {
      id: 'q-9-13ci-1',
      question: { fa: 'توی سازندهٔ کلاس فرزند، `super()` چه زمانی باید صدا زده بشه؟', en: 'When must `super()` be called inside a subclass constructor?' },
      options: [{ fa: 'توی آخرین خط سازنده', en: 'On the very last line' }, { fa: 'اصلاً لازم نیست', en: 'It is optional' }, { fa: 'قبل از هر استفاده‌ای از `this`', en: 'Before accessing `this`' }],
      correctIndex: 2,
      explanation: { fa: '`this` تا بعد از اجرای `super()` وجود نداره.', en: 'Accessing `this` before `super()` throws a `ReferenceError`.' },
    },
    quizzes: [
      {
        id: 'q-9-13ci-1',
        question: { fa: 'توی سازندهٔ کلاس فرزند، `super()` چه زمانی باید صدا زده بشه؟', en: 'When must `super()` be called inside a subclass constructor?' },
        options: [{ fa: 'توی آخرین خط سازنده', en: 'On the very last line' }, { fa: 'اصلاً لازم نیست', en: 'It is optional' }, { fa: 'قبل از هر استفاده‌ای از `this`', en: 'Before accessing `this`' }],
        correctIndex: 2,
        explanation: { fa: '`this` تا بعد از اجرای `super()` وجود نداره.', en: 'Accessing `this` before `super()` throws a `ReferenceError`.' },
      },
      {
        id: 'q-9-13ci-2',
        question: { fa: 'اگه `Dog extends Animal` باشه، مقدار `new Dog() instanceof Animal` چیه؟', en: 'If `Dog extends Animal`, what is `new Dog() instanceof Animal`?' },
        options: [{ fa: '`false`', en: '`false`' }, { fa: '`true`', en: '`true`' }, { fa: '`undefined`', en: '`undefined`' }],
        correctIndex: 1,
        explanation: { fa: 'زنجیرهٔ پروتوتایپ `Dog` به `Animal.prototype` وصل می‌شه.', en: '`Dog` inherits along the prototype chain from `Animal`.' },
      },
    ],
    mdnPath: '/docs/Web/JavaScript/Reference/Classes/extends',
  },
  {
    id: 'l-9-5gs',
    chapterId: 'ch-7',
    order: 42,
    minutes: 4,
    title: { fa: 'متدهای `get`، `set` و `static`', en: 'Getters, setters & `static`' },
    shortTitle: { fa: 'get / set / static', en: 'Getters & static' },
    objective: {
      fa: 'خواص محاسبه‌شده رو با `get`/`set` بنویسی و متدهای سطح کلاس رو با `static` تعریف کنی.',
      en: 'Expose computed properties with `get`/`set` and attach class-level helpers with `static`.',
    },
    explanation: [
      {
        fa: 'بعضی مقدارها رو نمی‌خوای جدا ذخیره کنی چون ممکنه قدیمی بشن — مثلاً مساحت یه مربع که همیشه باید `side * side` باشه. با کلمهٔ **`get`** یه متد می‌سازی که از بیرون بدون پرانتز، دقیقاً مثل یه خاصیت ساده خونده می‌شه: `sq.area`. بهش **getter** می‌گن.',
        en: 'Derived values—like a square’s area—should stay in sync automatically instead of being stored twice. A **getter (`get`)** defines a method that reads just like a plain property with no parentheses: `sq.area`.',
      },
      {
        fa: 'وقتی می‌خوای قبل از ذخیرهٔ یه مقدار، بررسی یا محدودش کنی (مثلاً درصد پیشرفت همیشه بین ۰ تا ۱۰۰ بمونه)، از **`set`** (**setter**) استفاده کن. هر وقت کسی بنویسه `p.pct = 140`، تابع `set pct(v)` اجرا می‌شه و مقدار رو امن توی یه فیلد پشتیبان مثل `#pct` ذخیره می‌کنه.',
        en: 'A **setter (`set`)** intercepts assignment (`p.pct = 140`) so you can validate or clamp values before storing them inside a backing field like `#pct`.',
      },
      {
        fa: 'مراقب یه دام معروف باش: داخل `set age(v)` هیچ‌وقت ننویس `this.age = v`! چون اون دستور دوباره همون setter رو صدا می‌زنه و برنامه توی یه حلقهٔ بی‌نهایت گیر می‌کنه. همیشه مقدار واقعی رو توی یه فیلد جدا مثل `this.#age` بذار.',
        en: 'Watch out for one classic trap: never write `this.age = v` inside `set age(v)`. Assigning to the same name calls the setter recursively until the call stack overflows. Always write to a separate backing field like `this.#age`.',
      },
      {
        fa: 'در نهایت، متد **`static`** به خودِ کلاس تعلق داره نه نمونه‌هاش — مثل `Math.max()` یا `Array.from()`. مثلاً `Square.fromArea(25)` یه متد سازندهٔ کمکیه که قبل از داشتن هیچ نمونه‌ای، مستقیم روی اسم کلاس صدا زده می‌شه.',
        en: 'Finally, **`static`** methods attach to the class itself rather than its instances—just like `Array.from()`. A helper like `Square.fromArea(25)` is called directly on `Square` before an instance exists.',
      },
    ],
    keyTakeaways: [
      { fa: 'توی `setter` می‌تونی مقدار ورودی رو اعتبارسنجی کنی تا دادهٔ غلط ذخیره نشه.', en: 'Validate inputs inside setters before writing backing fields.' },
      { fa: 'متد `static` با اسم کلاس صدا زده می‌شه: `Temp.fromF(68)`.', en: 'Call static helpers on the class name directly.' },
    ],
    syntax: `class User {\n  get fullName() { return this.first + " " + this.last; }\n  static guest() { return new User("Guest", ""); }\n}`,
    miniExamples: [
      {
        title: { fa: '`get` و `set` روی کلاس دما', en: 'Computed getter & setter' },
        code: `class Temp {\n  constructor(c) { this.c = c; }\n  get f() { return (this.c * 9) / 5 + 32; }\n  static freezing() { return new Temp(0); }\n}\nconsole.log(new Temp(20).f, Temp.freezing().c);`,
        expectedOutput: '68 0',
      },
      {
        title: { fa: 'اعتبارسنجی با `set`', en: 'Validating inside a setter' },
        code: `class Progress {\n  #pct = 0;\n  get pct() { return this.#pct; }\n  set pct(v) { this.#pct = Math.max(0, Math.min(100, v)); }\n}\nconst p = new Progress();\np.pct = 140;\nconsole.log(p.pct);`,
        expectedOutput: '100',
      },
    ],
    gotchas: [
      {
        title: { fa: 'حلقهٔ بی‌نهایت با هم‌نام بودن setter و فیلد', en: 'Infinite recursion in a setter' },
        bad: `class X {\n  set age(v) { this.age = v; }\n}`,
        good: `class X {\n  #age = 0;\n  set age(v) { this.#age = v; }\n  get age() { return this.#age; }\n}\nconst x = new X(); x.age = 20; console.log(x.age);`,
        why: { fa: 'نوشتن `this.age = v` داخل `set age` دوباره همون setter رو صدا می‌زنه و stack overflow می‌ده.', en: 'Assigning to `this.age` inside `set age` triggers itself infinitely.' },
      },
      {
        title: { fa: 'صدا زدن متد `static` روی نمونه به‌جای اسم کلاس', en: 'Calling a `static` method on an instance' },
        bad: `class Item { static kind() { return "box"; } }\nconsole.log(new Item().kind());`,
        good: `class Item { static kind() { return "box"; } }\nconsole.log(Item.kind());`,
        why: { fa: 'متد `static` روی خود کلاس تعریف می‌شه و روی نمونه‌ها (`new Item()`) وجود نداره.', en: 'Static methods live on the class constructor, not on instances.' },
      },
    ],
    walkthrough: [
      { line: 5, note: { fa: '`get area()` بدون پرانتز به شکل `sq.area` خونده می‌شه و همیشه مقدار به‌روز برمی‌گردونه.', en: '`get area()` computes area on demand and reads like a property.' } },
      { line: 8, note: { fa: '`static fromArea(a)` یه کارخانهٔ کمکیه که از روی مساحت، یه `Square` جدید می‌سازه.', en: '`static fromArea(a)` constructs a `Square` directly from an area.' } },
      { line: 12, note: { fa: 'هم getter (`new Square(4).area`) و هم متد استاتیک (`Square.fromArea(25).side`) تست می‌شن.', en: 'Logs both the computed getter and the static factory result.' } },
    ],
    starterCode: `class Square {\n  constructor(side) {\n    this.side = side;\n  }\n  // Add getter area and static factory fromArea(a) returning new Square(Math.sqrt(a))\n}\nconsole.log(new Square(4).area, Square.fromArea?.(25)?.side);`,
    solutionCode: `class Square {\n  constructor(side) {\n    this.side = side;\n  }\n  get area() {\n    return this.side * this.side;\n  }\n  static fromArea(a) {\n    return new Square(Math.sqrt(a));\n  }\n}\nconsole.log(new Square(4).area, Square.fromArea(25).side);`,
    breakItCode: `class Counter {\n  static total = 0;\n  constructor() { Counter.total++; }\n}\nnew Counter(); new Counter();\nconsole.log(Counter.total);`,
    breakItPrompt: { fa: 'یه `new Counter()` دیگه بساز و ببین `Counter.total` می‌شه `3`.', en: 'Instantiate one more `Counter` and watch `Counter.total` increment to `3`.' },
    testCode: `expect(new Square(4).area).toBe(16);\nexpect(Square.fromArea(25).side).toBe(5);`,
    hint: { fa: '`get area() { return this.side * this.side; }` و `static fromArea(a) { return new Square(Math.sqrt(a)); }` رو اضافه کن.', en: 'Add `get area()` and `static fromArea(a)`.' },
    quiz: {
      id: 'q-9-5gs-1',
      question: { fa: 'چطور یه متد `static` به اسم `fromJSON` رو روی کلاس `User` صدا می‌زنی؟', en: 'How do you call a static method `fromJSON` on class `User`?' },
      options: [{ fa: '`new User().fromJSON(str)`', en: '`new User().fromJSON(str)`' }, { fa: '`User.fromJSON(str)`', en: '`User.fromJSON(str)`' }, { fa: '`this.static.fromJSON(str)`', en: '`this.static.fromJSON(str)`' }],
      correctIndex: 1,
      explanation: { fa: 'متدهای `static` روی خود کلاس تعریف می‌شن، نه روی نمونه‌ها.', en: 'Static methods live on the constructor/class itself.' },
    },
    quizzes: [
      {
        id: 'q-9-5gs-1',
        question: { fa: 'چطور یه متد `static` به اسم `fromJSON` رو روی کلاس `User` صدا می‌زنی؟', en: 'How do you call a static method `fromJSON` on class `User`?' },
        options: [{ fa: '`new User().fromJSON(str)`', en: '`new User().fromJSON(str)`' }, { fa: '`User.fromJSON(str)`', en: '`User.fromJSON(str)`' }, { fa: '`this.static.fromJSON(str)`', en: '`this.static.fromJSON(str)`' }],
        correctIndex: 1,
        explanation: { fa: 'متدهای `static` روی خود کلاس تعریف می‌شن، نه روی نمونه‌ها.', en: 'Static methods live on the constructor/class itself.' },
      },
      {
        id: 'q-9-5gs-2',
        question: { fa: 'چرا نباید داخل `set name(v)` بنویسیم `this.name = v`؟', en: 'Why must `set name(v)` not write `this.name = v`?' },
        options: [{ fa: 'مقدار رو حذف می‌کنه', en: 'It deletes the property' }, { fa: 'رشته رو عدد می‌کنه', en: 'It converts strings to numbers' }, { fa: 'باعث فراخوانی بی‌نهایت خودش می‌شه', en: 'It triggers infinite recursion' }],
        correctIndex: 2,
        explanation: { fa: 'همیشه از یه فیلد جدا مثل `#name` برای ذخیرهٔ مقدار داخلی استفاده کن.', en: 'Store the value in a separate backing field such as `#name`.' },
      },
    ],
    mdnPath: '/docs/Web/JavaScript/Reference/Functions/get',
  },
  {
    id: 'l-9-7fd',
    chapterId: 'ch-7',
    order: 43,
    minutes: 5,
    title: { fa: 'کپی، ارجاع و قفل کردن آبجکت (`freeze`)', en: 'References, cloning & `Object.freeze`' },
    shortTitle: { fa: 'کپی و freeze', en: 'Copy & freeze' },
    objective: {
      fa: 'فرق ارجاع مشترک، کپی سطحی و کپی عمیق رو بفهمی و با `Object.freeze` داده رو قفل کنی.',
      en: 'Tell references apart from shallow/deep copies and lock constants with `Object.freeze`.',
    },
    explanation: [
      {
        fa: 'تصور کن یه لینک گوگل داک برای دوستت می‌فرستی. تو فایل رو کپی نکردی؛ فقط **آدرس (ارجاع)** همون فایل مشترک رو دادی. توی جاوااسکریپت هم آبجکت‌ها همین‌طورن: وقتی می‌نویسی `const b = a`، یه آبجکت جدید ساخته نمی‌شه؛ هر دو به **یه آبجکت مشترک توی حافظه** اشاره می‌کنن. پس عوض کردن `b.x` روی `a.x` هم اثر می‌ذاره!',
        en: 'Sharing a link to a cloud doc does not duplicate the doc—both people edit the same file. Objects work the same way via **references**: writing `const b = a` does not copy the object; both variables point to the same spot in memory, so changing `b.x` also changes `a.x`.',
      },
      {
        fa: 'همین موضوع باعث می‌شه `{ a: 1 } === { a: 1 }` برابر `false` بشه، چون دو تا آبجکت جدا با دو تا آدرس مختلف توی حافظه هستن. وقتی می‌خوای یه **کپی سطحی** بسازی (فقط لایهٔ اول)، از spread استفاده کن: `const copy = { ...a }`. اما حواست باشه اگه توش آبجکت تودرتو باشه، اون لایهٔ داخلی هنوز مشترکه.',
        en: 'That is also why `{ a: 1 } === { a: 1 }` is `false`—they are two separate objects at different memory addresses. To make a **shallow copy** (top level only), use spread (`{ ...a }`). Just know that nested objects inside it are still shared references.',
      },
      {
        fa: 'برای یه **کپی عمیق** که تمام لایه‌های تودرتو رو کامل مستقل کنه، از تابع مدرن **`structuredClone(a)`** استفاده کن: `const deep = structuredClone(orig)`. حالا هر تغییری روی `deep.meta.v` بدی، `orig.meta.v` دست‌نخورده می‌مونه.',
        en: 'When you need a **deep clone** where every nested object and array is completely independent, use the built-in **`structuredClone(orig)`**. Edits anywhere inside the clone leave the original untouched.',
      },
      {
        fa: 'و یه سوءتفاهم رایج: `const` فقط جلوی عوض کردن خودِ متغیر رو می‌گیره (`user = {}`)، ولی داخل آبجکت بازم قابل تغییره! اگه می‌خوای تنظیمات ثابتت اصلاً عوض نشن، از **`Object.freeze(cfg)`** استفاده کن تا نوشتن یا حذف کلیدهای سطح اولش قفل بشه.',
        en: 'Finally, remember that `const` only stops reassigning the variable—you can still edit properties inside it. To lock top-level properties (for example on config constants), wrap the object with **`Object.freeze(cfg)`**.',
      },
    ],
    keyTakeaways: [
      { fa: '`const` فقط جلوی انتساب مجدد متغیر رو می‌گیره؛ جلوی تغییر داخل آبجکت رو نمی‌گیره!', en: '`const` locks the binding, not the object properties inside.' },
      { fa: '`Object.freeze` سطحی‌ه و آبجکت‌های تودرتو رو فریز نمی‌کنه.', en: '`Object.freeze` is shallow—nested objects stay mutable unless frozen too.' },
    ],
    syntax: `const copy = structuredClone(original);\nconst frozen = Object.freeze({ mode: "prod" });`,
    miniExamples: [
      {
        title: { fa: 'تفاوت ارجاع مشترک و `structuredClone`', en: 'Shared reference vs `structuredClone`' },
        code: `const orig = { meta: { v: 1 } };\nconst deep = structuredClone(orig);\ndeep.meta.v = 2;\nconsole.log(orig.meta.v, deep.meta.v);`,
        expectedOutput: '1 2',
      },
      {
        title: { fa: 'بررسی `Object.isFrozen`', en: 'Checking `Object.freeze`' },
        code: `const roles = Object.freeze({ admin: "ADMIN" });\nconsole.log(Object.isFrozen(roles));`,
        expectedOutput: 'true',
      },
    ],
    gotchas: [
      {
        title: { fa: 'تصور اینکه `const obj = {}` غیرقابل تغییره', en: 'Thinking `const` makes an object immutable' },
        bad: `const user = { role: "guest" };\nuser.role = "admin"; // allowed!\nconsole.log(user.role);`,
        good: `const user = Object.freeze({ role: "guest" });\nconsole.log(Object.isFrozen(user), user.role);`,
        why: { fa: '`const` فقط نمی‌ذاره بنویسی `user = {}`؛ برای قفل کردن کلیدها `Object.freeze` لازمه.', en: '`const` prevents reassignment, while `Object.freeze` locks property writes.' },
      },
      {
        title: { fa: 'تکیه روی کپی سطحی `{ ...orig }` برای آبجکت تودرتو', en: 'Relying on `{ ...orig }` for nested objects' },
        bad: `const orig = { ui: { theme: "dark" } };\nconst shallow = { ...orig };\nshallow.ui.theme = "light";\nconsole.log(orig.ui.theme);`,
        good: `const orig = { ui: { theme: "dark" } };\nconst deep = structuredClone(orig);\ndeep.ui.theme = "light";\nconsole.log(orig.ui.theme);`,
        why: { fa: 'توی کپی سطحی، آبجکت داخلی `ui` هنوز مشترکه و تغییرش `orig` رو هم عوض می‌کنه.', en: 'Shallow spread keeps the nested `ui` object shared between copies.' },
      },
    ],
    walkthrough: [
      { line: 2, note: { fa: '`structuredClone(state)` یه کپی عمیق از کل `state` و آبجکت `ui` داخلش می‌سازه.', en: '`structuredClone(state)` duplicates both outer and nested objects.' } },
      { line: 3, note: { fa: 'تغییر `next.ui.theme` دیگه روی `state` اصلی اثری نمی‌ذاره.', en: 'Mutating `next.ui.theme` leaves the original `state` intact.' } },
      { line: 4, note: { fa: 'نسخهٔ جدید برگردونده می‌شه و نسخهٔ قدیمی دست‌نخورده می‌مونه.', en: 'Returns the updated copy without side effects.' } },
    ],
    starterCode: `function safeUpdate(state, newTheme) {\n  // Return a deep clone of state with ui.theme changed to newTheme (do not mutate state)\n  state.ui.theme = newTheme;\n  return state;\n}\nconst s = { ui: { theme: "dark" } };\nconsole.log(safeUpdate(s, "light").ui.theme, s.ui.theme);`,
    solutionCode: `function safeUpdate(state, newTheme) {\n  const next = structuredClone(state);\n  next.ui.theme = newTheme;\n  return next;\n}\nconst s = { ui: { theme: "dark" } };\nconsole.log(safeUpdate(s, "light").ui.theme, s.ui.theme);`,
    breakItCode: `const a = { x: 1 };\nconst b = { x: 1 };\nconst c = a;\nconsole.log(a === b, a === c);`,
    breakItPrompt: { fa: 'ببین چرا دو آبجکت هم‌شکل `a === b` برابر `false` می‌شه.', en: 'Compare identity equality (`a === b`) vs same reference (`a === c`).' },
    testCode: `const state = { ui: { theme: "dark" } };\nconst next = safeUpdate(state, "light");\nexpect(next.ui.theme).toBe("light");\nexpect(state.ui.theme).toBe("dark");`,
    hint: { fa: 'اول `const next = structuredClone(state);` بگیر و بعد `next.ui.theme = newTheme;` بذار.', en: 'Clone with `structuredClone(state)` before updating `next.ui.theme`.' },
    quiz: {
      id: 'q-9-7fd-1',
      question: { fa: 'مقدار `{ a: 1 } === { a: 1 }` چیه؟', en: 'What is `{ a: 1 } === { a: 1 }`?' },
      options: [{ fa: '`true` چون کلیدها یکسانن', en: '`true` because their keys match' }, { fa: '`false` چون دو آبجکت جدا توی حافظه هستن', en: '`false` because they are two distinct object references' }, { fa: '`undefined`', en: '`undefined`' }],
      correctIndex: 1,
      explanation: { fa: 'آبجکت‌ها بر اساس آدرس حافظه مقایسه می‌شن، نه محتوا.', en: 'Objects compare by reference identity.' },
    },
    quizzes: [
      {
        id: 'q-9-7fd-1',
        question: { fa: 'مقدار `{ a: 1 } === { a: 1 }` چیه؟', en: 'What is `{ a: 1 } === { a: 1 }`?' },
        options: [{ fa: '`true` چون کلیدها یکسانن', en: '`true` because their keys match' }, { fa: '`false` چون دو آبجکت جدا توی حافظه هستن', en: '`false` because they are two distinct object references' }, { fa: '`undefined`', en: '`undefined`' }],
        correctIndex: 1,
        explanation: { fa: 'آبجکت‌ها بر اساس آدرس حافظه مقایسه می‌شن، نه محتوا.', en: 'Objects compare by reference identity.' },
      },
      {
        id: 'q-9-7fd-2',
        question: { fa: 'کدوم روش یه کپی عمیق (deep copy) از آبجکت تودرتو می‌سازه؟', en: 'Which built-in creates a deep clone of nested objects?' },
        options: [{ fa: '`{ ...obj }`', en: '`{ ...obj }`' }, { fa: '`Object.assign({}, obj)`', en: '`Object.assign({}, obj)`' }, { fa: '`structuredClone(obj)`', en: '`structuredClone(obj)`' }],
        correctIndex: 2,
        explanation: { fa: 'spread و `Object.assign` فقط کپی سطحی می‌گیرن.', en: '`structuredClone` clones nested structures deeply.' },
      },
    ],
    mdnPath: '/docs/Web/JavaScript/Reference/Global_Objects/Object/freeze',
  },
];
