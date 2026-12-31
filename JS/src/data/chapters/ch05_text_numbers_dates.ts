import type { Chapter, Lesson } from '../../types';

export const CH05_META: Chapter = {
  id: 'ch-5',
  number: '05',
  title: { fa: 'متن، عدد و تاریخ', en: 'Text, Numbers & Dates' },
  description: {
    fa: 'کار با رشته‌ها، template literals، اعداد و BigInt، ابزارهای `Math`، تاریخ‌ها و عبارات باقاعده (RegExp).',
    en: 'Manipulate strings, template literals, numbers, BigInt, Math helpers, dates, and regular expressions.',
  },
};

export const CH05_LESSONS: Lesson[] = [
  {
    id: 'l-3-1',
    chapterId: 'ch-5',
    order: 23,
    minutes: 6,
    title: { fa: 'متدهای کاربردی رشته (Strings)', en: 'Working with strings' },
    shortTitle: { fa: 'رشته‌ها', en: 'Strings' },
    objective: {
      fa: 'متن رو تمیز کنی، ببری، جایگزین کنی و توش دنبال کلمه بگردی.',
      en: 'Trim, slice, search, split, and replace text using built-in string methods.',
    },
    explanation: [
      {
        fa: 'تقریباً هر چیزی که کاربر توی یه فرم تایپ می‌کنه (اسم، ایمیل، آدرس یا جستجو) به‌صورت **رشته (string)** وارد برنامه‌ت می‌شه — اغلب هم با فاصله‌های اضافهٔ اول و آخر یا حروف بزرگ و کوچیک قاطی! پس تمیز کردن متن جزو کارهای هرروزته.',
        en: 'Almost everything users type—names, emails, search queries—arrives as a **string**, often messy with extra spaces or mixed casing. Cleaning text is an everyday skill.',
      },
      {
        fa: 'توی جاوااسکریپت رشته‌ها **تغییرناپذیر (immutable)** هستن؛ یعنی اگه بنویسی `city.trim()`، خودِ `city` عوض نمی‌شه و یه رشتهٔ تازه برمی‌گرده. پس یا نتیجه‌ش رو بریز توی متغیر جدید، یا متد بعدی رو مستقیم بهش وصل کن.',
        en: 'Strings in JavaScript are **immutable**: calling `city.trim()` never changes `city` in place—it returns a brand-new string. Always capture that return value or chain the next method directly onto it.',
      },
      {
        fa: 'ابزارهای پرکاربردت اینان: `trim()` برای پاک کردن فاصله‌های دو طرف، `toLowerCase()` برای کوچیک کردن حروف، `replaceAll(a, b)` برای عوض کردن همه‌جا، `includes()` برای چک کردن وجود متن و `slice(start, end)` برای بریدن یه تکه از متن. مثل `raw.trim().toLowerCase()`.',
        en: 'Your everyday toolkit: `trim()` strips outer whitespace, `toLowerCase()` normalizes case, `replaceAll(a, b)` swaps every occurrence, `includes()` checks presence, and `slice(start, end)` extracts a substring.',
      },
      {
        fa: 'چون هر متد یه رشتهٔ جدید برمی‌گردونه، می‌تونی همه رو مثل زنجیر پشت هم بچینی (بهش می‌گن **chaining**): `"  Hello JS  ".trim().toLowerCase().replaceAll(" ", "-")` مستقیم می‌شه `"hello-js"`.',
        en: 'Because each method returns a fresh string, you can **chain** calls left to right: `"  Hello JS  ".trim().toLowerCase().replaceAll(" ", "-")` cleanly yields `"hello-js"`.',
      },
    ],
    keyTakeaways: [
      { fa: 'رشته‌ها تغییرناپذیرن؛ همیشه خروجی متد رو ذخیره کن یا زنجیرش کن.', en: 'Strings are immutable; save or chain every method return value.' },
      { fa: 'اندیس کاراکتر اول `0` هست و طول متن با `.length` خونده می‌شه.', en: 'Indexes start at `0` and `.length` counts UTF-16 code units.' },
      { fa: 'متدهای `trim`، `slice`، `includes`، `split` و `replaceAll` کار بیشتر سناریوها رو راه می‌ندازن.', en: '`trim`, `slice`, `includes`, `split`, and `replaceAll` cover most text tasks.' },
    ],
    syntax: `const clean = "  Salam JS  ".trim().toLowerCase().replace("js", "world");`,
    miniExamples: [
      {
        title: { fa: 'زنجیره کردن متدهای رشته', en: 'Chaining string methods' },
        code: `const raw = "  Learn_Out_Loud  ";\nconsole.log(raw.trim().replaceAll("_", " ").toLowerCase());`,
        expectedOutput: 'learn out loud',
      },
      {
        title: { fa: 'جستجو و برش', en: 'Searching and slicing' },
        code: `const email = "sara@example.com";\nconst at = email.indexOf("@");\nconsole.log(email.includes("example"), email.slice(0, at));`,
        expectedOutput: 'true sara',
      },
    ],
    gotchas: [
      {
        title: { fa: 'نادیده گرفتن مقدار برگشتی متد رشته', en: 'Ignoring the returned string' },
        bad: `const city = "  tehran  ";\ncity.trim();\nconsole.log(city.length); // 10!`,
        good: `const city = "  tehran  ".trim();\nconsole.log(city.length); // 6`,
        why: { fa: 'چون رشته تغییرناپذیره، باید خروجی `trim()` رو توی متغیر ذخیره کنی.', en: 'Strings cannot be mutated in place; assign the return value.' },
      },
      {
        title: { fa: 'استفاده از `replace` به‌جای `replaceAll`', en: 'Using `replace` expecting all occurrences to swap' },
        bad: `console.log("a b c".replace(" ", "-")); // "a-b c"`,
        good: `console.log("a b c".replaceAll(" ", "-")); // "a-b-c"`,
        why: { fa: 'متد `replace` با رشتهٔ ساده فقط اولین مورد رو عوض می‌کنه، نه همه‌رو.', en: 'Passing a plain string to `replace` swaps only the first match.' },
      },
    ],
    walkthrough: [
      { line: 1, note: { fa: 'تابع `makeSlug` عنوان خام کاربر رو می‌گیره.', en: '`makeSlug` accepts the raw title string.' } },
      { line: 2, note: { fa: 'به‌ترتیب فاصله‌های اطراف پاک می‌شن، حروف کوچیک می‌شن و فاصله‌های میانی با `-` عوض می‌شن.', en: 'Trim whitespace, lowercase letters, and replace spaces with hyphens.' } },
      { line: 4, note: { fa: 'خروجی `"hello-world-js"` توی کنسول چاپ می‌شه.', en: 'Logs `"hello-world-js"`.' } },
    ],
    starterCode: `function makeSlug(title) {\n  // Trim spaces, lowercase, and replace spaces with "-"\n  return title;\n}\nconsole.log(makeSlug("  Hello World JS  "));`,
    solutionCode: `function makeSlug(title) {\n  return title.trim().toLowerCase().replaceAll(" ", "-");\n}\nconsole.log(makeSlug("  Hello World JS  "));`,
    breakItCode: `const word = "javascript";\nconsole.log(word.slice(0, 4), word.slice(-6));`,
    breakItPrompt: { fa: 'ببین `slice(-6)` چطوری از انتهای رشته می‌شماره.', en: 'Try changing `-6` to `-3` to see negative slicing from the end.' },
    testCode: `expect(makeSlug("  Hello World JS  ")).toBe("hello-world-js");\nexpect(makeSlug("Clean Code")).toBe("clean-code");`,
    hint: { fa: 'متدهای `.trim().toLowerCase().replaceAll(" ", "-")` رو پشت هم صدا بزن.', en: 'Chain `.trim().toLowerCase().replaceAll(" ", "-")`.' },
    quiz: {
      id: 'q-3-1-1',
      question: { fa: 'خروجی `"  hi  ".trim().toUpperCase()` چیه؟', en: 'What does `"  hi  ".trim().toUpperCase()` return?' },
      options: [{ fa: '`"  HI  "`', en: '`"  HI  "`' }, { fa: '`"HI"`', en: '`"HI"`' }, { fa: '`"hi"`', en: '`"hi"`' }],
      correctIndex: 1,
      explanation: { fa: 'اول فاصله‌های اطراف پاک می‌شن و بعد حروف بزرگ می‌شن.', en: '`trim()` strips outer spaces before `toUpperCase()` uppercases it.' },
    },
    quizzes: [
      {
        id: 'q-3-1-1',
        question: { fa: 'خروجی `"  hi  ".trim().toUpperCase()` چیه؟', en: 'What does `"  hi  ".trim().toUpperCase()` return?' },
        options: [{ fa: '`"  HI  "`', en: '`"  HI  "`' }, { fa: '`"HI"`', en: '`"HI"`' }, { fa: '`"hi"`', en: '`"hi"`' }],
        correctIndex: 1,
        explanation: { fa: 'اول فاصله‌های اطراف پاک می‌شن و بعد حروف بزرگ می‌شن.', en: '`trim()` strips outer spaces before `toUpperCase()` uppercases it.' },
      },
      {
        id: 'q-3-1-2',
        question: { fa: 'آیا `str.replace("a", "b")` خودِ متغیر `str` رو عوض می‌کنه؟', en: 'Does `str.replace("a", "b")` mutate `str`?' },
        options: [{ fa: 'بله، همون لحظه تغییرش می‌ده', en: 'Yes, it mutates in place' }, { fa: 'فقط برای `let`', en: 'Only for `let` variables' }, { fa: 'نه، رشته تغییرناپذیره و مقدار جدید برمی‌گردونه', en: 'No, strings are immutable and it returns a new string' }],
        correctIndex: 2,
        explanation: { fa: 'همهٔ متدهای رشته غیرمخرب هستن.', en: 'Every string method returns a new value instead of mutating.' },
      },
    ],
    mdnPath: '/docs/Web/JavaScript/Reference/Global_Objects/String',
  },
  {
    id: 'l-3-3',
    chapterId: 'ch-5',
    order: 24,
    minutes: 4,
    title: { fa: 'قالب‌های رشته‌ای (Template Literals)', en: 'Template literals' },
    shortTitle: { fa: 'Template Literals', en: 'Template literals' },
    objective: {
      fa: 'با بک‌تیک (`` ` ``) متغیرها و متن‌های چندخطی رو راحت و خوانا بنویسی.',
      en: 'Embed expressions and multi-line text cleanly using backticks and `${...}`.',
    },
    explanation: [
      {
        fa: 'تصور کن می‌خوای یه رسید چاپ کنی: `name + ": " + count + " item(s) - $" + (count * unitPrice)`. وقتی `+` و فاصله و نقل‌قول زیاد می‌شه، سریع یه فاصله یادت می‌ره و خوندن کد عذاب‌آور می‌شه.',
        en: 'Imagine formatting a receipt as `name + ": " + count + " item(s) - $" + (count * unitPrice)`. Juggling `+` signs, quotes, and spaces makes typos easy and code hard to read.',
      },
      {
        fa: 'راه‌حل مدرن استفاده از **بک‌تیک (`` ` ``)** هست که بهش می‌گن **template literal**. داخل بک‌تیک هر عبارتی رو توی **`${...}`** بذاری، جاوااسکریپت خودش محاسبه‌ش می‌کنه و جاش می‌ذاره؛ مثل `` `${name}: ${count} item(s) - $${count * unitPrice}` ``.',
        en: 'Modern JS uses backticks (`` ` ``) called **template literals**. Put any JavaScript expression inside **`${...}`** and it gets evaluated and dropped right into the string.',
      },
      {
        fa: 'داخل `${...}` فقط اسم متغیر محدود نیست — می‌تونی جمع و ضرب، صدا زدن تابع یا حتی عملگر سه‌تایی بذاری: `` `Status: ${ok ? "pass" : "fail"}` ``. فقط حواست باشه نقل‌قول معمولی (`"` یا `\'`) این قابلیت رو نداره!',
        en: 'Any expression works inside `${...}`—arithmetic, function calls, or ternaries like `` `Status: ${ok ? "pass" : "fail"}` ``. Remember regular single or double quotes never interpolate `${}`.',
      },
      {
        fa: 'مزیت دوم بک‌تیک، متن‌های **چندخطیه**: هر اینتری که وسط بک‌تیک بزنی دقیقاً توی رشته حفظ می‌شه و دیگه لازم نیست برای هر خط جدید `\\n` تایپ کنی.',
        en: 'A second perk is natural **multi-line** strings: line breaks inside backticks stay intact with no manual `\\n` escapes needed.',
      },
    ],
    keyTakeaways: [
      { fa: 'برای کار کردن `${...}` حتماً دور متن بک‌تیک (`` ` ``) بذار.', en: 'Only backticks enable `${...}` interpolation.' },
      { fa: 'هر عبارت معتبر جاوااسکریپت داخل `${...}` قابل اجراست.', en: 'Any valid JavaScript expression works inside `${...}`.' },
      { fa: 'خط جدید داخل بک‌تیک عیناً حفظ می‌شه.', en: 'Newlines inside backticks are preserved verbatim.' },
    ],
    syntax: 'const msg = `Hi ${name}, total is ${price * qty}`;',
    miniExamples: [
      {
        title: { fa: 'درج عبارت داخل متن', en: 'Interpolating expressions' },
        code: 'const item = "tea";\nconst qty = 3;\nconst price = 15;\nconsole.log(`${qty}x ${item} = ${qty * price}`);',
        expectedOutput: '3x tea = 45',
      },
      {
        title: { fa: 'متن چندخطی', en: 'Multi-line string' },
        code: 'const card = `Line 1\nLine 2`;\nconsole.log(card.split("\\n").length);',
        expectedOutput: '2',
      },
    ],
    gotchas: [
      {
        title: { fa: 'نوشتن `${}` داخل کوتیشن معمولی', en: 'Using `${}` inside regular quotes' },
        bad: `const user = "Mina";\nconsole.log("Hi \${user}");`,
        good: 'const user = "Mina";\nconsole.log(`Hi ${user}`);',
        why: { fa: 'فقط بک‌تیک (`` ` ``) قابلیت جایگزینی `${}` رو داره.', en: 'Only backticks enable interpolation.' },
      },
      {
        title: { fa: 'جا انداختن علامت `$` قبل از آکولاد', en: 'Forgetting `$` before `{}`' },
        bad: 'const name = "Ali";\nconsole.log(`Hi {name}`); // "Hi {name}"',
        good: 'const name = "Ali";\nconsole.log(`Hi ${name}`); // "Hi Ali"',
        why: { fa: 'بدون `$`، آکولادها متن معمولی حساب می‌شن و متغیر جایگزین نمی‌شه.', en: 'Without `$`, `{name}` is printed as literal text.' },
      },
    ],
    walkthrough: [
      { line: 1, note: { fa: 'تابع سه ورودی `name`، `count` و `unitPrice` می‌گیره.', en: 'Accept name, count, and unit price.' } },
      { line: 2, note: { fa: 'با بک‌تیک و `${...}` متن رسید همراه با حاصل ضرب `count * unitPrice` ساخته می‌شه.', en: 'Format the receipt cleanly with backticks and `${count * unitPrice}`.' } },
      { line: 4, note: { fa: 'خروجی `"Ali: 2 item(s) - $30"` چاپ می‌شه.', en: 'Logs `"Ali: 2 item(s) - $30"`.' } },
    ],
    starterCode: `function formatReceipt(name, count, unitPrice) {\n  // Return e.g. "Ali: 2 item(s) - $30"\n  return "";\n}\nconsole.log(formatReceipt("Ali", 2, 15));`,
    solutionCode: 'function formatReceipt(name, count, unitPrice) {\n  return `${name}: ${count} item(s) - $${count * unitPrice}`;\n}\nconsole.log(formatReceipt("Ali", 2, 15));',
    breakItCode: 'const n = 4;\nconsole.log(`n is ${n}, doubled is ${n * 2}`);',
    breakItPrompt: { fa: 'عبارت سه‌تایی `${n % 2 === 0 ? "even" : "odd"}` رو به انتهای رشته اضافه کن.', en: 'Append `${n % 2 === 0 ? "even" : "odd"}` to test expressions inside `${}`.' },
    testCode: `expect(formatReceipt("Ali", 2, 15)).toBe("Ali: 2 item(s) - $30");\nexpect(formatReceipt("Sara", 3, 10)).toBe("Sara: 3 item(s) - $30");`,
    hint: { fa: 'رشته رو داخل بک‌تیک بنویس و `${name}` و `${count}` و `${count * unitPrice}` رو بذار.', en: 'Use backticks with `${name}`, `${count}`, and `${count * unitPrice}`.' },
    quiz: {
      id: 'q-3-3-1',
      question: { fa: 'برای کار کردن `${name}` باید از چه علامتی دور رشته استفاده کنی؟', en: 'Which quotes enable `${name}` interpolation?' },
      options: [{ fa: 'کوتیشن تکی (`\'`)', en: 'Single quotes (`\'`)' }, { fa: 'کوتیشن دوتایی (`"`)', en: 'Double quotes (`"`)' }, { fa: 'بک‌تیک (`` ` ``)', en: 'Backticks (`` ` ``)' }],
      correctIndex: 2,
      explanation: { fa: 'Template literal فقط با بک‌تیک کار می‌کنه.', en: 'Only backticks create template literals.' },
    },
    quizzes: [
      {
        id: 'q-3-3-1',
        question: { fa: 'برای کار کردن `${name}` باید از چه علامتی دور رشته استفاده کنی؟', en: 'Which quotes enable `${name}` interpolation?' },
        options: [{ fa: 'کوتیشن تکی (`\'`)', en: 'Single quotes (`\'`)' }, { fa: 'کوتیشن دوتایی (`"`)', en: 'Double quotes (`"`)' }, { fa: 'بک‌تیک (`` ` ``)', en: 'Backticks (`` ` ``)' }],
        correctIndex: 2,
        explanation: { fa: 'Template literal فقط با بک‌تیک کار می‌کنه.', en: 'Only backticks create template literals.' },
      },
      {
        id: 'q-3-3-2',
        question: { fa: 'خروجی `` `2+2=${2+2}` `` چیه؟', en: 'What does `` `2+2=${2+2}` `` evaluate to?' },
        options: [{ fa: '`"2+2=4"`', en: '`"2+2=4"`' }, { fa: '`"2+2=${2+2}"`', en: '`"2+2=${2+2}"`' }, { fa: '`"4=4"`', en: '`"4=4"`' }],
        correctIndex: 0,
        explanation: { fa: 'بخش بیرون از `${}` ثابت می‌مونه و داخلش محاسبه می‌شه.', en: 'Plain text stays literal while `${2+2}` evaluates to `4`.' },
      },
    ],
    mdnPath: '/docs/Web/JavaScript/Reference/Template_literals',
  },
  {
    id: 'l-2-2',
    chapterId: 'ch-5',
    order: 25,
    minutes: 5,
    title: { fa: 'اعداد، دقت اعشاری و `BigInt`', en: 'Numbers, precision & `BigInt`' },
    shortTitle: { fa: 'اعداد و BigInt', en: 'Numbers & BigInt' },
    objective: {
      fa: 'قالب‌بندی اعداد با `toFixed`، تشخیص `NaN` و استفاده از `BigInt` برای اعداد خیلی بزرگ رو یاد بگیری.',
      en: 'Format numbers safely, detect `NaN`, handle decimal rounding, and use `BigInt` for huge integers.',
    },
    explanation: [
      {
        fa: 'یه بار `0.1 + 0.2 === 0.3` رو امتحان کن — خروجی `false` می‌شه! نه این‌که جاوااسکریپت اشتباه کرده باشه؛ کامپیوتر عددها رو توی مبنای ۲ نگه می‌داره و بعضی کسرهای دهدهی مثل `0.1` توی دودویی دقیق نمایش داده نمی‌شن، پس حاصل می‌شه `0.30000000000000004`.',
        en: 'Try checking `0.1 + 0.2 === 0.3`—it returns `false`! Computers store 64-bit binary floats where fractions like `0.1` repeat slightly, yielding `0.30000000000000004`.',
      },
      {
        fa: 'برای محاسبه‌های مالی (مثل فاکتور یا قیمت) یا عدد رو به واحد کوچیک‌تر و صحیح تبدیل کن (مثلاً سنت یا ریال)، یا موقع نمایش با **`toFixed(2)`** گرد کن. فقط یادت باشه `toFixed(2)` یه **رشته** برمی‌گردونه (`"0.30"`)، پس اگه هنوز می‌خوای عدد باشه بپیچش توی `Number(...)`.',
        en: 'For money, store whole minor units (cents) or round at display time with **`toFixed(2)`**. Remember `toFixed(2)` returns a **string** (`"0.30"`), so wrap it in `Number(...)` if you still need math.',
      },
      {
        fa: 'وقتی یه عملیات عددی بی‌معنی انجام بدی (مثل `Number("abc")`)، خروجی **`NaN`** می‌شه. تنها ویژگی عجیب `NaN` اینه که حتی با خودش هم برابر نیست (`NaN === NaN` می‌شه `false`). پس برای چک کردنش همیشه بنویس `Number.isNaN(x)`.',
        en: 'Failed math or parsing produces **`NaN`**, which famously is not equal even to itself (`NaN === NaN` is `false`). Always check with `Number.isNaN(x)`.',
      },
      {
        fa: 'اگه عدد صحیح خیلی بزرگ‌تر از `Number.MAX_SAFE_INTEGER` (حدود ۹ کوادریلیون) داری، تهش یه `n` بذار تا **`BigInt`** شه؛ مثلاً `9007199254740993n`. فقط نمی‌تونی `BigInt` رو مستقیم با عدد معمولی جمع بزنی — اول باید هم‌نوع شن.',
        en: 'For exact integers past `Number.MAX_SAFE_INTEGER`, append `n` to make a **`BigInt`**. Just avoid mixing `BigInt` and regular `number` in the same arithmetic expression without converting first.',
      },
    ],
    keyTakeaways: [
      { fa: 'برای پول از اعداد صحیح (مثل سنت/ریال) یا گرد کردن با `toFixed` استفاده کن.', en: 'Store money as integers or round when displaying.' },
      { fa: '`toFixed(2)` همیشه **رشته** برمی‌گردونه، نه عدد.', en: '`toFixed(2)` returns a string, not a number.' },
      { fa: 'برای چک کردن `NaN` همیشه از `Number.isNaN(x)` استفاده کن.', en: 'Use `Number.isNaN(x)` instead of `x === NaN`.' },
    ],
    syntax: `const price = (0.1 + 0.2).toFixed(2); // "0.30"\nconst huge = 9007199254740993n + 1n;`,
    miniExamples: [
      {
        title: { fa: 'جمع اعشاری و `toFixed`', en: 'Floating-point quirk & `toFixed`' },
        code: `console.log(0.1 + 0.2 === 0.3);\nconsole.log((0.1 + 0.2).toFixed(2));`,
        expectedOutput: 'false\n0.30',
      },
      {
        title: { fa: 'دقت کامل با `BigInt`', en: 'Exact huge integers with `BigInt`' },
        code: `const a = 9007199254740993n;\nconsole.log(a + 2n, typeof a);`,
        expectedOutput: '9007199254740995n bigint',
      },
    ],
    gotchas: [
      {
        title: { fa: 'مقایسه مستقیم با `NaN`', en: 'Comparing directly to `NaN`' },
        bad: `const val = Number("oops");\nconsole.log(val === NaN);`,
        good: `const val = Number("oops");\nconsole.log(Number.isNaN(val));`,
        why: { fa: '`NaN` تنها مقداریه که حتی با خودش هم برابر نیست!', en: '`NaN === NaN` is always `false` in IEEE 754.' },
      },
      {
        title: { fa: 'جمع مستقیم `BigInt` با `number`', en: 'Mixing `BigInt` and `number`' },
        bad: `const big = 10n;\nconsole.log(big + 5); // TypeError!`,
        good: `const big = 10n;\nconsole.log(big + 5n); // 15n`,
        why: { fa: 'جاوااسکریپت اجازه نمی‌ده `BigInt` و `number` رو مستقیم توی یه جمع قاطی کنی.', en: 'You cannot mix `BigInt` and `number` operands without explicit conversion.' },
      },
    ],
    walkthrough: [
      { line: 2, note: { fa: 'اگه مخرج صفر باشه به‌جای `Infinity` مقدار `null` برمی‌گردونیم.', en: 'Return `null` instead of `Infinity` when dividing by zero.' } },
      { line: 3, note: { fa: 'خروجی `toFixed(2)` رشته‌ست؛ با `Number(...)` برش می‌گردونیم به عدد.', en: 'Convert the formatted string from `toFixed(2)` back to a `Number`.' } },
    ],
    starterCode: `function safeDivide(a, b) {\n  // Return null if b === 0, else rounded to 2 decimals as a Number\n  return a / b;\n}\nconsole.log(safeDivide(10, 3));`,
    solutionCode: `function safeDivide(a, b) {\n  if (b === 0) return null;\n  return Number((a / b).toFixed(2));\n}\nconsole.log(safeDivide(10, 3));`,
    breakItCode: `console.log(10n + 5);`,
    breakItPrompt: { fa: 'ببین چه `TypeError`ی می‌گیری و عدد دوم رو هم با `n` بنویس.', en: 'See the `TypeError` for mixing `BigInt` and `number`, then change `5` to `5n`.' },
    testCode: `expect(safeDivide(10, 3)).toBe(3.33);\nexpect(safeDivide(10, 0)).toBe(null);\nexpect(safeDivide(5, 2)).toBe(2.5);`,
    hint: { fa: 'اگه `b === 0` بود `null` برگردون وگرنه `Number((a / b).toFixed(2))`.', en: 'Guard `if (b === 0) return null;` and wrap `toFixed(2)` in `Number(...)`.' },
    quiz: {
      id: 'q-2-2-1',
      question: { fa: 'نوع خروجی `(3.1415).toFixed(2)` چیه؟', en: 'What is `typeof (3.1415).toFixed(2)`?' },
      options: [{ fa: '`"number"`', en: '`"number"`' }, { fa: '`"string"`', en: '`"string"`' }, { fa: '`"boolean"`', en: '`"boolean"`' }],
      correctIndex: 1,
      explanation: { fa: '`toFixed` همیشه یه رشته برمی‌گردونه.', en: '`toFixed` returns a formatted string.' },
    },
    quizzes: [
      {
        id: 'q-2-2-1',
        question: { fa: 'نوع خروجی `(3.1415).toFixed(2)` چیه؟', en: 'What is `typeof (3.1415).toFixed(2)`?' },
        options: [{ fa: '`"number"`', en: '`"number"`' }, { fa: '`"string"`', en: '`"string"`' }, { fa: '`"boolean"`', en: '`"boolean"`' }],
        correctIndex: 1,
        explanation: { fa: '`toFixed` همیشه یه رشته برمی‌گردونه.', en: '`toFixed` returns a formatted string.' },
      },
      {
        id: 'q-2-2-2',
        question: { fa: 'برای تشخیص `NaN` کدوم روش مطمئن‌تره؟', en: 'Which reliably checks for `NaN`?' },
        options: [{ fa: '`x === NaN`', en: '`x === NaN`' }, { fa: '`typeof x === "NaN"`', en: '`typeof x === "NaN"`' }, { fa: '`Number.isNaN(x)`', en: '`Number.isNaN(x)`' }],
        correctIndex: 2,
        explanation: { fa: '`Number.isNaN` تبدیل نوع ناخواسته انجام نمی‌ده و دقیق کار می‌کنه.', en: '`Number.isNaN` avoids coercion and returns `true` only for `NaN`.' },
      },
    ],
    mdnPath: '/docs/Web/JavaScript/Reference/Global_Objects/Number',
  },
  {
    id: 'l-4-8np',
    chapterId: 'ch-5',
    order: 26,
    minutes: 4,
    title: { fa: 'ابزارهای ریاضی (`Math`)', en: 'The `Math` object' },
    shortTitle: { fa: '`Math`', en: '`Math`' },
    objective: {
      fa: 'گرد کردن، بیشینه/کمینه، قدر مطلق و ساخت عدد تصادفی صحیح توی یه بازه رو انجام بدی.',
      en: 'Round numbers, find min/max values, and generate random integers within a range.',
    },
    explanation: [
      {
        fa: 'برای کارهایی مثل انداختن تاس، محدود کردن نوار صدا بین ۰ تا ۱۰۰ یا گرد کردن قیمت تخفیف‌خورده لازم نیست فرمول ریاضی از صفر بنویسی. شیء آمادهٔ **`Math`** همهٔ این ابزارها رو یک‌جا در اختیارت می‌ذاره.',
        en: 'For tasks like rolling dice, clamping a volume slider between 0 and 100, or rounding discounted prices, JavaScript ships a built-in **`Math`** toolbox so you never rewrite basic formulas.',
      },
      {
        fa: 'سه روش اصلی گرد کردن رو بشناس: `Math.floor(4.7)` همیشه رو به پایین می‌ره (`4`)، `Math.ceil(4.1)` همیشه رو به بالا (`5`) و `Math.round(4.7)` به نزدیک‌ترین عدد صحیح (`5`). `Math.abs(-8)` هم قدر مطلق (`8`) رو می‌ده.',
        en: 'Know the three rounding helpers: `Math.floor(4.7)` drops down (`4`), `Math.ceil(4.1)` climbs up (`5`), and `Math.round(4.7)` picks the nearest integer (`5`). `Math.abs(-8)` yields `8`.',
      },
      {
        fa: 'برای پیدا کردن کوچک‌ترین و بزرگ‌ترین عدد، `Math.min` و `Math.max` رو داریم. اگه عددها داخل یه آرایه باشن، مستقیم نمی‌تونی آرایه رو بدی؛ باید با سه نقطه (**spread**) بازشون کنی: `Math.max(...temps)`.',
        en: '`Math.min` and `Math.max` take separate numeric arguments. When numbers sit inside an array, unpack them with spread syntax: `Math.max(...temps)`.',
      },
      {
        fa: 'تابع `Math.random()` عددی تصادفی بین `0` (شامل) تا `1` (غیردرگیر) می‌سازه. برای یه عدد صحیح تصادفی بین `min` و `max`، این فرمول استاندارد رو همیشه به کار ببر: `Math.floor(Math.random() * (max - min + 1)) + min`.',
        en: '`Math.random()` returns a float in `[0, 1)`. For a random whole number between `min` and `max` inclusive, use `Math.floor(Math.random() * (max - min + 1)) + min`.',
      },
    ],
    keyTakeaways: [
      { fa: '`Math.floor` پایین، `Math.ceil` بالا و `Math.round` به نزدیک‌ترین عدد صحیح گرد می‌کنه.', en: '`floor` rounds down, `ceil` up, and `round` to nearest.' },
      { fa: 'برای دادن آرایه به `Math.max` از spread استفاده کن: `Math.max(...nums)`.', en: 'Spread arrays when passing them to `Math.max(...nums)`.' },
      { fa: '`Math.random()` عددی توی بازهٔ `[0, 1)` تولید می‌کنه.', en: '`Math.random()` produces a float in `[0, 1)`.' },
    ],
    syntax: `const roll = Math.floor(Math.random() * 6) + 1;\nconst capped = Math.min(100, Math.max(0, value));`,
    miniExamples: [
      {
        title: { fa: 'تفاوت `floor`، `round` و `ceil`', en: '`floor`, `round`, and `ceil`' },
        code: `console.log(Math.floor(4.7), Math.round(4.7), Math.ceil(4.1));`,
        expectedOutput: '4 5 5',
      },
      {
        title: { fa: 'بیشینه و کمینهٔ یه آرایه', en: 'Min and max from an array' },
        code: `const temps = [18, 25, 14, 31];\nconsole.log(Math.min(...temps), Math.max(...temps));`,
        expectedOutput: '14 31',
      },
    ],
    gotchas: [
      {
        title: { fa: 'پاس دادن مستقیم آرایه به `Math.max`', en: 'Passing an array directly to `Math.max`' },
        bad: `console.log(Math.max([2, 8, 5])); // NaN`,
        good: `console.log(Math.max(...[2, 8, 5])); // 8`,
        why: { fa: '`Math.max` آرگومان‌های جدا می‌خواد، نه یه آرایه؛ بدون `...` خروجی `NaN` می‌شه.', en: '`Math.max` expects separate numeric arguments, so spread the array with `...`.' },
      },
      {
        title: { fa: 'ساختن تاس با `Math.round` به‌جای `Math.floor`', en: 'Using `Math.round` for dice rolls' },
        bad: `const die = Math.round(Math.random() * 6); // can be 0!`,
        good: `const die = Math.floor(Math.random() * 6) + 1; // 1..6`,
        why: { fa: 'با `Math.round` هم ممکنه `0` دربیاد و هم احتمال عددهای وسطی دو برابر شه.', en: '`Math.round` biases edge values and can yield `0`.' },
      },
    ],
    walkthrough: [
      { line: 1, note: { fa: 'تابع `clamp` عدد `num` رو بین `min` و `max` قفل می‌کنه.', en: '`clamp` restricts `num` to `[min, max]`.' } },
      { line: 2, note: { fa: 'اول `Math.max(min, num)` کف بازه و بعد `Math.min(max, ...)` سقف بازه رو اعمال می‌کنه.', en: 'Apply the lower bound with `Math.max`, then cap with `Math.min`.' } },
      { line: 4, note: { fa: 'مقدار `150` به سقف `100` محدود می‌شه.', en: '`150` clamps to `100`.' } },
    ],
    starterCode: `function clamp(num, min, max) {\n  // Keep num within [min, max]\n  return num;\n}\nconsole.log(clamp(150, 0, 100));`,
    solutionCode: `function clamp(num, min, max) {\n  return Math.min(max, Math.max(min, num));\n}\nconsole.log(clamp(150, 0, 100));`,
    breakItCode: `console.log(Math.floor(Math.random() * 6) + 1);`,
    breakItPrompt: { fa: 'بازه رو عوض کن و با `10` تا `20` امتحان کن.', en: 'Adjust the formula to generate numbers from `10` to `20` inclusive.' },
    testCode: `expect(clamp(150, 0, 100)).toBe(100);\nexpect(clamp(-5, 0, 100)).toBe(0);\nexpect(clamp(42, 0, 100)).toBe(42);`,
    hint: { fa: 'از ترکیب `Math.min(max, Math.max(min, num))` استفاده کن.', en: 'Combine `Math.min(max, Math.max(min, num))`.' },
    quiz: {
      id: 'q-4-8np-1',
      question: { fa: 'خروجی `Math.ceil(3.01)` چیه؟', en: 'What is `Math.ceil(3.01)`?' },
      options: [{ fa: '`3`', en: '`3`' }, { fa: '`3.1`', en: '`3.1`' }, { fa: '`4`', en: '`4`' }],
      correctIndex: 2,
      explanation: { fa: '`ceil` هر عدد اعشاری رو به عدد صحیح بالاتر گرد می‌کنه.', en: '`ceil` always rounds up to the next integer.' },
    },
    quizzes: [
      {
        id: 'q-4-8np-1',
        question: { fa: 'خروجی `Math.ceil(3.01)` چیه؟', en: 'What is `Math.ceil(3.01)`?' },
        options: [{ fa: '`3`', en: '`3`' }, { fa: '`3.1`', en: '`3.1`' }, { fa: '`4`', en: '`4`' }],
        correctIndex: 2,
        explanation: { fa: '`ceil` هر عدد اعشاری رو به عدد صحیح بالاتر گرد می‌کنه.', en: '`ceil` always rounds up to the next integer.' },
      },
      {
        id: 'q-4-8np-2',
        question: { fa: 'چطور بیشینهٔ آرایهٔ `nums` رو بگیریم؟', en: 'How do you find the largest number in `nums`?' },
        options: [{ fa: '`Math.max(...nums)`', en: '`Math.max(...nums)`' }, { fa: '`Math.max(nums)`', en: '`Math.max(nums)`' }, { fa: '`nums.max()`', en: '`nums.max()`' }],
        correctIndex: 0,
        explanation: { fa: 'عملگر spread عناصر آرایه رو به‌عنوان آرگومان جدا می‌فرسته.', en: 'Spread turns the array elements into individual arguments.' },
      },
    ],
    mdnPath: '/docs/Web/JavaScript/Reference/Global_Objects/Math',
  },
  {
    id: 'l-2-4',
    chapterId: 'ch-5',
    order: 27,
    minutes: 5,
    title: { fa: 'تاریخ و زمان (`Date`)', en: 'Dates & timestamps' },
    shortTitle: { fa: 'تاریخ (Date)', en: 'Dates' },
    objective: {
      fa: 'تاریخ بسازی، قالب استاندارد ISO بگیری و فاصلهٔ دو تاریخ رو به روز حساب کنی.',
      en: 'Create dates, format ISO strings, and compute day differences safely.',
    },
    explanation: [
      {
        fa: 'تصور کن می‌خوای بفهمی تا پایان یه اشتراک یا موعد تحویل پروژه چند روز مونده. اگه بخوای ماه‌های ۳۰ و ۳۱ روزه و سال کبیسه رو دستی حساب کنی کلافه می‌شی. شیء **`Date`** همهٔ این‌ها رو توی یه عدد ساده جمع می‌کنه.',
        en: 'Suppose you want to know how many days remain until a subscription ends. Counting 30-day months and leap years manually is painful. JavaScript’s **`Date`** handles calendar math using one simple number.',
      },
      {
        fa: 'توی پشت‌صحنه، هر `Date` تعداد میلی‌ثانیه‌های سپری‌شده از ۱ ژانویهٔ ۱۹۷۰ (UTC) رو نگه می‌داره (بهش می‌گن **timestamp**). به همین خاطر تفاضل دوتا تاریخ (`end - start`) مستقیماً می‌شه میلی‌ثانیه؛ تقسیمش کنی بر `86_400_000` تعداد روزها رو می‌گیری!',
        en: 'Under the hood, a `Date` stores milliseconds since January 1, 1970 UTC (a **timestamp**). Subtracting two dates gives milliseconds; divide by `86_400_000` to get days.',
      },
      {
        fa: 'معروف‌ترین تلهٔ `Date` اینه که **ماه‌ها از `0` شروع می‌شن**: ژانویه `0` هست، مارس `2` و دسامبر `11`! پس هر وقت `getMonth()` یا `getUTCMonth()` می‌خونی، یه `+ 1` بذار تا ماه انسانی بگیری.',
        en: 'The #1 `Date` trap is that **months start at `0`**: January is `0` and December is `11`. Always add `1` when turning `getMonth()` into a human-readable month.',
      },
      {
        fa: 'برای ذخیره یا فرستادن تاریخ به سرور همیشه از **`toISOString()`** استفاده کن تا منطقهٔ زمانی واضح باشه؛ برای نشون دادنش به کاربر (حتی با تقویم فارسی!) هم `Intl.DateTimeFormat("fa-IR").format(now)` معرکه عمل می‌کنه.',
        en: 'Use **`toISOString()`** whenever saving or transmitting dates so timezones stay unambiguous. For displaying dates to users, let `Intl.DateTimeFormat` format them in the user’s locale.',
      },
    ],
    keyTakeaways: [
      { fa: 'ماه‌ها توی `Date` از `0` (ژانویه) تا `11` (دسامبر) هستن.', en: 'Months run from `0` (January) to `11` (December).' },
      { fa: '`Date.now()` سریع‌ترین راه برای گرفتن timestamp فعلیه.', en: '`Date.now()` returns the current epoch time in milliseconds.' },
      { fa: 'برای ذخیره یا ارسال تاریخ از `toISOString()` و برای نمایش از `Intl.DateTimeFormat` استفاده کن.', en: 'Store with `toISOString()` and display with `Intl.DateTimeFormat`.' },
    ],
    syntax: `const d = new Date("2025-05-10T00:00:00Z");\nconsole.log(d.getUTCFullYear(), d.getUTCMonth() + 1);`,
    miniExamples: [
      {
        title: { fa: 'استخراج سال، ماه و روز (UTC)', en: 'Reading UTC date parts' },
        code: `const d = new Date("2025-03-21T00:00:00Z");\nconsole.log(d.getUTCFullYear(), d.getUTCMonth() + 1, d.getUTCDate());`,
        expectedOutput: '2025 3 21',
      },
      {
        title: { fa: 'تفاوت دو تاریخ به روز', en: 'Days between two dates' },
        code: `const start = new Date("2025-01-01T00:00:00Z");\nconst end = new Date("2025-01-11T00:00:00Z");\nconst days = (end - start) / 86_400_000;\nconsole.log(days);`,
        expectedOutput: '10',
      },
    ],
    gotchas: [
      {
        title: { fa: 'فراموش کردن `+ 1` برای `getMonth()`', en: 'Forgetting `+ 1` on `getMonth()`' },
        bad: `const d = new Date(Date.UTC(2025, 0, 15));\nconsole.log("Month:", d.getUTCMonth()); // 0!`,
        good: `const d = new Date(Date.UTC(2025, 0, 15));\nconsole.log("Month:", d.getUTCMonth() + 1); // 1`,
        why: { fa: 'ژانویه توی `Date` عدد `0` هست، نه `1`.', en: 'Months run from `0` (Jan) to `11` (Dec).' },
      },
      {
        title: { fa: 'استفاده از `getDay()` به‌جای `getDate()` برای روز ماه', en: 'Confusing `getDay()` with `getDate()`' },
        bad: `const d = new Date("2025-05-15T00:00:00Z");\nconsole.log(d.getUTCDay()); // 4 (Thursday, not 15!)`,
        good: `const d = new Date("2025-05-15T00:00:00Z");\nconsole.log(d.getUTCDate()); // 15`,
        why: { fa: '`getDay()` شمارهٔ روز هفته (۰ تا ۶) رو می‌ده، نه روز ماه رو.', en: '`getDay()` returns the weekday (0–6); use `getDate()` for day-of-month.' },
      },
    ],
    walkthrough: [
      { line: 2, note: { fa: 'دوتا تاریخ ISO رو کم می‌کنیم و با `Math.abs` علامت منفی رو برمی‌داریم.', en: 'Subtract the two dates and take `Math.abs` for order independence.' } },
      { line: 3, note: { fa: 'تعداد میلی‌ثانیه‌های یه روز (`86_400_000`) رو تقسیم و گرد می‌کنیم.', en: 'Divide by milliseconds per day (`86_400_000`) and round.' } },
    ],
    starterCode: `function daysBetween(isoA, isoB) {\n  // Return absolute whole days between two ISO date strings\n  return 0;\n}\nconsole.log(daysBetween("2025-05-01T00:00:00Z", "2025-05-08T00:00:00Z"));`,
    solutionCode: `function daysBetween(isoA, isoB) {\n  const ms = Math.abs(new Date(isoB) - new Date(isoA));\n  return Math.round(ms / 86_400_000);\n}\nconsole.log(daysBetween("2025-05-01T00:00:00Z", "2025-05-08T00:00:00Z"));`,
    breakItCode: `const now = new Date();\nconsole.log(now.toISOString());`,
    breakItPrompt: { fa: '`new Intl.DateTimeFormat("fa-IR").format(now)` رو لاگ کن تا تاریخ شمسی ببینی!', en: 'Log `new Intl.DateTimeFormat("fa-IR").format(now)` to see localized formatting.' },
    testCode: `expect(daysBetween("2025-05-01T00:00:00Z", "2025-05-08T00:00:00Z")).toBe(7);\nexpect(daysBetween("2025-05-10T00:00:00Z", "2025-05-08T00:00:00Z")).toBe(2);`,
    hint: { fa: 'تفاضل دو `new Date(...)` رو با `Math.abs` بگیر و تقسیم بر `86_400_000` کن.', en: 'Divide `Math.abs(new Date(isoB) - new Date(isoA))` by `86_400_000`.' },
    quiz: {
      id: 'q-2-4-1',
      question: { fa: 'توی `new Date(2025, 0, 1)` عدد `0` کدوم ماهه؟', en: 'Which month is `0` in `new Date(2025, 0, 1)`?' },
      options: [{ fa: 'دسامبر (ماه آخر)', en: 'December' }, { fa: 'ژانویه (ماه اول)', en: 'January' }, { fa: 'فوریه', en: 'February' }],
      correctIndex: 1,
      explanation: { fa: 'توی جاوااسکریپت ماه‌ها از `0` تا `11` شماره‌گذاری می‌شن.', en: 'Months are 0-indexed in JavaScript `Date`.' },
    },
    quizzes: [
      {
        id: 'q-2-4-1',
        question: { fa: 'توی `new Date(2025, 0, 1)` عدد `0` کدوم ماهه؟', en: 'Which month is `0` in `new Date(2025, 0, 1)`?' },
        options: [{ fa: 'دسامبر (ماه آخر)', en: 'December' }, { fa: 'ژانویه (ماه اول)', en: 'January' }, { fa: 'فوریه', en: 'February' }],
        correctIndex: 1,
        explanation: { fa: 'توی جاوااسکریپت ماه‌ها از `0` تا `11` شماره‌گذاری می‌شن.', en: 'Months are 0-indexed in JavaScript `Date`.' },
      },
      {
        id: 'q-2-4-2',
        question: { fa: 'بهترین فرمت متنی برای ذخیرهٔ تاریخ توی دیتابیس یا JSON چیه؟', en: 'What is the safest string format for storing dates?' },
        options: [{ fa: '`date.getDay()`', en: '`date.getDay()`' }, { fa: '`date.getMonth()`', en: '`date.getMonth()`' }, { fa: '`date.toISOString()`', en: '`date.toISOString()`' }],
        correctIndex: 2,
        explanation: { fa: 'ISO-8601 هم خوانا و قابل مرتب‌سازیه، هم منطقهٔ زمانی روشنه.', en: 'ISO-8601 strings are unambiguous, sortable, and timezone-aware.' },
      },
    ],
    mdnPath: '/docs/Web/JavaScript/Reference/Global_Objects/Date',
  },
  {
    id: 'l-8-1',
    chapterId: 'ch-5',
    order: 28,
    minutes: 5,
    title: { fa: 'عبارات باقاعده (RegExp)', en: 'Regular expressions (RegExp)' },
    shortTitle: { fa: 'RegExp', en: 'RegExp' },
    objective: {
      fa: 'با الگوهای کوتاه مثل `\\d+` و پرچم‌های `i`/`g` توی متن جستجو، اعتبارسنجی و جایگزینی کنی.',
      en: 'Match, test, extract, and replace text patterns using concise regular expressions.',
    },
    explanation: [
      {
        fa: 'با `includes("js")` فقط می‌تونی دنبال یه کلمهٔ دقیق بگردی؛ اما اگه بخوای بپرسی «توی این متن چند تا عدد هست؟» یا «آیا این رشته یه کد رنگ مثل `#d1bc8c` هست؟» چی؟ این‌جا **عبارت باقاعده (RegExp)** مثل یه الگوی هوشمند جستجو وارد می‌شه.',
        en: '`includes("js")` only checks exact words, yet real apps ask pattern questions: “Find every number in this sentence” or “Does this match a `#d1bc8c` hex color?” **Regular expressions (RegExp)** express those text patterns compactly.',
      },
      {
        fa: 'یه الگو رو بین دو تا اسلش `/.../` می‌نویسیم. چند تا نشونهٔ پرتکرار: `\\d` یعنی یه رقم، `+` یعنی یکی یا بیشتر، `^` یعنی شروع رشته و `$` یعنی پایان رشته. مثلاً `/^#[0-9a-f]{6}$/` یعنی «با `#` شروع شه، دقیقاً ۶ کاراکتر هگز داشته باشه و همون‌جا تموم شه».',
        en: 'Wrap patterns between slashes `/.../`. Core tokens: `\\d` matches a digit, `+` means one or more, `^` anchors the start, and `$` anchors the end.',
      },
      {
        fa: 'بعد از اسلش دوم می‌تونی **پرچم (flag)** بذاری: **`i`** حساسیت به حروف بزرگ و کوچیک رو برمی‌داره و **`g`** (global) همه‌تطابق‌ها رو پیدا می‌کنه نه فقط اولی رو. مثلاً `"Room 204 costs 85".match(/\\d+/g)` هر دو عدد `["204", "85"]` رو درمیاره.',
        en: 'Trailing **flags** tune matching: **`i`** ignores letter casing and **`g`** finds every match instead of stopping at the first.',
      },
      {
        fa: 'برای یه جواب سادهٔ بله/خیر از `regex.test(str)` استفاده کن، ولی حواست باشه روی `test()` پرچم `g` نذاری چون موقعیت جستجوی قبلی رو یادش می‌مونه و توی اجرای دوم جواب برعکس می‌ده!',
        en: 'Use `regex.test(str)` for a simple boolean check, and leave the `g` flag off `.test()` so repeated calls do not advance `lastIndex` and alternate results.',
      },
    ],
    keyTakeaways: [
      { fa: '`regex.test(str)` فقط `true`/`false` برمی‌گردونه.', en: '`regex.test(str)` returns a simple boolean.' },
      { fa: '`^` ابتدای رشته و `$` انتهای رشته رو قفل می‌کنه.', en: '`^` anchors start and `$` anchors end.' },
      { fa: 'پرچم `g` رو همراه `.test()` به‌کار نبر چون حالت‌دار (stateful) می‌شه.', en: 'Avoid combining `/g` with `.test()` due to stateful `lastIndex`.' },
    ],
    syntax: `const re = /\\d+/g;\n"order 12 and 34".match(re); // ["12", "34"]`,
    miniExamples: [
      {
        title: { fa: 'استخراج عددها از متن', en: 'Extracting numbers' },
        code: `const text = "Room 204 costs 85 dollars";\nconsole.log(text.match(/\\d+/g));`,
        expectedOutput: '[ "204", "85" ]',
      },
      {
        title: { fa: 'تست الگوی ساده با پرچم `i`', en: 'Case-insensitive test' },
        code: `const hasJs = /javascript/i;\nconsole.log(hasJs.test("Learn JavaScript!"), hasJs.test("Python"));`,
        expectedOutput: 'true false',
      },
    ],
    gotchas: [
      {
        title: { fa: 'حالت‌دار بودن پرچم `g` با `.test()`', en: 'Stateful `lastIndex` with `/g` and `.test()`' },
        bad: `const re = /js/g;\nconsole.log(re.test("js"), re.test("js")); // true, false!`,
        good: `const re = /js/;\nconsole.log(re.test("js"), re.test("js")); // true, true`,
        why: { fa: 'پرچم `g` موقعیت قبلی رو یادش می‌مونه و بار دوم از ادامهٔ رشته می‌گرده!', en: 'With `/g`, `.test()` advances `lastIndex` each call, causing alternating results.' },
      },
      {
        title: { fa: 'فراموش کردن `^` و `$` توی اعتبارسنجی', en: 'Missing `^` and `$` anchors' },
        bad: `const isHex = /#[0-9a-f]{6}/i;\nconsole.log(isHex.test("abc #123456 xyz")); // true!`,
        good: `const isHex = /^#[0-9a-f]{6}$/i;\nconsole.log(isHex.test("abc #123456 xyz")); // false`,
        why: { fa: 'بدون `^` و `$`، اگه الگو فقط وسط یه متن بلند پیدا شه هم `true` برمی‌گرده.', en: 'Without anchors, a pattern matches any substring inside longer text.' },
      },
    ],
    walkthrough: [
      { line: 1, note: { fa: 'تابع `isHexColor` رشتهٔ رنگ رو می‌گیره.', en: 'Accept a candidate hex color string.' } },
      { line: 2, note: { fa: '`^#` شروع با هشتگ، `[0-9a-f]{6}` دقیقاً ۶ کاراکتر هگز و `$` پایان رشته رو چک می‌کنه.', en: 'Anchor start with `#`, match exactly 6 hex chars, and anchor end.' } },
      { line: 4, note: { fa: 'با پرچم `i` هم حروف بزرگ و هم کوچیک قبول می‌شن.', en: 'Flag `i` accepts uppercase and lowercase hex digits.' } },
    ],
    starterCode: `function isHexColor(str) {\n  // Match "#" followed by exactly 6 hex characters (0-9, a-f, A-F)\n  return false;\n}\nconsole.log(isHexColor("#d1bc8c"));`,
    solutionCode: `function isHexColor(str) {\n  return /^#[0-9a-f]{6}$/i.test(str);\n}\nconsole.log(isHexColor("#d1bc8c"));`,
    breakItCode: `const msg = "call 0912 and 021";\nconsole.log(msg.replace(/\\d+/g, "***"));`,
    breakItPrompt: { fa: 'پرچم `g` رو بردار تا ببینی فقط عدد اول سانسور می‌شه.', en: 'Remove the `g` flag and notice only the first number gets masked.' },
    testCode: `expect(isHexColor("#d1bc8c")).toBe(true);\nexpect(isHexColor("#0A0A0A")).toBe(true);\nexpect(isHexColor("#fff")).toBe(false);\nexpect(isHexColor("d1bc8c")).toBe(false);`,
    hint: { fa: 'از `/^#[0-9a-f]{6}$/i.test(str)` استفاده کن.', en: 'Use `/^#[0-9a-f]{6}$/i.test(str)`.' },
    quiz: {
      id: 'q-8-1-1',
      question: { fa: 'الگوی `^hi` روی چه متنی مطابقت داره؟', en: 'What does `^hi` match?' },
      options: [{ fa: 'متنی که با `hi` تموم شه', en: 'Strings ending with `hi`' }, { fa: 'متنی که با `hi` شروع شه', en: 'Strings starting with `hi`' }, { fa: 'متنی که اصلاً `hi` نداشته باشه', en: 'Strings without `hi`' }],
      correctIndex: 1,
      explanation: { fa: '`^` یعنی ابتدای رشته و `$` یعنی انتهای رشته.', en: '`^` anchors the pattern to the start of the string.' },
    },
    quizzes: [
      {
        id: 'q-8-1-1',
        question: { fa: 'الگوی `^hi` روی چه متنی مطابقت داره؟', en: 'What does `^hi` match?' },
        options: [{ fa: 'متنی که با `hi` تموم شه', en: 'Strings ending with `hi`' }, { fa: 'متنی که با `hi` شروع شه', en: 'Strings starting with `hi`' }, { fa: 'متنی که اصلاً `hi` نداشته باشه', en: 'Strings without `hi`' }],
        correctIndex: 1,
        explanation: { fa: '`^` یعنی ابتدای رشته و `$` یعنی انتهای رشته.', en: '`^` anchors the pattern to the start of the string.' },
      },
      {
        id: 'q-8-1-2',
        question: { fa: 'پرچم `i` توی یه عبارت باقاعده چه کاری انجام می‌ده؟', en: 'What does the `i` flag do?' },
        options: [{ fa: 'فقط اعداد رو پیدا می‌کنه', en: 'Matches only digits' }, { fa: 'متن رو برعکس می‌کنه', en: 'Reverses the string' }, { fa: 'حساسیت به حروف بزرگ و کوچک رو برمی‌داره', en: 'Makes matching case-insensitive' }],
        correctIndex: 2,
        explanation: { fa: '`i` مخفف case-insensitive هست.', en: '`i` stands for case-insensitive matching.' },
      },
    ],
    mdnPath: '/docs/Web/JavaScript/Guide/Regular_expressions',
  },
  {
    id: 'l-7-3',
    chapterId: 'ch-5',
    order: 29,
    minutes: 4,
    title: { fa: 'قالب‌بندی محلی (`Intl`)', en: 'Locale formatting with `Intl`' },
    shortTitle: { fa: 'قالب‌بندی `Intl`', en: '`Intl` formatting' },
    objective: {
      fa: 'اعداد، پول و تاریخ‌ها رو به زبان کاربر (مثلاً فارسی یا انگلیسی) تمیز قالب‌بندی کنی.',
      en: 'Format numbers, currencies, and dates cleanly for Persian, English, and any locale.',
    },
    explanation: [
      {
        fa: 'نوشتن کد دستی برای جدا کردن سه‌رقمی قیمت‌ها (`1,250,000`)، گذاشتن علامت دلار یا تبدیل عددها به ارقام فارسی همیشه پر از حالت‌های خاصه. شیء داخلی **`Intl`** همه‌این قواعد محلی رو خودش داخل مرورگر داره و نیازی به هیچ کتابخونه‌ای نیست.',
        en: 'Hand-rolling comma separators (`1,250,000`), currency placement, or localized digits gets messy fast. JavaScript’s built-in **`Intl`** API ships locale formatting rules right inside the runtime.',
      },
      {
        fa: 'کلمهٔ **locale** یعنی یه کد زبان و منطقه مثل `"en-US"` یا `"fa-IR"`. وقتی می‌سازی `new Intl.NumberFormat("fa-IR")`, متد `.format(2025)` خودش ارقام فارسی تحویلت می‌ده.',
        en: 'A **locale** is a language-region tag such as `"en-US"` or `"fa-IR"`. Creating `new Intl.NumberFormat("fa-IR")` lets `.format(2025)` output localized Persian numerals automatically.',
      },
      {
        fa: 'با گزینه‌های تنظیمات می‌تونی خروجی رو دقیق‌تر کنی: `{ style: "currency", currency: "USD" }` می‌شه `"$19.50"` و `{ style: "percent" }` نسبت `0.75` رو تبدیل به `"75%"` می‌کنه. فقط یادت باشه توی حالت درصد، عدد `1` یعنی `100%`!',
        en: 'Options tailor the output: `{ style: "currency", currency: "USD" }` formats `"$19.50"`, and `{ style: "percent" }` turns `0.75` into `"75%"` (since `1` represents `100%`).',
      },
      {
        fa: 'برای سرعت بهتر توی لیست‌های بزرگ، به‌جای این‌که توی هر دور حلقه `new Intl.NumberFormat(...)` بسازی، یه بار بیرون حلقه بسازش و هر بار فقط `.format(value)` رو صدا بزن.',
        en: 'For better performance on large tables, construct the formatter instance once outside loops and reuse `.format(value)` repeatedly.',
      },
    ],
    keyTakeaways: [
      { fa: 'یه بار formatter بساز و بارها `.format(value)` رو صدا بزن.', en: 'Reuse formatter instances when formatting many rows.' },
      { fa: 'گزینهٔ `style: "currency"` کار قالب‌بندی قیمت رو کامل انجام می‌ده.', en: 'Pass `style: "currency"` and `currency: "USD"` for prices.' },
      { fa: 'توی `style: "percent"` مقدار `1` برابر `100%` هست، نه `1%`.', en: 'Percent style maps `1` to `100%`, not `1%`.' },
    ],
    syntax: `const nf = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });\nnf.format(49.5); // "$49.50"`,
    miniExamples: [
      {
        title: { fa: 'قالب‌بندی عدد و قیمت', en: 'Formatting numbers and currency' },
        code: `const en = new Intl.NumberFormat("en-US");\nconst usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });\nconsole.log(en.format(1250000), usd.format(19.5));`,
        expectedOutput: '1,250,000 $19.50',
      },
      {
        title: { fa: 'درصد تمیز', en: 'Percent formatting' },
        code: `const pct = new Intl.NumberFormat("en-US", { style: "percent" });\nconsole.log(pct.format(0.75));`,
        expectedOutput: '75%',
      },
    ],
    gotchas: [
      {
        title: { fa: 'دادن عدد `75` به‌جای `0.75` برای `style: "percent"`', en: 'Passing `75` instead of `0.75` to percent format' },
        bad: `console.log(new Intl.NumberFormat("en-US", { style: "percent" }).format(75)); // "7,500%"`,
        good: `console.log(new Intl.NumberFormat("en-US", { style: "percent" }).format(0.75)); // "75%"`,
        why: { fa: '`Intl` عدد `1` رو برابر `100%` می‌گیره.', en: 'Percent formatting multiplies the input by 100.' },
      },
      {
        title: { fa: 'تلاش برای ریاضی انجام دادن روی خروجی `.format()`', en: 'Doing math on formatted strings' },
        bad: `const price = new Intl.NumberFormat("en-US").format(1200);\nconsole.log(price + 50); // "1,20050"`,
        good: `const raw = 1200;\nconst total = raw + 50;\nconsole.log(new Intl.NumberFormat("en-US").format(total));`,
        why: { fa: 'خروجی `format()` متنه، نه عدد؛ اول حساب‌کتابت رو بکن و آخر کار قالب‌بندی کن.', en: '`.format()` returns a string—do arithmetic on raw numbers first.' },
      },
    ],
    walkthrough: [
      { line: 1, note: { fa: 'formatter درصد رو یه بار بیرون تابع می‌سازیم تا دوباره ساخته نشه.', en: 'Build the percent formatter once outside the function.' } },
      { line: 3, note: { fa: 'فقط متد `.format(ratio)` رو صدا می‌زنیم تا `"42%"` برگرده.', en: 'Call `.format(ratio)` to produce `"42%"`.' } },
    ],
    starterCode: `function formatPercent(ratio) {\n  // Use Intl.NumberFormat("en-US", { style: "percent" })\n  return String(ratio);\n}\nconsole.log(formatPercent(0.42));`,
    solutionCode: `const pctFmt = new Intl.NumberFormat("en-US", { style: "percent" });\nfunction formatPercent(ratio) {\n  return pctFmt.format(ratio);\n}\nconsole.log(formatPercent(0.42));`,
    breakItCode: `const fa = new Intl.NumberFormat("fa-IR");\nconsole.log(fa.format(2025));`,
    breakItPrompt: { fa: 'ببین چطور بدون هیچ کتابخونه‌ای ارقام فارسی ساخته می‌شن!', en: 'Try switching `"fa-IR"` to `"de-DE"` to compare decimal/grouping styles.' },
    testCode: `expect(formatPercent(0.42)).toBe("42%");\nexpect(formatPercent(1)).toBe("100%");\nexpect(formatPercent(0)).toBe("0%");`,
    hint: { fa: 'یه `new Intl.NumberFormat("en-US", { style: "percent" })` بساز و `.format(ratio)` برگردون.', en: 'Call `new Intl.NumberFormat("en-US", { style: "percent" }).format(ratio)`.' },
    quiz: {
      id: 'q-7-3-1',
      question: { fa: 'خروجی `new Intl.NumberFormat("en-US", { style: "percent" }).format(0.5)` چیه؟', en: 'What does `percent` format return for `0.5`?' },
      options: [{ fa: '`"0.5%"`', en: '`"0.5%"`' }, { fa: '`"5%"`', en: '`"5%"`' }, { fa: '`"50%"`', en: '`"50%"`' }],
      correctIndex: 2,
      explanation: { fa: 'توی حالت درصد، `0.5` برابر `50%` نمایش داده می‌شه.', en: 'Ratios from `0` to `1` map to `0%` through `100%`.' },
    },
    quizzes: [
      {
        id: 'q-7-3-1',
        question: { fa: 'خروجی `new Intl.NumberFormat("en-US", { style: "percent" }).format(0.5)` چیه؟', en: 'What does `percent` format return for `0.5`?' },
        options: [{ fa: '`"0.5%"`', en: '`"0.5%"`' }, { fa: '`"5%"`', en: '`"5%"`' }, { fa: '`"50%"`', en: '`"50%"`' }],
        correctIndex: 2,
        explanation: { fa: 'توی حالت درصد، `0.5` برابر `50%` نمایش داده می‌شه.', en: 'Ratios from `0` to `1` map to `0%` through `100%`.' },
      },
      {
        id: 'q-7-3-2',
        question: { fa: 'کدوم locale اعداد رو با ارقام فارسی قالب‌بندی می‌کنه؟', en: 'Which locale formats numbers using Persian digits?' },
        options: [{ fa: '`"en-US"`', en: '`"en-US"`' }, { fa: '`"fa-IR"`', en: '`"fa-IR"`' }, { fa: '`"fr-FR"`', en: '`"fr-FR"`' }],
        correctIndex: 1,
        explanation: { fa: 'کد `fa-IR` زبان فارسی (ایران) رو مشخص می‌کنه.', en: '`"fa-IR"` selects Persian formatting rules.' },
      },
    ],
    mdnPath: '/docs/Web/JavaScript/Reference/Global_Objects/Intl',
  },
];
