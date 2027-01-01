export interface DocCodeBlock {
  label: string;
  code: string;
  presetId?: string;
}

export interface DocSection {
  id: string;
  path: string;
  group: 'Language' | 'Effects' | 'Toolchain' | 'Reference';
  title: string;
  summary: string;
  paragraphs: string[];
  table?: {
    headers: string[];
    rows: string[][];
  };
  examples: DocCodeBlock[];
  commands?: Array<{ cmd: string; desc: string }>;
}

export const BLOOD_DOCS: DocSection[] = [
  {
    id: 'overview',
    path: 'docs/guide/overview.md',
    group: 'Language',
    title: 'Overview & Design Goals (v0.0.30)',
    summary: 'Pre-alpha systems language built around explicit services, Zero-RC ownership, and store-backed incremental checking.',
    paragraphs: [
      'Blood is pre-alpha (lessons written for v0.0.30). Every program consists of `.blood` files starting with a dotted `namespace`. Blood has no `import` statements — use qualified paths (or `@prelude` items like `Vec`, `Option`, `Result`, `Map`, `Set`).',
      'External capabilities live in `needs { ... }` and are supplied with `provide { ... }`. Failures live in `fails { ... }` and are handled with `?`, `??`, or `catch`.',
    ],
    table: {
      headers: ['Property', 'Real v0.0.30 Design'],
      rows: [
        ['Status', 'Pre-alpha (v0.0.30); no back-compat before 1.0'],
        ['Output', 'std.sys.Stdio.write_out("...\\n")?'],
        ['Local bindings', 'let (mutable by default; let mut rejected)'],
        ['Services', 'needs { ... } & provide { ... }'],
        ['Failures', 'fails { ... } with fail, ?, ??, catch'],
        ['Testing', 'test / assert, std.sys.Clock.Fixed, std.sys.MemFs'],
      ],
    },
    examples: [
      {
        label: 'Verified v0.0.30 entry point',
        presetId: 'hello-blood',
        code: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("Hello, world!\\n")?
}`,
      },
    ],
  },
  {
    id: 'syntax',
    path: 'docs/guide/syntax.md',
    group: 'Language',
    title: 'Syntax, Types & Bindings',
    summary: 'let bindings, primitive types, comments, strings, and functions in v0.0.30.',
    paragraphs: [
      'Local variables declared with `let` are mutable by default until borrowed. Writing `let mut` is rejected with `old_syntax` (`Code.OldSyntax`).',
      'Single-line comments use `//` (`///` for docs). Block comments `/* */` are refused. Strings support `$name`, `${expr}`, and `$$` (no `+` on strings, no `.to_lower()`).',
    ],
    table: {
      headers: ['Write', 'Avoid'],
      rows: [
        ['let i: u64 = 0', 'let mut i: u64 = 0'],
        ['std.sys.Stdio.write_out("...\\n")?', 'println("...")'],
        ['// comment', '/* block comment */'],
        ['s.len() / s.push("!")', 's.len / s + "!"'],
        ['x.to_u64()', 'x as u64'],
      ],
    },
    examples: [
      {
        label: 'Verified variables & interpolation',
        presetId: 'variables',
        code: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let score: u64 = 10
    score += 5
    let name = "Ada"
    std.sys.Stdio.write_out("$name scored $score\\n")?
}`,
      },
    ],
  },
  {
    id: 'match',
    path: 'docs/guide/enums-match.md',
    group: 'Language',
    title: 'Enums, Option & Exhaustive Match',
    summary: 'Declare variants without dots; construct and match with leading-dot .Variant.',
    paragraphs: [
      'Declare enum variants without a leading dot (`Open`, `Closed`). Construct and match them with a leading dot (`.Open`, `.Closed`). Single-field named variants use positional syntax (`.Paid(42)`, `.Some(v)`).',
      'In expressions, bare `Some(v)` and `None` are rejected with `unbound_name`. Always write `.Some(v)` / `.None` (or `Option.Some(v)` / `Option<u64>.None`).',
    ],
    examples: [
      {
        label: 'Verified enum & match',
        presetId: 'exhaustive-match',
        code: `namespace t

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
      },
    ],
  },
  {
    id: 'effects',
    path: 'docs/effects/needs-fails.md',
    group: 'Effects',
    title: 'Services (needs) & Failures (fails)',
    summary: 'Place needs { ... } and fails { ... } after -> T on every function signature.',
    paragraphs: [
      'Anything outside your program is a service declared in `needs { ... }`. Common std services include `std.sys.Stdio`, `std.sys.Fs`, `std.sys.Clock`, `std.sys.Env`, and `std.sys.Host`.',
      'Typed failures are declared in `fails { ... }`, raised with `fail`, propagated with `?`, defaulted with `??`, and handled explicitly with `catch`. Avoid silent catch-alls (`_ => ()`), which trigger `SilentCatch` / `EmptyCatchSwallow`.',
    ],
    examples: [
      {
        label: 'Typed failure & fallback (unverified)',
        presetId: 'error-propagation',
        code: `namespace t

struct TooBig {
    n: u64
}

fn checked(n: u64) -> u64 fails { TooBig } {
    if n > 100 { fail TooBig { n } } else { n }
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let val = checked(200) ?? 100
    std.sys.Stdio.write_out("$val\\n")?
}`,
      },
    ],
  },
  {
    id: 'provide',
    path: 'docs/effects/provide.md',
    group: 'Effects',
    title: 'Layers & provide',
    summary: 'Swap real system services for std.sys.Clock.Fixed, std.sys.MemFs, or custom layers.',
    paragraphs: [
      'Single-service layers are written bare: `provide { std.sys.Clock.Fixed }`, `provide { std.sys.Stdio.Null }`, `provide { std.sys.MemFs }`. Reserve `Service = Layer` for disambiguation.',
      'A `service` may declare a `default` layer. Calling a service operation without declaring it in `needs` or providing a layer fails with `service_wiring`.',
    ],
    examples: [
      {
        label: 'Fixed clock in test (unverified)',
        presetId: 'clock-testing',
        code: `namespace t

test "fixed clock starts at zero" {
    provide { std.sys.Clock.Fixed } {
        assert std.sys.Clock.now() == 0
    }
}`,
      },
    ],
  },
  {
    id: 'cli',
    path: 'docs/toolchain/cli.md',
    group: 'Toolchain',
    title: 'Real Blood CLI (v0.0.30)',
    summary: 'Official commands for creating, checking, running, inspecting, and testing .blood projects.',
    paragraphs: [
      'Run real compiler checks locally using the `blood` CLI (requires Clang 16+ for native builds). Single-file scripts run directly with `blood run file.blood`.',
    ],
    commands: [
      { cmd: 'blood --version', desc: 'Print installed Blood version' },
      { cmd: 'blood new app', desc: 'Create a new Blood project' },
      { cmd: 'blood run file.blood', desc: 'Compile and run a standalone .blood script' },
      { cmd: 'blood check', desc: 'Type-check and verify capabilities without running' },
      { cmd: 'blood test', desc: 'Run test blocks (exits 2 on 0 matches)' },
      { cmd: 'blood map --sig std/FILE.blood', desc: 'Print public signatures in a std file' },
      { cmd: 'blood guide std', desc: 'Print everyday std signatures offline' },
    ],
    examples: [
      {
        label: 'Verified built-in test',
        presetId: 'unit-test',
        code: `namespace t

fn add(a: u64, b: u64) -> u64 { a + b }

test "adds two numbers" {
    assert add(2, 3) == 5
}`,
      },
    ],
  },
  {
    id: 'errors',
    path: 'docs/reference/diagnostics.md',
    group: 'Reference',
    title: 'Real Diagnostic Names',
    summary: 'Blood v0.0.30 reports named diagnostics instead of E0101-style numeric codes.',
    paragraphs: [
      'Real Blood diagnostics use descriptive names such as `unbound_name`, `service_wiring`, `old_syntax`, and `type_mismatch` — not numeric `E0101` / `E0204` codes.',
    ],
    table: {
      headers: ['Diagnostic', 'Meaning', 'Common fix'],
      rows: [
        ['unbound_name', 'Name does not exist in scope (e.g. println, bare Some)', 'Use std.sys.Stdio.write_out / .Some(x)'],
        ['service_wiring', 'Missing service in needs or provide block', 'Add needs { std.sys.Stdio } or provide { ... }'],
        ['old_syntax', 'Deprecated syntax such as let mut', 'Use plain let (mutable by default)'],
        ['type_mismatch', 'Value type does not match expected slot', 'Match types or convert with .to_u64()'],
        ['invalid_error_type', 'Error in fails { E } does not support Discard', 'Use a discardable struct/enum error type'],
        ['bounds_check', 'Runtime trap indexing past end of Vec/slice', 'Use .get_cloned(i) or .get_view(i)'],
        ['SilentCatch', 'Warning: catch-all silently drops failures', 'Name error types and forward rest with _ => ?'],
      ],
    },
    examples: [
      {
        label: 'Verified service_wiring example',
        presetId: 'diagnostics-demo',
        code: `namespace t

pub fn main() fails { std.sys.IoError } {
    std.sys.Stdio.write_out("missing needs\\n")?
}`,
      },
    ],
  },
];
