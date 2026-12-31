import type { DebugChallenge } from '../types';

export const DEBUG_CHALLENGES: DebugChallenge[] = [
  {
    id: 'dbg-tdz',
    title: {
      fa: '۱. خوندن متغیر قبل از خط تعریفش (TDZ)',
      en: '1. Temporal Dead Zone Access',
    },
    bugType: { fa: 'Scoping / TDZ', en: 'Scoping / TDZ' },
    symptom: {
      fa: 'وقتی `getLabel` رو صدا می‌زنی، خطای `ReferenceError` می‌ده.',
      en: 'Calling `getLabel` throws a `ReferenceError` before `prefix` initializes.',
    },
    brokenCode: `function getLabel(name) {
  const result = \`\${prefix}: \${name}\`;
  const prefix = "USER";
  return result;
}

console.log(getLabel("Mina"));`,
    solutionCode: `function getLabel(name) {
  const prefix = "USER";
  const result = \`\${prefix}: \${name}\`;
  return result;
}

console.log(getLabel("Mina"));`,
    testCode: `expect(getLabel("Mina")).toBe("USER: Mina");
expect(getLabel("Ali")).toBe("USER: Ali");`,
    hint: {
      fa: 'خط `const prefix` رو بیار بالای خطی که ازش استفاده شده.',
      en: 'Move `const prefix` above the line that reads it.',
    },
    explanation: {
      fa: 'متغیرهای `let` و `const` تا وقتی اجرا نرسیده به خط تعریفشون، توی ناحیه مرده زمانی (`TDZ`) هستن و نمی‌شه خوندشون.',
      en: '`let` and `const` bindings remain in the Temporal Dead Zone until execution reaches their declaration.',
    },
  },
  {
    id: 'dbg-assign-vs-eq',
    title: {
      fa: '۲. انتساب `=` به‌جای مقایسه `===`',
      en: '2. Assignment (=) vs Strict Equality (===)',
    },
    bugType: { fa: 'Comparison', en: 'Comparison' },
    symptom: {
      fa: 'تابع همیشه `true` برمی‌گردونه، حتی وقتی نقش کاربر `"guest"` هست.',
      en: '`isAdmin` always returns `true`, even for `"guest"`.',
    },
    brokenCode: `function isAdmin(role) {
  if (role = "admin") {
    return true;
  }
  return false;
}

console.log(isAdmin("guest"));`,
    solutionCode: `function isAdmin(role) {
  if (role === "admin") {
    return true;
  }
  return false;
}

console.log(isAdmin("guest"));`,
    testCode: `expect(isAdmin("admin")).toBe(true);
expect(isAdmin("guest")).toBe(false);
expect(isAdmin("editor")).toBe(false);`,
    hint: {
      fa: 'توی شرط `if` به جای یک مساوی، `===` بذار.',
      en: 'Replace single `=` inside `if (...)` with strict equality `===`.',
    },
    explanation: {
      fa: '`role = "admin"` مقدار `"admin"` رو می‌ریزه توی `role` و خود `"admin"` همیشه `truthy` حساب می‌شه.',
      en: '`role = "admin"` assigns the string and evaluates to `"admin"`, which is always truthy.',
    },
  },
  {
    id: 'dbg-off-by-one',
    title: {
      fa: '۳. خطای یکی‌بیشتر توی حلقه',
      en: '3. Off-by-One Loop Boundary',
    },
    bugType: { fa: 'Loop bounds', en: 'Loop bounds' },
    symptom: {
      fa: 'حاصل `sumArray([1, 2, 3])` می‌شه `NaN` به جای `6`.',
      en: '`sumArray([1, 2, 3])` returns `NaN` instead of `6`.',
    },
    brokenCode: `function sumArray(nums) {
  let total = 0;
  for (let i = 0; i <= nums.length; i += 1) {
    total += nums[i];
  }
  return total;
}

console.log(sumArray([1, 2, 3]));`,
    solutionCode: `function sumArray(nums) {
  let total = 0;
  for (let i = 0; i < nums.length; i += 1) {
    total += nums[i];
  }
  return total;
}

console.log(sumArray([1, 2, 3]));`,
    testCode: `expect(sumArray([1, 2, 3])).toBe(6);
expect(sumArray([])).toBe(0);
expect(sumArray([10, 20])).toBe(30);`,
    hint: {
      fa: 'آخرین اندیس آرایه `nums.length - 1` هست؛ پس شرط حلقه باید `<` باشه نه `<=`.',
      en: 'The last valid array index is `nums.length - 1`, so use `<` instead of `<=`.',
    },
    explanation: {
      fa: 'توی دور اضافه آخر، `nums[nums.length]` برابر `undefined` هست و جمع عدد با `undefined` می‌شه `NaN`.',
      en: 'On the extra iteration `nums[nums.length]` is `undefined`, turning the numeric sum into `NaN`.',
    },
  },
  {
    id: 'dbg-mutation',
    title: {
      fa: '۴. دستکاری آرایه اصلی به جای کپی جدید',
      en: '4. Mutating Input Array Instead of Pure Copy',
    },
    bugType: { fa: 'Immutability', en: 'Immutability' },
    symptom: {
      fa: 'بعد از صدا زدن `addItem`، آرایه اصلی `original` هم عوض می‌شه.',
      en: 'Calling `addItem` mutates the original array in place.',
    },
    brokenCode: `function addItem(list, item) {
  list.push(item);
  return list;
}

const original = ["a", "b"];
const updated = addItem(original, "c");
console.log({ original, updated });`,
    solutionCode: `function addItem(list, item) {
  return [...list, item];
}

const original = ["a", "b"];
const updated = addItem(original, "c");
console.log({ original, updated });`,
    testCode: `const src = [1, 2];
const next = addItem(src, 3);
expect(next).toEqual([1, 2, 3]);
expect(src).toEqual([1, 2]);
assert(next !== src, "Must return a new array");`,
    hint: {
      fa: 'از `[...list, item]` استفاده کن تا یه آرایه جدید برگرده.',
      en: 'Use spread syntax (`return [...list, item]`) to avoid mutating `list`.',
    },
    explanation: {
      fa: '`list.push()` مستقیم خود آرایه اصلی رو تغییر می‌ده. تابع خالص همیشه یه آرایه جدید می‌سازه.',
      en: '`push()` mutates the caller’s array reference. Returning a shallow copy keeps updates predictable.',
    },
  },
  {
    id: 'dbg-undefined-prop',
    title: {
      fa: '۵. دسترسی به ویژگی روی `undefined`',
      en: '5. Unsafe Nested Property Access',
    },
    bugType: { fa: 'TypeError / Nullish', en: 'TypeError / Nullish' },
    symptom: {
      fa: 'اگه کاربر `address` نداشته باشه، برنامه با `TypeError` می‌خوابه.',
      en: 'Passing a user without `address` throws a `TypeError`.',
    },
    brokenCode: `function getCity(user) {
  return user.address.city;
}

console.log(getCity({ name: "Sara" }));`,
    solutionCode: `function getCity(user) {
  return user?.address?.city ?? "Unknown";
}

console.log(getCity({ name: "Sara" }));`,
    testCode: `expect(getCity({ name: "Sara" })).toBe("Unknown");
expect(getCity(null)).toBe("Unknown");
expect(getCity({ address: { city: "Tabriz" } })).toBe("Tabriz");`,
    hint: {
      fa: 'از `?.` و پیش‌فرض `?? "Unknown"` استفاده کن.',
      en: 'Combine optional chaining `?.` with nullish coalescing `?? "Unknown"`.',
    },
    explanation: {
      fa: '`user?.address?.city` اگه بخشی نبود بی‌خطا `undefined` می‌ده و `??` مقدار `"Unknown"` رو می‌ذاره جاش.',
      en: 'Optional chaining short-circuits safely to `undefined`, and `??` supplies the `"Unknown"` fallback.',
    },
  },
  {
    id: 'dbg-missing-return',
    title: {
      fa: '۶. یادت رفته `return` بذاری توی تابع پیکانی',
      en: '6. Missing Return in Block Arrow Function',
    },
    bugType: { fa: 'Return value', en: 'Return value' },
    symptom: {
      fa: '`doubleAll([2, 3])` به جای `[4, 6]` برمی‌گردونه `[undefined, undefined]`.',
      en: '`doubleAll([2, 3])` returns `[undefined, undefined]`.',
    },
    brokenCode: `function doubleAll(nums) {
  return nums.map((n) => {
    n * 2;
  });
}

console.log(doubleAll([2, 3]));`,
    solutionCode: `function doubleAll(nums) {
  return nums.map((n) => {
    return n * 2;
  });
}

console.log(doubleAll([2, 3]));`,
    testCode: `expect(doubleAll([2, 3])).toEqual([4, 6]);
expect(doubleAll([0, -5])).toEqual([0, -10]);`,
    hint: {
      fa: 'یا قبل از `n * 2` یه `return` بذار، یا کلاً آکولادهای `{}` رو بردار.',
      en: 'Add `return` inside `{ ... }` or remove the braces for an implicit return.',
    },
    explanation: {
      fa: 'توی arrow function اگه `{}` بذاری دیگه خودکار برنمی‌گردونه و حتماً باید `return` بنویسی.',
      en: 'Adding curly braces to an arrow function requires an explicit `return` statement.',
    },
  },
  {
    id: 'dbg-missing-await',
    title: {
      fa: '۷. جا انداختن `await` توی کد ناهم‌زمان',
      en: '7. Missing await on Async Call',
    },
    bugType: { fa: 'Async / Promise', en: 'Async / Promise' },
    symptom: {
      fa: 'به جای اسم کاربر، `undefined` چاپ می‌شه چون هنوز منتظر `Promise` نموندیم.',
      en: 'Prints `undefined` because `fetch()` returns a Promise, not the parsed JSON.',
    },
    brokenCode: `async function getProfileName() {
  const res = fetch("/api/profile");
  const data = res.json();
  return data.name;
}

console.log(await getProfileName());`,
    solutionCode: `async function getProfileName() {
  const res = await fetch("/api/profile");
  const data = await res.json();
  return data.name;
}

console.log(await getProfileName());`,
    testCode: `const name = await getProfileName();
expect(name).toBe("Sara");`,
    hint: {
      fa: 'هم قبل از `fetch(...)` و هم قبل از `res.json()` باید `await` بذاری.',
      en: 'Place `await` before both `fetch(...)` and `res.json()`.',
    },
    explanation: {
      fa: 'هم `fetch` و هم `res.json()` یه `Promise` برمی‌گردونن؛ اگه `await` نذاری، داری روی خود `Promise` کار می‌کنی نه داده واقعی.',
      en: 'Both `fetch()` and `res.json()` are asynchronous and return Promises that must be awaited.',
    },
  },
  {
    id: 'dbg-json-parse',
    title: {
      fa: '۸. خطای پارس JSON نامعتبر',
      en: '8. Unhandled JSON.parse Error',
    },
    bugType: { fa: 'Error handling', en: 'Error handling' },
    symptom: {
      fa: 'اگه متن خراب بیاد، کل تابع وسط کار می‌خوابه.',
      en: 'Malformed JSON crashes the entire function instead of returning `null`.',
    },
    brokenCode: `function safeParse(raw) {
  return JSON.parse(raw);
}

console.log(safeParse("{broken json}"));`,
    solutionCode: `function safeParse(raw) {
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

console.log(safeParse("{broken json}"));`,
    testCode: `expect(safeParse('{"ok":true}')).toEqual({ ok: true });
expect(safeParse('{bad')).toBe(null);
expect(safeParse('')).toBe(null);`,
    hint: {
      fa: '`JSON.parse(raw)` رو بذار توی `try { ... } catch { return null; }`.',
      en: 'Wrap `JSON.parse(raw)` in a `try / catch` block returning `null` on failure.',
    },
    explanation: {
      fa: 'هیچ‌وقت مطمئن نباش متنی که از کاربر یا حافظه محلی میاد JSON سالمه؛ `try/catch` جلوی کرش کردن رو می‌گیره.',
      en: 'External or stored JSON can be corrupted; `try/catch` turns a fatal `SyntaxError` into a clean fallback.',
    },
  },
];
