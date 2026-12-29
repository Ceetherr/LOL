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
      'write from scratch: define a `Player` struct, a pure `is_passing` function, and a test checking both passing and failing scores.',
    summaryFa:
      'از صفحه خالی بنویسید: یک `struct` به اسم `Player` بسازید، تابع خالص `is_passing` بنویسید و با `assert` هم حالت قبول و هم رد را تست کنید.',
    requirementsEn: [
      'define `struct Player { name: str, points: i64 }`',
      'write `fn is_passing(p: Player) -> bool` returning true when `p.points >= 50`',
      'write a `test` asserting both a passing (`>= 50`) and failing (`< 50`) player',
    ],
    requirementsFa: [
      'تعریف `struct Player { name: str, points: i64 }`',
      'نوشتن `fn is_passing(p: Player) -> bool` که برای `p.points >= 50` مقدار `true` برگرداند',
      'نوشتن یک `test` با دو `assert` برای حالت قبول (`>= 50`) و رد (`< 50`)',
    ],
    hint1En: 'start with the struct block, then write `fn is_passing(p: Player) -> bool { return p.points >= 50 }`.',
    hint1Fa: 'اول `struct Player` را تعریف کنید، بعد تابع `is_passing` را با `return p.points >= 50` بنویسید.',
    hint2En: 'create `let a = Player { name: "Ada", points: 80 }` inside `test "..." { ... }` and check `assert is_passing(a) == true`.',
    hint2Fa: 'داخل `test "..." { ... }` دو بازیکن بسازید و با `assert is_passing(a) == true` و `false` بررسی کنید.',
    starterCode: `// Project 1: build everything from scratch
// 1. struct Player { name: str, points: i64 }
// 2. fn is_passing(p: Player) -> bool
// 3. test "..." { assert ... }

`,
    solutionCode: `struct Player {
    name: str,
    points: i64
}

fn is_passing(p: Player) -> bool {
    return p.points >= 50
}

test "evaluates passing and failing players" {
    let ada = Player { name: "Ada", points: 80 }
    let sam = Player { name: "Sam", points: 35 }
    assert is_passing(ada) == true
    assert is_passing(sam) == false
}`,
    mode: 'test',
    verify: ({ ok, errorCount, testsPassed, testsTotal, code }) => {
      if (errorCount > 0) {
        return {
          passed: false,
          feedbackEn: `${errorCount} compiler error(s) left — check struct and function syntax.`,
          feedbackFa: `هنوز ${errorCount} خطای کامپایلر باقی مانده است.`,
        };
      }
      if (!/struct\s+Player\b/.test(code)) {
        return {
          passed: false,
          feedbackEn: 'define `struct Player` with `name: str` and `points: i64`.',
          feedbackFa: 'ابتدا `struct Player` را با فیلدهای `name` و `points` تعریف کنید.',
        };
      }
      if (!/fn\s+is_passing\s*\(/.test(code)) {
        return {
          passed: false,
          feedbackEn: 'add `fn is_passing(p: Player) -> bool`.',
          feedbackFa: 'تابع `fn is_passing(p: Player) -> bool` هنوز تعریف نشده است.',
        };
      }
      if (testsTotal === 0 || testsPassed < testsTotal || !ok) {
        return {
          passed: false,
          feedbackEn: 'add a passing `test "..." { ... }` block with `assert` checks.',
          feedbackFa: 'یک بلوک `test` بنویسید که با `assert` هر دو حالت قبول و رد را پاس کند.',
        };
      }
      return {
        passed: true,
        feedbackEn: 'clean! you built a typed struct, pure logic, and automated tests from scratch.',
        feedbackFa: 'عالی! یک ساختار، منطق خالص و تست خودکار را کاملاً از صفر نوشتید.',
      };
    },
  },
  {
    id: 'proj-order-match',
    number: 'P2',
    difficulty: 'Core',
    titleEn: 'Order status tracker',
    titleFa: 'ردیاب وضعیت سفارش‌ها',
    summaryEn:
      'model a real workflow with an `enum` of 4 states and an exhaustive `match` function verified by tests.',
    summaryFa:
      'یک وضعیت واقعی را با `enum` شامل ۴ حالت و یک تابع `match` کامل پیاده‌سازی و تست کنید.',
    requirementsEn: [
      'define `enum OrderState { .New, .Shipped, .Delivered, .Cancelled }`',
      'write `fn describe(s: OrderState) -> str` handling every single state (no `E0204`)',
      'write a `test` checking at least `.New`, `.Delivered`, and `.Cancelled`',
    ],
    requirementsFa: [
      'تعریف `enum OrderState { .New, .Shipped, .Delivered, .Cancelled }`',
      'نوشتن `fn describe(s: OrderState) -> str` با پوشش هر ۴ حالت (بدون `E0204`)',
      'نوشتن یک `test` که حداقل `.New`، `.Delivered` و `.Cancelled` را بررسی کند',
    ],
    hint1En: 'declare all 4 variants inside `enum OrderState { ... }`, each prefixed with a dot (`.New`).',
    hint1Fa: 'هر ۴ حالت را داخل `enum OrderState { ... }` با نقطه قبل اسمشان بنویسید.',
    hint2En: 'inside `describe`, write `match s { .New => "new", .Shipped => "shipped", .Delivered => "delivered", .Cancelled => "cancelled" }`.',
    hint2Fa: 'در بدنه `describe` از `match s { ... }` استفاده کنید و برای هر ۴ حالت یک متن برگردانید.',
    starterCode: `// Project 2: exhaustive state modeling from scratch
// 1. enum OrderState { .New, .Shipped, .Delivered, .Cancelled }
// 2. fn describe(s: OrderState) -> str
// 3. test "..." { assert ... }

`,
    solutionCode: `enum OrderState {
    .New,
    .Shipped,
    .Delivered,
    .Cancelled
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
    mode: 'test',
    verify: ({ ok, errorCount, testsPassed, testsTotal, code }) => {
      if (errorCount > 0) {
        return {
          passed: false,
          feedbackEn: `${errorCount} error(s) remaining — make sure every OrderState variant is matched.`,
          feedbackFa: `هنوز ${errorCount} خطا مانده — مطمئن شوید هر ۴ حالت توی \`match\` پوشش داده شده‌اند.`,
        };
      }
      if (!/enum\s+OrderState\b/.test(code) || !/\bmatch\s+/.test(code)) {
        return {
          passed: false,
          feedbackEn: 'include both `enum OrderState` and a `match` expression.',
          feedbackFa: 'هم `enum OrderState` و هم `match` را در کد خود بنویسید.',
        };
      }
      const hasAll = ['.New', '.Shipped', '.Delivered', '.Cancelled'].every((v) => code.includes(v));
      if (!hasAll) {
        return {
          passed: false,
          feedbackEn: 'include all four states: `.New`, `.Shipped`, `.Delivered`, `.Cancelled`.',
          feedbackFa: 'هر چهار حالت `.New`، `.Shipped`، `.Delivered` و `.Cancelled` باید باشند.',
        };
      }
      if (testsTotal === 0 || testsPassed < testsTotal || !ok) {
        return {
          passed: false,
          feedbackEn: 'add a passing `test` verifying your `describe` function.',
          feedbackFa: 'یک `test` اضافه کنید که خروجی `describe` را با `assert` تأیید کند.',
        };
      }
      return {
        passed: true,
        feedbackEn: 'solid! exhaustive state handling with zero missing cases.',
        feedbackFa: 'عالی! مدل‌سازی حالت‌ها را کامل و بدون حتی یک حالت جاافتاده انجام دادید.',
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
      'put all of Blood together: declare explicit `needs` and `fails`, provide a fallback with `??`, and test both cases inside `MemFs`.',
    summaryFa:
      'تمام قدرت Blood را یک‌جا پیاده کنید: مجوز `needs`، خطای `fails`، مقدار پیش‌فرض `??` و دو تست ایزوله با `MemFs`.',
    requirementsEn: [
      'write `fn read_host() -> str needs { std.sys.Fs } fails { FsError }`',
      'read `"host.txt"` with fallback `"localhost"` using `??`',
      'test both existing file (`"api.local"`) and missing file (`"localhost"`) inside `provide { std.sys.MemFs }`',
    ],
    requirementsFa: [
      'نوشتن `fn read_host() -> str needs { std.sys.Fs } fails { FsError }`',
      'خواندن `"host.txt"` با مقدار جایگزین `"localhost"` از طریق `??`',
      'نوشتن ۲ تست داخل `provide { std.sys.MemFs }` (وقتی فایل هست `"api.local"` و وقتی نیست `"localhost"`)',
    ],
    hint1En: 'inside `read_host()`, return `std.sys.Fs.read_text("host.txt") ?? "localhost"`.',
    hint1Fa: 'داخل `read_host()` بنویسید: `return std.sys.Fs.read_text("host.txt") ?? "localhost"`.',
    hint2En: 'in the first test, call `std.sys.write_text("host.txt", "api.local")?` inside `provide { std.sys.MemFs } { ... }`.',
    hint2Fa: 'در تست اول داخل `provide { std.sys.MemFs }` بنویسید `std.sys.write_text("host.txt", "api.local")?`.',
    starterCode: `// Project 3: capability-safe config reader from scratch
// 1. fn read_host() -> str needs { std.sys.Fs } fails { FsError }
// 2. test "reads saved host" { provide { std.sys.MemFs } { ... } }
// 3. test "defaults when missing" { provide { std.sys.MemFs } { ... } }

`,
    solutionCode: `fn read_host() -> str needs { std.sys.Fs } fails { FsError } {
    return std.sys.Fs.read_text("host.txt") ?? "localhost"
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
    mode: 'test',
    verify: ({ ok, errorCount, testsPassed, testsTotal, code }) => {
      if (errorCount > 0) {
        return {
          passed: false,
          feedbackEn: `${errorCount} error(s) remaining — check \`needs\`, \`??\`, and \`provide\`.`,
          feedbackFa: `هنوز ${errorCount} خطا مانده — \`needs\`، \`??\` و \`provide\` را چک کنید.`,
        };
      }
      if (!code.includes('needs') || !code.includes('std.sys.Fs') || !code.includes('??')) {
        return {
          passed: false,
          feedbackEn: 'declare `needs { std.sys.Fs }` and use `?? "localhost"` fallback.',
          feedbackFa: 'هم `needs { std.sys.Fs }` و هم `?? "localhost"` را در تابع بیاورید.',
        };
      }
      if (!code.includes('MemFs') || testsTotal < 2 || testsPassed < testsTotal || !ok) {
        return {
          passed: false,
          feedbackEn: `add 2 passing MemFs tests (${testsPassed}/${testsTotal} passing so far).`,
          feedbackFa: `۲ تست ایزوله با \`MemFs\` بنویسید که هر دو پاس شوند (${testsPassed}/${testsTotal}).`,
        };
      }
      return {
        passed: true,
        feedbackEn: 'project complete! you wrote a capability-safe, mock-free Blood module from scratch.',
        feedbackFa: 'تبریک! یک ماژول ایمن و تست‌شده در Blood را کاملاً از صفر پیاده‌سازی کردید.',
      };
    },
  },
  {
    id: 'proj-rate-limiter',
    number: 'P4',
    difficulty: 'Applied',
    titleEn: 'Clock-safe rate limiter',
    titleFa: 'محدودکننده نرخ درخواست (با ساعت تستی)',
    summaryEn:
      'build a deterministic cooldown checker using a `RateLimit` struct, `needs { std.clock }`, and `provide { std.clock.Fake }`.',
    summaryFa:
      'یک کنترل‌کننده بازه زمانی قطعی بسازید که از `struct`، مجوز `std.clock` و تست‌های `std.clock.Fake` استفاده می‌کند.',
    requirementsEn: [
      'define `struct RateLimit { cooldown_ms: i64 }`',
      'write `fn can_allow(limit: RateLimit, last_ms: i64) -> bool needs { std.clock }`',
      'return `true` when `std.clock.now_ms() - last_ms >= limit.cooldown_ms`',
      'write 2 tests inside `provide { std.clock.Fake }` covering both blocked and allowed requests',
    ],
    requirementsFa: [
      'تعریف `struct RateLimit { cooldown_ms: i64 }`',
      'نوشتن `fn can_allow(limit: RateLimit, last_ms: i64) -> bool needs { std.clock }`',
      'برگرداندن `true` وقتی `std.clock.now_ms() - last_ms >= limit.cooldown_ms` باشد',
      'نوشتن ۲ تست با `provide { std.clock.Fake }` برای حالت رد شده و مجاز',
    ],
    hint1En: 'inside `can_allow`, compute `let elapsed = std.clock.now_ms() - last_ms` and return `elapsed >= limit.cooldown_ms`.',
    hint1Fa: 'داخل `can_allow` بنویسید `let elapsed = std.clock.now_ms() - last_ms` و `return elapsed >= limit.cooldown_ms`.',
    hint2En: 'in tests, set `std.clock.Fake.set(1200)` with `last_ms = 1000` (blocked for 500ms cooldown) and `set(1600)` (allowed).',
    hint2Fa: 'در تست‌ها با `std.clock.Fake.set(1200)` و `set(1600)` دو حالت مسدود و مجاز را بررسی کنید.',
    starterCode: `// Project 4: deterministic rate limiter
// 1. struct RateLimit { cooldown_ms: i64 }
// 2. fn can_allow(limit: RateLimit, last_ms: i64) -> bool needs { std.clock }
// 3. Two tests using provide { std.clock.Fake }

`,
    solutionCode: `struct RateLimit {
    cooldown_ms: i64
}

fn can_allow(limit: RateLimit, last_ms: i64) -> bool needs { std.clock } {
    let elapsed = std.clock.now_ms() - last_ms
    return elapsed >= limit.cooldown_ms
}

test "blocks request inside cooldown window" {
    let lim = RateLimit { cooldown_ms: 500 }
    provide { std.clock.Fake } {
        std.clock.Fake.set(1200)
        assert can_allow(lim, 1000) == false
    }
}

test "allows request after cooldown elapses" {
    let lim = RateLimit { cooldown_ms: 500 }
    provide { std.clock.Fake } {
        std.clock.Fake.set(1600)
        assert can_allow(lim, 1000) == true
    }
}`,
    mode: 'test',
    verify: ({ ok, errorCount, testsPassed, testsTotal, code }) => {
      if (errorCount > 0) {
        return {
          passed: false,
          feedbackEn: `${errorCount} error(s) remaining — check struct, needs { std.clock }, and provide { std.clock.Fake }.`,
          feedbackFa: `هنوز ${errorCount} خطا مانده — ساختار، مجوز ساعت و \`provide\` را چک کنید.`,
        };
      }
      if (!/struct\s+RateLimit\b/.test(code) || !/fn\s+can_allow\s*\(/.test(code)) {
        return {
          passed: false,
          feedbackEn: 'include both `struct RateLimit` and `fn can_allow(...)`.',
          feedbackFa: 'هم `struct RateLimit` و هم تابع `can_allow` را بنویسید.',
        };
      }
      if (!code.includes('std.clock.Fake') || testsTotal < 2 || testsPassed < testsTotal || !ok) {
        return {
          passed: false,
          feedbackEn: `add 2 passing FakeClock tests (${testsPassed}/${testsTotal} passing).`,
          feedbackFa: `۲ تست با \`std.clock.Fake\` بنویسید که هر دو پاس شوند (${testsPassed}/${testsTotal}).`,
        };
      }
      return {
        passed: true,
        feedbackEn: 'capstone complete! zero-flake time logic verified with FakeClock.',
        feedbackFa: 'عالی! منطق حساس به زمان را کاملاً قطعی و بدون ناپایداری تست کردید.',
      };
    },
  },
  {
    id: 'proj-health-monitor',
    number: 'P5',
    difficulty: 'Applied',
    titleEn: 'Multi-capability health monitor',
    titleFa: 'پایشگر سلامت سرویس با دو مجوز',
    summaryEn:
      'full Blood architecture from scratch: combine `enum Health`, `std.http`, and `std.env`, then test offline using `http.Call.Loopback` and `std.env.MemEnv`.',
    summaryFa:
      'معماری کامل Blood از صفر: ترکیب `enum Health`، `std.http` و `std.env` و تست کاملاً آفلاین با `http.Call.Loopback` و `std.env.MemEnv`.',
    requirementsEn: [
      'define `enum Health { .Healthy, .Degraded }`',
      'write `fn check_service() -> Health needs { std.http, std.env } fails { HttpError, EnvError }`',
      'read `"HEALTH_URL"` with fallback `"http://local/health"` and check `body.contains("200")`',
      'write a test providing both `http.Call.Loopback` and `std.env.MemEnv`',
    ],
    requirementsFa: [
      'تعریف `enum Health { .Healthy, .Degraded }`',
      'نوشتن `fn check_service() -> Health needs { std.http, std.env } fails { HttpError, EnvError }`',
      'خواندن `"HEALTH_URL"` با پیش‌فرض `"http://local/health"` و بررسی `body.contains("200")`',
      'نوشتن یک تست با `provide { http.Call.Loopback, std.env.MemEnv }`',
    ],
    hint1En: 'get the URL with `let url = std.env.get("HEALTH_URL") ?? "http://local/health"`, then call `let body = std.http.get(url) ?? "{}"`.',
    hint1Fa: 'آدرس را با `std.env.get("HEALTH_URL") ?? "http://local/health"` بخوانید و بعد `std.http.get(url) ?? "{}"` را صدا بزنید.',
    hint2En: 'return `.Healthy` if `body.contains("200")`, otherwise return `.Degraded`, and assert `check_service() == .Healthy` in your loopback test.',
    hint2Fa: 'اگر `body.contains("200")` درست بود `.Healthy` وگرنه `.Degraded` برگردانید و در تست بررسی کنید.',
    starterCode: `// Project 5: multi-capability health monitor
// 1. enum Health { .Healthy, .Degraded }
// 2. fn check_service() -> Health needs { std.http, std.env } fails { HttpError, EnvError }
// 3. Test with provide { http.Call.Loopback, std.env.MemEnv }

`,
    solutionCode: `enum Health {
    .Healthy,
    .Degraded
}

fn check_service() -> Health needs { std.http, std.env } fails { HttpError, EnvError } {
    let url = std.env.get("HEALTH_URL") ?? "http://local/health"
    let body = std.http.get(url) ?? "{}"
    if body.contains("200") {
        return .Healthy
    }
    return .Degraded
}

test "reports healthy from loopback endpoint" {
    provide { http.Call.Loopback, std.env.MemEnv } {
        std.env.set("HEALTH_URL", "http://local/health")
        let state = check_service()
        assert state == .Healthy
    }
}`,
    mode: 'test',
    verify: ({ ok, errorCount, testsPassed, testsTotal, code }) => {
      if (errorCount > 0) {
        return {
          passed: false,
          feedbackEn: `${errorCount} error(s) remaining — check needs, fails, ??, and both providers.`,
          feedbackFa: `هنوز ${errorCount} خطا مانده — مجوزها، خطاها، \`??\` و هر دو \`provide\` را بررسی کنید.`,
        };
      }
      if (!/enum\s+Health\b/.test(code) || !code.includes('std.http') || !code.includes('std.env')) {
        return {
          passed: false,
          feedbackEn: 'include `enum Health`, `std.http`, and `std.env`.',
          feedbackFa: '`enum Health`، `std.http` و `std.env` باید در کد باشند.',
        };
      }
      if (!code.includes('Loopback') || !code.includes('MemEnv') || testsTotal === 0 || testsPassed < testsTotal || !ok) {
        return {
          passed: false,
          feedbackEn: 'write a passing test providing both `http.Call.Loopback` and `std.env.MemEnv`.',
          feedbackFa: 'یک تست بنویسید که هم `http.Call.Loopback` و هم `std.env.MemEnv` را تأمین کند.',
        };
      }
      return {
        passed: true,
        feedbackEn: 'masterpiece! you built and hermetically tested a multi-capability Blood service.',
        feedbackFa: 'بی‌نظیر! یک سرویس واقعی با چند مجوز ساختید و کاملاً آفلاین تستش کردید.',
      };
    },
  },
];
