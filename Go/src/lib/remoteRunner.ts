import type { GoRunResult, PlaygroundFile, TestResult } from '../types';
import { runGo, runGoFiles } from './goEngine';

export interface RemotePlaygroundEvent {
  Message?: string;
  Kind?: string;
  Delay?: number;
}

export interface RemotePlaygroundResponse {
  Errors?: string;
  Events?: RemotePlaygroundEvent[] | null;
  Status?: number;
  IsTest?: boolean;
  TestsFailed?: number;
  VetErrors?: string;
}

function buildTxtarPayload(files: PlaygroundFile[]): string {
  if (files.length === 0) return '';
  if (files.length === 1) return files[0].content;
  const parts: string[] = [files[0].content.trimEnd()];
  for (let i = 1; i < files.length; i++) {
    parts.push(`-- ${files[i].name} --\n${files[i].content.trimStart()}`);
  }
  return parts.join('\n');
}

function parseGoTestEventsOutput(stdout: string): TestResult[] {
  const results: TestResult[] = [];
  const lines = stdout.split('\n');
  let activeLogs: string[] = [];

  for (const line of lines) {
    if (line.startsWith('=== RUN')) {
      activeLogs = [];
      continue;
    }
    const passMatch = /^--- PASS:\s+(\S+)/.exec(line);
    if (passMatch) {
      results.push({
        name: passMatch[1],
        passed: true,
        logs: activeLogs.filter(Boolean),
        errors: [],
        durationMs: 0,
      });
      activeLogs = [];
      continue;
    }
    const failMatch = /^--- FAIL:\s+(\S+)/.exec(line);
    if (failMatch) {
      results.push({
        name: failMatch[1],
        passed: false,
        logs: [],
        errors: activeLogs.filter(Boolean),
        durationMs: 0,
      });
      activeLogs = [];
      continue;
    }
    if (line !== 'PASS' && line !== 'FAIL' && !/^exit status \d+$/.test(line.trim())) {
      activeLogs.push(line.replace(/^\s{4}/, ''));
    }
  }

  return results;
}

export function mapRemoteResponseToGoResult(
  data: RemotePlaygroundResponse,
  options: { mode: 'run' | 'test'; localAux?: GoRunResult },
): GoRunResult | null {
  const errorsText = typeof data.Errors === 'string' ? data.Errors : '';
  const events = Array.isArray(data.Events) ? data.Events : [];

  let stdout = '';
  let eventStderr = '';
  for (const ev of events) {
    if (!ev || typeof ev.Message !== 'string') continue;
    if (ev.Kind === 'stderr') {
      eventStderr += ev.Message;
    } else {
      stdout += ev.Message;
    }
  }

  const stderrParts = [errorsText, eventStderr].filter((s) => s.length > 0);
  const stderr = stderrParts.join(stderrParts.length > 1 && !errorsText.endsWith('\n') ? '\n' : '');

  if (options.mode === 'test') {
    if (errorsText) {
      return {
        ok: false,
        stdout,
        stderr,
        diagnostics: [],
        trace: [],
        concurrencyEvents: [],
        testResults: [],
        symbols: options.localAux?.symbols ?? [],
        virtualTimeMs: 0,
        isSimulated: false,
      };
    }

    const parsedTests = parseGoTestEventsOutput(stdout);
    const hasGoTestOutput =
      Boolean(data.IsTest) ||
      parsedTests.length > 0 ||
      /(?:^|\n)(?:PASS|FAIL)\s*$/.test(stdout.trim());

    if (!hasGoTestOutput) {
      // Remote endpoint did not execute Go tests (e.g. single-file fallback mismatch); let caller fall back.
      return null;
    }

    const failedCount = typeof data.TestsFailed === 'number' ? data.TestsFailed : 0;
    const tests: TestResult[] =
      parsedTests.length > 0
        ? parsedTests
        : [
            {
              name: 'go test',
              passed: failedCount === 0 && (typeof data.Status !== 'number' || data.Status === 0),
              logs: stdout.trim() ? [stdout.trim()] : [],
              errors: stderr.trim() ? [stderr.trim()] : [],
              durationMs: 0,
            },
          ];

    const ok =
      failedCount === 0 &&
      (typeof data.Status !== 'number' || data.Status === 0) &&
      tests.every((t) => t.passed);

    return {
      ok,
      stdout,
      stderr,
      diagnostics: [],
      trace: options.localAux?.trace ?? [],
      concurrencyEvents: options.localAux?.concurrencyEvents ?? [],
      testResults: tests,
      symbols: options.localAux?.symbols ?? [],
      virtualTimeMs: options.localAux?.virtualTimeMs ?? 0,
      isSimulated: false,
    };
  }

  const ok =
    errorsText.length === 0 &&
    (typeof data.Status !== 'number' || data.Status === 0) &&
    eventStderr.length === 0;

  return {
    ok,
    stdout,
    stderr,
    diagnostics: [],
    trace: ok ? (options.localAux?.trace ?? []) : [],
    concurrencyEvents: ok ? (options.localAux?.concurrencyEvents ?? []) : [],
    testResults: [],
    symbols: options.localAux?.symbols ?? [],
    virtualTimeMs: ok ? (options.localAux?.virtualTimeMs ?? 0) : 0,
    isSimulated: false,
  };
}

async function postCodeToApi(code: string): Promise<RemotePlaygroundResponse> {
  const controller = new AbortController();
  const timeoutId = globalThis.setTimeout(() => controller.abort(), 15000);
  try {
    const res = await fetch('/api/run', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ code }),
      signal: controller.signal,
    });
    if (!res.ok) {
      throw new Error(`/api/run failed with status ${res.status}`);
    }
    const contentType = res.headers.get('content-type') || '';
    if (!contentType.includes('application/json')) {
      throw new Error('/api/run returned non-JSON response');
    }
    const data = (await res.json()) as RemotePlaygroundResponse;
    if (!data || typeof data !== 'object' || (!('Errors' in data) && !('Events' in data))) {
      throw new Error('Invalid /api/run response');
    }
    return data;
  } finally {
    globalThis.clearTimeout(timeoutId);
  }
}

export async function runGoFilesWithApi(
  files: PlaygroundFile[],
  options: { mode: 'run' | 'test' },
): Promise<GoRunResult> {
  const payload = buildTxtarPayload(files);
  const runLocalFallback = (): GoRunResult => {
    const sim = runGoFiles(files, { mode: options.mode });
    return { ...sim, isSimulated: true };
  };

  try {
    const data = await postCodeToApi(payload);
    let localAux: GoRunResult | undefined;
    try {
      localAux = runGoFiles(files, { mode: options.mode });
    } catch {
      localAux = undefined;
    }
    const mapped = mapRemoteResponseToGoResult(data, { mode: options.mode, localAux });
    if (!mapped) {
      return runLocalFallback();
    }
    return mapped;
  } catch {
    return runLocalFallback();
  }
}

export async function runGoWithApi(
  code: string,
  options: { mode?: 'run' | 'test'; testCode?: string } = {},
): Promise<GoRunResult> {
  const mode = options.mode ?? 'run';
  if (mode === 'test' && options.testCode) {
    return runGoFilesWithApi(
      [
        { name: 'main.go', content: code },
        { name: 'main_test.go', content: options.testCode },
      ],
      { mode: 'test' },
    );
  }

  const runLocalFallback = (): GoRunResult => {
    const sim = runGo(code, { mode, testCode: options.testCode });
    return { ...sim, isSimulated: true };
  };

  try {
    const data = await postCodeToApi(code);
    let localAux: GoRunResult | undefined;
    try {
      localAux = runGo(code, { mode, testCode: options.testCode });
    } catch {
      localAux = undefined;
    }
    const mapped = mapRemoteResponseToGoResult(data, { mode, localAux });
    if (!mapped) {
      return runLocalFallback();
    }
    return mapped;
  } catch {
    return runLocalFallback();
  }
}
