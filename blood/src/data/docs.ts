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
    title: 'Overview & Design Goals',
    summary: 'A systems programming language built for fast incremental feedback, memory safety without lifetimes, and explicit capabilities.',
    paragraphs: [
      'Blood compiles to native code via LLVM and to WebAssembly without a garbage collector. Its query-based incremental store skips unchanged definitions and unaffected tests, keeping edit-check-test loops sub-second even on large repositories.',
      'Side effects and error contracts live directly in function signatures via needs and fails clauses, making code readable in isolation and enabling deterministic tests without mock frameworks.',
    ],
    table: {
      headers: ['Property', 'Design'],
      rows: [
        ['Memory safety', 'Compile-time ownership without lifetime syntax'],
        ['Side effects', 'Explicit needs { ... } & provide { ... } blocks'],
        ['Error model', 'Typed fails { ... } with ? and ?? operators'],
        ['Testing', 'Built-in test runner, MemFs, Fake clock, shrinking'],
        ['Targets', 'Native (LLVM) and WebAssembly'],
      ],
    },
    examples: [
      {
        label: 'Quick entry point',
        presetId: 'hello-blood',
        code: `fn greet(name: str, count: i64) -> str {
    return "Hello, $name ($count builds queued)"
}

fn main() -> i64 {
    println(greet("Blood", 3))
    return 0
}`,
      },
    ],
  },
  {
    id: 'syntax',
    path: 'docs/language/syntax.md',
    group: 'Language',
    title: 'Syntax, Types & Bindings',
    summary: 'Immutable-by-default bindings, primitive numeric types, structs, and string interpolation.',
    paragraphs: [
      'Declare immutable bindings with let and opt into mutation with let mut. Marking a binding mut when it is never reassigned emits warning W0104.',
      'Strings support direct interpolation using $identifier and arbitrary expression interpolation with ${expr}. Numeric primitives include signed (i8..i128), unsigned (u8..u128), and floating-point (f32, f64) types.',
    ],
    table: {
      headers: ['Type', 'Description', 'Example'],
      rows: [
        ['i64 / i32', 'Signed integer types', '42, -12, 100i32'],
        ['u64 / u8', 'Unsigned integer types', '4096u64, 255u8'],
        ['f64 / f32', 'IEEE 754 floating point', '3.14, 0.5f32'],
        ['str / String', 'UTF-8 text with interpolation', '"exit $code"'],
        ['bool', 'Boolean literal', 'true, false'],
      ],
    },
    examples: [
      {
        label: 'Structs & interpolation',
        code: `struct Point {
    x: i64,
    y: i64
}

fn main() -> i64 {
    let origin = Point { x: 0, y: 0 }
    let mut step = 1
    step += 2
    println("Point (\${origin.x}, \${origin.y}) step=$step")
    return 0
}`,
      },
    ],
  },
  {
    id: 'match',
    path: 'docs/language/match.md',
    group: 'Language',
    title: 'Enums & Exhaustive Match',
    summary: 'Sum types with optional named payloads and compiler-verified exhaustiveness.',
    paragraphs: [
      'Enum variants are referenced with a leading dot (for example .Queued or .Failed(code: 2)). When matching over an enum value, Blood verifies every variant is handled or covered by a wildcard _ arm.',
      'Missing even a single variant raises compiler error E0204 naming the exact missing cases so refactors stay airtight.',
    ],
    examples: [
      {
        label: 'Build state machine',
        presetId: 'exhaustive-match',
        code: `enum Build {
    .Queued,
    .Passed,
    .Failed(code: i32)
}

fn label(b: Build) -> str {
    match b {
        .Queued => "waiting",
        .Passed => "done",
        .Failed(code) => "exit $code",
    }
}`,
      },
    ],
  },
  {
    id: 'effects',
    path: 'docs/effects/needs.md',
    group: 'Effects',
    title: 'Capabilities & needs',
    summary: 'Declare filesystem, HTTP, clock, and environment dependencies right in the signature.',
    paragraphs: [
      'Any function invoking a platform capability must declare that service in its needs { ... } clause. Calling std.sys.Fs.read_text inside a pure function triggers E0101.',
      'Because capability requirements propagate transitively up the call stack, you can inspect any function signature to understand every external resource it may touch.',
    ],
    table: {
      headers: ['Capability', 'Test Provider', 'Common APIs'],
      rows: [
        ['std.sys.Fs', 'std.sys.MemFs', 'read_text, write_text, exists'],
        ['std.http', 'http.Call.Loopback', 'get, post, put, delete'],
        ['std.clock', 'std.clock.Fake', 'now_ms, now, sleep'],
        ['std.env', 'std.env.MemEnv', 'get, set'],
      ],
    },
    examples: [
      {
        label: 'Explicit Fs & error contract',
        presetId: 'fs-memfs-test',
        code: `fn page_size() -> u64 needs { std.sys.Fs } fails { FsError, ParseError } {
    let text = std.sys.Fs.read_text("page_size.txt") ?? "25"
    std.num.parse_u64(text.trim()) ?? 25
}`,
      },
    ],
  },
  {
    id: 'provide',
    path: 'docs/effects/provide.md',
    group: 'Effects',
    title: 'Dependency Injection & provide',
    summary: 'Swap real platform services for in-memory test doubles at any lexical boundary.',
    paragraphs: [
      'The provide { ... } { ... } block satisfies capability requirements for every expression executed inside its scope. In tests, provide { std.sys.MemFs } isolates disk operations to memory with zero cleanup scripts.',
      'If a test calls a function with needs { std.sys.Fs } outside a matching provide block, the checker reports E0408 with a quick fix to wrap the call.',
    ],
    examples: [
      {
        label: 'In-memory filesystem test',
        presetId: 'fs-memfs-test',
        code: `test "read the page size from a file" {
    provide { std.sys.MemFs } {
        std.sys.write_text("page_size.txt", "4096")?
        assert page_size() == 4096
    }
}`,
      },
      {
        label: 'Deterministic clock test',
        presetId: 'clock-testing',
        code: `test "measures elapsed time deterministically" {
    provide { std.clock.Fake } {
        std.clock.Fake.set(1000)
        let started = std.clock.now_ms()
        std.clock.Fake.set(1425)
        assert elapsed_ms(started) == 425
    }
}`,
      },
    ],
  },
  {
    id: 'cli',
    path: 'docs/toolchain/cli.md',
    group: 'Toolchain',
    title: 'CLI & Incremental Toolchain',
    summary: 'Core commands for scaffolding, sub-second checking, running tests, and migrations.',
    paragraphs: [
      'The blood CLI keeps a local incremental store in .blood so repeated checks and tests only analyze the dependency cone affected by your latest edit.',
    ],
    commands: [
      { cmd: 'curl -fsSL https://blood-lang.org/install.sh | sh', desc: 'Install the Blood CLI toolchain' },
      { cmd: 'blood new my_service', desc: 'Scaffold a new project with default test setup' },
      { cmd: 'blood check', desc: 'Incremental type, capability, and exhaustiveness check' },
      { cmd: 'blood test', desc: 'Run tests, skipping unaffected suites automatically' },
      { cmd: 'blood run', desc: 'Compile and execute fn main()' },
      { cmd: 'blood rewrite --to latest', desc: 'Apply automated syntax migrations across releases' },
    ],
    examples: [
      {
        label: 'Typical loop',
        code: `// Run check, then test with scoped providers
$ blood check
blood check: ok (4 fn, 1 enum, 2 test) in 0.4ms

$ blood test
PASS  reads configured page size from file (0.3ms)
PASS  falls back to default when file is missing (0.2ms)`,
      },
    ],
  },
  {
    id: 'errors',
    path: 'docs/reference/errors.md',
    group: 'Reference',
    title: 'Diagnostic Error Codes',
    summary: 'Concise compiler diagnostics designed for instant human and automated repair.',
    paragraphs: [
      'Every diagnostic pairs a stable error code with the exact line/column span, a plain explanation, and an actionable fix hint. Click any error code inside the Playground to jump straight here.',
    ],
    table: {
      headers: ['Code', 'Severity', 'Meaning', 'Resolution'],
      rows: [
        ['E0101', 'Error', 'Missing capability in needs', 'Add needs { Cap } to fn signature'],
        ['E0204', 'Error', 'Non-exhaustive match', 'Handle listed enum variants or add _ =>'],
        ['E0312', 'Error', 'Unhandled fails error', 'Add ? with fails {} or ?? fallback'],
        ['E0408', 'Error', 'Unprovided service in test', 'Wrap call in provide { Provider }'],
        ['E0501', 'Error', 'Unmatched delimiter', 'Match opening/closing (), {}, or []'],
        ['E0502', 'Error', 'Unterminated string literal', 'Close the string with "'],
        ['E0602', 'Error', 'Type mismatch', 'Align binding/return type with expression'],
        ['W0104', 'Warning', 'Unused mut binding', 'Remove mut keyword from let binding'],
      ],
    },
    examples: [
      {
        label: 'Inspect live diagnostics',
        presetId: 'diagnostics-demo',
        code: `// Open "Fix Real-Time Errors" in the Playground
// to trigger E0101, E0204, E0312, E0408, and W0104.`,
      },
    ],
  },
];
