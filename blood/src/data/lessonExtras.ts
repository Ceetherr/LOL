export interface BreakItExperiment {
  labelEn: string;
  labelFa: string;
  brokenCode: string;
  expectEn: string;
  expectFa: string;
}

export interface LanguageComparison {
  python: string;
  js: string;
  noteEn: string;
  noteFa: string;
}

/**
 * Deliberately broken experiments so learners can trigger real Blood compiler
 * diagnostics on demand and understand what each guardrail protects against.
 */
export const BREAK_IT_EXPERIMENTS: Record<string, BreakItExperiment> = {
  'first-line': {
    labelEn: 'remove closing quote (E0502)',
    labelFa: 'حذف گیومه آخر (E0502)',
    brokenCode: `fn main() -> i64 {
    println("Hello, world!)
    return 0
}`,
    expectEn: 'removes the ending `"` so the compiler catches an unterminated string (`E0502`).',
    expectFa: 'گیومه انتهایی را برمی‌دارد تا خطای `E0502` (متن بسته‌نشده) را زنده ببینید.',
  },
  'storing-values': {
    labelEn: 'mix text into a number box (E0602)',
    labelFa: 'گذاشتن متن توی متغیر عددی (E0602)',
    brokenCode: `fn main() -> i64 {
    let year: i64 = "Tehran"
    println("Year: $year")
    return 0
}`,
    expectEn: 'puts text inside an `i64` box to trigger a static type mismatch (`E0602`).',
    expectFa: 'متن را توی متغیر `i64` می‌گذارد تا خطای ناسازگاری نوع (`E0602`) را ببینید.',
  },
  'changing-values': {
    labelEn: 'leave mut unused (W0104)',
    labelFa: 'گذاشتن mut بدون استفاده (W0104)',
    brokenCode: `fn main() -> i64 {
    let mut score = 10
    println("Score: $score")
    return 0
}`,
    expectEn: 'keeps `mut` without updating `score`, triggering gentle warning `W0104`.',
    expectFa: 'کلمه `mut` را بدون تغییر دادن متغیر می‌گذارد تا هشدار `W0104` فعال شود.',
  },
  'making-decisions': {
    labelEn: 'drop a closing brace (E0501)',
    labelFa: 'حذف آکولاد بسته (E0501)',
    brokenCode: `fn main() -> i64 {
    let score = 75
    if score >= 50 {
        println("passed")
    return 0
}`,
    expectEn: 'forgets `}` after `if`, triggering delimiter error `E0501`.',
    expectFa: 'یک `}` را حذف می‌کند تا خطای باز ماندن بلوک (`E0501`) را ببینید.',
  },
  'functions-types': {
    labelEn: 'return number instead of str (E0602)',
    labelFa: 'برگرداندن عدد جای متن (E0602)',
    brokenCode: `fn greet(name: str) -> str {
    42
}

fn main() -> i64 {
    println(greet("Ada"))
    return 0
}`,
    expectEn: 'promises `-> str` but returns `42`, triggering return-type error `E0602`.',
    expectFa: 'قرارداد `-> str` می‌بندد ولی عدد برمی‌گرداند تا `E0602` را ببینید.',
  },
  'pattern-matching': {
    labelEn: 'forget one enum state (E0204)',
    labelFa: 'حذف یک حالت enum (E0204)',
    brokenCode: `enum TaskState {
    .Queued,
    .Done,
    .Cancelled
}

fn status_label(state: TaskState) -> str {
    match state {
        .Queued => "waiting",
    }
}

fn main() -> i64 {
    println(status_label(.Cancelled))
    return 0
}`,
    expectEn: 'leaves `.Done` and `.Cancelled` unhandled so Blood blocks compilation with `E0204`.',
    expectFa: 'دو حالت `.Done` و `.Cancelled` را جا می‌اندازد تا خطای `E0204` را ببینید.',
  },
  'capabilities-needs': {
    labelEn: 'hide file access (E0101)',
    labelFa: 'مخفی کردن دسترسی فایل (E0101)',
    brokenCode: `fn read_banner() -> str fails { FsError } {
    let text = std.sys.Fs.read_text("banner.txt")
    return text
}

test "reads banner from memory fs" {
    provide { std.sys.MemFs } {
        std.sys.write_text("banner.txt", "Blood")?
        assert read_banner() == "Blood"
    }
}`,
    expectEn: 'drops both `needs` (`E0101`) and `??` fallback (`E0312`) at once.',
    expectFa: 'هم `needs` (خطای `E0101`) و هم `??` (خطای `E0312`) را حذف می‌کند.',
  },
  'provide-testing': {
    labelEn: 'run test without MemFs (E0408)',
    labelFa: 'اجرای تست بدون MemFs (E0408)',
    brokenCode: `fn load_mode() -> str needs { std.sys.Fs } fails { FsError } {
    return std.sys.Fs.read_text("mode.txt") ?? "dev"
}

test "reads config" {
    assert load_mode() == "dev"
}`,
    expectEn: 'calls a `needs { std.sys.Fs }` function inside `test` without `provide { std.sys.MemFs }`.',
    expectFa: 'تابع فایلی را توی `test` بدون `provide` صدا می‌زند تا `E0408` را ببینید.',
  },
  'collections-lists': {
    labelEn: 'mark total mut unused (W0104)',
    labelFa: 'حذف آپدیت total (W0104)',
    brokenCode: `fn main() -> i64 {
    let scores = [10, 20, 30]
    let mut total = 0
    println("Count: \${scores.len()}, Total: $total")
    return 0
}`,
    expectEn: 'shows `W0104` when you declare a mutable accumulator without updating it.',
    expectFa: 'نشان می‌دهد وقتی `mut` می‌گذارید ولی آپدیتش نمی‌کنید، `W0104` یادآوری می‌کند.',
  },
  'ownership-no-gc': {
    labelEn: 'return negative value (assert fail)',
    labelFa: 'رد شدن تست assert',
    brokenCode: `fn apply_discount(price: i64, off: i64) -> i64 {
    let result = price - off
    return result
}

test "never returns negative price" {
    assert apply_discount(100, 25) == 75
    assert apply_discount(20, 50) == 0
}`,
    expectEn: 'skips clamping negatives so `assert` catches the bug immediately.',
    expectFa: 'بررسی عدد منفی را حذف می‌کند تا `assert` باگ را فوراً بگیرد.',
  },
  'payload-enums': {
    labelEn: 'forget .Failed arm (E0204)',
    labelFa: 'حذف حالت .Failed (E0204)',
    brokenCode: `enum Build {
    .Queued,
    .Passed,
    .Failed(code: i32)
}

fn describe(b: Build) -> str {
    match b {
        .Queued => "waiting",
        .Passed => "ok",
    }
}`,
    expectEn: 'drops `.Failed` from `match` so Blood raises `E0204` before any runtime bug.',
    expectFa: 'شاخه `.Failed` را حذف می‌کند تا `E0204` جلوی باگ را هنگام کامپایل بگیرد.',
  },
  'error-contracts': {
    labelEn: 'ignore parse_i64 error (E0312)',
    labelFa: 'نادیده گرفتن خطای parse_i64 (E0312)',
    brokenCode: `fn parse_timeout(raw: str) -> i64 {
    let secs = std.num.parse_i64(raw.trim())
    return secs
}`,
    expectEn: 'calls `std.num.parse_i64` without `??` or `fails { ParseError }`, triggering `E0312`.',
    expectFa: 'تابع `std.num.parse_i64` را بدون `??` یا `fails` صدا می‌زند تا `E0312` ببینید.',
  },
  'deterministic-clock': {
    labelEn: 'drop std.clock from needs (E0101)',
    labelFa: 'حذف مجوز std.clock (E0101)',
    brokenCode: `fn is_expired(expires_at: i64) -> bool {
    return std.clock.now_ms() >= expires_at
}`,
    expectEn: 'reads the clock inside a pure function so Blood raises `E0101`.',
    expectFa: 'داخل تابع خالص ساعت را می‌خواند تا `E0101` یادآوری کند مجوز لازم است.',
  },
  'http-loopback': {
    labelEn: 'call HTTP without Loopback (E0408)',
    labelFa: 'تست HTTP بدون Loopback (E0408)',
    brokenCode: `fn check_health(url: str) -> str needs { std.http } fails { HttpError } {
    return std.http.get(url) ?? ""
}

test "offline health check" {
    assert check_health("http://local/health").contains("200")
}`,
    expectEn: 'omits `provide { http.Call.Loopback }` inside `test` so `E0408` blocks real network calls.',
    expectFa: '`provide { http.Call.Loopback }` را حذف می‌کند تا `E0408` جلوی تماس واقعی با شبکه را بگیرد.',
  },
  'env-configuration': {
    labelEn: 'forget std.env & fallback (E0101/E0312)',
    labelFa: 'حذف مجوز و fallback در env',
    brokenCode: `fn app_mode() -> str {
    return std.env.get("APP_MODE")
}`,
    expectEn: 'triggers both `E0101` (missing `needs { std.env }`) and `E0312` (unhandled `EnvError`).',
    expectFa: 'هم‌زمان `E0101` (نبود `needs`) و `E0312` (مدیریت نشدن `EnvError`) را نشان می‌دهد.',
  },
  'composing-capabilities': {
    labelEn: 'omit std.clock in combined needs (E0101)',
    labelFa: 'حذف یکی از مجوزهای ترکیبی (E0101)',
    brokenCode: `fn stamp_note(path: str, msg: str) -> str needs { std.sys.Fs } fails { FsError } {
    let now = std.clock.now_ms()
    std.sys.Fs.write_text(path, "[$now] $msg")?
    return "[$now] $msg"
}`,
    expectEn: 'declares only `std.sys.Fs` while also calling `std.clock.now_ms()`, proving Blood catches partial `needs`.',
    expectFa: 'فقط `Fs` را نوشته اما ساعت را هم صدا می‌زند تا نشان دهد Blood مجوز جاافتاده را فوراً می‌گیرد.',
  },
  'capstone-service': {
    labelEn: 'test Fs loader without MemFs (E0408)',
    labelFa: 'تست پروژه پایانی بدون MemFs (E0408)',
    brokenCode: `fn load_raw(path: str) -> str needs { std.sys.Fs } fails { FsError } {
    return std.sys.Fs.read_text(path) ?? ""
}

test "missing MemFs provider" {
    assert load_raw("port.txt") == ""
}`,
    expectEn: 'calls `load_raw` directly inside `test` so `E0408` asks for `provide { std.sys.MemFs }`.',
    expectFa: '`load_raw` را بدون `provide { std.sys.MemFs }` تست می‌کند تا `E0408` نمایش داده شود.',
  },
};

/**
 * Optional "Coming from Python / JS?" side-by-side snippets, collapsed by default
 * so absolute beginners stay focused while switchers get instant clarity.
 */
export const LANGUAGE_COMPARISONS: Record<string, LanguageComparison> = {
  'first-line': {
    python: `print("Hello, world!")`,
    js: `console.log("Hello, world!");`,
    noteEn: 'Blood starts explicitly inside `fn main() -> i64` and returns `0` on success.',
    noteFa: 'برخلاف Python و JS، در Blood نقطه شروع همیشه `fn main() -> i64` است.',
  },
  'storing-values': {
    python: `city = "Tehran"\nprint(f"Welcome to {city}")`,
    js: `const city = "Tehran";\nconsole.log(\`Welcome to \${city}\`);`,
    noteEn: 'Blood uses `$city` right inside standard double quotes — no `f""` or backticks needed.',
    noteFa: 'در Blood بدون نیاز به `f""` یا بک‌تیک، همان `$city` داخل گیومه دوتایی کار می‌کند.',
  },
  'changing-values': {
    python: `score = 10\nscore += 5`,
    js: `let score = 10;\nscore += 5;`,
    noteEn: 'In Blood, `let` is locked like JS `const`; write `let mut` only when updating.',
    noteFa: 'در Blood پیش‌فرض `let` مثل `const` جاوااسکریپت ثابت است؛ برای تغییر باید `mut` بگذارید.',
  },
  'making-decisions': {
    python: `if score >= 50:\n    print("passed")\nelse:\n    print("keep going")`,
    js: `if (score >= 50) {\n    console.log("passed");\n} else {\n    console.log("keep going");\n}`,
    noteEn: 'Blood skips parentheses around the condition (like Python) and uses `{ }` blocks (like JS).',
    noteFa: 'Blood مثل Python پرانتز دور شرط نمی‌خواهد و مثل JS از `{ }` استفاده می‌کند.',
  },
  'repeating-work': {
    python: `for step in range(1, 4):\n    print(f"round {step}")`,
    js: `for (let step = 1; step < 4; step++) {\n    console.log(\`round \${step}\`);\n}`,
    noteEn: '`1..4` works exactly like Python `range(1, 4)` — stops before `4`.',
    noteFa: 'بازه `1..4` دقیقاً مثل `range(1, 4)` در پایتون است و قبل از ۴ متوقف می‌شود.',
  },
  'functions-types': {
    python: `def greet(name: str) -> str:\n    return f"Welcome, {name}"`,
    js: `function greet(name: string): string {\n    return \`Welcome, \${name}\`;\n}`,
    noteEn: 'Blood checks parameter and return types strictly before your code ever runs.',
    noteFa: 'Blood نوع ورودی و خروجی را قبل از اجرا به صورت سخت‌گیرانه بررسی می‌کند.',
  },
  'structs-enums': {
    python: `@dataclass\nclass Service:\n    name: str\n    port: int`,
    js: `const svc = { name: "api", port: 8080 };`,
    noteEn: '`struct` defines a fixed typed blueprint with zero hidden dynamic fields.',
    noteFa: 'با `struct` شکل دقیق داده‌ها از قبل معلوم است و فیلد اشتباه هنگام کامپایل گرفته می‌شود.',
  },
  'pattern-matching': {
    python: `match state:\n    case "Queued": return "waiting"\n    case "Done": return "complete"`,
    js: `switch (state) {\n    case "Queued": return "waiting";\n    case "Done": return "complete";\n}`,
    noteEn: 'Unlike JS `switch`, Blood `match` refuses to compile if any enum variant is missing (`E0204`).',
    noteFa: 'برخلاف `switch` در JS، دستور `match` در Blood اگر حتی یک حالت کم باشد کامپایل نمی‌شود.',
  },
  'capabilities-needs': {
    python: `def read_banner():\n    return open("banner.txt").read()  # hidden I/O!`,
    js: `function readBanner() {\n    return fs.readFileSync("banner.txt", "utf8");\n}`,
    noteEn: 'Blood forbids hidden disk access — `needs { std.sys.Fs }` makes permissions visible on line 1.',
    noteFa: 'در Blood هیچ تابعی نمی‌تواند پنهانی سراغ فایل برود؛ `needs` مجوز را شفاف اعلام می‌کند.',
  },
  'provide-testing': {
    python: `with patch("builtins.open", mock_open(read_data="release")):\n    assert load_mode() == "release"`,
    js: `jest.mock("fs");\nfs.readFileSync.mockReturnValue("release");`,
    noteEn: 'No monkey-patching or mock libraries needed — swap `std.sys.MemFs` straight via `provide`.',
    noteFa: 'دیگر نیازی به کتابخانه Mock یا `patch` نیست؛ مستقیم `MemFs` را با `provide` جایگزین می‌کنید.',
  },
  'collections-lists': {
    python: `scores = [10, 20, 30]\nscores.append(40)\nprint(len(scores))`,
    js: `const scores = [10, 20, 30];\nscores.push(40);\nconsole.log(scores.length);`,
    noteEn: 'Blood uses `.push(x)` like JS and `.len()` as a method call.',
    noteFa: 'در Blood مثل JS از `.push(x)` استفاده می‌کنیم و طول لیست را با `.len()` می‌گیریم.',
  },
  'while-loops': {
    python: `count = 1\nwhile count <= 3:\n    print(f"tick {count}")\n    count += 1`,
    js: `let count = 1;\nwhile (count <= 3) {\n    console.log(\`tick \${count}\`);\n    count += 1;\n}`,
    noteEn: 'Same logic as Python/JS — just drop parentheses around the condition and keep `{ }`.',
    noteFa: 'منطقش مثل Python و JS است؛ بدون پرانتز دور شرط و با آکولاد `{ }`.',
  },
  'struct-functions': {
    python: `def format_task(t):\n    return f"[x] {t.title}" if t.done else f"[ ] {t.title}"`,
    js: `const formatTask = (t) => (t.done ? \`[x] \${t.title}\` : \`[ ] \${t.title}\`);`,
    noteEn: 'Built-in `test "..." { assert ... }` blocks live right beside your code — zero test runner setup.',
    noteFa: 'بلوک `test` و `assert` داخل خود زبان هستند و نیاز به نصب ابزار تست جداگانه نیست.',
  },
  'ownership-no-gc': {
    python: `# GC cleans up later in the background\nresult = price - off`,
    js: `// V8 GC collects unused values later\nconst result = price - off;`,
    noteEn: 'Blood frees scope-owned values right at the closing `}` without background GC pauses.',
    noteFa: 'Blood حافظه را همان لحظه بسته شدن `}` آزاد می‌کند؛ بدون توقف ناگهانی GC.',
  },
  'payload-enums': {
    python: `@dataclass\nclass Failed:\n    code: int\n\nmatch b:\n    case Failed(code): return f"exit {code}"`,
    js: `type Build = { kind: "Failed"; code: number } | { kind: "Passed" };\nif (b.kind === "Failed") return \`exit \${b.code}\`;`,
    noteEn: 'Payload enums are built straight into Blood with compiler-checked exhaustiveness.',
    noteFa: 'enumهای داده‌دار مستقیماً داخل Blood هستند و کامپایلر پوشش همه حالت‌ها را تضمین می‌کند.',
  },
  'error-contracts': {
    python: `try:\n    secs = int(raw.strip())\nexcept ValueError:\n    secs = 30`,
    js: `const parsed = Number.parseInt(raw.trim(), 10);\nconst secs = Number.isNaN(parsed) ? 30 : parsed;`,
    noteEn: 'No `try/except` or hidden `NaN` — `??` supplies the fallback in one readable expression.',
    noteFa: 'دیگر خبری از `try/except` یا `NaN` پنهان نیست؛ با `??` همان خط مقدار جایگزین را می‌دهید.',
  },
  'strings-validation': {
    python: `clean = raw.strip().lower()\nreturn len(clean) >= 5 and " " not in clean and "@" in clean`,
    js: `const clean = raw.trim().toLowerCase();\nreturn clean.length >= 5 && !clean.includes(" ") && clean.includes("@");`,
    noteEn: 'Blood chains `.trim().to_lower()` and uses `&&`, `||`, `!` just like JS.',
    noteFa: 'متدهای `.trim().to_lower()` و عملگرهای `&&`، `||` و `!` دقیقاً شبیه JS هستند.',
  },
  'recursion-algorithms': {
    python: `def gcd(a, b):\n    return a if b == 0 else gcd(b, a % b)`,
    js: `function gcd(a, b) {\n    return b === 0 ? a : gcd(b, a % b);\n}`,
    noteEn: 'Same recursive shape — Blood guarantees typed parameters and safe base-case returns.',
    noteFa: 'الگوی بازگشتی همان است و Blood نوع ورودی و خروجی را هنگام کامپایل چک می‌کند.',
  },
  'nested-data': {
    python: `f"{s.name} -> {s.endpoint.host}:{s.endpoint.port}"`,
    js: `\`\${s.name} -> \${s.endpoint.host}:\${s.endpoint.port}\``,
    noteEn: 'Chained field access and 0-based indexing (`hosts[0]`) work identically across languages.',
    noteFa: 'دسترسی نقطه‌ای و اندیس‌گذاری از صفر دقیقاً مثل Python و JS کار می‌کند.',
  },
  'deterministic-clock': {
    python: `with freeze_time("2025-01-01"):\n    assert is_expired(2000)`,
    js: `vi.useFakeTimers();\nvi.setSystemTime(2000);`,
    noteEn: 'No third-party fake-timer plugin needed — `provide { std.clock.Fake }` is built in.',
    noteFa: 'نیازی به کتابخانه زمان مجازی نیست؛ `provide { std.clock.Fake }` در خود زبان تعبیه شده.',
  },
  'http-loopback': {
    python: `with responses.RequestsMock() as rsps:\n    resp = requests.get(url)`,
    js: `// Requires MSW / nock / fetch mocking\nconst resp = await fetch(url);`,
    noteEn: 'Blood swaps real HTTP with `http.Call.Loopback` natively — zero mock server libraries.',
    noteFa: 'Blood شبکه را بدون کتابخانه mock با `http.Call.Loopback` در حافظه جایگزین می‌کند.',
  },
  'env-configuration': {
    python: `mode = os.environ.get("APP_MODE", "dev")`,
    js: `const mode = process.env.APP_MODE ?? "dev";`,
    noteEn: 'Unlike global `process.env`, `std.env.MemEnv` isolates every single test automatically.',
    noteFa: 'برخلاف `process.env` سراسری، `std.env.MemEnv` هر تست را خودکار ایزوله نگه می‌دارد.',
  },
  'composing-capabilities': {
    python: `# Hidden disk + clock imports inside one helper\ndef stamp_note(path, msg): ...`,
    js: `// Any function can silently read Date.now() and fs\nfunction stampNote(path, msg) { ... }`,
    noteEn: 'Blood lists every dependency right in `needs { std.sys.Fs, std.clock }` like an architectural contract.',
    noteFa: 'Blood تمام وابستگی‌ها را دقیق مثل یک قرارداد معماری در `needs { ... }` نشان می‌دهد.',
  },
  'capstone-service': {
    python: `# Combines dataclasses, try/except, open(), and pytest fixtures`,
    js: `// Combines discriminated unions, try/catch, fs, and Vitest mocks`,
    noteEn: 'Blood unifies enums, explicit errors, capabilities, and tests in one cohesive syntax.',
    noteFa: 'Blood همه این ابزارها (enum، خطای صریح، مجوز و تست ایزوله) را یکدست در یک زبان جمع می‌کند.',
  },
};
