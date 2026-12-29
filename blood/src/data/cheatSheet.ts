export type CheatCategory = 'Basics' | 'Types' | 'Effects' | 'Errors' | 'Testing';

export interface CheatEntry {
  id: string;
  category: CheatCategory;
  title: string;
  note: string;
  code: string;
}

export const CHEAT_CATEGORIES: Array<'All' | CheatCategory> = [
  'All',
  'Basics',
  'Types',
  'Effects',
  'Errors',
  'Testing',
];

export const BLOOD_CHEAT_SHEET: CheatEntry[] = [
  {
    id: 'bindings',
    category: 'Basics',
    title: 'Bindings & mutability',
    note: 'Bindings are immutable by default. Unused mut triggers W0104.',
    code: `let name = "Blood"
let mut count: i64 = 0
count += 1`,
  },
  {
    id: 'interpolation',
    category: 'Basics',
    title: 'String interpolation',
    note: 'Use $ident for locals or ${expr} for field access and expressions.',
    code: `let msg = "exit $code for \${user.name}"`,
  },
  {
    id: 'functions',
    category: 'Basics',
    title: 'Function signatures',
    note: 'Explicit parameter and return types; last expression returns implicitly.',
    code: `pub fn add(a: i64, b: i64) -> i64 {
    a + b
}`,
  },
  {
    id: 'control-flow',
    category: 'Basics',
    title: 'Loops & conditionals',
    note: 'Half-open range loops (start..end) and expression-friendly if/else.',
    code: `for step in 1..4 {
    if step == 2 {
        println("midway")
    }
}`,
  },
  {
    id: 'structs',
    category: 'Types',
    title: 'Structs & literals',
    note: 'Named fields with dot access and shorthand construction.',
    code: `struct User {
    id: i64,
    name: str
}

let ada = User { id: 42, name: "Ada" }`,
  },
  {
    id: 'enums',
    category: 'Types',
    title: 'Enums with payloads',
    note: 'Prefix variant literals with a dot; attach named payloads.',
    code: `enum Build {
    .Queued,
    .Passed,
    .Failed(code: i32)
}`,
  },
  {
    id: 'match',
    category: 'Types',
    title: 'Exhaustive match',
    note: 'Compiler emits E0204 when any enum variant is unhandled.',
    code: `match state {
    .Queued => "waiting",
    .Passed => "ok",
    .Failed(code) => "exit $code",
}`,
  },
  {
    id: 'needs',
    category: 'Effects',
    title: 'Declare capabilities (needs)',
    note: 'List external resources on the signature to avoid E0101.',
    code: `fn read_cfg() -> str needs { std.sys.Fs } fails { FsError } {
    std.sys.Fs.read_text("app.toml") ?? ""
}`,
  },
  {
    id: 'provide',
    category: 'Effects',
    title: 'Scoped injection (provide)',
    note: 'Swap real disk, clock, or HTTP backends with deterministic doubles.',
    code: `provide { std.sys.MemFs } {
    std.sys.write_text("mode.txt", "release")?
    let mode = std.sys.Fs.read_text("mode.txt") ?? "dev"
}`,
  },
  {
    id: 'providers',
    category: 'Effects',
    title: 'Common test providers',
    note: 'Standard capability-to-provider pairs built into Blood.',
    code: `// std.sys.Fs   -> std.sys.MemFs
// std.http     -> http.Call.Loopback
// std.clock    -> std.clock.Fake
// std.env      -> std.env.MemEnv
// std.rand     -> std.rand.Seeded`,
  },
  {
    id: 'fails',
    category: 'Errors',
    title: 'Propagate (?) or fallback (??)',
    note: 'Unhandled fallible calls trigger E0312. Handle inline explicitly.',
    code: `fn parse_port(raw: str) -> i64 fails { ParseError } {
    let port = std.num.parse_i64(raw.trim()) ?? 8080
    return port
}`,
  },
  {
    id: 'errors-map',
    category: 'Errors',
    title: 'Error code guide',
    note: 'Click any diagnostic code in the Playground to open its manual.',
    code: `// E0101  Missing capability in needs
// E0204  Non-exhaustive match arm
// E0312  Unhandled fails error
// E0408  Unprovided service in test
// E0501  Unmatched delimiter
// E0602  Type mismatch`,
  },
  {
    id: 'tests',
    category: 'Testing',
    title: 'Tests & assertions',
    note: 'Run with `blood test`. Wrap capability calls inside provide.',
    code: `test "parses configured port" {
    provide { std.sys.MemFs } {
        std.sys.write_text("port.txt", "4096")?
        assert std.sys.Fs.exists("port.txt")
    }
}`,
  },
  {
    id: 'clock-test',
    category: 'Testing',
    title: 'Deterministic clock test',
    note: 'Freeze and advance time with std.clock.Fake.',
    code: `provide { std.clock.Fake } {
    std.clock.Fake.set(1000)
    let t0 = std.clock.now_ms()
    std.clock.Fake.set(1425)
    assert std.clock.now_ms() - t0 == 425
}`,
  },
  {
    id: 'else-if',
    category: 'Basics',
    title: 'Multi-branch else if chains',
    note: 'Chain conditions inline with `} else if cond {` and finish with `} else {`.',
    code: `if score >= 90 {
    println("A")
} else if score >= 75 {
    println("B")
} else {
    println("C")
}`,
  },
  {
    id: 'string-list-helpers',
    category: 'Types',
    title: 'String & list helpers',
    note: 'Split, replace, check prefix/suffix, pop from lists, and join items cleanly.',
    code: `let parts = "a,b,c".split(",")
let fixed = "hi world".replace("world", "blood")
let last = parts.pop()
let csv = parts.join(" | ")`,
  },
  {
    id: 'rand-seeded',
    category: 'Testing',
    title: 'Deterministic randomness (Seeded)',
    note: 'Seed std.rand inside provide so random logic stays reproducible in tests.',
    code: `provide { std.rand.Seeded } {
    std.rand.Seeded.seed(42)
    let roll = std.rand.int(1, 7)
    assert roll >= 1 && roll < 7
}`,
  },
];
