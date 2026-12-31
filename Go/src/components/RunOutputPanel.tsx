import { ArrowLeft, ArrowRight, Play, RotateCcw, SkipBack, SkipForward } from 'lucide-react';
import { useState } from 'react';
import type { GoRunResult, Lang, TraceFrame } from '../types';

interface StepTracerProps {
  trace: TraceFrame[];
  lang: Lang;
  onActiveLineChange?: (line: number | undefined) => void;
}

export function StepTracer({ trace, lang, onActiveLineChange }: StepTracerProps) {
  const [stepIdx, setStepIdx] = useState(0);

  if (trace.length === 0) {
    return (
      <p className="text-xs text-[#686868]">
        {lang === 'fa'
          ? 'برای مشاهده گام‌های اجرا و متغیرها، ابتدا کد را اجرا کنید.'
          : 'Run the program first to inspect execution frames and local variables.'}
      </p>
    );
  }

  const clampedIdx = Math.min(stepIdx, trace.length - 1);
  const frame = trace[clampedIdx];

  const moveTo = (next: number) => {
    const clamped = Math.max(0, Math.min(next, trace.length - 1));
    setStepIdx(clamped);
    onActiveLineChange?.(trace[clamped]?.line);
  };

  return (
    <div className="space-y-3">
      {/* Controls */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#1c1c1c] pb-2">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => moveTo(0)}
            disabled={clampedIdx === 0}
            className="ink-btn !px-2 !py-1 text-xs"
            aria-label={lang === 'fa' ? 'شروع' : 'Reset trace'}
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => moveTo(clampedIdx - 1)}
            disabled={clampedIdx === 0}
            className="ink-btn !px-2 !py-1 text-xs"
            aria-label={lang === 'fa' ? 'گام قبل' : 'Previous step'}
          >
            {lang === 'fa' ? <ArrowRight className="h-3.5 w-3.5" /> : <SkipBack className="h-3.5 w-3.5" />}
          </button>
          <button
            type="button"
            onClick={() => moveTo(clampedIdx + 1)}
            disabled={clampedIdx >= trace.length - 1}
            className="ink-btn !px-2.5 !py-1 text-xs !border-[#5ea4b8]/40 !text-[#5ea4b8]"
            aria-label={lang === 'fa' ? 'گام بعد' : 'Next step'}
          >
            {lang === 'fa' ? <ArrowLeft className="h-3.5 w-3.5" /> : <SkipForward className="h-3.5 w-3.5" />}
            <span>{lang === 'fa' ? 'گام بعد' : 'Step'}</span>
          </button>
          <button
            type="button"
            onClick={() => moveTo(trace.length - 1)}
            disabled={clampedIdx >= trace.length - 1}
            className="ink-btn !px-2 !py-1 text-xs"
            aria-label={lang === 'fa' ? 'انتها' : 'End'}
          >
            <Play className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-code text-[11px] text-[#8a8a8a]" dir="ltr">
          <span>
            step <strong className="text-white">{clampedIdx + 1}</strong>/{trace.length}
          </span>
          <span className="text-[#5ea4b8]">
            L{frame.line} · {frame.funcName}()
          </span>
          <span>{frame.goroutineId}</span>
          <span>{frame.timeMs}ms</span>
        </div>
      </div>

      {/* Locals Table */}
      <div className="grid gap-3 md:grid-cols-2">
        <div className="min-w-0 rounded-[2px] border border-[#1d1d1d] bg-[#0c0c0c] p-2.5">
          <div
            className={`mb-1.5 text-[10.5px] text-[#686868] ${
              lang === 'en' ? 'font-code uppercase tracking-wider' : ''
            }`}
          >
            {lang === 'fa' ? 'متغیرهای محلی (Locals)' : 'Local Variables'}
          </div>
          {frame.locals.length === 0 ? (
            <p className="font-code text-xs text-[#555]">—</p>
          ) : (
            <div className="overflow-x-auto" dir="ltr">
              <table className="w-full text-left font-code text-xs">
                <thead>
                  <tr className="border-b border-[#1c1c1c] text-[#686868]">
                    <th className="py-1 pr-3 font-normal">name</th>
                    <th className="py-1 pr-3 font-normal">type</th>
                    <th className="py-1 font-normal">value</th>
                  </tr>
                </thead>
                <tbody>
                  {frame.locals.map((v) => (
                    <tr key={v.name} className="border-b border-[#141414] last:border-0">
                      <td className="py-1 pr-3 text-white">{v.name}</td>
                      <td className="py-1 pr-3 text-[#a8a195]">{v.type}</td>
                      <td className="py-1 text-[#d1bc8c] break-all">{v.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Output so far */}
        <div className="min-w-0 rounded-[2px] border border-[#1d1d1d] bg-[#0c0c0c] p-2.5">
          <div
            className={`mb-1.5 text-[10.5px] text-[#686868] ${
              lang === 'en' ? 'font-code uppercase tracking-wider' : ''
            }`}
          >
            {lang === 'fa' ? 'خروجی تا این گام' : 'Stdout So Far'}
          </div>
          <pre
            dir="ltr"
            className="max-h-36 overflow-auto font-code text-xs text-[#d4d4d4] whitespace-pre-wrap break-words"
          >
            {frame.outputSoFar || '—'}
          </pre>
        </div>
      </div>

      {/* Goroutines + Channels if present */}
      {(frame.goroutineStates.length > 1 || frame.channels.length > 0) && (
        <div className="grid gap-3 md:grid-cols-2">
          <div className="min-w-0 rounded-[2px] border border-[#1d1d1d] bg-[#0c0c0c] p-2.5">
            <div className="mb-1.5 font-code text-[10.5px] uppercase tracking-wider text-[#686868]">
              Goroutines
            </div>
            <div className="space-y-1 font-code text-xs" dir="ltr">
              {frame.goroutineStates.map((g) => (
                <div key={g.id} className="flex items-center justify-between gap-2">
                  <span className="text-white truncate">{g.id} ({g.label})</span>
                  <span className={`shrink-0 ${g.status === 'running' ? 'text-[#5ea4b8]' : 'text-[#8a8a8a]'}`}>
                    {g.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
          <div className="min-w-0 rounded-[2px] border border-[#1d1d1d] bg-[#0c0c0c] p-2.5">
            <div className="mb-1.5 font-code text-[10.5px] uppercase tracking-wider text-[#686868]">
              Channels
            </div>
            <div className="space-y-1 font-code text-xs" dir="ltr">
              {frame.channels.map((ch) => (
                <div key={ch.name} className="flex items-center justify-between gap-2">
                  <span className="text-[#a8a195] shrink-0">{ch.name} (cap={ch.cap})</span>
                  <span className="text-[#d1bc8c] break-all text-right">
                    [{ch.buffered.join(', ')}] {ch.closed ? 'closed' : ''}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

interface RunResultSummaryProps {
  result: GoRunResult | null;
  lang: Lang;
}

export function RunResultSummary({ result, lang }: RunResultSummaryProps) {
  if (!result) return null;

  return (
    <div className="w-full max-w-full min-w-0 overflow-hidden space-y-3 rounded-[3px] border border-[#262626] bg-[#0c0c0c] p-3">
      {result.isSimulated && (
        <div className="flex items-center justify-between border-b border-[#181818] pb-2 text-[11px] text-[#d1bc8c]">
          <span className={lang === 'en' ? 'font-code' : 'font-semibold'}>
            {lang === 'fa' ? 'اجرای آزمایشی' : 'Simulated run'}
          </span>
        </div>
      )}
      {result.testResults.length > 0 && (
        <div className="space-y-1.5">
          {result.testResults.map((tr) => (
            <div
              key={tr.name}
              className="flex flex-col gap-1 border-b border-[#181818] pb-2 last:border-0 last:pb-0"
              dir="ltr"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 font-code text-xs">
                <span className={`min-w-0 break-all ${tr.passed ? 'text-[#5ea4b8] font-semibold' : 'text-[#dc1f3a] font-semibold'}`}>
                  {tr.passed ? '--- PASS:' : '--- FAIL:'} {tr.name}
                </span>
                <span className="text-[#686868] tabular-nums shrink-0">{tr.durationMs}ms</span>
              </div>
              {tr.errors.map((err, idx) => (
                <pre key={idx} className="font-code text-[11.5px] text-[#dc1f3a] whitespace-pre-wrap break-words">
                  {err}
                </pre>
              ))}
              {tr.logs.map((lg, idx) => (
                <pre key={idx} className="font-code text-[11.5px] text-[#a8a195] whitespace-pre-wrap break-words">
                  {lg}
                </pre>
              ))}
            </div>
          ))}
        </div>
      )}

      {result.stdout && (
        <div>
          <div
            className={`mb-1 text-[10px] text-[#686868] ${
              lang === 'en' ? 'font-code uppercase tracking-wider' : ''
            }`}
          >
            {lang === 'fa' ? 'خروجی استاندارد (stdout)' : 'stdout'}
          </div>
          <pre
            dir="ltr"
            className="max-h-48 overflow-auto font-code text-xs text-white whitespace-pre-wrap break-words"
          >
            {result.stdout}
          </pre>
        </div>
      )}

      {result.stderr && (
        <div>
          <div
            className={`mb-1 text-[10px] text-[#dc1f3a] ${
              lang === 'en' ? 'font-code uppercase tracking-wider' : ''
            }`}
          >
            {lang === 'fa' ? 'خطا (stderr)' : 'stderr'}
          </div>
          <pre
            dir="ltr"
            className="max-h-48 overflow-auto font-code text-xs text-[#dc1f3a] whitespace-pre-wrap break-words"
          >
            {result.stderr}
          </pre>
        </div>
      )}

      {!result.stdout && !result.stderr && result.testResults.length === 0 && (
        <div className={`text-xs text-[#686868] ${lang === 'en' ? 'font-code' : ''}`}>
          {result.ok
            ? (lang === 'fa' ? '(اجرا بدون خروجی با موفقیت پایان یافت)' : '(exited cleanly with empty stdout)')
            : (lang === 'fa' ? '(اجرا با خطا متوقف شد)' : '(execution failed)')}
        </div>
      )}
    </div>
  );
}
