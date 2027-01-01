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
    id: 'hello-frame',
    category: 'Basics',
    title: 'Print text (v0.0.30)',
    note: 'println does not exist (unbound_name). Use std.sys.Stdio.write_out.',
    code: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("Hello, world!\\n")?
}`,
  },
  {
    id: 'bindings',
    category: 'Basics',
    title: 'Bindings (let)',
    note: 'Local let bindings are mutable by default. Never write let mut (old_syntax).',
    code: `let score: u64 = 10
score += 5
let name = "Ada"`,
  },
  {
    id: 'interpolation',
    category: 'Basics',
    title: 'String interpolation',
    note: 'Use $ident for locals, ${expr} for fields/math, and $$ for literal $.',
    code: `let msg = "$name scored \${score + 1} ($$10)"`,
  },
  {
    id: 'functions',
    category: 'Basics',
    title: 'Functions',
    note: 'Last expression returns implicitly; needs/fails go after -> T.',
    code: `pub fn double(n: u64) -> u64 { n * 2 }`,
  },
  {
    id: 'loops',
    category: 'Basics',
    title: 'for loop',
    note: 'Half-open a..b or inclusive a..=b. Omit binder type.',
    code: `for step in 1..4 {
    std.sys.Stdio.write_out("step $step\\n")?
}`,
  },
  {
    id: 'structs',
    category: 'Types',
    title: 'struct & methods',
    note: 'Companion fn Type.method enables dot calls. Add mut to edit fields.',
    code: `struct Player {
    name: str
    points: u64 = 0
}

pub fn Player.add(mut p: Player, n: u64) { p.points += n }`,
  },
  {
    id: 'enums',
    category: 'Types',
    title: 'enum & exhaustive match',
    note: 'Declare variants without leading dots; match with .Variant.',
    code: `enum Door {
    Open
    Closed
}

fn label(d: Door) -> str {
    match d {
        .Open => "open",
        .Closed => "closed",
    }
}`,
  },
  {
    id: 'option',
    category: 'Types',
    title: 'Option<T>',
    note: 'Prefix .Some/.None in expressions (bare Some/None fail unbound_name).',
    code: `let q: Option<u64> = .Some(42)
let p: Option<u64> = .None
let v = p ?? 0`,
  },
  {
    id: 'vec-map',
    category: 'Types',
    title: 'Vec<T> & Map<K, V>',
    note: 'Use [] for empty Vec; Map.new() and .lookup(k) for safe Option reads.',
    code: `let xs: Vec<u64> = []
xs.push(10)
let scores: Map<str, u64> = Map.new()
scores.insert("ada", 80)`,
  },
  {
    id: 'strings',
    category: 'Types',
    title: 'Strings (str)',
    note: 'No + on strings and no .to_lower(). Use .push() and std.text.ascii_lower_str.',
    code: `let s = "  Blood  ".trim()
s.push("!")`,
  },
  {
    id: 'effects',
    category: 'Effects',
    title: 'service & layer',
    note: 'Declare external access in needs; supply layers bare in provide.',
    code: `pub service Greeter default Greeter.Plain {
    fn greet(name: str) -> str;
}
pub layer Greeter.Plain: Greeter {
    fn greet(name: str) -> str { "hi $name" }
}`,
  },
  {
    id: 'failures',
    category: 'Errors',
    title: 'fails, fail, ?, ??, catch',
    note: 'Avoid silent catch { _ => 0 } (SilentCatch). Forward rest with _ => ?.',
    code: `struct TooBig { n: u64 }
fn checked(n: u64) -> u64 fails { TooBig } {
    if n > 100 { fail TooBig { n } } else { n }
}
let val = checked(200) ?? 100`,
  },
  {
    id: 'testing',
    category: 'Testing',
    title: 'test & Clock.Fixed / MemFs',
    note: 'Use std.sys.Clock.Fixed (not std.clock.Fake) and std.sys.MemFs.',
    code: `test "fixed clock starts at zero" {
    provide { std.sys.Clock.Fixed } {
        assert std.sys.Clock.now() == 0
    }
}`,
  },
];
