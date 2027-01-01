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

export const BREAK_IT_EXPERIMENTS: Record<string, BreakItExperiment> = {
  'first-program': {
    labelEn: 'remove closing quote',
    labelFa: 'حذف گیومه آخر',
    brokenCode: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("Hello, world!\\n)?
}`,
    expectEn: 'removes the ending `"` so the line fails syntax checking (unverified exact message).',
    expectFa: 'گیومه بسته رو برمی‌داره تا خطای بسته‌نشدن متن رو ببینید (متن دقیق خطا تست نشده).',
  },
  comments: {
    labelEn: 'use /* */ comment',
    labelFa: 'استفاده از کامنت /* */',
    brokenCode: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    /* not allowed */
    std.sys.Stdio.write_out("Hi!\\n")?
}`,
    expectEn: 'Blood refuses `/* */` block comments; use `//` instead.',
    expectFa: '`Blood` کامنت `/* */` رو قبول نمی‌کنه؛ از `//` استفاده کنید.',
  },
  variables: {
    labelEn: 'try old `let mut` syntax',
    labelFa: 'تست نوشتار قدیمی let mut',
    brokenCode: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let mut score: u64 = 10
    score += 5
    std.sys.Stdio.write_out("$score\\n")?
}`,
    expectEn: '`let mut` is rejected with `old_syntax` (`Code.OldSyntax`). Write plain `let`.',
    expectFa: '`let mut` با `old_syntax` رد می‌شه. فقط بنویسید `let`.',
  },
  'enum-match': {
    labelEn: 'put a dot inside enum declaration',
    labelFa: 'گذاشتن نقطه توی تعریف enum',
    brokenCode: `namespace t

enum Door {
    .Open
    Closed
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("door\\n")?
}`,
    expectEn: 'declare variants without a leading dot (`Open`, not `.Open`).',
    expectFa: 'موقع تعریف نباید نقطه بذارید (`Open` درسته، `.Open` غلطه).',
  },
  'option-type': {
    labelEn: 'write bare Some(42)',
    labelFa: 'نوشتن Some(42) بدون نقطه',
    brokenCode: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let q: Option<u64> = Some(42)
    std.sys.Stdio.write_out("\${q ?? 0}\\n")?
}`,
    expectEn: 'bare `Some(42)` fails with `unbound_name`. Write `.Some(42)`.',
    expectFa: 'نوشتن `Some(42)` بدون نقطه خطای `unbound_name` می‌ده. بنویسید `.Some(42)`.',
  },
  'strings': {
    labelEn: 'call removed .to_lower()',
    labelFa: 'صدا زدن .to_lower()',
    brokenCode: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let s = "HI"
    std.sys.Stdio.write_out("\${s.to_lower()}\\n")?
}`,
    expectEn: '`.to_lower()` does not exist on `str`. Use `std.text.ascii_lower_str(s)`.',
    expectFa: '`.to_lower()` توی `Blood` وجود نداره؛ از `std.text.ascii_lower_str(s)` استفاده کنید.',
  },
  'needs-provide': {
    labelEn: 'drop needs { std.sys.Stdio }',
    labelFa: 'حذف needs { std.sys.Stdio }',
    brokenCode: `namespace t

pub fn main() fails { std.sys.IoError } {
    std.sys.Stdio.write_out("hi\\n")?
}`,
    expectEn: 'real diagnostic: `service_wiring: this call needs \\`std.sys.Stdio\\``.',
    expectFa: 'خطای واقعی: `service_wiring: this call needs \\`std.sys.Stdio\\``.',
  },
  'tests-in-memory': {
    labelEn: 'try old std.clock.Fake',
    labelFa: 'نوشتن اسم اشتباه std.clock.Fake',
    brokenCode: `namespace t

test "wrong clock" {
    provide { std.clock.Fake } {
        assert true
    }
}`,
    expectEn: '`std.clock.Fake` does not exist — use `std.sys.Clock.Fixed`.',
    expectFa: '`std.clock.Fake` وجود نداره — اسم درستش `std.sys.Clock.Fixed` هست.',
  },
};

export const LANGUAGE_COMPARISONS: Record<string, LanguageComparison> = {
  'first-program': {
    python: `print("Hello, world!")`,
    js: `console.log("Hello, world!");`,
    noteEn: 'Blood makes standard output and I/O errors explicit right on `main`.',
    noteFa: 'توی `Blood` خروجی و خطای احتمالی همون خط `main` مشخص می‌شن.',
  },
  variables: {
    python: `score = 10\nscore += 5`,
    js: `let score = 10;\nscore += 5;`,
    noteEn: 'Just like JS `let`, Blood `let` is mutable by default — no `let mut`.',
    noteFa: 'توی `Blood` هم `let` پیش‌فرض قابل تغییره و `let mut` نداریم.',
  },
  'if-else': {
    python: `msg = "passed" if score >= 50 else "try again"`,
    js: `const msg = score >= 50 ? "passed" : "try again";`,
    noteEn: 'Blood `if` / `else` works directly as an expression with braces `{ }`.',
    noteFa: '`if` / `else` توی `Blood` هم می‌تونه مستقیم یه مقدار برگردونه.',
  },
  functions: {
    python: `def double(n: int) -> int:\n    return n * 2`,
    js: `function double(n: number): number {\n  return n * 2;\n}`,
    noteEn: 'Blood returns the last expression automatically without needing `return`.',
    noteFa: 'آخرین عبارت توی تابع خودکار برگردونده می‌شه.',
  },
  'tests-in-memory': {
    python: `# usually uses monkeypatch or unittest.mock`,
    js: `// usually mocks Date.now or fs`,
    noteEn: 'Blood swaps real services via `provide { std.sys.Clock.Fixed }` with zero mock libraries.',
    noteFa: 'با `provide { std.sys.Clock.Fixed }` بدون کتابخانه Mock تست می‌نویسید.',
  },
};
