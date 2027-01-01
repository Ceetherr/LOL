export interface MiniProject {
  id: string;
  number: string;
  difficulty: 'Starter' | 'Core' | 'Applied';
  titleEn: string;
  titleFa: string;
  summaryEn: string;
  summaryFa: string;
  requirementsEn: string[];
  requirementsFa: string[];
  hint1En: string;
  hint1Fa: string;
  hint2En: string;
  hint2Fa: string;
  starterCode: string;
  solutionCode: string;
  mode: 'run' | 'test';
  verification?: 'verified' | 'unverified';
  verify: (opts: {
    ok: boolean;
    errorCount: number;
    testsPassed: number;
    testsTotal: number;
    stdout: string[];
    code: string;
  }) => { passed: boolean; feedbackEn: string; feedbackFa: string };
}

export const MINI_PROJECTS: MiniProject[] = [
  {
    id: 'proj-scoreboard',
    number: 'P1',
    difficulty: 'Starter',
    titleEn: 'Scoreboard evaluator',
    titleFa: 'دفترچه امتیاز و قبولی',
    summaryEn:
      'Build from scratch: define a `Player` struct, a pure `is_passing` function, and a `test` checking both passing and failing scores.',
    summaryFa:
      'از صفر بنویسید: یه `struct` به اسم `Player` بسازید، تابع `is_passing` رو بنویسید و با `assert` هم حالت قبول و هم رد رو تست کنید.',
    requirementsEn: [
      'define `struct Player` with `name: str` and `points: u64` (newline-separated fields)',
      'write `fn is_passing(p: Player) -> bool` returning `p.points >= 50`',
      'write a `test` asserting both a passing (`>= 50`) and failing (`< 50`) player',
    ],
    requirementsFa: [
      'تعریف `struct Player` با فیلدهای `name: str` و `points: u64`',
      'نوشتن `fn is_passing(p: Player) -> bool` که `p.points >= 50` رو برگردونه',
      'نوشتن یه `test` با دو `assert` برای حالت قبول (`>= 50`) و رد (`< 50`)',
    ],
    hint1En: 'Start with `namespace t` and `struct Player`, then write `fn is_passing(p: Player) -> bool { p.points >= 50 }`.',
    hint1Fa: 'با `namespace t` و `struct Player` شروع کنید، بعد بنویسید `fn is_passing(p: Player) -> bool { p.points >= 50 }`.',
    hint2En: 'Inside `test "..." { ... }`, create `let a = Player { name: "Ada", points: 80 }` and check `assert is_passing(a) == true`.',
    hint2Fa: 'توی `test "..." { ... }` دو بازیکن بسازید و با `assert is_passing(a) == true` و `false` چک کنید.',
    mode: 'test',
    verification: 'unverified',
    starterCode: `namespace t

// Project 1 (unverified): build from scratch
// 1. struct Player { name: str / points: u64 }
// 2. fn is_passing(p: Player) -> bool
// 3. test "..." { assert ... }
`,
    solutionCode: `namespace t

struct Player {
    name: str
    points: u64
}

fn is_passing(p: Player) -> bool {
    p.points >= 50
}

test "evaluates passing and failing players" {
    let ada = Player { name: "Ada", points: 80 }
    let sam = Player { name: "Sam", points: 35 }
    assert is_passing(ada) == true
    assert is_passing(sam) == false
}`,
    verify: ({ ok, errorCount, testsPassed, testsTotal, code }) => {
      if (errorCount > 0) {
        return {
          passed: false,
          feedbackEn: `${errorCount} error(s) left — check struct and function syntax.`,
          feedbackFa: `هنوز ${errorCount} خطا باقی مونده.`,
        };
      }
      if (!/struct\s+Player\b/.test(code)) {
        return {
          passed: false,
          feedbackEn: 'Define `struct Player` with `name: str` and `points: u64`.',
          feedbackFa: 'اول `struct Player` رو با فیلدهای `name` و `points` تعریف کنید.',
        };
      }
      if (!/fn\s+is_passing\s*\(/.test(code)) {
        return {
          passed: false,
          feedbackEn: 'Add `fn is_passing(p: Player) -> bool`.',
          feedbackFa: 'تابع `fn is_passing(p: Player) -> bool` هنوز تعریف نشده.',
        };
      }
      if (testsTotal === 0 || testsPassed < testsTotal || !ok) {
        return {
          passed: false,
          feedbackEn: 'Add a passing `test "..." { ... }` block with `assert` checks.',
          feedbackFa: 'یه بلوک `test` بنویسید که با `assert` هر دو حالت قبول و رد رو پاس کنه.',
        };
      }
      return {
        passed: true,
        feedbackEn: 'Clean! You built a struct, pure logic, and tests (unverified with real compiler).',
        feedbackFa: 'درسته. ساختار، منطق خالص و تست رو از صفر نوشتید (نمونه تأییدنشده با کامپایلر واقعی).',
      };
    },
  },
  {
    id: 'proj-order-match',
    number: 'P2',
    difficulty: 'Core',
    titleEn: 'Door / order status tracker',
    titleFa: 'ردیاب وضعیت سفارش‌ها',
    summaryEn:
      'Model a closed workflow with an `enum` of 4 states (declared without dots) and an exhaustive `match` verified by tests.',
    summaryFa:
      'یه وضعیت واقعی رو با `enum` چهارحالته (بدون نقطه توی تعریف) و یه `match` کامل مدل‌سازی و تست کنید.',
    requirementsEn: [
      'define `enum OrderState` with `New`, `Shipped`, `Delivered`, `Cancelled` (no leading dots)',
      'write `fn describe(s: OrderState) -> str` matching `.New`, `.Shipped`, `.Delivered`, `.Cancelled`',
      'write a `test` checking every state with `assert`',
    ],
    requirementsFa: [
      'تعریف `enum OrderState` با حالت‌های `New`، `Shipped`، `Delivered` و `Cancelled` (بدون نقطه اول)',
      'نوشتن `fn describe(s: OrderState) -> str` با `match` روی `.New`، `.Shipped`، `.Delivered` و `.Cancelled`',
      'نوشتن یه `test` که همه حالت‌ها رو با `assert` بررسی کنه',
    ],
    hint1En: 'Declare all 4 variants inside `enum OrderState { ... }` WITHOUT leading dots.',
    hint1Fa: 'هر ۴ حالت رو داخل `enum OrderState { ... }` بدون نقطه اول بنویسید.',
    hint2En: 'Inside `match s { ... }`, prefix each arm with a dot: `.New => "new",`.',
    hint2Fa: 'توی `match s { ... }` قبل هر حالت نقطه بذارید: `.New => "new",`.',
    mode: 'test',
    verification: 'unverified',
    starterCode: `namespace t

// Project 2 (unverified): exhaustive state modeling
// 1. enum OrderState (variants without leading dots)
// 2. fn describe(s: OrderState) -> str
// 3. test "..." { assert ... }
`,
    solutionCode: `namespace t

enum OrderState {
    New
    Shipped
    Delivered
    Cancelled
}

fn describe(s: OrderState) -> str {
    match s {
        .New => "new",
        .Shipped => "shipped",
        .Delivered => "delivered",
        .Cancelled => "cancelled",
    }
}

test "describes every order state" {
    assert describe(.New) == "new"
    assert describe(.Shipped) == "shipped"
    assert describe(.Delivered) == "delivered"
    assert describe(.Cancelled) == "cancelled"
}`,
    verify: ({ ok, errorCount, testsPassed, testsTotal, code }) => {
      if (errorCount > 0) {
        return {
          passed: false,
          feedbackEn: `${errorCount} error(s) remaining — check enum declaration and match arms.`,
          feedbackFa: `هنوز ${errorCount} خطا مونده — تعریف \`enum\` و شاخه‌های \`match\` رو چک کنید.`,
        };
      }
      if (!/enum\s+OrderState\b/.test(code) || !/\bmatch\s+/.test(code)) {
        return {
          passed: false,
          feedbackEn: 'Include both `enum OrderState` and a `match` expression.',
          feedbackFa: 'هم `enum OrderState` و هم `match` باید توی کد باشن.',
        };
      }
      const hasAll = ['.New', '.Shipped', '.Delivered', '.Cancelled'].every((v) => code.includes(v));
      if (!hasAll) {
        return {
          passed: false,
          feedbackEn: 'Match all four states: `.New`, `.Shipped`, `.Delivered`, `.Cancelled`.',
          feedbackFa: 'هر چهار حالت `.New`، `.Shipped`، `.Delivered` و `.Cancelled` باید باشن.',
        };
      }
      if (testsTotal === 0 || testsPassed < testsTotal || !ok) {
        return {
          passed: false,
          feedbackEn: 'Add a passing `test` verifying your `describe` function.',
          feedbackFa: 'یه `test` اضافه کنید که خروجی `describe` رو با `assert` چک کنه.',
        };
      }
      return {
        passed: true,
        feedbackEn: 'Solid! Exhaustive state handling with dot-prefixed match arms (unverified).',
        feedbackFa: 'درسته. مدل‌سازی حالت‌ها رو کامل انجام دادید (نمونه تأییدنشده با کامپایلر واقعی).',
      };
    },
  },
  {
    id: 'proj-config-reader',
    number: 'P3',
    difficulty: 'Applied',
    titleEn: 'Safe config reader (MemFs)',
    titleFa: 'کانفیگ‌خوان ایمن با MemFs',
    summaryEn:
      'Combine `needs { std.sys.Fs }`, `fails { std.sys.IoError }`, fallback `??`, and `provide { std.sys.MemFs }` in isolated tests.',
    summaryFa:
      'ترکیب `needs { std.sys.Fs }`، خطای `fails { std.sys.IoError }`، پیش‌فرض `??` و تست ایزوله با `provide { std.sys.MemFs }`.',
    requirementsEn: [
      'write `fn read_host() -> str needs { std.sys.Fs } fails { std.sys.IoError }`',
      'read `"host.txt"` with fallback `"localhost"` using `??`',
      'test both saved file (`"api.local"`) and missing file (`"localhost"`) inside `provide { std.sys.MemFs }`',
    ],
    requirementsFa: [
      'نوشتن `fn read_host() -> str needs { std.sys.Fs } fails { std.sys.IoError }`',
      'خواندن `"host.txt"` با مقدار پیش‌فرض `"localhost"` از طریق `??`',
      'نوشتن ۲ تست داخل `provide { std.sys.MemFs }` (وقتی فایل هست و وقتی نیست)',
    ],
    hint1En: 'Inside `read_host()`, return `std.sys.Fs.read_text("host.txt") ?? "localhost"`.',
    hint1Fa: 'توی `read_host()` بنویسید: `std.sys.Fs.read_text("host.txt") ?? "localhost"`.',
    hint2En: 'In the first test, call `std.sys.write_text("host.txt", "api.local")?` inside `provide { std.sys.MemFs } { ... }`.',
    hint2Fa: 'توی تست اول داخل `provide { std.sys.MemFs }` بنویسید `std.sys.write_text("host.txt", "api.local")?`.',
    mode: 'test',
    verification: 'unverified',
    starterCode: `namespace t

// Project 3 (unverified): capability-safe config reader
// 1. fn read_host() -> str needs { std.sys.Fs } fails { std.sys.IoError }
// 2. test "reads saved host" { provide { std.sys.MemFs } { ... } }
// 3. test "defaults when missing" { provide { std.sys.MemFs } { ... } }
`,
    solutionCode: `namespace t

fn read_host() -> str needs { std.sys.Fs } fails { std.sys.IoError } {
    std.sys.Fs.read_text("host.txt") ?? "localhost"
}

test "reads saved host" {
    provide { std.sys.MemFs } {
        std.sys.write_text("host.txt", "api.local")?
        assert read_host() == "api.local"
    }
}

test "defaults when missing" {
    provide { std.sys.MemFs } {
        assert read_host() == "localhost"
    }
}`,
    verify: ({ ok, errorCount, testsPassed, testsTotal, code }) => {
      if (errorCount > 0) {
        return {
          passed: false,
          feedbackEn: `${errorCount} error(s) remaining — check needs, fails, ??, and provide.`,
          feedbackFa: `هنوز ${errorCount} خطا مونده — \`needs\`، \`fails\`، \`??\` و \`provide\` رو چک کنید.`,
        };
      }
      if (!code.includes('needs') || !code.includes('std.sys.Fs') || !code.includes('??')) {
        return {
          passed: false,
          feedbackEn: 'Declare `needs { std.sys.Fs }` and use `?? "localhost"` fallback.',
          feedbackFa: 'هم `needs { std.sys.Fs }` و هم `?? "localhost"` باید توی تابع باشن.',
        };
      }
      if (!code.includes('MemFs') || testsTotal < 2 || testsPassed < testsTotal || !ok) {
        return {
          passed: false,
          feedbackEn: `Add 2 passing MemFs tests (${testsPassed}/${testsTotal} passing so far).`,
          feedbackFa: `۲ تست ایزوله با \`MemFs\` بنویسید که جفتشون پاس شن (${testsPassed}/${testsTotal}).`,
        };
      }
      return {
        passed: true,
        feedbackEn: 'Project complete! Real v0.0.30 IoError & MemFs contract (unverified with compiler).',
        feedbackFa: 'درسته. این ماژول با `IoError` و `MemFs` واقعی نوشته شد (نمونه تأییدنشده با کامپایلر واقعی).',
      };
    },
  },
];
