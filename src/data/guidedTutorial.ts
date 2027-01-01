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
  verification?: 'verified' | 'unverified';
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
    titleEn: 'Start & Variables',
    titleFa: 'شروع و متغیرها',
    descEn: 'Print text, store values, and update them with let',
    descFa: 'چاپ متن، ذخیره مقدار و تغییرش با let',
  },
  {
    id: 'functions',
    num: '02',
    titleEn: 'Logic & Functions',
    titleFa: 'شرط، حلقه و توابع',
    descEn: 'Branch, loop, and wrap work in typed functions',
    descFa: 'شرط، حلقه و ساختن توابع تایپ‌دار',
  },
  {
    id: 'safety',
    num: '03',
    titleEn: 'Types, Match & Tests',
    titleFa: 'ساختار، match و تست',
    descEn: 'Structs, enums, exhaustive match, and assertions',
    descFa: 'ساختار، enum، match کامل و assert',
  },
];

export const GUIDED_STEPS: GuidedMicroStep[] = [
  // ================= PILLAR 1: START & VARIABLES =================
  {
    id: 'g-first-print',
    number: '01',
    pillar: 'variables',
    titleEn: 'Print your first line',
    titleFa: 'چاپ اولین خط متن',
    shortEn: 'write_out',
    shortFa: 'write_out',
    taglineEn: 'Start · 1 of 3',
    taglineFa: 'شروع · ۱ از ۳',
    explainEn:
      'Copy the outer frame as-is for now (`namespace t`, `pub fn main() ...`). Inside it, `std.sys.Stdio.write_out("...\\n")?` prints text to the screen.',
    explainFa:
      'قاب بیرونی (`namespace t` و خط `pub fn main() ...`) رو فعلاً همون‌طوری کپی کنید. داخلش `std.sys.Stdio.write_out("...\\n")?` متن رو چاپ می‌کنه.',
    focusLines: [4],
    taskEn: 'Change `"Hello, world!"` to greet your own name (keep `\\n` at the end) and run it.',
    taskFa: 'متن `"Hello, world!"` رو به یه سلام با اسم خودتون عوض کنید (ولی `\\n` آخرش بمونه) و اجرا بزنید.',
    hintEn: 'Edit only the words inside the double quotes on line 4.',
    hintFa: 'فقط متن داخل گیومه‌ها توی خط ۴ رو عوض کنید.',
    starterCode: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("Hello, world!\\n")?
}`,
    solutionCode: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("Hello, Ada!\\n")?
}`,
    mode: 'run',
    verification: 'verified',
    quickTries: [
      {
        labelEn: 'Try "Hello, Ada!"',
        labelFa: 'بذاریم "Hello, Ada!"',
        code: `namespace t\n\npub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {\n    std.sys.Stdio.write_out("Hello, Ada!\\n")?\n}`,
        noteEn: 'The \\n at the end moves the cursor to the next line.',
        noteFa: '`\\n` آخر متن باعث می‌شه خروجی بره خط بعدی.',
      },
      {
        labelEn: 'Try missing println',
        labelFa: 'امتحان println اشتباهی',
        code: `namespace t\n\npub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {\n    println("Hello")\n}`,
        noteEn: 'Blood has no println — it stops with `unbound_name: println`.',
        noteFa: 'توی Blood دستور `println` نداریم و خطای `unbound_name: println` می‌ده.',
      },
    ],
    check: (stdout, ok, code) => {
      if (!ok) {
        return {
          passed: false,
          messageEn: 'Keep `std.sys.Stdio.write_out("...\\n")?` and make sure quotes and braces are closed.',
          messageFa: 'از `std.sys.Stdio.write_out("...\\n")?` استفاده کنید و مطمئن شید گیومه و آکولاد بسته‌ان.',
        };
      }
      const changed = !code.includes('"Hello, world!') && stdout.length > 0;
      return changed
        ? {
            passed: true,
            messageEn: `Nice! Printed "${stdout[0]}".`,
            messageFa: `درسته. خروجی "${stdout[0]}" چاپ شد.`,
          }
        : {
            passed: false,
            messageEn: 'Change `"Hello, world!"` on line 4 to a different greeting, then run it.',
            messageFa: 'توی خط ۴ متن `"Hello, world!"` رو عوض کنید و دوباره اجرا بزنید.',
          };
    },
  },
  {
    id: 'g-var-let',
    number: '02',
    pillar: 'variables',
    titleEn: 'Store values and drop them in text',
    titleFa: 'متغیر و جای‌گذاری توی متن',
    shortEn: 'let & $var',
    shortFa: 'let و $var',
    taglineEn: 'Start · 2 of 3',
    taglineFa: 'شروع · ۲ از ۳',
    explainEn:
      'In Blood v0.0.30, `let` creates a variable that can already change with `+=` — never write `let mut` (rejected with `old_syntax`). Inside quotes, `$name` and `$score` drop values straight into text.',
    explainFa:
      'توی Blood نسخه `v0.0.30`، متغیر `let` پیش‌فرض قابل تغییره و با `+=` آپدیت می‌شه (`let mut` ننویسید چون `old_syntax` می‌ده). توی متن هم `$name` و `$score` مقدارشون رو نشون می‌دن.',
    focusLines: [4, 5, 6, 7],
    taskEn: 'Change `score += 5` so the output prints `Ada scored 25`.',
    taskFa: 'خط `score += 5` رو طوری عوض کنید که خروجی بشه `Ada scored 25`.',
    hintEn: 'Replace `5` with `15` on line 5.',
    hintFa: 'توی خط ۵ عدد `5` رو بکنید `15`.',
    starterCode: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let score: u64 = 10
    score += 5
    let name = "Ada"
    std.sys.Stdio.write_out("$name scored $score\\n")?
}`,
    solutionCode: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let score: u64 = 10
    score += 15
    let name = "Ada"
    std.sys.Stdio.write_out("$name scored $score\\n")?
}`,
    mode: 'run',
    verification: 'verified',
    quickTries: [
      {
        labelEn: 'Add 15',
        labelFa: '۱۵ تا اضافه کن',
        code: `namespace t\n\npub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {\n    let score: u64 = 10\n    score += 15\n    let name = "Ada"\n    std.sys.Stdio.write_out("$name scored $score\\n")?\n}`,
        noteEn: '10 + 15 prints `Ada scored 25`.',
        noteFa: '۱۰ به اضافه ۱۵ می‌شه `Ada scored 25`.',
      },
      {
        labelEn: 'Try let mut',
        labelFa: 'امتحان let mut',
        code: `namespace t\n\npub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {\n    let mut score: u64 = 10\n    score += 5\n    let name = "Ada"\n    std.sys.Stdio.write_out("$name scored $score\\n")?\n}`,
        noteEn: 'Blood v0.0.30 rejects `let mut` with `old_syntax`.',
        noteFa: 'توی `v0.0.30` نوشتن `let mut` با خطای `old_syntax` رد می‌شه.',
      },
    ],
    check: (stdout, ok) => {
      if (!ok) {
        return {
          passed: false,
          messageEn: 'Fix any syntax error (remember: plain `let`, no `let mut`) and try again.',
          messageFa: 'خطا رو برطرف کنید (یادآوری: فقط `let` بنویسید، نه `let mut`).',
        };
      }
      return stdout.some((l) => l.trim() === 'Ada scored 25')
        ? {
            passed: true,
            messageEn: 'Clean! `Ada scored 25` printed without needing `mut`.',
            messageFa: 'درسته. `Ada scored 25` بدون نیاز به `mut` چاپ شد.',
          }
        : {
            passed: false,
            messageEn: 'Aim for `Ada scored 25` by changing `score += 5` to `score += 15`.',
            messageFa: 'برای خروجی `Ada scored 25`، عبارت `score += 5` رو بکنید `score += 15`.',
          };
    },
  },
  {
    id: 'g-var-needs',
    number: '03',
    pillar: 'variables',
    titleEn: 'Why the main line says needs',
    titleFa: 'چرا توی main نوشته needs',
    shortEn: 'needs Stdio',
    shortFa: 'مجوز Stdio',
    taglineEn: 'Start · 3 of 3',
    taglineFa: 'شروع · ۳ از ۳',
    explainEn:
      'Every call to `write_out` needs permission via `needs { std.sys.Stdio }`. Remove it and Blood stops with ``service_wiring: this call needs `std.sys.Stdio` ``.',
    explainFa:
      'هر بار که `write_out` صدا می‌زنید، باید توی خط تابع بنویسید `needs { std.sys.Stdio }`. وگرنه Blood خطای ``service_wiring: this call needs `std.sys.Stdio` `` می‌ده.',
    focusLines: [3],
    taskEn: 'Restore `needs { std.sys.Stdio }` on line 3 so the `service_wiring` error disappears.',
    taskFa: 'عبارت `needs { std.sys.Stdio }` رو به خط ۳ برگردونید تا خطای `service_wiring` برطرف شه.',
    hintEn: 'Line 3 should be `pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {`.',
    hintFa: 'خط ۳ باید بشه `pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {`.',
    starterCode: `namespace t

pub fn main() fails { std.sys.IoError } {
    std.sys.Stdio.write_out("Hello, world!\\n")?
}`,
    solutionCode: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("Hello, world!\\n")?
}`,
    mode: 'run',
    verification: 'verified',
    quickTries: [
      {
        labelEn: 'Restore needs',
        labelFa: 'برگردوندن needs',
        code: `namespace t\n\npub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {\n    std.sys.Stdio.write_out("Hello, world!\\n")?\n}`,
        noteEn: 'Once `needs { std.sys.Stdio }` is declared, `service_wiring` clears.',
        noteFa: 'وقتی `needs { std.sys.Stdio }` هست، خطای `service_wiring` پاک می‌شه.',
      },
    ],
    check: (stdout, ok, code) => {
      if (!ok || !code.includes('std.sys.Stdio')) {
        return {
          passed: false,
          messageEn: 'Add `needs { std.sys.Stdio }` before `fails { std.sys.IoError }` on line 3.',
          messageFa: 'عبارت `needs { std.sys.Stdio }` رو قبل از `fails { std.sys.IoError }` توی خط ۳ بذارید.',
        };
      }
      return stdout.some((l) => l.includes('Hello'))
        ? {
            passed: true,
            messageEn: 'Pillar 1 complete! You know write_out, let, and needs.',
            messageFa: 'بخش اول تموم شد. حالا با `write_out`، `let` و `needs` آشنا شدید.',
          }
        : {
            passed: false,
            messageEn: 'Run the program after restoring `needs { std.sys.Stdio }`.',
            messageFa: 'بعد از اضافه کردن `needs { std.sys.Stdio }` برنامه رو اجرا بزنید.',
          };
    },
  },

  // ================= PILLAR 2: LOGIC & FUNCTIONS =================
  {
    id: 'g-if-else',
    number: '04',
    pillar: 'functions',
    titleEn: 'Branch with if and else',
    titleFa: 'تصمیم‌گیری با if و else',
    shortEn: 'if / else',
    shortFa: 'if / else',
    taglineEn: 'Logic · 1 of 3',
    taglineFa: 'منطق · ۱ از ۳',
    explainEn:
      'Use `if condition { ... } else { ... }` to pick one of two paths. Blood does not require parentheses around the condition.',
    explainFa:
      'با `if شرط { ... } else { ... }` یکی از دو مسیر رو انتخاب می‌کنید. دور شرط پرانتز لازم نیست.',
    focusLines: [5, 6, 7, 8, 9],
    taskEn: 'Lower `score` below `50` (for example `40`) so it prints `try again`.',
    taskFa: 'مقدار `score` رو بیارید زیر `50` (مثلاً `40`) تا خروجی `try again` بشه.',
    hintEn: 'Change `let score: u64 = 75` on line 4 to `let score: u64 = 40`.',
    hintFa: 'توی خط ۴ عدد `75` رو بکنید `40`.',
    starterCode: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let score: u64 = 75
    if score >= 50 {
        std.sys.Stdio.write_out("passed\\n")?
    } else {
        std.sys.Stdio.write_out("try again\\n")?
    }
}`,
    solutionCode: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let score: u64 = 40
    if score >= 50 {
        std.sys.Stdio.write_out("passed\\n")?
    } else {
        std.sys.Stdio.write_out("try again\\n")?
    }
}`,
    mode: 'run',
    verification: 'verified',
    quickTries: [
      {
        labelEn: 'Try score = 40',
        labelFa: 'تست با 40',
        code: `namespace t\n\npub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {\n    let score: u64 = 40\n    if score >= 50 {\n        std.sys.Stdio.write_out("passed\\n")?\n    } else {\n        std.sys.Stdio.write_out("try again\\n")?\n    }\n}`,
        noteEn: '40 is less than 50, so the else branch runs.',
        noteFa: 'چون ۴۰ از ۵۰ کوچیک‌تره، بخش `else` اجرا می‌شه.',
      },
    ],
    check: (stdout, ok) => {
      if (!ok) return { passed: false, messageEn: 'Check your braces and try running again.', messageFa: 'آکولادها رو چک کنید و دوباره اجرا کنید.' };
      return stdout.some((l) => l.trim() === 'try again')
        ? { passed: true, messageEn: 'Great! The `else` branch ran and printed `try again`.', messageFa: 'درسته. شاخه `else` اجرا شد و `try again` چاپ شد.' }
        : { passed: false, messageEn: 'Set `score` below `50` so it prints `try again`.', messageFa: 'مقدار `score` رو کمتر از `50` بذارید تا `try again` چاپ شه.' };
    },
  },
  {
    id: 'g-for-loop',
    number: '05',
    pillar: 'functions',
    titleEn: 'Repeat with for step in 1..4',
    titleFa: 'تکرار با حلقه for',
    shortEn: 'for 1..4',
    shortFa: 'حلقه for',
    taglineEn: 'Logic · 2 of 3',
    taglineFa: 'منطق · ۲ از ۳',
    explainEn:
      '`for step in 1..4` runs for `1`, `2`, and `3` — the end number `4` is excluded.',
    explainFa:
      'حلقه `for step in 1..4` برای `1`، `2` و `3` اجرا می‌شه — عدد آخر (`4`) شامل نیست.',
    focusLines: [4, 5, 6],
    taskEn: 'Change `1..4` to `1..5` so it also prints `step 4`.',
    taskFa: 'بازه `1..4` رو بکنید `1..5` تا `step 4` هم چاپ شه.',
    hintEn: 'Edit line 4 from `for step in 1..4` to `for step in 1..5`.',
    hintFa: 'توی خط ۴ عبارت `1..4` رو بکنید `1..5`.',
    starterCode: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    for step in 1..4 {
        std.sys.Stdio.write_out("step $step\\n")?
    }
}`,
    solutionCode: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    for step in 1..5 {
        std.sys.Stdio.write_out("step $step\\n")?
    }
}`,
    mode: 'run',
    verification: 'verified',
    quickTries: [
      {
        labelEn: 'Loop 1..5',
        labelFa: 'بازه 1..5',
        code: `namespace t\n\npub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {\n    for step in 1..5 {\n        std.sys.Stdio.write_out("step $step\\n")?\n    }\n}`,
        noteEn: 'Prints step 1, step 2, step 3, and step 4.',
        noteFa: 'خط‌های step 1 تا step 4 چاپ می‌شن.',
      },
    ],
    check: (stdout, ok) => {
      if (!ok) return { passed: false, messageEn: 'Check the range syntax `1..5` and run again.', messageFa: 'بازه `1..5` رو چک کنید و دوباره اجرا بزنید.' };
      return stdout.some((l) => l.trim() === 'step 4')
        ? { passed: true, messageEn: 'Nice! `1..5` ran steps 1 through 4.', messageFa: 'درسته. `1..5` تا `step 4` رو چاپ کرد.' }
        : { passed: false, messageEn: 'Update `1..4` to `1..5` so `step 4` prints.', messageFa: 'برای چاپ `step 4`، بازه `1..4` رو بکنید `1..5`.' };
    },
  },
  {
    id: 'g-fn-double',
    number: '06',
    pillar: 'functions',
    titleEn: 'Write a function with -> u64',
    titleFa: 'ساختن یه تابع با -> u64',
    shortEn: 'pub fn',
    shortFa: 'تابع pub fn',
    taglineEn: 'Logic · 3 of 3',
    taglineFa: 'منطق · ۳ از ۳',
    explainEn:
      'A function like `pub fn double(n: u64) -> u64 { n * 2 }` returns its last expression automatically. Call it inside a string with `${double(21)}`.',
    explainFa:
      'یه تابع مثل `pub fn double(n: u64) -> u64 { n * 2 }` آخرین عبارت خودش رو برمی‌گردونه. داخل متن با `${double(21)}` صداش می‌زنید.',
    focusLines: [3, 4, 5, 8],
    taskEn: 'Change `n * 2` to `n * 3` so `double(21)` prints `63`.',
    taskFa: 'عبارت `n * 2` رو بکنید `n * 3` تا `63` چاپ شه.',
    hintEn: 'Edit line 4 to `n * 3`.',
    hintFa: 'توی خط ۴ بنویسید `n * 3`.',
    starterCode: `namespace t

pub fn double(n: u64) -> u64 {
    n * 2
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("\${double(21)}\\n")?
}`,
    solutionCode: `namespace t

pub fn double(n: u64) -> u64 {
    n * 3
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("\${double(21)}\\n")?
}`,
    mode: 'run',
    verification: 'verified',
    quickTries: [
      {
        labelEn: 'Try n * 3',
        labelFa: 'تست n * 3',
        code: `namespace t\n\npub fn double(n: u64) -> u64 {\n    n * 3\n}\n\npub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {\n    std.sys.Stdio.write_out("\${double(21)}\\n")?\n}`,
        noteEn: '21 * 3 evaluates to 63.',
        noteFa: '۲۱ ضرب در ۳ می‌شه ۶۳.',
      },
    ],
    check: (stdout, ok) => {
      if (!ok) return { passed: false, messageEn: 'Check line 4 expression and run again.', messageFa: 'خط ۴ رو چک کنید و دوباره اجرا کنید.' };
      return stdout.some((l) => l.trim() === '63')
        ? { passed: true, messageEn: 'Pillar 2 complete! You know if/else, for loops, and functions.', messageFa: 'بخش دوم تموم شد. حالا شرط، حلقه و تابع بلدید.' }
        : { passed: false, messageEn: 'Change `n * 2` to `n * 3` so it prints `63`.', messageFa: 'برای چاپ `63`، عبارت `n * 2` رو بکنید `n * 3`.' };
    },
  },

  // ================= PILLAR 3: TYPES, MATCH & TESTS =================
  {
    id: 'g-struct',
    number: '07',
    pillar: 'safety',
    titleEn: 'Group data with struct',
    titleFa: 'گروه‌بندی داده با struct',
    shortEn: 'struct Player',
    shortFa: 'struct',
    taglineEn: 'Types · 1 of 3',
    taglineFa: 'تایپ‌ها · ۱ از ۳',
    explainEn:
      'A `struct` bundles named fields together (one per line). Read them with a dot like `${p.name}` and `${p.points}`.',
    explainFa:
      'با `struct` چند تا فیلد نام‌دار رو یه جا جمع می‌کنید. موقع چاپ با نقطه می‌خونیدشون: `${p.name}` و `${p.points}`.',
    focusLines: [3, 4, 5, 6, 9],
    taskEn: 'Update `points` to `100` so the output prints `Ada: 100`.',
    taskFa: 'مقدار `points` رو بکنید `100` تا خروجی `Ada: 100` بشه.',
    hintEn: 'Change `points: 80` to `points: 100` on line 9.',
    hintFa: 'توی خط ۹ عبارت `points: 80` رو بکنید `points: 100`.',
    starterCode: `namespace t

struct Player {
    name: str
    points: u64
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let p = Player { name: "Ada", points: 80 }
    std.sys.Stdio.write_out("\${p.name}: \${p.points}\\n")?
}`,
    solutionCode: `namespace t

struct Player {
    name: str
    points: u64
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let p = Player { name: "Ada", points: 100 }
    std.sys.Stdio.write_out("\${p.name}: \${p.points}\\n")?
}`,
    mode: 'run',
    verification: 'verified',
    quickTries: [
      {
        labelEn: 'Set points: 100',
        labelFa: 'امتیاز ۱۰۰',
        code: `namespace t\n\nstruct Player {\n    name: str\n    points: u64\n}\n\npub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {\n    let p = Player { name: "Ada", points: 100 }\n    std.sys.Stdio.write_out("\${p.name}: \${p.points}\\n")?\n}`,
        noteEn: 'Prints `Ada: 100`.',
        noteFa: 'خروجی می‌شه `Ada: 100`.',
      },
    ],
    check: (stdout, ok) => {
      if (!ok) return { passed: false, messageEn: 'Check the struct literal braces and try again.', messageFa: 'آکولادهای ساخت `Player` رو چک کنید.' };
      return stdout.some((l) => l.trim() === 'Ada: 100')
        ? { passed: true, messageEn: 'Nice! `Ada: 100` printed cleanly.', messageFa: 'درسته. `Ada: 100` چاپ شد.' }
        : { passed: false, messageEn: 'Change `points: 80` to `points: 100`.', messageFa: 'مقدار `points: 80` رو بکنید `points: 100`.' };
    },
  },
  {
    id: 'g-enum-match',
    number: '08',
    pillar: 'safety',
    titleEn: 'Match every enum state',
    titleFa: 'پوشش همه حالت‌های enum',
    shortEn: 'enum & match',
    shortFa: 'enum و match',
    taglineEn: 'Types · 2 of 3',
    taglineFa: 'تایپ‌ها · ۲ از ۳',
    explainEn:
      'Declare variants inside `enum` WITHOUT dots (`Open`, `Closed`). When using or matching them, add a leading dot (`.Open`, `.Closed`). Every variant must be handled.',
    explainFa:
      'توی تعریف `enum` حالت‌ها رو بدون نقطه بنویسید (`Open`، `Closed`). موقع استفاده و توی `match` با نقطه اول بنویسید (`.Open`، `.Closed`).',
    focusLines: [3, 4, 5, 6, 9, 10, 11, 12],
    taskEn: 'Add the missing `.Closed => "closed",` arm so `match` covers both states.',
    taskFa: 'خط جاافتاده `.Closed => "closed",` رو اضافه کنید تا هر دو حالت پوشش داده بشن.',
    hintEn: 'Place `.Closed => "closed",` right under `.Open => "open",`.',
    hintFa: 'دقیقاً زیر `.Open => "open",` بنویسید `.Closed => "closed",`.',
    starterCode: `namespace t

enum Door {
    Open
    Closed
}

fn label(d: Door) -> str {
    match d {
        .Open => "open",
    }
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("\${label(.Open)}\\n")?
}`,
    solutionCode: `namespace t

enum Door {
    Open
    Closed
}

fn label(d: Door) -> str {
    match d {
        .Open => "open",
        .Closed => "closed",
    }
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("\${label(.Open)}\\n")?
}`,
    mode: 'run',
    verification: 'verified',
    quickTries: [
      {
        labelEn: 'Add .Closed arm',
        labelFa: 'افزودن .Closed',
        code: `namespace t\n\nenum Door {\n    Open\n    Closed\n}\n\nfn label(d: Door) -> str {\n    match d {\n        .Open => "open",\n        .Closed => "closed",\n    }\n}\n\npub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {\n    std.sys.Stdio.write_out("\${label(.Open)}\\n")?\n}`,
        noteEn: 'Both states of Door are now covered cleanly.',
        noteFa: 'حالا هر دو حالت `Door` توی `match` پوشش داده شدن.',
      },
    ],
    check: (stdout, ok, code) => {
      if (!ok || !code.includes('.Closed =>')) {
        return {
          passed: false,
          messageEn: 'Add `.Closed => "closed",` inside `match d { ... }`.',
          messageFa: 'خط `.Closed => "closed",` رو بذارید داخل `match d { ... }`.',
        };
      }
      return stdout.some((l) => l.trim() === 'open')
        ? { passed: true, messageEn: 'Exhaustive match! Every Door state is handled.', messageFa: 'درسته. همه حالت‌های `Door` پوشش داده شدن.' }
        : { passed: false, messageEn: 'Run the program after adding `.Closed => "closed",`.', messageFa: 'بعد از اضافه کردن `.Closed` اجرا رو بزنید.' };
    },
  },
  {
    id: 'g-unit-test',
    number: '09',
    pillar: 'safety',
    titleEn: 'Verify code with test and assert',
    titleFa: 'چک کردن کد با test و assert',
    shortEn: 'blood test',
    shortFa: 'تست واحد',
    taglineEn: 'Types · 3 of 3',
    taglineFa: 'تایپ‌ها · ۳ از ۳',
    explainEn:
      'Put checks right next to your code using `test "..." { assert ... }`. Run them with `blood test`.',
    explainFa:
      'تست‌ها رو مستقیم کنار کدتون با `test "..." { assert ... }` بنویسید و با `blood test` اجراشون کنید.',
    focusLines: [7, 8, 9],
    taskEn: 'Fix the assertion on line 8 so `assert add(2, 3) == 5` passes.',
    taskFa: 'خط ۸ رو اصلاح کنید تا `assert add(2, 3) == 5` پاس شه.',
    hintEn: 'Change `6` to `5` on line 8.',
    hintFa: 'توی خط ۸ عدد `6` رو بکنید `5`.',
    starterCode: `namespace t

fn add(a: u64, b: u64) -> u64 {
    a + b
}

test "adds two numbers" {
    assert add(2, 3) == 6
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("\${add(2, 3)}\\n")?
}`,
    solutionCode: `namespace t

fn add(a: u64, b: u64) -> u64 {
    a + b
}

test "adds two numbers" {
    assert add(2, 3) == 5
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("\${add(2, 3)}\\n")?
}`,
    mode: 'test',
    verification: 'verified',
    quickTries: [
      {
        labelEn: 'Fix assertion to 5',
        labelFa: 'اصلاح به 5',
        code: `namespace t\n\nfn add(a: u64, b: u64) -> u64 {\n    a + b\n}\n\ntest "adds two numbers" {\n    assert add(2, 3) == 5\n}\n\npub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {\n    std.sys.Stdio.write_out("\${add(2, 3)}\\n")?\n}`,
        noteEn: '2 + 3 equals 5, so the test passes.',
        noteFa: '۲ به اضافه ۳ می‌شه ۵، پس تست پاس می‌شه.',
      },
    ],
    check: (_stdout, ok, code) => {
      if (!ok || !code.includes('== 5')) {
        return {
          passed: false,
          messageEn: 'Update the assertion to `assert add(2, 3) == 5` and run Tests.',
          messageFa: 'توی خط ۸ بنویسید `assert add(2, 3) == 5` و تست‌ها رو اجرا کنید.',
        };
      }
      return {
        passed: true,
        messageEn: 'All 9 quick-start steps complete! You now know real Blood v0.0.30 basics.',
        messageFa: 'عالیه. هر ۹ قدم شروع سریع با سینتکس واقعی `v0.0.30` رو تموم کردید.',
      };
    },
  },
];
