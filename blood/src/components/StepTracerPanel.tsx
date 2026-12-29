import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play, RotateCcw } from 'lucide-react';
import type { TraceFrame } from '../lib/bloodEngine';
import { useI18n } from '../lib/i18n';
import { Stamp } from './InkPrimitives';

interface StepTracerPanelProps {
  trace: TraceFrame[];
  stdout: string[];
  onJumpToLine: (line: number) => void;
  onActiveLineChange?: (line: number | null) => void;
  onRunProgram: () => void;
}

export function StepTracerPanel({
  trace,
  stdout,
  onJumpToLine,
  onActiveLineChange,
  onRunProgram,
}: StepTracerPanelProps) {
  const { lang } = useI18n();
  const [idx, setIdx] = useState(0);
  const [playing, setPlaying] = useState(false);

  // Reset cursor when a fresh execution trace arrives
  useEffect(() => {
    setIdx(0);
    setPlaying(false);
  }, [trace]);

  useEffect(() => {
    if (!playing || trace.length === 0) return;
    const timer = window.setInterval(() => {
      setIdx((prev) => {
        if (prev + 1 >= trace.length) {
          setPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 650);
    return () => window.clearInterval(timer);
  }, [playing, trace.length]);

  const frame = trace[idx];

  useEffect(() => {
    onActiveLineChange?.(frame ? frame.line : null);
    if (frame && playing) {
      onJumpToLine(frame.line);
    }
  }, [frame?.step, frame?.line, playing]);

  useEffect(() => {
    return () => {
      onActiveLineChange?.(null);
    };
  }, []);

  if (trace.length === 0) {
    return (
      <div className="space-y-4">
        <p className="text-[#8a8a8a] leading-relaxed">
          {lang === 'fa'
            ? 'برای دیدن اجرای خط‌به‌خط متغیرها، عمق فراخوانی و مجوزهای فعال، برنامه را اجرا یا تست کنید.'
            : 'run or test your program to step through variables, call depth, and active capability scopes line by line.'}
        </p>
        <button
          type="button"
          onClick={onRunProgram}
          className="ink-crimson-btn px-3.5 py-2 text-[12px] cursor-pointer"
        >
          {lang === 'fa' ? 'اجرای برنامه و شروع ردیابی' : 'run & capture trace'}
        </button>
      </div>
    );
  }

  const varEntries = Object.entries(frame.vars);
  const visibleStdout = stdout.slice(0, frame.stdoutCount);

  const stepTo = (next: number) => {
    const clamped = Math.max(0, Math.min(trace.length - 1, next));
    setIdx(clamped);
    setPlaying(false);
    if (trace[clamped]) onJumpToLine(trace[clamped].line);
  };

  return (
    <div className="space-y-5 animate-panel-in">
      {/* Transport controls */}
      <div className="space-y-3 bg-[#141414] rounded-[2px] p-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => stepTo(0)}
              disabled={idx === 0}
              title={lang === 'fa' ? 'شروع' : 'Reset'}
              className="p-1.5 rounded-[2px] bg-[#0a0a0a] text-[#8a8a8a] hover:text-white disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => stepTo(idx - 1)}
              disabled={idx === 0}
              title={lang === 'fa' ? 'گام قبل' : 'Previous step'}
              className="p-1.5 rounded-[2px] bg-[#0a0a0a] text-[#8a8a8a] hover:text-white disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => {
                if (idx >= trace.length - 1) setIdx(0);
                setPlaying((p) => !p);
              }}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-[2px] bg-[#dc1f3a] hover:bg-[#f23652] text-[#0a0a0a] font-semibold text-[11px] uppercase tracking-[0.05em] cursor-pointer"
            >
              {playing ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
              {playing ? (lang === 'fa' ? 'توقف' : 'pause') : lang === 'fa' ? 'پخش' : 'play'}
            </button>
            <button
              type="button"
              onClick={() => stepTo(idx + 1)}
              disabled={idx >= trace.length - 1}
              title={lang === 'fa' ? 'گام بعد' : 'Next step'}
              className="p-1.5 rounded-[2px] bg-[#0a0a0a] text-[#8a8a8a] hover:text-white disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed"
            >
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div dir="ltr" className="flex items-center gap-2 text-[11px] tabular-nums blood-ltr">
            <span className="text-[#686868]">{lang === 'fa' ? 'step' : 'step'}</span>
            <Stamp seed={2} tone="white" className="text-[11px]">
              {`${idx + 1} / ${trace.length}`}
            </Stamp>
          </div>
        </div>

        <input
          type="range"
          min={0}
          max={trace.length - 1}
          value={idx}
          onChange={(e) => stepTo(Number(e.target.value))}
          aria-label="Execution trace step"
          className="w-full accent-[#dc1f3a] cursor-pointer"
        />
      </div>

      {/* Active line & scope */}
      <div dir="ltr" className="space-y-2 blood-ltr">
        <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
          <span className="text-[#8a8a8a]">
            scope: <span className="text-white">{frame.scope}</span>
            <span className="text-[#686868] ms-2">depth {frame.depth}</span>
          </span>
          <button
            type="button"
            onClick={() => onJumpToLine(frame.line)}
            className="text-[#dc1f3a] hover:text-[#f23652] tabular-nums cursor-pointer"
          >
            line {frame.line} ↗
          </button>
        </div>

        <pre className="bg-[#141414] rounded-[2px] px-3 py-2.5 text-[12.5px] text-white overflow-x-auto border-l-2 border-[#dc1f3a]">
          {frame.code}
        </pre>

        {frame.provided.length > 0 && (
          <div className="flex flex-wrap items-center gap-1.5 pt-1">
            <span className="text-[11px] text-[#686868] uppercase tracking-[0.05em]">
              provide:
            </span>
            {frame.provided.map((cap) => (
              <Stamp key={cap} seed={4} tone="crimson" className="text-[10px]">
                {cap}
              </Stamp>
            ))}
          </div>
        )}
      </div>

      {/* Variables snapshot table (gridless) */}
      <div className="space-y-2">
        <h3 className="text-[11px] uppercase tracking-[0.05em] text-[#686868]">
          {lang === 'fa' ? 'متغیرهای این لحظه' : 'variables at step'} ({varEntries.length})
        </h3>
        {varEntries.length === 0 ? (
          <p className="text-[12px] text-[#686868]">
            {lang === 'fa' ? 'هنوز متغیر محلی تعریف نشده.' : 'no local variables in scope yet.'}
          </p>
        ) : (
          <div dir="ltr" className="overflow-x-auto blood-ltr">
            <table className="w-full text-start border-collapse text-[12px]">
              <thead>
                <tr className="text-[10.5px] uppercase tracking-[0.05em] text-[#686868]">
                  <th className="py-1.5 pr-4 font-medium text-start">name</th>
                  <th className="py-1.5 font-medium text-start">value</th>
                </tr>
              </thead>
              <tbody>
                {varEntries.map(([name, val]) => (
                  <tr key={name} className="align-top">
                    <td className="py-1.5 pr-4 text-white whitespace-nowrap">{name}</td>
                    <td className="py-1.5 text-[#d1bc8c] break-all">{val}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Stdout up to this step */}
      <div className="space-y-1.5">
        <h3 className="text-[11px] uppercase tracking-[0.05em] text-[#686868]">
          {lang === 'fa' ? 'خروجی تا این گام' : 'stdout so far'} ({visibleStdout.length})
        </h3>
        {visibleStdout.length === 0 ? (
          <p className="text-[12px] text-[#686868]">
            {lang === 'fa' ? 'هنوز چیزی چاپ نشده.' : 'nothing printed yet at this step.'}
          </p>
        ) : (
          <pre
            dir="ltr"
            className="bg-[#141414] rounded-[2px] px-3 py-2 text-[12px] text-[#d1bc8c] whitespace-pre-wrap blood-ltr"
          >
            {visibleStdout.join('\n')}
          </pre>
        )}
      </div>
    </div>
  );
}
