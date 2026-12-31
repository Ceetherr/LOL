import assert from 'node:assert/strict';
import { POST } from '../api/run.js';
import { mapRemoteResponseToGoResult, runGoFilesWithApi, runGoWithApi } from '../src/lib/remoteRunner';

let passed = 0;
function check(name: string, fn: () => void | Promise<void>) {
  return Promise.resolve(fn()).then(() => {
    passed++;
  });
}

async function main() {
  const originalFetch = globalThis.fetch;

  await check('api/run.js rejects non-string or >20000 code with 400', async () => {
    const req1 = new Request('http://localhost/api/run', {
      method: 'POST',
      body: JSON.stringify({ code: 123 }),
    });
    const res1 = await POST(req1);
    assert.equal(res1.status, 400);
    assert.deepEqual(await res1.json(), { Errors: 'invalid code' });

    const req2 = new Request('http://localhost/api/run', {
      method: 'POST',
      body: JSON.stringify({ code: 'a'.repeat(20001) }),
    });
    const res2 = await POST(req2);
    assert.equal(res2.status, 400);
    assert.deepEqual(await res2.json(), { Errors: 'invalid code' });
  });

  await check('api/run.js returns 502 when upstream fails and forwards JSON when upstream succeeds', async () => {
    globalThis.fetch = (async () => new Response('down', { status: 503 })) as typeof fetch;
    const reqFail = new Request('http://localhost/api/run', {
      method: 'POST',
      body: JSON.stringify({ code: 'package main\nfunc main() {}' }),
    });
    const resFail = await POST(reqFail);
    assert.equal(resFail.status, 502);
    assert.deepEqual(await resFail.json(), { Errors: 'playground unavailable' });

    let calledUrl = '';
    let calledBody = '';
    globalThis.fetch = (async (url: string | URL | Request, init?: RequestInit) => {
      calledUrl = String(url);
      calledBody = String(init?.body ?? '');
      return new Response(
        JSON.stringify({ Errors: '', Events: [{ Message: 'hi\n', Kind: 'stdout' }], Status: 0 }),
        { status: 200, headers: { 'Content-Type': 'application/json' } },
      );
    }) as typeof fetch;

    const reqOk = new Request('http://localhost/api/run', {
      method: 'POST',
      body: JSON.stringify({ code: 'package main\nfunc main() { println("hi") }' }),
    });
    const resOk = await POST(reqOk);
    assert.equal(resOk.status, 200);
    assert.equal(calledUrl, 'https://play.golang.org/compile');
    assert.ok(calledBody.includes('version=2'));
    assert.ok(calledBody.includes('withVet=true'));
    assert.deepEqual(await resOk.json(), {
      Errors: '',
      Events: [{ Message: 'hi\n', Kind: 'stdout' }],
      Status: 0,
    });
  });

  await check('runGoWithApi sends POST /api/run with {code} and shows data.Events', async () => {
    let seenUrl = '';
    let seenMethod = '';
    let seenBody = '';
    globalThis.fetch = (async (url: string | URL | Request, init?: RequestInit) => {
      seenUrl = String(url);
      seenMethod = init?.method ?? 'GET';
      seenBody = String(init?.body ?? '');
      return new Response(
        JSON.stringify({
          Errors: '',
          Events: [
            { Message: 'hello ', Kind: 'stdout' },
            { Message: 'go\n', Kind: 'stdout' },
          ],
          Status: 0,
        }),
        { status: 200, headers: { 'Content-Type': 'application/json' } },
      );
    }) as typeof fetch;

    const code = 'package main\nimport "fmt"\nfunc main() { fmt.Print("hello go\\n") }';
    const res = await runGoWithApi(code, { mode: 'run' });
    assert.equal(seenUrl, '/api/run');
    assert.equal(seenMethod, 'POST');
    assert.deepEqual(JSON.parse(seenBody), { code });
    assert.equal(res.ok, true);
    assert.equal(res.stdout, 'hello go\n');
    assert.equal(res.isSimulated, false);
  });

  await check('runGoWithApi shows data.Errors when compile error returned', async () => {
    globalThis.fetch = (async () =>
      new Response(
        JSON.stringify({
          Errors: './prog.go:4:2: undefined: fmt\n',
          Events: null,
        }),
        { status: 200, headers: { 'Content-Type': 'application/json' } },
      )) as typeof fetch;

    const res = await runGoWithApi('package main\nfunc main() { fmt.Println("x") }', { mode: 'run' });
    assert.equal(res.ok, false);
    assert.equal(res.stderr, './prog.go:4:2: undefined: fmt\n');
    assert.equal(res.isSimulated, false);
  });

  await check('runGoWithApi parses remote go test Events accurately', async () => {
    globalThis.fetch = (async () =>
      new Response(
        JSON.stringify({
          Errors: '',
          IsTest: true,
          TestsFailed: 0,
          Status: 0,
          Events: [
            {
              Message: '=== RUN   TestAdd\n--- PASS: TestAdd (0.00s)\nPASS\n',
              Kind: 'stdout',
            },
          ],
        }),
        { status: 200, headers: { 'Content-Type': 'application/json' } },
      )) as typeof fetch;

    const res = await runGoWithApi('package main\nfunc Add(a, b int) int { return a + b }', {
      mode: 'test',
      testCode: 'package main\nimport "testing"\nfunc TestAdd(t *testing.T) {}',
    });
    assert.equal(res.ok, true);
    assert.equal(res.isSimulated, false);
    assert.equal(res.testResults.length, 1);
    assert.equal(res.testResults[0].name, 'TestAdd');
    assert.equal(res.testResults[0].passed, true);
  });

  await check('runGoWithApi & runGoFilesWithApi fall back to simulator with isSimulated=true on 502 / HTML / network error', async () => {
    globalThis.fetch = (async () =>
      new Response(JSON.stringify({ Errors: 'playground unavailable' }), {
        status: 502,
        headers: { 'Content-Type': 'application/json' },
      })) as typeof fetch;

    const res502 = await runGoWithApi('package main\nimport "fmt"\nfunc main() { fmt.Println(2 + 3) }');
    assert.equal(res502.ok, true);
    assert.equal(res502.stdout.trim(), '5');
    assert.equal(res502.isSimulated, true);

    globalThis.fetch = (async () =>
      new Response('<!doctype html><html></html>', {
        status: 200,
        headers: { 'Content-Type': 'text/html' },
      })) as typeof fetch;

    const resHtml = await runGoFilesWithApi(
      [{ name: 'main.go', content: 'package main\nimport "fmt"\nfunc main() { fmt.Println("ok") }' }],
      { mode: 'run' },
    );
    assert.equal(resHtml.ok, true);
    assert.equal(resHtml.stdout.trim(), 'ok');
    assert.equal(resHtml.isSimulated, true);

    globalThis.fetch = (async () => {
      throw new Error('network down');
    }) as typeof fetch;

    const resNet = await runGoWithApi('package main\nfunc Greet() string { return "Hi" }', {
      mode: 'test',
      testCode:
        'package main\nimport "testing"\nfunc TestGreet(t *testing.T) { if Greet() != "Hi" { t.Errorf("bad") } }',
    });
    assert.equal(resNet.ok, true);
    assert.equal(resNet.isSimulated, true);
    assert.equal(resNet.testResults[0].passed, true);
  });

  await check('mapRemoteResponseToGoResult handles failing remote tests', () => {
    const res = mapRemoteResponseToGoResult(
      {
        Errors: '',
        IsTest: true,
        TestsFailed: 1,
        Status: 1,
        Events: [
          {
            Message: '=== RUN   TestSub\n    main_test.go:5: got 5, want 1\n--- FAIL: TestSub (0.00s)\nFAIL\n',
            Kind: 'stdout',
          },
        ],
      },
      { mode: 'test' },
    );
    assert.ok(res);
    assert.equal(res.ok, false);
    assert.equal(res.testResults[0].passed, false);
    assert.deepEqual(res.testResults[0].errors, ['main_test.go:5: got 5, want 1']);
  });

  globalThis.fetch = originalFetch;
  console.log(`REMOTE RUNNER TESTS PASSED: ${passed}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
