export interface DebuggingChallenge {
  id: string;
  number: string;
  difficulty: 'Starter' | 'Intermediate' | 'Advanced';
  title: string;
  titleFa: string;
  errorFocus: string;
  brief: string;
  briefFa: string;
  checklist: string[];
  checklistFa: string[];
  starterCode: string;
  solutionCode: string;
  hint: string;
  hintFa: string;
  mode: 'test' | 'run' | 'check';
  verification?: 'verified' | 'unverified';
  verify: (opts: {
    ok: boolean;
    errorCount: number;
    testsPassed: number;
    testsTotal: number;
    stdout: string[];
    code: string;
  }) => { passed: boolean; feedback: string; feedbackFa?: string };
}

export const DEBUGGING_CHALLENGES: DebuggingChallenge[] = [
  {
    id: 'dbg-println',
    number: '01',
    difficulty: 'Starter',
    title: 'Replace println with write_out',
    titleFa: 'جایگزینی println با write_out',
    errorFocus: 'unbound_name',
    brief:
      'Blood has no `println` function — calling it fails with `unbound_name: println`. Switch to `std.sys.Stdio.write_out("Hello, world!\\n")?`.',
    briefFa:
      'توی Blood تابع `println` وجود نداره و خطای `unbound_name: println` می‌ده. تبدیلش کنید به `std.sys.Stdio.write_out("Hello, world!\\n")?`.',
    checklist: [
      'Replace `println(...)` with `std.sys.Stdio.write_out(...)`',
      'Keep `\\n` at the end of the text and `?` after the call',
      'Run with zero errors and print `Hello, world!`',
    ],
    checklistFa: [
      'عوض کردن `println(...)` با `std.sys.Stdio.write_out(...)`',
      'نگه‌داشتن `\\n` آخر متن و `?` بعد از فراخوانی',
      'اجرا بدون خطا با خروجی `Hello, world!`',
    ],
    mode: 'run',
    verification: 'verified',
    starterCode: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    println("Hello, world!")
}`,
    solutionCode: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("Hello, world!\\n")?
}`,
    hint: 'Change line 4 to `std.sys.Stdio.write_out("Hello, world!\\n")?`.',
    hintFa: 'خط ۴ رو بکنید `std.sys.Stdio.write_out("Hello, world!\\n")?`.',
    verify: ({ ok, errorCount, stdout }) => {
      if (errorCount > 0) {
        return {
          passed: false,
          feedback: `${errorCount} error(s) remaining — replace println with std.sys.Stdio.write_out.`,
          feedbackFa: `هنوز ${errorCount} خطا مونده — \`println\` رو با \`std.sys.Stdio.write_out\` عوض کنید.`,
        };
      }
      if (!ok || !stdout.some((l) => l.trim() === 'Hello, world!')) {
        return {
          passed: false,
          feedback: 'Expected stdout to print `Hello, world!`.',
          feedbackFa: 'انتظار می‌ره توی خروجی `Hello, world!` چاپ شه.',
        };
      }
      return {
        passed: true,
        feedback: 'Cleared `unbound_name: println` — printed `Hello, world!`.',
        feedbackFa: 'خطای `unbound_name: println` رفع شد و `Hello, world!` چاپ شد.',
      };
    },
  },
  {
    id: 'dbg-missing-stdio',
    number: '02',
    difficulty: 'Starter',
    title: 'Restore missing needs { std.sys.Stdio }',
    titleFa: 'برگردوندن needs { std.sys.Stdio }',
    errorFocus: 'service_wiring',
    brief:
      'Calling `write_out` without declaring `needs { std.sys.Stdio }` stops compilation with ``service_wiring: this call needs `std.sys.Stdio` ``.',
    briefFa:
      'صدا زدن `write_out` بدون نوشتن `needs { std.sys.Stdio }` با خطای ``service_wiring: this call needs `std.sys.Stdio` `` متوقف می‌شه.',
    checklist: [
      'Add `needs { std.sys.Stdio }` to `main()` before `fails`',
      'Clear the `service_wiring` diagnostic',
      'Print `Hello, world!` cleanly',
    ],
    checklistFa: [
      'اضافه کردن `needs { std.sys.Stdio }` قبل از `fails` توی `main()`',
      'رفع خطای `service_wiring`',
      'چاپ درست `Hello, world!`',
    ],
    mode: 'run',
    verification: 'verified',
    starterCode: `namespace t

pub fn main() fails { std.sys.IoError } {
    std.sys.Stdio.write_out("Hello, world!\\n")?
}`,
    solutionCode: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("Hello, world!\\n")?
}`,
    hint: 'Line 3: `pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {`.',
    hintFa: 'خط ۳: `pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {`.',
    verify: ({ ok, errorCount, stdout, code }) => {
      if (errorCount > 0 || !code.includes('needs') || !code.includes('std.sys.Stdio')) {
        return {
          passed: false,
          feedback: 'Declare `needs { std.sys.Stdio }` on `main()` to fix `service_wiring`.',
          feedbackFa: 'برای رفع `service_wiring`، عبارت `needs { std.sys.Stdio }` رو روی `main()` بذارید.',
        };
      }
      if (!ok || !stdout.length) {
        return {
          passed: false,
          feedback: 'Run the program to verify output.',
          feedbackFa: 'برنامه رو اجرا کنید تا خروجی چک شه.',
        };
      }
      return {
        passed: true,
        feedback: 'Cleared `service_wiring` — capability declared cleanly.',
        feedbackFa: 'خطای `service_wiring` برطرف شد و خروجی درست چاپ شد.',
      };
    },
  },
  {
    id: 'dbg-let-mut',
    number: '03',
    difficulty: 'Starter',
    title: 'Remove rejected let mut keyword',
    titleFa: 'حذف کلیدواژه قدیمی let mut',
    errorFocus: 'old_syntax',
    brief:
      'In Blood v0.0.30, local `let` variables are already mutable by default. Writing `let mut` is rejected with `old_syntax`.',
    briefFa:
      'توی Blood نسخه `v0.0.30`، متغیرهای `let` پیش‌فرض قابل تغییرن. نوشتن `let mut` با خطای `old_syntax` رد می‌شه.',
    checklist: [
      'Change `let mut score: u64 = 10` to `let score: u64 = 10`',
      'Keep `score += 5` working',
      'Print `Ada scored 15`',
    ],
    checklistFa: [
      'تغییر `let mut score: u64 = 10` به `let score: u64 = 10`',
      'نگه‌داشتن خط `score += 5`',
      'چاپ خروجی `Ada scored 15`',
    ],
    mode: 'run',
    verification: 'verified',
    starterCode: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let mut score: u64 = 10
    score += 5
    let name = "Ada"
    std.sys.Stdio.write_out("$name scored $score\\n")?
}`,
    solutionCode: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let score: u64 = 10
    score += 5
    let name = "Ada"
    std.sys.Stdio.write_out("$name scored $score\\n")?
}`,
    hint: 'Just delete `mut` on line 4.',
    hintFa: 'فقط کلمه `mut` رو توی خط ۴ پاک کنید.',
    verify: ({ ok, errorCount, stdout, code }) => {
      if (/\blet\s+mut\b/.test(code) || errorCount > 0) {
        return {
          passed: false,
          feedback: 'Remove `mut` from `let mut score` to clear `old_syntax`.',
          feedbackFa: 'کلمه `mut` رو از `let mut score` بردارید تا خطای `old_syntax` پاک شه.',
        };
      }
      if (!ok || !stdout.some((l) => l.trim() === 'Ada scored 15')) {
        return {
          passed: false,
          feedback: 'Expected stdout to show `Ada scored 15`.',
          feedbackFa: 'انتظار می‌ره خروجی `Ada scored 15` باشه.',
        };
      }
      return {
        passed: true,
        feedback: 'Cleared `old_syntax` — plain `let` updates smoothly.',
        feedbackFa: 'خطای `old_syntax` رفع شد و `let` ساده به‌خوبی تغییر کرد.',
      };
    },
  },
  {
    id: 'dbg-enum-dot',
    number: '04',
    difficulty: 'Starter',
    title: 'Remove dots inside enum declaration',
    titleFa: 'حذف نقطه توی تعریف enum',
    errorFocus: 'syntax_error',
    brief:
      'In Blood v0.0.30, enum variants are declared WITHOUT leading dots (`Open`, `Closed`). Leading dots belong only in expressions and `match` arms.',
    briefFa:
      'توی Blood نسخه `v0.0.30`، حالت‌های `enum` موقع تعریف نقطه اول ندارن (`Open` و `Closed`). نقطه فقط موقع استفاده و توی `match` میاد.',
    checklist: [
      'Change `.Open` and `.Closed` inside `enum Door` to `Open` and `Closed`',
      'Keep `.Open` and `.Closed` inside `match d { ... }` and `label(.Open)`',
      'Print `open` cleanly',
    ],
    checklistFa: [
      'برداشتن نقطه از `.Open` و `.Closed` داخل `enum Door`',
      'نگه‌داشتن نقطه داخل `match d { ... }` و `label(.Open)`',
      'چاپ درست `open`',
    ],
    mode: 'run',
    verification: 'verified',
    starterCode: `namespace t

enum Door {
    .Open
    .Closed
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
    hint: 'Remove the `.` before `Open` and `Closed` on lines 4 and 5 only.',
    hintFa: 'نقطه قبل `Open` و `Closed` رو فقط توی خط ۴ و ۵ بردارید.',
    verify: ({ ok, errorCount, stdout }) => {
      if (errorCount > 0) {
        return {
          passed: false,
          feedback: `${errorCount} syntax error(s) remaining — remove leading dots inside enum Door.`,
          feedbackFa: `هنوز ${errorCount} خطا مونده — نقطه‌های اول داخل \`enum Door\` رو بردارید.`,
        };
      }
      return ok && stdout.some((l) => l.trim() === 'open')
        ? {
            passed: true,
            feedback: 'Clean enum declaration — `.Open` matched to `open`.',
            feedbackFa: 'تعریف `enum` درست شد و `.Open` خروجی `open` داد.',
          }
        : {
            passed: false,
            feedback: 'Expected stdout to print `open`.',
            feedbackFa: 'انتظار می‌ره `open` چاپ شه.',
          };
    },
  },
  {
    id: 'dbg-match-arm',
    number: '05',
    difficulty: 'Intermediate',
    title: 'Complete an exhaustive match',
    titleFa: 'کامل کردن match برای همه حالت‌ها',
    errorFocus: 'match_exhaustive',
    brief:
      '`Door` has two variants (`Open` and `Closed`), but `label` only handles `.Open`. Add the `.Closed` arm so every variant is covered.',
    briefFa:
      '`Door` دو حالت `Open` و `Closed` داره ولی `label` فقط `.Open` رو بررسی کرده. شاخه `.Closed` رو اضافه کنید.',
    checklist: [
      'Add `.Closed => "closed",` inside `match d { ... }`',
      'Keep `.Open => "open",` intact',
      'Pass both assertions in the test block',
    ],
    checklistFa: [
      'اضافه کردن `.Closed => "closed",` داخل `match d { ... }`',
      'نگه‌داشتن `.Open => "open",`',
      'پاس شدن هر دو `assert` توی بلوک تست',
    ],
    mode: 'test',
    verification: 'unverified',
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

test "labels both door states" {
    assert label(.Open) == "open"
    assert label(.Closed) == "closed"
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

test "labels both door states" {
    assert label(.Open) == "open"
    assert label(.Closed) == "closed"
}`,
    hint: 'Add `.Closed => "closed",` right beneath `.Open => "open",`.',
    hintFa: 'درست زیر `.Open => "open",` بنویسید `.Closed => "closed",`.',
    verify: ({ ok, errorCount, testsPassed, testsTotal, code }) => {
      if (errorCount > 0 || !code.includes('.Closed =>')) {
        return {
          passed: false,
          feedback: 'Add `.Closed => "closed",` inside `match d { ... }`.',
          feedbackFa: 'شاخه `.Closed => "closed",` رو داخل `match d { ... }` بذارید.',
        };
      }
      return ok && testsPassed === testsTotal && testsTotal > 0
        ? {
            passed: true,
            feedback: 'Exhaustive match complete — test passed.',
            feedbackFa: 'هر دو حالت پوشش داده شدن و تست پاس شد.',
          }
        : {
            passed: false,
            feedback: 'Make sure both assertions in the test pass.',
            feedbackFa: 'چک کنید هر دو شرط داخل تست پاس بشن.',
          };
    },
  },
  {
    id: 'dbg-option-dot',
    number: '06',
    difficulty: 'Intermediate',
    title: 'Fix bare Some / None in expressions',
    titleFa: 'اصلاح Some و None بدون نقطه',
    errorFocus: 'unbound_name',
    brief:
      'In Blood v0.0.30, `Option` variants in expressions must start with a dot: `.Some(42)` and `.None`. Bare `Some` / `None` fail with `unbound_name`.',
    briefFa:
      'توی Blood نسخه `v0.0.30`، حالت‌های `Option` توی عبارت‌ها باید با نقطه شروع شن: `.Some(42)` و `.None`. بدون نقطه خطای `unbound_name` می‌دن.',
    checklist: [
      'Change `Some(x)` to `.Some(x)`',
      'Change `None` to `.None`',
      'Pass the test for both present and missing values',
    ],
    checklistFa: [
      'تغییر `Some(x)` به `.Some(x)`',
      'تغییر `None` به `.None`',
      'پاس شدن تست برای هر دو حالت مقداردار و خالی',
    ],
    mode: 'test',
    verification: 'unverified',
    starterCode: `namespace t

fn positive(n: i64) -> Option<i64> {
    if n > 0 {
        Some(n)
    } else {
        None
    }
}

test "wraps positive numbers" {
    assert positive(5) == .Some(5)
    assert positive(0) == .None
}`,
    solutionCode: `namespace t

fn positive(n: i64) -> Option<i64> {
    if n > 0 {
        .Some(n)
    } else {
        .None
    }
}

test "wraps positive numbers" {
    assert positive(5) == .Some(5)
    assert positive(0) == .None
}`,
    hint: 'Prefix both `Some(n)` and `None` with a dot: `.Some(n)` and `.None`.',
    hintFa: 'قبل `Some(n)` و `None` نقطه بذارید: `.Some(n)` و `.None`.',
    verify: ({ ok, errorCount, testsPassed, testsTotal, code }) => {
      if (errorCount > 0 || !code.includes('.Some(n)') || !code.includes('.None')) {
        return {
          passed: false,
          feedback: 'Use `.Some(n)` and `.None` with leading dots.',
          feedbackFa: 'از `.Some(n)` و `.None` با نقطه اول استفاده کنید.',
        };
      }
      return ok && testsPassed === testsTotal && testsTotal > 0
        ? {
            passed: true,
            feedback: 'Option variants fixed — `.Some` and `.None` passed.',
            feedbackFa: 'حالت‌های `Option` اصلاح شدن و تست پاس شد.',
          }
        : {
            passed: false,
            feedback: 'Check both assertions in the test block.',
            feedbackFa: 'هر دو `assert` داخل تست رو بررسی کنید.',
          };
    },
  },
  {
    id: 'dbg-clock-fixed',
    number: '07',
    difficulty: 'Intermediate',
    title: 'Replace std.clock.Fake with std.sys.Clock.Fixed',
    titleFa: 'جایگزینی std.clock.Fake با std.sys.Clock.Fixed',
    errorFocus: 'unbound_name',
    brief:
      'There is no `std.clock.Fake` in Blood v0.0.30. The real fixed clock layer is `std.sys.Clock.Fixed` inside `provide { ... }`.',
    briefFa:
      'توی Blood نسخه `v0.0.30` چیزی به اسم `std.clock.Fake` وجود نداره. اسم واقعی ساعت ثابت `std.sys.Clock.Fixed` هست.',
    checklist: [
      'Replace `std.clock.Fake` with `std.sys.Clock.Fixed`',
      'Keep the `provide { ... }` block bare with no extra arguments',
      'Clear the `unbound_name` error',
    ],
    checklistFa: [
      'تغییر `std.clock.Fake` به `std.sys.Clock.Fixed`',
      'نگه‌داشتن بلوک `provide { std.sys.Clock.Fixed }` به‌شکل ساده',
      'رفع خطای `unbound_name`',
    ],
    mode: 'check',
    verification: 'unverified',
    starterCode: `namespace t

fn check_clock() needs { std.sys.Clock } {
    provide { std.clock.Fake } {
        // simulated clock scope (unverified)
    }
}`,
    solutionCode: `namespace t

fn check_clock() needs { std.sys.Clock } {
    provide { std.sys.Clock.Fixed } {
        // simulated clock scope (unverified)
    }
}`,
    hint: 'Change line 4 to `provide { std.sys.Clock.Fixed } {`.',
    hintFa: 'خط ۴ رو بکنید `provide { std.sys.Clock.Fixed } {`.',
    verify: ({ errorCount, code }) => {
      if (code.includes('std.clock.Fake') || errorCount > 0) {
        return {
          passed: false,
          feedback: 'Replace `std.clock.Fake` with `std.sys.Clock.Fixed`.',
          feedbackFa: 'عبارت `std.clock.Fake` رو با `std.sys.Clock.Fixed` عوض کنید.',
        };
      }
      if (!code.includes('std.sys.Clock.Fixed')) {
        return {
          passed: false,
          feedback: 'Use `provide { std.sys.Clock.Fixed }`.',
          feedbackFa: 'از `provide { std.sys.Clock.Fixed }` استفاده کنید.',
        };
      }
      return {
        passed: true,
        feedback: 'Fixed layer name to `std.sys.Clock.Fixed`. (Note: unverified snippet.)',
        feedbackFa: 'اسم لایه به `std.sys.Clock.Fixed` اصلاح شد. (توجه: نمونه تأییدنشده با کامپایلر واقعی.)',
      };
    },
  },
  {
    id: 'dbg-block-comment',
    number: '08',
    difficulty: 'Starter',
    title: 'Replace refused /* */ comment with //',
    titleFa: 'جایگزینی کامنت /* */ با //',
    errorFocus: 'syntax_error',
    brief:
      'Blood v0.0.30 supports `//` line comments and `///` doc comments only. Block comments `/* ... */` are refused by the parser.',
    briefFa:
      'Blood نسخه `v0.0.30` فقط کامنت خطی `//` و کامنت مستندات `///` رو قبول می‌کنه. کامنت بلوکی `/* ... */` رد می‌شه.',
    checklist: [
      'Replace `/* greet the user */` with `// greet the user`',
      'Run the program with zero errors',
      'Print `Hello, world!`',
    ],
    checklistFa: [
      'تبدیل `/* greet the user */` به `// greet the user`',
      'اجرا بدون خطا',
      'چاپ خروجی `Hello, world!`',
    ],
    mode: 'run',
    verification: 'unverified',
    starterCode: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    /* greet the user */
    std.sys.Stdio.write_out("Hello, world!\\n")?
}`,
    solutionCode: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    // greet the user
    std.sys.Stdio.write_out("Hello, world!\\n")?
}`,
    hint: 'Change line 4 to `// greet the user`.',
    hintFa: 'خط ۴ رو بکنید `// greet the user`.',
    verify: ({ ok, errorCount, stdout, code }) => {
      if (code.includes('/*') || code.includes('*/') || errorCount > 0) {
        return {
          passed: false,
          feedback: 'Remove `/* ... */` and use a `//` line comment instead.',
          feedbackFa: 'کامنت `/* ... */` رو بردارید و به‌جاش از `//` استفاده کنید.',
        };
      }
      return ok && stdout.some((l) => l.trim() === 'Hello, world!')
        ? {
            passed: true,
            feedback: 'Block comment removed — program printed `Hello, world!`.',
            feedbackFa: 'کامنت اصلاح شد و برنامه `Hello, world!` رو چاپ کرد.',
          }
        : {
            passed: false,
            feedback: 'Expected stdout to print `Hello, world!`.',
            feedbackFa: 'انتظار می‌ره `Hello, world!` چاپ شه.',
          };
    },
  },
];
