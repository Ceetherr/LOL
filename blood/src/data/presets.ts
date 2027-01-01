export interface BloodPreset {
  id: string;
  title: string;
  category: 'Basics' | 'Effects' | 'Errors' | 'Testing' | 'Diagnostics';
  summary: string;
  filename: string;
  defaultMode: 'run' | 'test' | 'check';
  verification: 'verified' | 'unverified';
  storedOutput: string;
  code: string;
}

export const BLOOD_PRESETS: BloodPreset[] = [
  {
    id: 'hello-blood',
    title: 'Hello Blood',
    category: 'Basics',
    summary: 'Verified v0.0.30 entry point printing text via std.sys.Stdio.write_out.',
    filename: 'hello.blood',
    defaultMode: 'run',
    verification: 'verified',
    storedOutput: 'Hello, world!',
    code: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("Hello, world!\\n")?
}`,
  },
  {
    id: 'variables',
    title: 'Variables (let)',
    category: 'Basics',
    summary: 'Verified v0.0.30 local bindings (mutable by default) and $name interpolation.',
    filename: 'variables.blood',
    defaultMode: 'run',
    verification: 'verified',
    storedOutput: 'Ada scored 15',
    code: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let score: u64 = 10
    score += 5
    let name = "Ada"
    std.sys.Stdio.write_out("$name scored $score\\n")?
}`,
  },
  {
    id: 'if-else',
    title: 'If / Else',
    category: 'Basics',
    summary: 'Verified v0.0.30 conditional branching without parentheses.',
    filename: 'if_else.blood',
    defaultMode: 'run',
    verification: 'verified',
    storedOutput: 'passed',
    code: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let score: u64 = 75
    if score >= 50 {
        std.sys.Stdio.write_out("passed\\n")?
    } else {
        std.sys.Stdio.write_out("try again\\n")?
    }
}`,
  },
  {
    id: 'for-loop',
    title: 'For Loop',
    category: 'Basics',
    summary: 'Verified v0.0.30 half-open range loop (1..4).',
    filename: 'for_loop.blood',
    defaultMode: 'run',
    verification: 'verified',
    storedOutput: 'step 1\nstep 2\nstep 3',
    code: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    for step in 1..4 {
        std.sys.Stdio.write_out("step $step\\n")?
    }
}`,
  },
  {
    id: 'function',
    title: 'Functions',
    category: 'Basics',
    summary: 'Verified v0.0.30 function returning the last expression automatically.',
    filename: 'function.blood',
    defaultMode: 'run',
    verification: 'verified',
    storedOutput: '42',
    code: `namespace t

pub fn double(n: u64) -> u64 { n * 2 }

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("\${double(21)}\\n")?
}`,
  },
  {
    id: 'struct-demo',
    title: 'Structs',
    category: 'Basics',
    summary: 'Verified v0.0.30 struct declaration and \${field} string interpolation.',
    filename: 'struct.blood',
    defaultMode: 'run',
    verification: 'verified',
    storedOutput: 'Ada: 80',
    code: `namespace t

struct Player {
    name: str
    points: u64
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let p = Player { name: "Ada", points: 80 }
    std.sys.Stdio.write_out("\${p.name}: \${p.points}\\n")?
}`,
  },
  {
    id: 'exhaustive-match',
    title: 'Enum & Match',
    category: 'Basics',
    summary: 'Verified v0.0.30 enum declaration (no dots) and exhaustive match (.Variant).',
    filename: 'door.blood',
    defaultMode: 'run',
    verification: 'verified',
    storedOutput: 'open',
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
  {
    id: 'unit-test',
    title: 'Built-in Test',
    category: 'Testing',
    summary: 'Verified v0.0.30 test block alongside main.',
    filename: 'test_demo.blood',
    defaultMode: 'test',
    verification: 'verified',
    storedOutput: '5',
    code: `namespace t

fn add(a: u64, b: u64) -> u64 { a + b }

test "adds two numbers" {
    assert add(2, 3) == 5
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("\${add(2, 3)}\\n")?
}`,
  },
  {
    id: 'clock-testing',
    title: 'Clock.Fixed Test',
    category: 'Testing',
    summary: 'In-memory fixed clock layer from the official reference (unverified standalone).',
    filename: 'clock_test.blood',
    defaultMode: 'test',
    verification: 'unverified',
    storedOutput: 'pass  fixed clock starts at zero',
    code: `namespace t

test "fixed clock starts at zero" {
    provide { std.sys.Clock.Fixed } {
        assert std.sys.Clock.now() == 0
    }
}`,
  },
  {
    id: 'error-propagation',
    title: 'Typed Failures',
    category: 'Errors',
    summary: 'Custom failure struct with fails { TooBig } and ?? fallback (unverified).',
    filename: 'checked.blood',
    defaultMode: 'run',
    verification: 'unverified',
    storedOutput: '100',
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
  {
    id: 'service-layer',
    title: 'Service & Layer',
    category: 'Effects',
    summary: 'Custom service with default layer swapped via provide (unverified).',
    filename: 'greeter.blood',
    defaultMode: 'run',
    verification: 'unverified',
    storedOutput: 'HELLO Ada',
    code: `namespace t

pub service Greeter default Greeter.Plain {
    fn greet(name: str) -> str;
}

pub layer Greeter.Plain: Greeter {
    fn greet(name: str) -> str { "hi $name" }
}

pub layer Greeter.Loud: Greeter {
    fn greet(name: str) -> str { "HELLO $name" }
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    provide { Greeter.Loud } {
        std.sys.Stdio.write_out("\${Greeter.greet("Ada")}\\n")?
    }
}`,
  },
  {
    id: 'diagnostics-demo',
    title: 'Real Error Demo',
    category: 'Diagnostics',
    summary: 'Shows real v0.0.30 diagnostics: unbound_name: println and service_wiring.',
    filename: 'errors.blood',
    defaultMode: 'check',
    verification: 'verified',
    storedOutput: 'service_wiring: this call needs `std.sys.Stdio`',
    code: `namespace t

pub fn main() fails { std.sys.IoError } {
    std.sys.Stdio.write_out("missing needs\\n")?
}`,
  },
];
