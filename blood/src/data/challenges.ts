export interface DebuggingChallenge {
  id: string;
  number: string;
  difficulty: 'Starter' | 'Intermediate' | 'Advanced';
  title: string;
  errorFocus: string;
  brief: string;
  checklist: string[];
  starterCode: string;
  solutionCode: string;
  hint: string;
  mode: 'test' | 'run' | 'check';
  verify: (opts: {
    ok: boolean;
    errorCount: number;
    testsPassed: number;
    testsTotal: number;
    stdout: string[];
    code: string;
  }) => { passed: boolean; feedback: string };
}

export const DEBUGGING_CHALLENGES: DebuggingChallenge[] = [
  {
    id: 'dbg-fs-cap',
    number: '01',
    difficulty: 'Starter',
    title: 'Restore missing Fs capability & error path',
    errorFocus: 'E0101 · E0312',
    brief:
      'A refactor removed the capability declaration and fallback from read_port(). Restore both so the compiler is happy and both tests pass.',
    checklist: [
      'Declare needs { std.sys.Fs } on read_port',
      'Handle FsError and ParseError safely with ?? fallback',
      'Pass both MemFs tests with zero errors',
    ],
    mode: 'test',
    starterCode: `fn read_port() -> i64 {
    let raw = std.sys.Fs.read_text("port.txt")
    return std.num.parse_i64(raw.trim())
}

test "reads saved port" {
    provide { std.sys.MemFs } {
        std.sys.write_text("port.txt", "9090")?
        assert read_port() == 9090
    }
}

test "defaults when port file is absent" {
    provide { std.sys.MemFs } {
        assert read_port() == 8080
    }
}`,
    solutionCode: `fn read_port() -> i64 needs { std.sys.Fs } fails { FsError, ParseError } {
    let raw = std.sys.Fs.read_text("port.txt") ?? "8080"
    return std.num.parse_i64(raw.trim()) ?? 8080
}

test "reads saved port" {
    provide { std.sys.MemFs } {
        std.sys.write_text("port.txt", "9090")?
        assert read_port() == 9090
    }
}

test "defaults when port file is absent" {
    provide { std.sys.MemFs } {
        assert read_port() == 8080
    }
}`,
    hint: 'Add `needs { std.sys.Fs } fails { FsError, ParseError }` to read_port(), append `?? "8080"` on read_text, and `?? 8080` on parse_i64.',
    verify: ({ ok, errorCount, testsPassed, testsTotal }) => {
      if (errorCount > 0) return { passed: false, feedback: `${errorCount} compiler error(s) remaining.` };
      if (!ok || testsPassed < testsTotal || testsTotal < 2) {
        return { passed: false, feedback: `Tests passing: ${testsPassed}/${testsTotal}. Ensure missing file returns 8080.` };
      }
      return { passed: true, feedback: 'Cleared E0101 and E0312 — both MemFs tests passed.' };
    },
  },
  {
    id: 'dbg-enum-refactor',
    number: '02',
    difficulty: 'Starter',
    title: 'Complete an exhaustive enum refactor',
    errorFocus: 'E0204 · W0104',
    brief:
      'Two new states (.Retrying and .Aborted) were added to DeployState. Update describe() to handle every variant explicitly and remove the unused mut keyword.',
    checklist: [
      'Handle .Retrying => "retrying" in match',
      'Handle .Aborted => "aborted" in match',
      'Remove unused mut from attempts',
    ],
    mode: 'test',
    starterCode: `enum DeployState {
    .Queued,
    .Live,
    .Retrying,
    .Aborted
}

fn describe(state: DeployState) -> str {
    let mut attempts = 1
    match state {
        .Queued => "queued",
        .Live => "live",
    }
}

test "describes every deploy state" {
    assert describe(.Queued) == "queued"
    assert describe(.Live) == "live"
    assert describe(.Retrying) == "retrying"
    assert describe(.Aborted) == "aborted"
}`,
    solutionCode: `enum DeployState {
    .Queued,
    .Live,
    .Retrying,
    .Aborted
}

fn describe(state: DeployState) -> str {
    let attempts = 1
    match state {
        .Queued => "queued",
        .Live => "live",
        .Retrying => "retrying",
        .Aborted => "aborted",
    }
}

test "describes every deploy state" {
    assert describe(.Queued) == "queued"
    assert describe(.Live) == "live"
    assert describe(.Retrying) == "retrying"
    assert describe(.Aborted) == "aborted"
}`,
    hint: 'Add `.Retrying => "retrying",` and `.Aborted => "aborted",` inside match, and change `let mut attempts` to `let attempts`.',
    verify: ({ ok, errorCount, testsPassed, testsTotal, code }) => {
      if (errorCount > 0) return { passed: false, feedback: `${errorCount} exhaustiveness error(s) remaining.` };
      if (/let\s+mut\s+attempts/.test(code)) {
        return { passed: false, feedback: 'Remove the unused `mut` keyword from `attempts` (W0104).' };
      }
      if (!ok || testsPassed < testsTotal) {
        return { passed: false, feedback: 'One or more deploy state assertions failed.' };
      }
      return { passed: true, feedback: 'Clean exhaustive match with zero warnings and all assertions passing.' };
    },
  },
  {
    id: 'dbg-flaky-clock',
    number: '03',
    difficulty: 'Intermediate',
    title: 'Fix unprovided clock service in test',
    errorFocus: 'E0408',
    brief:
      'duration_since() declares its clock dependency properly, but the unit test forgets to provide std.clock.Fake. Wrap the test body and assert the exact elapsed time.',
    checklist: [
      'Resolve E0408 by providing std.clock.Fake',
      'Set clock to 500 then 1250 and confirm diff == 750',
      'Pass the test deterministically',
    ],
    mode: 'test',
    starterCode: `fn duration_since(start: i64) -> i64 needs { std.clock } {
    return std.clock.now_ms() - start
}

test "computes deterministic duration" {
    std.clock.Fake.set(500)
    let t0 = std.clock.now_ms()
    std.clock.Fake.set(1250)
    assert duration_since(t0) == 750
}`,
    solutionCode: `fn duration_since(start: i64) -> i64 needs { std.clock } {
    return std.clock.now_ms() - start
}

test "computes deterministic duration" {
    provide { std.clock.Fake } {
        std.clock.Fake.set(500)
        let t0 = std.clock.now_ms()
        std.clock.Fake.set(1250)
        assert duration_since(t0) == 750
    }
}`,
    hint: 'Wrap the four lines inside the test with `provide { std.clock.Fake } { ... }`.',
    verify: ({ ok, errorCount, testsPassed, testsTotal, code }) => {
      if (errorCount > 0) return { passed: false, feedback: 'Wrap the test body in `provide { std.clock.Fake } { ... }` to fix E0408.' };
      if (!code.includes('std.clock.Fake')) return { passed: false, feedback: 'Use std.clock.Fake inside provide.' };
      return ok && testsPassed === testsTotal
        ? { passed: true, feedback: 'Clock isolated cleanly — test passed deterministically.' }
        : { passed: false, feedback: 'Test assertions failed.' };
    },
  },
  {
    id: 'dbg-http-service',
    number: '04',
    difficulty: 'Advanced',
    title: 'Repair broken HTTP service & loopback test',
    errorFocus: 'E0101 · E0312 · E0408',
    brief:
      'fetch_status() touches the network without declaring std.http, ignores HttpError, and its test forgets http.Call.Loopback. Fix all three errors cleanly.',
    checklist: [
      'Declare needs { std.http } fails { HttpError } on fetch_status',
      'Add ?? "{}" fallback on std.http.get',
      'Provide http.Call.Loopback inside the test block',
    ],
    mode: 'test',
    starterCode: `fn fetch_status(url: str) -> str {
    let body = std.http.get(url)
    return body
}

test "checks local health endpoint" {
    let resp = fetch_status("http://local/health") ?? "{}"
    assert resp.contains("200")
}`,
    solutionCode: `fn fetch_status(url: str) -> str needs { std.http } fails { HttpError } {
    let body = std.http.get(url) ?? "{}"
    return body
}

test "checks local health endpoint" {
    provide { http.Call.Loopback } {
        let resp = fetch_status("http://local/health") ?? "{}"
        assert resp.contains("200")
    }
}`,
    hint: 'Add `needs { std.http } fails { HttpError }` to fetch_status, append `?? "{}"` on std.http.get, and wrap the test body in `provide { http.Call.Loopback } { ... }`.',
    verify: ({ ok, errorCount, testsPassed, testsTotal, code }) => {
      if (errorCount > 0) return { passed: false, feedback: `${errorCount} error(s) remaining — check needs, ??, and provide.` };
      if (!code.includes('http.Call.Loopback')) {
        return { passed: false, feedback: 'Provide http.Call.Loopback in the test.' };
      }
      return ok && testsPassed === testsTotal
        ? { passed: true, feedback: 'All capability, error, and provider contracts repaired.' }
        : { passed: false, feedback: 'Test did not pass.' };
    },
  },
  {
    id: 'dbg-memenv-config',
    number: '05',
    difficulty: 'Intermediate',
    title: 'Isolate environment config with MemEnv',
    errorFocus: 'E0101 · E0312 · E0408',
    brief:
      'read_region() reads an environment variable without declaring std.env or handling EnvError, and its tests omit std.env.MemEnv. Repair all three contracts.',
    checklist: [
      'Declare needs { std.env } fails { EnvError } on read_region',
      'Fallback with ?? "us-east-1" on std.env.get',
      'Wrap both tests in provide { std.env.MemEnv }',
    ],
    mode: 'test',
    starterCode: `fn read_region() -> str {
    let val = std.env.get("APP_REGION")
    return val
}

test "reads configured region" {
    std.env.set("APP_REGION", "eu-west-1")
    assert read_region() == "eu-west-1"
}

test "falls back when region is unset" {
    assert read_region() == "us-east-1"
}`,
    solutionCode: `fn read_region() -> str needs { std.env } fails { EnvError } {
    let val = std.env.get("APP_REGION") ?? "us-east-1"
    return val
}

test "reads configured region" {
    provide { std.env.MemEnv } {
        std.env.set("APP_REGION", "eu-west-1")
        assert read_region() == "eu-west-1"
    }
}

test "falls back when region is unset" {
    provide { std.env.MemEnv } {
        assert read_region() == "us-east-1"
    }
}`,
    hint: 'Add `needs { std.env } fails { EnvError }` to read_region(), append `?? "us-east-1"` to std.env.get, and wrap both test bodies in `provide { std.env.MemEnv } { ... }`.',
    verify: ({ ok, errorCount, testsPassed, testsTotal, code }) => {
      if (errorCount > 0) return { passed: false, feedback: `${errorCount} error(s) remaining — check needs { std.env }, ??, and MemEnv.` };
      if (!code.includes('std.env.MemEnv')) return { passed: false, feedback: 'Provide std.env.MemEnv in your tests.' };
      return ok && testsPassed >= 2 && testsPassed === testsTotal
        ? { passed: true, feedback: 'Environment access declared and isolated with MemEnv.' }
        : { passed: false, feedback: `Tests passing: ${testsPassed}/${testsTotal}. Check the default region value.` };
    },
  },
  {
    id: 'dbg-multi-cap',
    number: '06',
    difficulty: 'Intermediate',
    title: 'Combine Fs and clock capabilities cleanly',
    errorFocus: 'E0101 · E0408',
    brief:
      'write_audit() logs a timestamped line to disk, yet only declares std.sys.Fs while calling std.clock.now_ms(). The test also lacks std.clock.Fake.',
    checklist: [
      'Declare both std.sys.Fs and std.clock in needs { ... }',
      'Provide both std.sys.MemFs and std.clock.Fake in the test',
      'Verify the written audit entry matches "[1700] deploy"',
    ],
    mode: 'test',
    starterCode: `fn write_audit(path: str, action: str) -> bool needs { std.sys.Fs } fails { FsError } {
    let ts = std.clock.now_ms()
    std.sys.Fs.write_text(path, "[$ts] $action")?
    return true
}

test "writes timestamped audit record" {
    provide { std.sys.MemFs } {
        std.clock.Fake.set(1700)
        assert write_audit("audit.log", "deploy") == true
        let saved = std.sys.Fs.read_text("audit.log") ?? ""
        assert saved == "[1700] deploy"
    }
}`,
    solutionCode: `fn write_audit(path: str, action: str) -> bool needs { std.sys.Fs, std.clock } fails { FsError } {
    let ts = std.clock.now_ms()
    std.sys.Fs.write_text(path, "[$ts] $action")?
    return true
}

test "writes timestamped audit record" {
    provide { std.sys.MemFs, std.clock.Fake } {
        std.clock.Fake.set(1700)
        assert write_audit("audit.log", "deploy") == true
        let saved = std.sys.Fs.read_text("audit.log") ?? ""
        assert saved == "[1700] deploy"
    }
}`,
    hint: 'Update the signature to `needs { std.sys.Fs, std.clock }` and the test to `provide { std.sys.MemFs, std.clock.Fake } { ... }`.',
    verify: ({ ok, errorCount, testsPassed, testsTotal, code }) => {
      if (errorCount > 0) return { passed: false, feedback: `${errorCount} error(s) remaining — declare and provide both Fs and clock.` };
      if (!code.includes('std.clock.Fake') || !code.includes('std.sys.MemFs')) {
        return { passed: false, feedback: 'Provide both std.sys.MemFs and std.clock.Fake in the test.' };
      }
      return ok && testsPassed === testsTotal
        ? { passed: true, feedback: 'Multi-capability contract repaired and verified deterministically.' }
        : { passed: false, feedback: 'Audit log assertion failed.' };
    },
  },
  {
    id: 'dbg-seeded-rand',
    number: '07',
    difficulty: 'Intermediate',
    title: 'Make random dice rolls deterministic',
    errorFocus: 'E0101 · E0408',
    brief:
      'roll_die() uses std.rand.int without declaring its capability, and the test calls it without seeding std.rand.Seeded. Fix both so every run produces the exact same roll.',
    checklist: [
      'Declare needs { std.rand } on roll_die',
      'Wrap the test body in provide { std.rand.Seeded }',
      'Confirm two rolls seeded with 42 always match',
    ],
    mode: 'test',
    starterCode: `fn roll_die() -> i64 {
    return std.rand.int(1, 7)
}

test "seeded rolls are repeatable" {
    std.rand.Seeded.seed(42)
    let first = roll_die()
    std.rand.Seeded.seed(42)
    let second = roll_die()
    assert first == second
    assert first >= 1
    assert first <= 6
}`,
    solutionCode: `fn roll_die() -> i64 needs { std.rand } {
    return std.rand.int(1, 7)
}

test "seeded rolls are repeatable" {
    provide { std.rand.Seeded } {
        std.rand.Seeded.seed(42)
        let first = roll_die()
        std.rand.Seeded.seed(42)
        let second = roll_die()
        assert first == second
        assert first >= 1
        assert first <= 6
    }
}`,
    hint: 'Add `needs { std.rand }` on roll_die() and wrap the test statements in `provide { std.rand.Seeded } { ... }`.',
    verify: ({ ok, errorCount, testsPassed, testsTotal, code }) => {
      if (errorCount > 0) return { passed: false, feedback: `${errorCount} error(s) remaining — check needs { std.rand } and provide { std.rand.Seeded }.` };
      if (!code.includes('std.rand.Seeded')) return { passed: false, feedback: 'Provide std.rand.Seeded inside the test.' };
      return ok && testsPassed === testsTotal
        ? { passed: true, feedback: 'Randomness is now explicit and 100% repeatable.' }
        : { passed: false, feedback: 'Seeded roll assertions failed.' };
    },
  },
  {
    id: 'dbg-payload-enum',
    number: '08',
    difficulty: 'Advanced',
    title: 'Fix payload enum match & ParseError',
    errorFocus: 'E0204 · E0312',
    brief:
      'parse_port_status() forgets to handle ParseError from parse_i64, and format_status() skips the .Invalid(raw) variant in its match block.',
    checklist: [
      'Handle ParseError with ?? -1 inside parse_port_status',
      'Declare fails { ParseError } or guard invalid numbers safely',
      'Add .Invalid(raw) => "bad: $raw" to format_status match',
    ],
    mode: 'test',
    starterCode: `enum PortStatus {
    .Valid(port: i64),
    .Invalid(raw: str)
}

fn parse_port_status(raw: str) -> PortStatus {
    let n = std.num.parse_i64(raw.trim())
    if n < 1 {
        return .Invalid(raw: raw)
    }
    return .Valid(port: n)
}

fn format_status(s: PortStatus) -> str {
    match s {
        .Valid(port) => "port: $port",
    }
}

test "parses and formats valid and invalid ports" {
    assert format_status(parse_port_status("8080")) == "port: 8080"
    assert format_status(parse_port_status("nope")) == "bad: nope"
}`,
    solutionCode: `enum PortStatus {
    .Valid(port: i64),
    .Invalid(raw: str)
}

fn parse_port_status(raw: str) -> PortStatus fails { ParseError } {
    let n = std.num.parse_i64(raw.trim()) ?? -1
    if n < 1 {
        return .Invalid(raw: raw)
    }
    return .Valid(port: n)
}

fn format_status(s: PortStatus) -> str {
    match s {
        .Valid(port) => "port: $port",
        .Invalid(raw) => "bad: $raw",
    }
}

test "parses and formats valid and invalid ports" {
    assert format_status(parse_port_status("8080")) == "port: 8080"
    assert format_status(parse_port_status("nope")) == "bad: nope"
}`,
    hint: 'Add `fails { ParseError }` and `?? -1` on `std.num.parse_i64(...)`, then add `.Invalid(raw) => "bad: $raw",` in format_status.',
    verify: ({ ok, errorCount, testsPassed, testsTotal, code }) => {
      if (errorCount > 0) return { passed: false, feedback: `${errorCount} error(s) remaining — check ParseError fallback and .Invalid match arm.` };
      if (!code.includes('.Invalid(raw)')) return { passed: false, feedback: 'Handle `.Invalid(raw)` explicitly in format_status.' };
      return ok && testsPassed === testsTotal
        ? { passed: true, feedback: 'Payload enum is exhaustive and ParseError is handled cleanly.' }
        : { passed: false, feedback: 'Check that invalid input formats as "bad: nope".' };
    },
  },
];
