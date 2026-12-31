import type { Lang } from '../types';

/**
 * Colloquial Persian translations for English single-line task comments.
 * In Persian view, comments are placed on their own line above the code line
 * (when originally inline) so RTL comments and LTR code never collide.
 */
const COMMENT_MAP_FA: Record<string, string> = {
  'Change status.textContent to "Ready!"': 'مقدار status.textContent رو به "Ready!" تغییر بده',
  'Update box.textContent to "Loaded safely"': 'مقدار box.textContent رو به "Loaded safely" تغییر بده',
  'Print both name and score using console.log': 'با console.log هم name و هم score رو چاپ کن',
  'Compute area = width * height': 'مقدار area رو برابر width * height حساب کن',
  'Comment out the next line so total stays 100': 'خط بعدی رو کامنت کن تا total همون 100 بمونه',
  'Change pages to use let and add 15 more': 'به‌جای const از let برای pages استفاده کن و 15 تا بهش اضافه کن',
  'Fix the checks below': 'بررسی‌های پایین رو اصلاح کن',
  'Check if num is even using %': 'با % چک کن آیا num زوجه یا نه',
  'Check strict equality against "14"': 'برابری سخت‌گیرانه (===) رو با "14" چک کن',
  'Sum them as numbers': 'این دوتا رو به‌عنوان عدد با هم جمع کن',
  'Return "B" for >= 75, "C" for >= 60, else "F"': 'برای >= 75 مقدار "B"، برای >= 60 مقدار "C" و در غیر این صورت "F" برگردون',
  'Keep 0 if retries is defined (fix operator)': 'اگه retries تعریف شده بود حتی 0 هم حفظ شه (عملگر رو درست کن)',
  'Add yellow -> "Slow" and green -> "Go"': 'حالت yellow → "Slow" و green → "Go" رو اضافه کن',
  'Sum all even numbers from 2 to 10 (2+4+6+8+10 = 30)': 'همه عددهای زوج از 2 تا 10 رو با هم جمع کن (نتیجه می‌شه 30)',
  'Triple value while it is less than 50': 'تا وقتی value کمتر از 50 هست، سه‌برابرش کن',
  'Use for...of to sum prices into total': 'با for...of همه قیمت‌های prices رو توی total جمع کن',
  'Skip negatives, stop when hitting 99': 'عددهای منفی رو رد کن و با رسیدن به 99 حلقه رو متوقف کن',
  'Return (price * qty) minus discount': 'حاصل (price * qty) منهای discount رو برگردون',
  'Write arrow function makePoint(x, y) returning { x, y, sum: x + y }': 'یه تابع پیکانی makePoint(x, y) بنویس که { x, y, sum: x + y } برگردونه',
  'Fix scope!': 'محدوده دسترسی (scope) رو درست کن!',
  'Fix hoisting order so greet works without error': 'ترتیب صدا زدن یا تعریف رو درست کن تا greet بدون خطا کار کنه',
  'add amount and return new balance': 'مقدار amount رو اضافه کن و موجودی جدید رو برگردون',
  'Return a new array where fn(item) is pushed for each item': 'یه آرایه جدید برگردون که نتیجه fn(item) برای هر آیتم توش ریخته شده',
  'Trim spaces, lowercase, and replace spaces with "-"': 'فاصله‌های اضافه رو حذف کن، کوچیکش کن و فاصله‌ها رو با "-" عوض کن',
  'Return e.g. "Ali: 2 item(s) - $30"': 'خروجی رو مثل "Ali: 2 item(s) - $30" برگردون',
  'Return null if b === 0, else rounded to 2 decimals as a Number': 'اگه b === 0 بود null برگردون، وگرنه گرد‌شده تا ۲ رقم اعشار به‌صورت Number',
  'Keep num within [min, max]': 'مقدار num رو توی بازه [min, max] نگه دار',
  'Return absolute whole days between two ISO date strings': 'تعداد روزهای کامل بین دو تاریخ ISO رو به‌صورت عدد مثبت برگردون',
  'Match "#" followed by exactly 6 hex characters (0-9, a-f, A-F)': 'الگویی بنویس که "#" و بعدش دقیقاً ۶ کاراکتر هگز (0-9, a-f, A-F) رو بگیره',
  'Use Intl.NumberFormat("en-US", { style: "percent" })': 'از Intl.NumberFormat("en-US", { style: "percent" }) استفاده کن',
  'Return a NEW array sorted highest to lowest (do not mutate scores)': 'یه آرایه جدید مرتب‌شده از بیشترین به کمترین برگردون (آرایه اصلی تغییر نکنه)',
  'Sum price of orders where paid === true': 'جمع price سفارش‌هایی که paid === true هستن رو حساب کن',
  'Destructure name (default "Anonymous") and city (default "Unknown")': 'name (پیش‌فرض "Anonymous") و city (پیش‌فرض "Unknown") رو از شیء بیرون بکش',
  'Return a new object merging base and custom (custom wins)': 'یه شیء جدید برگردون که base و custom رو ترکیب کنه (مقدار custom اولویت داره)',
  'Return unique numbers sorted ascending': 'عددهای یکتا رو مرتب‌شده از کوچیک به بزرگ برگردون',
  'Count each item in list using counts.set/get': 'تعداد هر آیتم توی list رو با counts.set و counts.get بشمار',
  'yield even numbers from 0 up to max inclusive': 'عددهای زوج از 0 تا خود max رو با yield تولید کن',
  'Safely return user.address.city or "Unknown"': 'مقدار user.address.city رو امن برگردون؛ اگه نبود "Unknown"',
  'Create boundDescribe so calling boundDescribe() still returns "Timer: Focus"': 'boundDescribe رو طوری بساز که وقتی تنها صدا زده شه باز "Timer: Focus" برگردونه',
  'Create dog with Object.create(animal) and set dog.name = "Rex"': 'dog رو با Object.create(animal) بساز و dog.name رو بذار "Rex"',
  'Add area() and perimeter() methods': 'متدهای area() و perimeter() رو اضافه کن',
  'Make ElectricCar extend Vehicle, accept (brand, range), and override info() -> "brand (range km)"': 'ElectricCar رو از Vehicle ارث‌بری بده، (brand, range) بگیر و info() رو طوری بازنویسی کن که "brand (range km)" برگردونه',
  'Add getter area and static factory fromArea(a) returning new Square(Math.sqrt(a))': 'getter به اسم area و متد static به اسم fromArea(a) بساز که new Square(Math.sqrt(a)) برگردونه',
  'Return a deep clone of state with ui.theme changed to newTheme (do not mutate state)': 'یه کپی عمیق از state برگردون که فقط ui.theme توش برابر newTheme شده (state اصلی دست نخوره)',
  'Throw new Error("Must be positive") if Number(raw) <= 0 or NaN': 'اگه Number(raw) <= 0 یا NaN بود، خطای new Error("Must be positive") پرتاب کن',
  'Fix the off-by-one bug!': 'خطای یکی کمتر/بیشتر توی حلقه رو درست کن!',
  'Declare tax properly with const or let': 'متغیر tax رو درست با const یا let تعریف کن',
  'Return an object exporting inc(), reset(), and value()': 'یه شیء برگردون که inc()، reset() و value() رو در اختیار بذاره',
  'Refactor with clean early returns: false if !form, false if !form.email, false if !form.accepted': 'با برگشت زودهنگام تمیز بنویس: اگه !form یا !form.email یا !form.accepted بود false برگردون',
  'Return true only for non-null, non-array objects': 'فقط وقتی شیء غیرnull و غیرآرایه هست true برگردون',
  'Use a Set for fast O(n) intersection (keep order from a)': 'از Set برای اشتراک سریع O(n) استفاده کن (ترتیب آرایه a حفظ شه)',
  'Schedule fn after ms and return the timer id': 'تابع fn رو بعد از ms میلی‌ثانیه زمان‌بندی کن و شناسه تایمر رو برگردون',
  'Return ["sync", "micro", "task"] in the exact event-loop execution order': 'آرایه ["sync", "micro", "task"] رو به ترتیب دقیق اجرای Event Loop برگردون',
  'Return a Promise that resolves to n * 2': 'یه Promise برگردون که با مقدار n * 2 موفق (resolve) شه',
  'Wait for Promise.resolve("Salam " + name) and return it uppercased': 'منتظر Promise.resolve("Salam " + name) بمون و نتیجه رو با حروف بزرگ برگردون',
  'Return { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) }': 'شیء تنظیمات POST رو با هدر JSON و body تبدیل‌شده به رشته JSON برگردون',
  'Parse raw JSON, returning fallback if parsing fails': 'رشته raw JSON رو پارس کن؛ اگه خطا داد مقدار fallback رو برگردون',
  'If msg.cmd === "double", return msg.value * 2; else return null': 'اگه msg.cmd === "double" بود msg.value * 2 برگردون؛ وگرنه null',
  'Return the count of elements matching ".item"': 'تعداد عنصرهایی که با ".item" می‌خونن رو برگردون',
  'Set textContent to "published" and add class "active"': 'متن textContent رو بذار "published" و کلاس "active" رو اضافه کن',
  'Create an <li>, set its textContent to text, append it to ul, and return it': 'یه <li> بساز، متنش رو بذار text، به ul اضافه‌ش کن و خودشو برگردون',
  'Attach click listener to increment count and update out.textContent': 'یه شنونده click بذار که count رو زیاد کنه و out.textContent رو آپدیت کنه',
  'Delegate click on list: toggle class "done" on the closest ".task"': 'رویداد click رو روی list واگذار کن: کلاس "done" رو روی نزدیک‌ترین ".task" روشن/خاموش کن',
  'Set box.style.transform to "translateX(<px>px)" and return box.style.transform': 'مقدار box.style.transform رو بذار "translateX(<px>px)" و برگردونش',
  'Trimmed value must be 3..16 chars and contain no spaces': 'متن بعد از trim باید بین 3 تا 16 کاراکتر باشه و هیچ فاصله‌ای نداشته باشه',
  'Return true when width < 768': 'وقتی width < 768 هست true برگردون',
  'Return updated full URL string using new URL()': 'با new URL() آدرس کامل به‌روزشده رو به‌صورت رشته برگردون',
  'Return array of clean segments: "#/learn/curriculum/l-1-1" -> ["learn", "curriculum", "l-1-1"]': 'آرایه بخش‌های تمیز رو برگردون: مثلاً "#/learn/curriculum/l-1-1" → ["learn", "curriculum", "l-1-1"]',
  'Save items array as JSON in localStorage': 'آرایه items رو به‌صورت JSON توی localStorage ذخیره کن',
  'Return parsed array, or [] if missing/invalid': 'آرایه پارس‌شده رو برگردون؛ اگه نبود یا خراب بود []',
  'Return plain object mapping cookie names to decoded values': 'یه شیء ساده برگردون که اسم هر کوکی رو به مقدار decode‌شده‌ش وصل کنه',
  'Return "lat, lon" rounded to 2 decimals, or "Unavailable" if !coords': 'رشته "lat, lon" رو گرد‌شده تا ۲ رقم اعشار برگردون؛ اگه coords نبود "Unavailable"',
  'If isOpen setAttribute("open", ""), else removeAttribute("open")': 'اگه isOpen بود ویژگی open رو بذار، وگرنه برش دار',
  'Scale each number proportionally so the largest equals maxHeight (rounded)': 'هر عدد رو طوری مقیاس‌بندی کن که بزرگ‌ترینش برابر maxHeight شه (گرد‌شده)',
  'Trim title; if empty return null; else push { id: nextId++, title: clean, done: false } and return it': 'عنوان رو trim کن؛ اگه خالی بود null، وگرنه { id: nextId++, title: clean, done: false } بساز، اضافه کن و برگردون',
  'Flip done on matching task using map; return true if found else false': 'با map مقدار done کار مورد نظر رو برعکس کن؛ اگه پیدا شد true وگرنه false',
  'Remove task by id using filter': 'کار با id مشخص رو با filter حذف کن',
  '"all" | "done" | "open" (return cloned items)': 'فیلتر "all" | "done" | "open" (آیتم‌ها رو به‌صورت کپی برگردون)',
  'Add 15 to score': '15 تا به score اضافه کن',
  'fix with 5 === "5"': 'با 5 === "5" درستش کن',
  'write if/else': 'شرط if/else رو بنویس',
  'add n to total': 'مقدار n رو به total اضافه کن',
  'Guard invalid inputs, then compute tip, total, and perPerson': 'اول ورودی‌های نامعتبر رو کنترل کن، بعد انعام و جمع و سهم هر نفر رو حساب کن',
  'Implement pure filtering': 'فیلتر کردن خالص (بدون تغییر آرایه اصلی) رو پیاده کن',
  'Return { total, done, active }': 'شیء { total, done, active } رو برگردون',
  'Compare each index using ===': 'هر خونه رو با === مقایسه کن',
  'Validate name, email, password': 'مقادیر name و email و password رو اعتبارسنجی کن',
  'Parse JSON safely from localStorage': 'داده JSON رو امن از localStorage بخون و پارس کن',
  'Save new entry': 'آیتم جدید رو ذخیره کن',
};

/**
 * Finds the start index of a `//` single-line comment outside of string literals
 * and URLs like `https://`. Returns -1 if no comment exists on the line.
 */
function findCommentStart(line: string): number {
  let inQuote: '"' | "'" | '`' | null = null;
  for (let i = 0; i < line.length - 1; i += 1) {
    const ch = line[i];
    if (inQuote) {
      if (ch === '\\') {
        i += 1;
        continue;
      }
      if (ch === inQuote) inQuote = null;
      continue;
    }
    if (ch === '"' || ch === "'" || ch === '`') {
      inQuote = ch;
      continue;
    }
    if (ch === '/' && line[i + 1] === '/') {
      return i;
    }
  }
  return -1;
}

/**
 * Localizes English single-line task comments into Persian on their own lines
 * when `lang === 'fa'`. Never modifies JavaScript syntax or identifiers, so
 * tests execute identically in both languages.
 */
export function localizeTaskCode(code: string, lang: Lang): string {
  if (lang !== 'fa') return code;
  const lines = code.split('\n');
  const out: string[] = [];

  for (const line of lines) {
    const idx = findCommentStart(line);
    if (idx === -1) {
      out.push(line);
      continue;
    }
    const before = line.slice(0, idx);
    const rawComment = line.slice(idx + 2).trim();
    const translated = COMMENT_MAP_FA[rawComment];
    if (!translated) {
      out.push(line);
      continue;
    }
    const indent = (line.match(/^(\s*)/) ?? [''])[0];
    if (before.trim().length === 0) {
      out.push(`${indent}// ${translated}`);
    } else {
      // Place Persian comment on its own line above the code so RTL/LTR never clash
      out.push(`${indent}// ${translated}`);
      out.push(before.trimEnd());
    }
  }

  return out.join('\n');
}
