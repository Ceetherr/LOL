export type GuidedPillarId = 'variables' | 'functions' | 'safety';

export interface GuidedQuickTry {
  labelEn: string;
  labelFa: string;
  code: string;
  noteEn: string;
  noteFa: string;
}

export interface GuidedMicroStep {
  id: string;
  number: string;
  pillar: GuidedPillarId;
  titleEn: string;
  titleFa: string;
  shortEn: string;
  shortFa: string;
  taglineEn: string;
  taglineFa: string;
  explainEn: string;
  explainFa: string;
  /** 1-based line numbers highlighted as the newly added concept */
  focusLines: number[];
  taskEn: string;
  taskFa: string;
  hintEn: string;
  hintFa: string;
  starterCode: string;
  solutionCode: string;
  quickTries: GuidedQuickTry[];
  mode: 'run' | 'test';
  check: (stdout: string[], ok: boolean, code: string) => {
    passed: boolean;
    messageEn: string;
    messageFa: string;
  };
}

export const GUIDED_PILLARS: Array<{
  id: GuidedPillarId;
  num: string;
  titleEn: string;
  titleFa: string;
  descEn: string;
  descFa: string;
}> = [
  {
    id: 'variables',
    num: '01',
    titleEn: 'Variables',
    titleFa: 'متغیرها',
    descEn: 'Store, show, and safely update values',
    descFa: 'ذخیره، نمایش و تغییر مطمئن مقدارها',
  },
  {
    id: 'functions',
    num: '02',
    titleEn: 'Functions',
    titleFa: 'توابع',
    descEn: 'Package logic into typed recipes',
    descFa: 'ساختن توابع کوچیک و کارراه‌انداز',
  },
  {
    id: 'safety',
    num: '03',
    titleEn: 'Safety Rails',
    titleFa: 'کنترل‌های ایمنی',
    descEn: 'Exhaustive match, needs, and backups',
    descFa: 'پوشش همه حالت‌ها، مجوز دسترسی و مقدار پیش‌فرض',
  },
];

export const GUIDED_STEPS: GuidedMicroStep[] = [
  // ================= PILLAR 1: VARIABLES =================
  {
    id: 'g-var-let',
    number: '01',
    pillar: 'variables',
    titleEn: 'Put a value in a labeled box',
    titleFa: 'اولین متغیرتون با let',
    shortEn: 'let box',
    shortFa: 'متغیر let',
    taglineEn: 'Variables · 1 of 3',
    taglineFa: 'متغیرها · ۱ از ۳',
    explainEn:
      'Think of `let` as sticking a label onto a box so Blood remembers a value for you. Here, the box named `hero` holds the text `"Ada"`.',
    explainFa:
      'با `let` یه برچسب اسم می‌چسبونید روی هر مقداری تا Blood یادش بمونه. اینجا متغیر `hero` متن `"Ada"` رو نگه می‌داره.',
    focusLines: [2],
    taskEn: 'Change `"Ada"` to your own name (or `"Sam"`) and run it to see the greeting change.',
    taskFa: 'متن `"Ada"` رو به اسم خودتون (یا `"Sam"`) عوض کنید و اجرا رو بزنید تا ببینید چی چاپ می‌شه.',
    hintEn: 'Edit line 2 inside the double quotes, keeping the quotes intact.',
    hintFa: 'توی خط ۲ فقط متن بین گیومه‌ها رو عوض کنید؛ خود گیومه‌ها بمونن.',
    starterCode: `fn main() -> i64 {
    let hero = "Ada"
    println(hero)
    return 0
}`,
    solutionCode: `fn main() -> i64 {
    let hero = "Sam"
    println(hero)
    return 0
}`,
    mode: 'run',
    quickTries: [
      {
        labelEn: 'Try "Sam"',
        labelFa: 'بذاریم "Sam"',
        code: `fn main() -> i64 {\n    let hero = "Sam"\n    println(hero)\n    return 0\n}`,
        noteEn: 'Changing the value inside `let` updates everything that prints `hero`.',
        noteFa: 'هر وقت مقدار `hero` عوض شه، هر جا ازش استفاده کرده باشید هم همون جدیده چاپ می‌شه.',
      },
      {
        labelEn: 'Try a number',
        labelFa: 'تست با عدد',
        code: `fn main() -> i64 {\n    let hero = 42\n    println(hero)\n    return 0\n}`,
        noteEn: 'No quotes means Blood stores a whole number instead of text.',
        noteFa: 'بدون گیومه یعنی عدد صحیح ذخیره می‌شه، نه متن.',
      },
    ],
    check: (stdout, ok, code) => {
      if (!ok) {
        return {
          passed: false,
          messageEn: 'Oops — check that quotes and curly braces are still closed.',
          messageFa: 'چک کنید که همه گیومه‌ها و آکولادها بسته باشن.',
        };
      }
      const changed = !code.includes('let hero = "Ada"') && stdout.length > 0;
      return changed
        ? {
            passed: true,
            messageEn: `Nice! Your box printed "${stdout[0]}".`,
            messageFa: `درسته. متغیرتون مقدار "${stdout[0]}" رو چاپ کرد.`,
          }
        : {
            passed: false,
            messageEn: 'Change `"Ada"` on line 2 to a different name or number, then click Run.',
            messageFa: 'توی خط ۲ مقدار `"Ada"` رو عوض کنید به یه اسم یا عدد دیگه و اجرا رو بزنید.',
          };
    },
  },
  {
    id: 'g-var-interp',
    number: '02',
    pillar: 'variables',
    titleEn: 'Drop variables straight into text',
    titleFa: 'انداختن متغیر وسط متن',
    shortEn: '$interp',
    shortFa: 'متغیر در متن',
    taglineEn: 'Variables · 2 of 3',
    taglineFa: 'متغیرها · ۲ از ۳',
    explainEn:
      'Put a `$` before a variable name inside quotes and Blood automatically swaps in what is stored in that box.',
    explainFa:
      'توی متن یه `$` بذارید قبل اسم متغیر، Blood خودش مقدار واقعی رو می‌ذاره همونجا.',
    focusLines: [3],
    taskEn: 'Update line 3 so it prints `Level 1: Ada` using `$level` and `$hero`.',
    taskFa: 'خط ۳ رو یه جوری تغییر بدید که با `$level` و `$hero` بنویسه `Level 1: Ada`.',
    hintEn: 'Write `println("Level $level: $hero")` on line 3.',
    hintFa: 'توی خط ۳ بنویسید `println("Level $level: $hero")`.',
    starterCode: `fn main() -> i64 {
    let hero = "Ada"
    let level = 1
    println("Hello $hero")
    return 0
}`,
    solutionCode: `fn main() -> i64 {
    let hero = "Ada"
    let level = 1
    println("Level $level: $hero")
    return 0
}`,
    mode: 'run',
    quickTries: [
      {
        labelEn: 'Include $level',
        labelFa: 'بذاریم $level رو',
        code: `fn main() -> i64 {\n    let hero = "Ada"\n    let level = 1\n    println("Level $level: $hero")\n    return 0\n}`,
        noteEn: 'Both `$level` and `$hero` expand seamlessly inside one string.',
        noteFa: 'هر دوتای `$level` و `$hero` بی‌دردسر وسط یه جمله می‌شینن.',
      },
      {
        labelEn: 'Bump level to 5',
        labelFa: 'ببریمش روی ۵',
        code: `fn main() -> i64 {\n    let hero = "Ada"\n    let level = 5\n    println("Level $level: $hero")\n    return 0\n}`,
        noteEn: 'Update one box, and every sentence using it stays accurate.',
        noteFa: 'فقط یه جا عوضش می‌کنید، همه جمله‌های متصل بهش آپدیت می‌شن.',
      },
    ],
    check: (stdout, ok, code) => {
      if (!ok) {
        return {
          passed: false,
          messageEn: 'Fix the quote or brace syntax and try again.',
          messageFa: 'گیومه‌ها و آکولادها رو چک کنید و دوباره بزنید.',
        };
      }
      const usesLevel = code.includes('$level');
      const okOut = stdout.some((l) => l.includes('Level') && l.includes('Ada'));
      return usesLevel && okOut
        ? {
            passed: true,
            messageEn: 'Clean! You blended two boxes into a single sentence.',
            messageFa: 'درسته. دو تا متغیر رو توی یه جمله ترکیب کردید.',
          }
        : {
            passed: false,
            messageEn: 'Use `$level` inside `println("...")` so both level and hero appear.',
            messageFa: 'توی `println("...")` از `$level` استفاده کنید تا جفتشون چاپ شن.',
          };
    },
  },
  {
    id: 'g-var-mut',
    number: '03',
    pillar: 'variables',
    titleEn: 'Unlock updates only with mut',
    titleFa: 'باز کردن قفل تغییر با mut',
    shortEn: 'let mut',
    shortFa: 'متغیر mut',
    taglineEn: 'Variables · 3 of 3',
    taglineFa: 'متغیرها · ۳ از ۳',
    explainEn:
      'Boxes are locked by default so you never overwrite data by mistake. Add `mut` only when a counter or score genuinely needs to change.',
    explainFa:
      'توی Blood متغیرها پیش‌فرض ثابتن تا اشتباهی عوض نشن. فقط وقتی مقداری مثل امتیاز قراره تغییر کنه، یه `mut` بذارید کنارش.',
    focusLines: [2, 3],
    taskEn: 'Increase `points` so the final output prints `Points: 30`.',
    taskFa: 'عددی که به `points` اضافه می‌شه رو عوض کنید تا خروجی `Points: 30` شه.',
    hintEn: 'Change `points += 5` to `points += 20`.',
    hintFa: 'توی خط ۳ بنویسید `points += 20` جای `points += 5`.',
    starterCode: `fn main() -> i64 {
    let mut points = 10
    points += 5
    println("Points: $points")
    return 0
}`,
    solutionCode: `fn main() -> i64 {
    let mut points = 10
    points += 20
    println("Points: $points")
    return 0
}`,
    mode: 'run',
    quickTries: [
      {
        labelEn: 'See W0104 warning',
        labelFa: 'دیدن هشدار W0104',
        code: `fn main() -> i64 {\n    let mut points = 10\n    println("Points: $points")\n    return 0\n}`,
        noteEn: 'When you add `mut` but never change the value, Blood gives a gentle W0104 hint.',
        noteFa: 'اگه `mut` بذارید ولی هیچ‌جا مقدارش عوض نشه، کامپایلر با `W0104` یادآوری می‌کنه.',
      },
      {
        labelEn: 'Add 20 points',
        labelFa: '۲۰ تا اضافه کن',
        code: `fn main() -> i64 {\n    let mut points = 10\n    points += 20\n    println("Points: $points")\n    return 0\n}`,
        noteEn: '10 + 20 updates the mutable box cleanly to 30.',
        noteFa: '۱۰ به‌علاوه ۲۰ می‌شه ۳۰.',
      },
    ],
    check: (stdout, ok) => {
      if (!ok) {
        return {
          passed: false,
          messageEn: 'Check line 3 syntax and try running again.',
          messageFa: 'خط ۳ رو دوباره چک کنید و اجرا بزنید.',
        };
      }
      return stdout.some((l) => l.trim() === 'Points: 30')
        ? {
            passed: true,
            messageEn: 'Pillar 1 complete! You know let, $interpolation, and mut.',
            messageFa: 'بخش اول تموم شد. حالا با `let`، `$` و `mut` آشنا شدید.',
          }
        : {
            passed: false,
            messageEn: 'Aim for output `Points: 30` by changing `+= 5` to `+= 20`.',
            messageFa: 'برای خروجی `Points: 30`، عبارت `+= 5` رو بکنید `+= 20`.',
          };
    },
  },

  // ================= PILLAR 2: FUNCTIONS =================
  {
    id: 'g-fn-recipe',
    number: '04',
    pillar: 'functions',
    titleEn: 'Wrap repeatable steps in a function',
    titleFa: 'ساختن یه تابع با fn',
    shortEn: 'fn recipe',
    shortFa: 'تابع fn',
    taglineEn: 'Functions · 1 of 3',
    taglineFa: 'توابع · ۱ از ۳',
    explainEn:
      'A function (`fn`) gives a name to a small job so you can reuse it anywhere instead of copying lines over and over.',
    explainFa:
      'تابع (`fn`) یه اسم می‌ذاره روی یه کار مشخص تا به‌جای کپی‌پیست کردن خط‌ها، هر جا خواستید فقط اسمش رو صدا بزنید.',
    focusLines: [1, 2, 3, 6],
    taskEn: 'Make `banner()` return `"Blood Ready"` so `main()` prints it.',
    taskFa: 'کاری کنید `banner()` متن `"Blood Ready"` رو برگردونه.',
    hintEn: 'Change `"Hello"` inside `banner()` to `"Blood Ready"`.',
    hintFa: 'توی خط ۲ متن `"Hello"` رو عوض کنید به `"Blood Ready"`.',
    starterCode: `fn banner() -> str {
    return "Hello"
}

fn main() -> i64 {
    println(banner())
    return 0
}`,
    solutionCode: `fn banner() -> str {
    return "Blood Ready"
}

fn main() -> i64 {
    println(banner())
    return 0
}`,
    mode: 'run',
    quickTries: [
      {
        labelEn: 'Call twice',
        labelFa: 'دو بار صداش بزن',
        code: `fn banner() -> str {\n    return "Blood Ready"\n}\n\nfn main() -> i64 {\n    println(banner())\n    println(banner())\n    return 0\n}`,
        noteEn: 'Write once, call as many times as you need.',
        noteFa: 'یه بار می‌نویسید، صد بار هم که خواستید استفاده‌ش می‌کنید.',
      },
    ],
    check: (stdout, ok) => {
      if (!ok) {
        return {
          passed: false,
          messageEn: 'Check that `banner()` still returns a quoted string.',
          messageFa: 'مطمئن شید `banner()` هنوز یه متن داخل گیومه برمی‌گردونه.',
        };
      }
      return stdout.some((l) => l.trim() === 'Blood Ready')
        ? {
            passed: true,
            messageEn: 'Great! Your function handed back "Blood Ready".',
            messageFa: 'درسته. تابعتون مقدار `"Blood Ready"` رو برگردوند.',
          }
        : {
            passed: false,
            messageEn: 'Expected `Blood Ready` in the output.',
            messageFa: 'توی خروجی باید `Blood Ready` چاپ شه.',
          };
    },
  },
  {
    id: 'g-fn-params',
    number: '05',
    pillar: 'functions',
    titleEn: 'Add typed inputs and outputs',
    titleFa: 'ورودی و خروجی معلوم‌تکلیف',
    shortEn: 'x: i64 ->',
    shortFa: 'ورودی و خروجی',
    taglineEn: 'Functions · 2 of 3',
    taglineFa: 'توابع · ۲ از ۳',
    explainEn:
      'Putting `n: i64` and `-> i64` right in the signature acts like clear packaging: callers know immediately what goes in and what comes out.',
    explainFa:
      'وقتی همون خط اول می‌نویسید `n: i64` و `-> i64`، درجا معلومه این تابع چی می‌گیره و چی پس می‌ده — بدون حدس‌زدن.',
    focusLines: [1, 2],
    taskEn: 'Change `double(n)` so it returns `n * 3` (triple) and prints `15` for input `5`.',
    taskFa: 'تابع `scale` رو عوض کنید که به‌جای دو برابر، `n * 3` برگردونه تا برای `5` عدد `15` چاپ شه.',
    hintEn: 'Replace `n * 2` with `n * 3` on line 2.',
    hintFa: 'توی خط ۲ عبارت `n * 2` رو بکنید `n * 3`.',
    starterCode: `fn scale(n: i64) -> i64 {
    return n * 2
}

fn main() -> i64 {
    println(scale(5))
    return 0
}`,
    solutionCode: `fn scale(n: i64) -> i64 {
    return n * 3
}

fn main() -> i64 {
    println(scale(5))
    return 0
}`,
    mode: 'run',
    quickTries: [
      {
        labelEn: 'Triple (n * 3)',
        labelFa: 'سه برابرش کن',
        code: `fn scale(n: i64) -> i64 {\n    return n * 3\n}\n\nfn main() -> i64 {\n    println(scale(5))\n    return 0\n}`,
        noteEn: '5 times 3 evaluates to 15.',
        noteFa: '۵ ضرب در ۳ می‌شه ۱۵.',
      },
      {
        labelEn: 'Try input 10',
        labelFa: 'تست با ۱۰',
        code: `fn scale(n: i64) -> i64 {\n    return n * 3\n}\n\nfn main() -> i64 {\n    println(scale(10))\n    return 0\n}`,
        noteEn: 'Same function, fresh answer for every input you hand it.',
        noteFa: 'همون تابع، ولی با هر ورودی جدید یه جواب تازه.',
      },
    ],
    check: (stdout, ok) => {
      if (!ok) {
        return {
          passed: false,
          messageEn: 'Check line 2 math expression and try again.',
          messageFa: 'خط ۲ رو چک کنید و دوباره اجرا کنید.',
        };
      }
      return stdout.some((l) => l.trim() === '15')
        ? {
            passed: true,
            messageEn: 'Nice! `scale(5)` returned 15 cleanly.',
            messageFa: 'درسته. `scale(5)` دقیقاً `15` رو برگردوند.',
          }
        : {
            passed: false,
            messageEn: 'Change `n * 2` to `n * 3` so `scale(5)` prints `15`.',
            messageFa: 'برای این‌که `15` چاپ شه، `n * 2` رو بکنید `n * 3`.',
          };
    },
  },
  {
    id: 'g-fn-compose',
    number: '06',
    pillar: 'functions',
    titleEn: 'Compose small functions together',
    titleFa: 'ترکیب کردن توابع کوچولو',
    shortEn: 'Compose',
    shortFa: 'ترکیب توابع',
    taglineEn: 'Functions · 3 of 3',
    taglineFa: 'توابع · ۳ از ۳',
    explainEn:
      'Small functions snap together like Lego bricks. Calling `format_score(add_bonus(10))` passes the output of one straight into the next.',
    explainFa:
      'تابع‌های کوچولو مثل لگو به هم وصل می‌شن؛ خروجی اولی رو همونجا می‌دید به دومی.',
    focusLines: [9, 10],
    taskEn: 'Call `add_bonus(20)` so the final output prints `Total: 25`.',
    taskFa: 'عدد توی `add_bonus(...)` رو بذارید `20` تا خروجی شه `Total: 25`.',
    hintEn: 'Change `add_bonus(10)` on line 10 to `add_bonus(20)`.',
    hintFa: 'توی خط ۱۰ عبارت `add_bonus(10)` رو بکنید `add_bonus(20)`.',
    starterCode: `fn add_bonus(base: i64) -> i64 {
    return base + 5
}

fn format_total(n: i64) -> str {
    return "Total: $n"
}

fn main() -> i64 {
    let total = add_bonus(10)
    println(format_total(total))
    return 0
}`,
    solutionCode: `fn add_bonus(base: i64) -> i64 {
    return base + 5
}

fn format_total(n: i64) -> str {
    return "Total: $n"
}

fn main() -> i64 {
    let total = add_bonus(20)
    println(format_total(total))
    return 0
}`,
    mode: 'run',
    quickTries: [
      {
        labelEn: 'Inline call',
        labelFa: 'همه‌ش توی یه خط',
        code: `fn add_bonus(base: i64) -> i64 {\n    return base + 5\n}\n\nfn format_total(n: i64) -> str {\n    return "Total: $n"\n}\n\nfn main() -> i64 {\n    println(format_total(add_bonus(20)))\n    return 0\n}`,
        noteEn: 'You can nest one function inside another without an extra variable.',
        noteFa: 'لازم نیست متغیر اضافه بسازید؛ می‌شه یه تابع رو مستقیم گذاشت توی اون یکی.',
      },
    ],
    check: (stdout, ok) => {
      if (!ok) {
        return {
          passed: false,
          messageEn: 'Check parentheses on your function call.',
          messageFa: 'پرانتزهای خط ۱۰ رو چک کنید.',
        };
      }
      return stdout.some((l) => l.trim() === 'Total: 25')
        ? {
            passed: true,
            messageEn: 'Pillar 2 complete! You can write, type, and compose functions.',
            messageFa: 'بخش دوم تموم شد. هم تعریف تابع بلدید هم ترکیبشون.',
          }
        : {
            passed: false,
            messageEn: 'Update `add_bonus(10)` to `add_bonus(20)` to get `Total: 25`.',
            messageFa: 'برای `Total: 25`، عبارت `add_bonus(10)` رو بکنید `add_bonus(20)`.',
          };
    },
  },

  // ================= PILLAR 3: SAFETY RAILS =================
  {
    id: 'g-safe-match',
    number: '07',
    pillar: 'safety',
    titleEn: 'Guardrail 1: Never miss a state',
    titleFa: 'کنترل ۱: هیچی از قلم نیفته',
    shortEn: 'match E0204',
    shortFa: 'match ایمن',
    taglineEn: 'Safety Rails · 1 of 3',
    taglineFa: 'کنترل‌های ایمنی · ۱ از ۳',
    explainEn:
      'In Blood, an `enum` lists every allowed state. If you forget to handle one inside `match`, the compiler catches it immediately with `E0204` before your app ever ships.',
    explainFa:
      'توی Blood هر `enum` همه حالت‌های ممکن رو لیست می‌کنه. اگه توی `match` یکی‌شون یادتون بره، کامپایلر قبل از اجرا با `E0204` بهتون خبر می‌ده.',
    focusLines: [10],
    taskEn: 'Add the missing `.Failed => "retry",` arm to clear `E0204`.',
    taskFa: 'خط جاافتاده `.Failed => "retry",` رو اضافه کنید تا `E0204` برطرف شه.',
    hintEn: 'Place `.Failed => "retry",` right below `.Ok => "done",`.',
    hintFa: 'دقیقاً زیر `.Ok => "done",` بنویسید `.Failed => "retry",`.',
    starterCode: `enum Job {
    .Pending,
    .Ok,
    .Failed
}

fn label(j: Job) -> str {
    match j {
        .Pending => "waiting",
        .Ok => "done",
    }
}

fn main() -> i64 {
    println(label(.Failed))
    return 0
}`,
    solutionCode: `enum Job {
    .Pending,
    .Ok,
    .Failed
}

fn label(j: Job) -> str {
    match j {
        .Pending => "waiting",
        .Ok => "done",
        .Failed => "retry",
    }
}

fn main() -> i64 {
    println(label(.Failed))
    return 0
}`,
    mode: 'run',
    quickTries: [
      {
        labelEn: 'Fix E0204',
        labelFa: 'رفع E0204',
        code: `enum Job {\n    .Pending,\n    .Ok,\n    .Failed\n}\n\nfn label(j: Job) -> str {\n    match j {\n        .Pending => "waiting",\n        .Ok => "done",\n        .Failed => "retry",\n    }\n}\n\nfn main() -> i64 {\n    println(label(.Failed))\n    return 0\n}`,
        noteEn: 'Once every variant is handled, `E0204` vanishes and `.Failed` prints `"retry"`.',
        noteFa: 'وقتی همه حالت‌ها نوشته بشن، خطای `E0204` برطرف می‌شه و `"retry"` چاپ می‌شه.',
      },
    ],
    check: (stdout, ok, code) => {
      if (!ok || !code.includes('.Failed =>')) {
        return {
          passed: false,
          messageEn: 'Add `.Failed => "retry",` inside `match j { ... }` to clear E0204.',
          messageFa: 'توی `match j { ... }` خط `.Failed => "retry",` رو بذارید تا `E0204` رفع شه.',
        };
      }
      return stdout.length > 0
        ? {
            passed: true,
            messageEn: 'Guardrail passed! Every state of `Job` is now handled.',
            messageFa: 'درسته. دیگه هیچ حالتی از `Job` بدون پاسخ نمونده.',
          }
        : {
            passed: false,
            messageEn: 'Run the program after adding the `.Failed` branch.',
            messageFa: 'بعد از اضافه کردن `.Failed` برنامه رو اجرا کنید.',
          };
    },
  },
  {
    id: 'g-safe-needs',
    number: '08',
    pillar: 'safety',
    titleEn: 'Guardrail 2: Honest permissions (needs)',
    titleFa: 'کنترل ۲: اعلام مجوز با needs',
    shortEn: 'needs E0101',
    shortFa: 'مجوز needs',
    taglineEn: 'Safety Rails · 2 of 3',
    taglineFa: 'کنترل‌های ایمنی · ۲ از ۳',
    explainEn:
      'No function can secretly touch your disk or network. If it reads a file, the signature must say `needs { std.sys.Fs }` — otherwise Blood raises `E0101`.',
    explainFa:
      'هیچ تابعی نمی‌تونه بدون اجازه سراغ فایل‌ها یا اینترنت بره. اگه فایل می‌خونه، همون بالا باید `needs { std.sys.Fs }` بنویسید، وگرنه `E0101` می‌گیرید.',
    focusLines: [1, 2],
    taskEn: 'Add `needs { std.sys.Fs }` to `read_note` so `E0101` clears.',
    taskFa: 'عبارت `needs { std.sys.Fs }` رو اضافه کنید به `read_note` تا `E0101` برطرف شه.',
    hintEn: 'Change line 1 to `fn read_note() -> str needs { std.sys.Fs } fails { FsError } {`.',
    hintFa: 'خط ۱ رو بکنید `fn read_note() -> str needs { std.sys.Fs } fails { FsError } {`.',
    starterCode: `fn read_note() -> str fails { FsError } {
    return std.sys.Fs.read_text("note.txt") ?? "empty"
}

test "reads safe note" {
    provide { std.sys.MemFs } {
        std.sys.write_text("note.txt", "Hi!")?
        assert read_note() == "Hi!"
    }
}`,
    solutionCode: `fn read_note() -> str needs { std.sys.Fs } fails { FsError } {
    return std.sys.Fs.read_text("note.txt") ?? "empty"
}

test "reads safe note" {
    provide { std.sys.MemFs } {
        std.sys.write_text("note.txt", "Hi!")?
        assert read_note() == "Hi!"
    }
}`,
    mode: 'test',
    quickTries: [
      {
        labelEn: 'Add needs { std.sys.Fs }',
        labelFa: 'افزودن needs { std.sys.Fs }',
        code: `fn read_note() -> str needs { std.sys.Fs } fails { FsError } {\n    return std.sys.Fs.read_text("note.txt") ?? "empty"\n}\n\ntest "reads safe note" {\n    provide { std.sys.MemFs } {\n        std.sys.write_text("note.txt", "Hi!")?\n        assert read_note() == "Hi!"\n    }\n}`,
        noteEn: 'The signature now advertises file access clearly to every reader.',
        noteFa: 'حالا هر کسی این خط رو ببینه، همون لحظه می‌فهمه تابع با فایل کار داره.',
      },
    ],
    check: (_stdout, ok, code) => {
      if (!ok || !code.includes('needs')) {
        return {
          passed: false,
          messageEn: 'Declare `needs { std.sys.Fs }` on `read_note` to clear E0101.',
          messageFa: 'برای رفع `E0101`، عبارت `needs { std.sys.Fs }` رو بذارید روی `read_note`.',
        };
      }
      return {
        passed: true,
        messageEn: 'Clear contract! Readers instantly see this function reads files.',
        messageFa: 'درسته. دسترسی این تابع کاملاً مشخص و شفافه.',
      };
    },
  },
  {
    id: 'g-safe-provide',
    number: '09',
    pillar: 'safety',
    titleEn: 'Guardrail 3: Practice in memory (provide)',
    titleFa: 'کنترل ۳: تست مستقل توی حافظه',
    shortEn: 'MemFs test',
    shortFa: 'تست MemFs',
    taglineEn: 'Safety Rails · 3 of 3',
    taglineFa: 'کنترل‌های ایمنی · ۳ از ۳',
    explainEn:
      'Instead of touching real files during tests, wrap the test in `provide { std.sys.MemFs }`. Blood plugs in a clean virtual drive in RAM.',
    explainFa:
      'به‌جای دست زدن به فایل‌های واقعی موقع تست، کلش رو می‌ذاریم توی `provide { std.sys.MemFs }` تا یه دیسک مجازی توی RAM جایگزین شه.',
    focusLines: [6, 7, 8, 9],
    taskEn: 'Wrap the two lines inside `test "fallback works"` with `provide { std.sys.MemFs } { ... }`.',
    taskFa: 'دو خط داخل `test "fallback works"` رو بذارید توی `provide { std.sys.MemFs } { ... }`.',
    hintEn: 'Add `provide { std.sys.MemFs } {` above line 6 and close it with `}` before the last line.',
    hintFa: 'قبل `std.sys.write_text` بنویسید `provide { std.sys.MemFs } {` و آخرش با `}` ببندیدش.',
    starterCode: `fn read_mode() -> str needs { std.sys.Fs } fails { FsError } {
    return std.sys.Fs.read_text("mode.txt") ?? "dev"
}

test "fallback works" {
    std.sys.write_text("mode.txt", "prod")?
    assert read_mode() == "prod"
}`,
    solutionCode: `fn read_mode() -> str needs { std.sys.Fs } fails { FsError } {
    return std.sys.Fs.read_text("mode.txt") ?? "dev"
}

test "fallback works" {
    provide { std.sys.MemFs } {
        std.sys.write_text("mode.txt", "prod")?
        assert read_mode() == "prod"
    }
}`,
    mode: 'test',
    quickTries: [
      {
        labelEn: 'Plug in MemFs',
        labelFa: 'اتصال MemFs',
        code: `fn read_mode() -> str needs { std.sys.Fs } fails { FsError } {\n    return std.sys.Fs.read_text("mode.txt") ?? "dev"\n}\n\ntest "fallback works" {\n    provide { std.sys.MemFs } {\n        std.sys.write_text("mode.txt", "prod")?\n        assert read_mode() == "prod"\n    }\n}`,
        noteEn: 'Tests run completely isolated in memory — zero disk mess left behind.',
        noteFa: 'تست‌ها کاملاً جدا توی حافظه اجرا می‌شن و هیچ فایلی روی سیستم نمی‌مونه.',
      },
    ],
    check: (_stdout, ok, code) => {
      if (!ok || !code.includes('MemFs')) {
        return {
          passed: false,
          messageEn: 'Wrap the test body in `provide { std.sys.MemFs } { ... }` to resolve E0408.',
          messageFa: 'برای رفع `E0408`، بدنه تست رو بذارید توی `provide { std.sys.MemFs } { ... }`.',
        };
      }
      return {
        passed: true,
        messageEn: 'Zero to Hero complete! You mastered variables, functions, and Blood safety rails.',
        messageFa: 'عالیه. هر ۹ تمرین شروع سریع رو تموم کردید و الان پایه‌های Blood دستتونه.',
      };
    },
  },
];
