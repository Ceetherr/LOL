import { ALL_LESSONS, CHAPTERS } from '../src/data/curriculum';
import { CHAPTER_META } from '../src/data/curriculumMeta';
import { DEBUG_CHALLENGES } from '../src/data/debugLab';
import { CURATED_EXAMPLES } from '../src/data/examples';
import { MINI_PROJECTS } from '../src/data/projects';
import { QUICK_START_STEPS } from '../src/data/quickStart';
import { runGo } from '../src/lib/goEngine';

interface Failure {
  group: string;
  id: string;
  detail: string;
}

const failures: Failure[] = [];
let passed = 0;

function pass() {
  passed++;
}

function fail(group: string, id: string, detail: string) {
  failures.push({ group, id, detail });
}

function errorText(res: ReturnType<typeof runGo>): string {
  const diags = res.diagnostics
    .filter((d) => d.severity === 'error')
    .map((d) => `line ${d.line}: ${d.messageEn}`)
    .join(' | ');
  return [diags, res.stderr.trim()].filter(Boolean).join(' || ');
}

function compileErrorText(res: ReturnType<typeof runGo>): string {
  return res.diagnostics
    .filter((d) => d.severity === 'error')
    .map((d) => `line ${d.line}: ${d.messageEn}`)
    .join(' | ');
}

// 1. All lesson examples must compile & run cleanly (and match stored expectedOutput if present)
for (const lesson of ALL_LESSONS) {
  for (const ex of lesson.examples) {
    const res = runGo(ex.code, { mode: 'run' });
    if (!res.ok) {
      fail('example', `${lesson.id}/${ex.id}`, `expected ok, got: ${errorText(res)}`);
    } else if (ex.expectedOutput !== undefined && res.stdout.trim() !== ex.expectedOutput.trim()) {
      fail(
        'example-output',
        `${lesson.id}/${ex.id}`,
        `expected ${JSON.stringify(ex.expectedOutput.trim())}, got ${JSON.stringify(res.stdout.trim())}`
      );
    } else {
      pass();
    }
  }
}

// 2. All lesson breakIt fixedCode must compile & run cleanly
for (const lesson of ALL_LESSONS) {
  const res = runGo(lesson.breakIt.fixedCode, { mode: 'run' });
  if (!res.ok) {
    fail('breakIt-fixed', lesson.id, `expected ok, got: ${errorText(res)}`);
  } else {
    pass();
  }
}

// 3. All lesson breakIt brokenCode: either fail (compile/runtime error), or for intentional logic-bug exercises, produce different output from fixedCode
const LOGIC_BUG_BREAK_ITS = new Set([
  'ch02-05', 'ch02-06', 'ch05-03', 'ch06-04',
  'ch08-01', 'ch08-04', 'ch08-07', 'ch09-02', 'ch10-01',
]);

for (const lesson of ALL_LESSONS) {
  const res = runGo(lesson.breakIt.brokenCode, { mode: 'run' });
  if (LOGIC_BUG_BREAK_ITS.has(lesson.id)) {
    const fixed = runGo(lesson.breakIt.fixedCode, { mode: 'run' });
    if (!res.ok) {
      fail('breakIt-logic', lesson.id, `expected logic-bug snippet to run (with wrong output), got error: ${errorText(res)}`);
    } else if (res.stdout.trim() === fixed.stdout.trim()) {
      fail('breakIt-logic', lesson.id, `broken and fixed produced identical stdout: ${JSON.stringify(res.stdout.trim())}`);
    } else {
      pass();
    }
  } else if (res.ok) {
    fail('breakIt-broken', lesson.id, `expected failure, but succeeded with stdout: ${JSON.stringify(res.stdout.trim())}`);
  } else {
    pass();
  }
}

// 4. All lesson tasks: solutionCode + testCode (or expectedStdout) must pass
for (const lesson of ALL_LESSONS) {
  if (lesson.task.expectedStdout !== undefined) {
    const res = runGo(lesson.task.solutionCode, { mode: 'run' });
    const want = lesson.task.expectedStdout.trim();
    const got = res.stdout.trim();
    if (!res.ok || got !== want) {
      fail('task-stdout', lesson.id, `expected ${JSON.stringify(want)}, got ok=${res.ok} stdout=${JSON.stringify(got)} err=${errorText(res)}`);
    } else {
      pass();
    }
  } else {
    const res = runGo(lesson.task.solutionCode, { mode: 'test', testCode: lesson.task.testCode });
    if (!res.ok) {
      fail('task-solution', lesson.id, `expected test PASS, got: ${errorText(res)} | stdout: ${res.stdout.trim().replace(/\n/g, ' ⏎ ')}`);
    } else {
      pass();
    }
  }
}

// 5. All debug challenges: solutionCode + testCode must pass; brokenCode must fail
for (const dc of DEBUG_CHALLENGES) {
  const sol = runGo(dc.solutionCode, { mode: 'test', testCode: dc.testCode });
  if (!sol.ok) {
    fail('debug-solution', dc.id, `expected PASS, got: ${errorText(sol)} | stdout: ${sol.stdout.trim().replace(/\n/g, ' ⏎ ')}`);
  } else {
    pass();
  }
  const brk = runGo(dc.brokenCode, { mode: 'test', testCode: dc.testCode });
  if (brk.ok) {
    fail('debug-broken', dc.id, `expected FAIL, but passed!`);
  } else {
    pass();
  }
}

// 6. All mini projects: solutionCode + testCode must pass
for (const proj of MINI_PROJECTS) {
  const sol = runGo(proj.solutionCode, { mode: 'test', testCode: proj.testCode });
  if (!sol.ok) {
    fail('project-solution', proj.id, `expected PASS, got: ${errorText(sol)} | stdout: ${sol.stdout.trim().replace(/\n/g, ' ⏎ ')}`);
  } else {
    pass();
  }
}

// 7. All curated examples (includes spotlight presets)
for (const ex of CURATED_EXAMPLES) {
  const res = runGo(ex.code, { mode: 'run' });
  if (!res.ok) {
    fail('curated', ex.id, `expected ok, got: ${errorText(res)}`);
  } else {
    pass();
  }
}

// 8. Quick start steps
for (const qs of QUICK_START_STEPS) {
  const sol = runGo(qs.solutionCode, { mode: 'test', testCode: qs.testCode });
  if (!sol.ok) {
    fail('quickstart-solution', qs.id, `expected PASS, got: ${errorText(sol)} | stdout: ${sol.stdout.trim().replace(/\n/g, ' ⏎ ')}`);
  } else {
    pass();
  }
}

// 9. Required compile-error checks (must fail at compile time with matching error)
const REQUIRED_COMPILE_ERRORS: { id: string; lessonId?: string; code?: string; mustMatch: RegExp; desc: string }[] = [
  { id: 'ch01-01', lessonId: 'ch01-01', mustMatch: /undefined:\s*fmt/i, desc: 'undefined: fmt' },
  { id: 'ch02-02', lessonId: 'ch02-02', mustMatch: /assignment mismatch:.*3 variables but 2 values/i, desc: 'assignment mismatch: 3 variables but 2 values' },
  { id: 'ch03-01', lessonId: 'ch03-01', mustMatch: /cannot use.*"Go".*as int/i, desc: 'cannot use "Go" as int' },
  { id: 'strconv-single-val', lessonId: 'ch08-02', mustMatch: /multiple-value.*strconv\.Atoi.*single-value context/i, desc: 'multiple-value strconv.Atoi in single-value context' },
  {
    id: 'operator-or-200',
    code: `package main\nimport "fmt"\nfunc main() {\n\tcode := 201\n\tif code == 201 || 200 {\n\t\tfmt.Println("ok")\n\t}\n}\n`,
    mustMatch: /operator \|\| not defined on 200|mismatched types|non-bool/i,
    desc: 'operator || not defined on 200',
  },
  {
    id: 'for-unexpected-name',
    code: `package main\nimport "fmt"\nfunc main() {\n\tx := 1 i := 2\n\tfmt.Println(x, i)\n}\n`,
    mustMatch: /syntax error: unexpected.*i/i,
    desc: 'syntax error: unexpected name i',
  },
  { id: 'append-slice-int', lessonId: 'ch04-03', mustMatch: /cannot use more.*\[\]int.*as int.*append/i, desc: 'cannot use more ([]int) as int in append' },
  { id: 'map-delete-method', lessonId: 'ch07-06', mustMatch: /m\.delete undefined|no field or method delete/i, desc: 'm.delete undefined' },
  {
    id: 'undefined-n',
    code: `package main\nimport "fmt"\nfunc main() {\n\tfmt.Println(n)\n}\n`,
    mustMatch: /undefined:\s*n\b/i,
    desc: 'undefined: n',
  },
  {
    id: 'missing-param-type',
    code: `package main\nimport "fmt"\nfunc add(a int, b) int { return a + b }\nfunc main() { fmt.Println(add(1, 2)) }\n`,
    mustMatch: /syntax error: missing parameter type/i,
    desc: 'syntax error: missing parameter type',
  },
  { id: 'fn-assign-mismatch', lessonId: 'ch07-03', mustMatch: /assignment mismatch:.*1 variable but pair returns 2 values/i, desc: 'assignment mismatch: 1 variable but pair returns 2 values' },
  {
    id: 'variadic-not-final',
    code: `package main\nfunc bad(nums ...int, label string) {}\nfunc main() {}\n`,
    mustMatch: /can only use \.\.\. with final parameter/i,
    desc: 'can only use ... with final parameter',
  },
  {
    id: 'defer-must-call',
    code: `package main\nfunc f() {}\nfunc main() { defer f }\n`,
    mustMatch: /expression in defer must be function call/i,
    desc: 'expression in defer must be function call',
  },
  { id: 'struct-unknown-field', lessonId: 'ch07-05', mustMatch: /unknown field Title in struct literal of type Person/i, desc: 'unknown field Title in struct literal of type Person' },
  { id: 'interface-missing-method', lessonId: 'ch08-06', mustMatch: /does not implement Speaker.*missing method Speak/i, desc: 'Dog does not implement Speaker (missing method Speak)' },
  { id: 'undefined-exported', lessonId: 'ch09-04', mustMatch: /undefined:\s*APIVersion/i, desc: 'undefined: APIVersion' },
];

for (const check of REQUIRED_COMPILE_ERRORS) {
  const src = check.code ?? ALL_LESSONS.find((l) => l.id === check.lessonId)?.breakIt.brokenCode;
  if (!src) {
    fail('req-compile', check.id, 'lesson/code not found');
    continue;
  }
  const res = runGo(src, { mode: 'check' });
  const msg = compileErrorText(res);
  if (res.ok || !check.mustMatch.test(msg)) {
    fail('req-compile', check.id, `expected /${check.desc}/, got ok=${res.ok} msg=${JSON.stringify(msg)}`);
  } else {
    pass();
  }
}

// Also test "x" + 1 must be a type error
{
  const src = `package main\n\nimport "fmt"\n\nfunc main() {\n\tfmt.Println("x" + 1)\n}\n`;
  const res = runGo(src, { mode: 'check' });
  const msg = compileErrorText(res);
  if (res.ok || !/mismatched types|cannot convert|invalid operation/i.test(msg)) {
    fail('req-compile', 'string-plus-int', `expected type error for "x" + 1, got ok=${res.ok} msg=${JSON.stringify(msg)}`);
  } else {
    pass();
  }
}

// Also test int(9.99) constant truncation must be a compile error
{
  const src = `package main\n\nimport "fmt"\n\nfunc main() {\n\tfmt.Println(int(9.99))\n}\n`;
  const res = runGo(src, { mode: 'check' });
  const msg = compileErrorText(res);
  if (res.ok || !/truncated to integer|cannot convert/i.test(msg)) {
    fail('req-compile', 'const-float-to-int', `expected compile error for int(9.99), got ok=${res.ok} msg=${JSON.stringify(msg)}`);
  } else {
    pass();
  }
}

// Also test string == nil must be a type error
{
  const src = `package main\n\nimport "fmt"\n\nfunc main() {\n\tvar title string\n\tif title == nil {\n\t\tfmt.Println("empty")\n\t}\n}\n`;
  const res = runGo(src, { mode: 'check' });
  const msg = compileErrorText(res);
  if (res.ok || !/invalid operation:.*==.*nil|mismatched types.*string.*nil/i.test(msg)) {
    fail('req-compile', 'string-eq-nil', `expected type error for title == nil, got ok=${res.ok} msg=${JSON.stringify(msg)}`);
  } else {
    pass();
  }
}

// 10. Required exact-output checks (Go 1.27.5)
const REQUIRED_OUTPUTS: { source: 'lesson' | 'curated' | 'inline'; id: string; code?: string; expected: string }[] = [
  {
    source: 'inline',
    id: 'import-alias-strings',
    code: `package main\n\nimport (\n\t"fmt"\n\ts "strings"\n)\n\nfunc main() {\n\tfmt.Println(s.ToUpper("golang"))\n}\n`,
    expected: 'GOLANG',
  },
  {
    source: 'inline',
    id: 'struct-printf-verbs',
    code: `package main\n\nimport "fmt"\n\ntype User struct {\n\tName string\n\tRole string\n}\n\nfunc main() {\n\tu := User{Name: "Mina", Role: "Admin"}\n\tfmt.Printf("%%v  -> %v\\n", u)\n\tfmt.Printf("%%+v -> %+v\\n", u)\n\tfmt.Printf("%%T  -> %T\\n", u)\n}\n`,
    expected: '%v  -> {Mina Admin}\n%+v -> {Name:Mina Role:Admin}\n%T  -> main.User',
  },
  {
    source: 'inline',
    id: 'primitive-uint16-type',
    code: `package main\n\nimport "fmt"\n\nfunc main() {\n\tvar ok bool = true\n\tvar count int = -42\n\tvar port uint16 = 8080\n\tvar ratio float64 = 0.75\n\tvar label string = "api"\n\tfmt.Printf("%T=%v | %T=%v | %T=%v | %T=%v | %T=%v\\n", ok, ok, count, count, port, port, ratio, ratio, label, label)\n}\n`,
    expected: 'bool=true | int=-42 | uint16=8080 | float64=0.75 | string=api',
  },
  { source: 'lesson', id: 'ch03-04-ex2', expected: 'float32: 1.1234568\nfloat64: 1.123456789' },
  {
    source: 'inline',
    id: 'array-sparse-indices',
    code: `package main\n\nimport "fmt"\n\nfunc main() {\n\tvar zeros [3]int\n\tnums := [3]int{10, 20, 30}\n\tlangs := [...]string{"go", "rust"}\n\tsparse := [5]int{1: 99, 4: 55}\n\tfmt.Println(zeros, nums, langs, sparse)\n}\n`,
    expected: '[0 0 0] [10 20 30] [go rust] [0 99 0 0 55]',
  },
  { source: 'lesson', id: 'ch08-04-ex2', expected: '77.0F' },
  { source: 'lesson', id: 'ch08-06-ex3', expected: 'Stringer: [v1]\nPlain: 123' },
  { source: 'lesson', id: 'ch08-07-ex1', expected: 'Loopback: 127.0.0.1' },
  { source: 'lesson', id: 'ch08-07-ex2', expected: 'pending running done' },
  { source: 'lesson', id: 'ch08-07-ex3', expected: 'Total = $19.95' },
  { source: 'lesson', id: 'ch09-01-ex2', expected: 'err: http 404: not found' },
  { source: 'lesson', id: 'ch09-01-ex3', expected: 'read config: permission denied | matches sentinel? true' },
  { source: 'lesson', id: 'ch10-04-ex3', expected: 'nothing ready yet\ntimed out!' },
  { source: 'curated', id: 'spot-error', expected: 'pi approx = 3.1429' },
];

for (const check of REQUIRED_OUTPUTS) {
  let code: string | undefined;
  if (check.source === 'inline') {
    code = check.code;
  } else if (check.source === 'lesson') {
    for (const l of ALL_LESSONS) {
      const ex = l.examples.find((e) => e.id === check.id);
      if (ex) {
        code = ex.code;
        break;
      }
    }
  } else {
    code = CURATED_EXAMPLES.find((e) => e.id === check.id)?.code;
  }
  if (!code) {
    fail('req-output', check.id, 'example not found');
    continue;
  }
  const res = runGo(code, { mode: 'run' });
  const got = res.stdout.trim();
  if (!res.ok || got !== check.expected) {
    fail(
      'req-output',
      check.id,
      `expected ${JSON.stringify(check.expected)}, got ok=${res.ok} stdout=${JSON.stringify(got)} err=${JSON.stringify(errorText(res))}`
    );
  } else {
    pass();
  }
}

// 11. Verify curriculumMeta stays in sync with full chapters (including isAdvanced)
if (CHAPTER_META.length !== CHAPTERS.length) {
  fail('meta-sync', 'chapters-count', `expected ${CHAPTERS.length}, got ${CHAPTER_META.length}`);
} else {
  for (let i = 0; i < CHAPTERS.length; i++) {
    const ch = CHAPTERS[i];
    const m = CHAPTER_META[i];
    if (ch.id !== m.id || ch.number !== m.number || !!ch.isAdvanced !== !!m.isAdvanced || ch.lessons.length !== m.lessons.length) {
      fail('meta-sync', ch.id, `chapter mismatch: ${m.id} (${m.lessons.length} vs ${ch.lessons.length}, adv ${m.isAdvanced} vs ${ch.isAdvanced})`);
      continue;
    }
    let chOk = true;
    for (let j = 0; j < ch.lessons.length; j++) {
      const l = ch.lessons[j];
      const lm = m.lessons[j];
      if (l.id !== lm.id || l.number !== lm.number || l.title.fa !== lm.title.fa || l.title.en !== lm.title.en) {
        fail('meta-sync', l.id, `lesson metadata out of sync with chapter`);
        chOk = false;
      }
    }
    if (chOk) pass();
  }
}

// 12. Verify Phase 3 curriculum structure & Persian style rules
for (const lesson of ALL_LESSONS) {
  if (!lesson.syntaxTemplate || lesson.syntaxTemplate.notes.length === 0) {
    fail('lesson-shape', lesson.id, 'missing syntaxTemplate');
  } else {
    pass();
  }
  const faStrings = [
    lesson.title.fa,
    lesson.summary.fa,
    ...lesson.paragraphs.map((p) => p.fa),
    ...(lesson.syntaxTemplate?.notes.map((n) => n.explain.fa) ?? []),
    ...lesson.gotchas.flatMap((g) => [g.title.fa, g.detail.fa]),
    ...lesson.walkthrough.map((w) => w.explain.fa),
    ...lesson.quiz.flatMap((q) => [q.prompt.fa, q.explanation.fa, ...q.options.map((o) => o.fa)]),
    lesson.breakIt.prompt.fa,
    lesson.breakIt.hint.fa,
    lesson.task.prompt.fa,
    lesson.task.hint.fa,
  ].join('\n');
  if (/تایپ|تمیز|\$2\^/.test(faStrings)) {
    fail('persian-style', lesson.id, 'found forbidden wording (تایپ / تمیز / $2^)');
  } else {
    pass();
  }
}

console.log(`PASSED: ${passed} | FAILED: ${failures.length}`);
for (const f of failures) {
  console.log(`[${f.group}] ${f.id}: ${f.detail}`);
}
process.exit(failures.length > 0 ? 1 : 0);
