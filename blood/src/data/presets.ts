export interface BloodPreset {
  id: string;
  title: string;
  category: 'Basics' | 'Effects' | 'Errors' | 'Testing' | 'Diagnostics';
  summary: string;
  filename: string;
  defaultMode: 'run' | 'test' | 'check';
  code: string;
}

export const BLOOD_PRESETS: BloodPreset[] = [
  {
    id: 'hello-blood',
    title: 'Hello Blood',
    category: 'Basics',
    summary: 'Functions, typed variables, string interpolation, and loops.',
    filename: 'main.blood',
    defaultMode: 'run',
    code: `// Minimal Blood entry point with string interpolation
fn greet(name: str, count: i64) -> str {
    return "Hello, $name ($count builds queued)"
}

fn main() -> i64 {
    let message = greet("Blood", 3)
    println(message)

    for step in 1..4 {
        println("stage $step complete")
    }
    return 0
}`,
  },
  {
    id: 'exhaustive-match',
    title: 'Exhaustive Match',
    category: 'Basics',
    summary: 'Algebraic enums with payloads verified at compile time.',
    filename: 'build.blood',
    defaultMode: 'run',
    code: `// Enums carry data payloads and match arms are checked exhaustively
enum Build {
    .Queued,
    .Passed,
    .Failed(code: i32)
}

fn label(b: Build) -> str {
    match b {
        .Queued => "waiting in queue",
        .Passed => "build succeeded",
        .Failed(code) => "exited with status $code",
    }
}

fn main() -> i64 {
    println(label(.Queued))
    println(label(.Passed))
    println(label(.Failed(code: 127)))
    return 0
}

test "labels every build state" {
    assert label(.Queued) == "waiting in queue"
    assert label(.Passed) == "build succeeded"
    assert label(.Failed(code: 2)) == "exited with status 2"
}`,
  },
  {
    id: 'fs-memfs-test',
    title: 'Fs & MemFs Test',
    category: 'Effects',
    summary: 'Declare filesystem capabilities with needs and swap in MemFs for tests.',
    filename: 'config.blood',
    defaultMode: 'test',
    code: `// Typed capability signature: callers immediately see disk & error paths
fn page_size() -> u64 needs { std.sys.Fs } fails { FsError, ParseError } {
    let text = std.sys.Fs.read_text("page_size.txt") ?? "25"
    std.num.parse_u64(text.trim()) ?? 25
}

// No mocks required: provide swaps the real disk for an in-memory filesystem
test "reads configured page size from file" {
    provide { std.sys.MemFs } {
        std.sys.write_text("page_size.txt", "4096")?
        let size = page_size()
        assert size == 4096
    }
}

test "falls back to default when file is missing" {
    provide { std.sys.MemFs } {
        let size = page_size()
        assert size == 25
    }
}`,
  },
  {
    id: 'service-layer',
    title: 'Service Layer',
    category: 'Effects',
    summary: 'Model domain structs, loopback HTTP calls, and deterministic tests.',
    filename: 'users.blood',
    defaultMode: 'test',
    code: `// Structs and explicit HTTP capability isolation
struct User {
    id: i64,
    name: str,
    role: str
}

fn fetch_profile(url: str) -> str needs { std.http } fails { HttpError } {
    let body = std.http.get(url) ?? "{}"
    return body
}

fn main() -> i64 {
    let ada = User { id: 42, name: "Ada", role: "maintainer" }
    println("Loaded user: \${ada.name} (#\${ada.id})")

    provide { http.Call.Loopback } {
        let resp = fetch_profile("http://local/users/42") ?? "{}"
        println(resp)
    }
    return 0
}

test "fetches profile via loopback without network" {
    provide { http.Call.Loopback } {
        let resp = fetch_profile("http://local/users/42") ?? "{}"
        assert resp.contains("200")
    }
}`,
  },
  {
    id: 'error-propagation',
    title: 'Error Propagation',
    category: 'Errors',
    summary: 'Use fails clauses, ? propagation, and ?? fallbacks cleanly.',
    filename: 'parse.blood',
    defaultMode: 'run',
    code: `// Explicit error contracts with zero hidden exceptions
fn parse_port(raw: str) -> i64 fails { ParseError } {
    let port = std.num.parse_i64(raw.trim()) ?? 8080
    if port < 1 {
        return 8080
    }
    return port
}

fn main() -> i64 {
    let a = parse_port("3000") ?? 8080
    let b = parse_port("  9090  ") ?? 8080
    let c = parse_port("not-a-number") ?? 8080
    println("configured ports: $a, $b, $c")
    return 0
}

test "handles valid and malformed port strings" {
    assert parse_port("3000") == 3000
    assert parse_port("invalid") == 8080
}`,
  },
  {
    id: 'clock-testing',
    title: 'Deterministic Clock',
    category: 'Testing',
    summary: 'Control time in tests using the Fake clock capability.',
    filename: 'clock.blood',
    defaultMode: 'test',
    code: `// Explicit clock dependency prevents flaky time-based tests
fn elapsed_ms(started: i64) -> i64 needs { std.clock } {
    let now = std.clock.now_ms()
    return now - started
}

test "measures elapsed time deterministically" {
    provide { std.clock.Fake } {
        std.clock.Fake.set(1000)
        let started = std.clock.now_ms()
        std.clock.Fake.set(1425)
        let diff = elapsed_ms(started)
        assert diff == 425
    }
}`,
  },
  {
    id: 'diagnostics-demo',
    title: 'Fix Real-Time Errors',
    category: 'Diagnostics',
    summary: 'Intentional capability, match, and test bugs ready for one-click fixes.',
    filename: 'broken.blood',
    defaultMode: 'check',
    code: `// Try clicking Quick Fix on each diagnostic below
enum Job {
    .Pending,
    .Running,
    .Done,
    .Cancelled
}

fn status_text(j: Job) -> str {
    match j {
        .Pending => "queued",
        .Running => "active",
    }
}

fn load_config(path: str) -> str {
    let mut retries = 3
    let raw = std.sys.Fs.read_text(path)
    return raw
}

test "loads config without providing MemFs" {
    let cfg = load_config("app.toml")
    assert cfg.len() >= 0
}`,
  },
];
