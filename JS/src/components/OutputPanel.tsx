import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play, RotateCcw } from 'lucide-react';
import type { ExecutionResult, Lang, RightPaneTab, TraceFrame } from '../types';
import { Stamp } from './InkMarks';
import { BidiText } from '../utils/bidi';
import { t } from '../data/translations';
import { escapeScriptContent, escapeStyleContent } from '../runner/jsRunner';

interface OutputPanelProps {
  result: ExecutionResult | null;
  lang: Lang;
  activeTab?: RightPaneTab;
  onTabChange?: (tab: RightPaneTab) => void;
  showTabs?: boolean;
  html?: string;
  css?: string;
  js?: string;
  onActiveLineChange?: (line: number | undefined) => void;
  symbols?: Array<{ name: string; kind: string; line: number }>;
  onJumpToLine?: (line: number) => void;
}

export function buildDomPreviewDoc(html: string, css: string, js: string): string {
  const safeHtml =
    html || '<p style="color:#8a8a8a;font-family:monospace;padding:16px">No HTML markup.</p>';
  const safeCss = escapeStyleContent(css || '');
  const safeJs = escapeScriptContent(js || '');
  return `<!doctype html>
<html>
<head>
<meta charset="utf-8" />
<style>${safeCss}</style>
</head>
<body>
${safeHtml}
<script>
try {
${safeJs}
} catch (err) {
  const p = document.createElement('pre');
  p.style.cssText = 'color:#dc1f3a;background:#141414;padding:12px;border:1px solid #262626;font-family:monospace;margin:12px;';
  p.textContent = err.name + ': ' + err.message;
  document.body.appendChild(p);
}
</script>
</body>
</html>`;
}

export function OutputPanel({
  result,
  lang,
  activeTab = 'output',
  onTabChange,
  showTabs = false,
  html = '',
  css = '',
  js = '',
  onActiveLineChange,
  symbols = [],
}: OutputPanelProps) {
  const copy = t(lang).learn;
  const isFa = lang === 'fa';

  const trace: TraceFrame[] = result?.trace ?? [];
  const [traceIdx, setTraceIdx] = useState(0);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    setTraceIdx(0);
    setPlaying(false);
    if (activeTab === 'trace' && trace.length > 0) {
      onActiveLineChange?.(trace[0].line);
    } else if (activeTab !== 'trace') {
      onActiveLineChange?.(undefined);
    }
  }, [result]);

  useEffect(() => {
    if (activeTab === 'trace' && trace[traceIdx]) {
      onActiveLineChange?.(trace[traceIdx].line);
    } else if (activeTab !== 'trace') {
      onActiveLineChange?.(undefined);
    }
  }, [activeTab, traceIdx, trace, onActiveLineChange]);

  useEffect(() => {
    if (!playing || trace.length === 0) return;
    if (traceIdx >= trace.length - 1) {
      setPlaying(false);
      return;
    }
    const id = window.setTimeout(() => {
      setTraceIdx((prev) => Math.min(trace.length - 1, prev + 1));
    }, 650);
    return () => window.clearTimeout(id);
  }, [playing, traceIdx, trace.length]);

  const currentFrame = trace[traceIdx];

  const renderConsole = () => {
    if (!result) {
      return (
        <p className="text-[12.5px] text-[#686868] py-4 px-3.5">{copy.noOutput}</p>
      );
    }

    return (
      <div className="p-3.5 space-y-3" dir="ltr">
        {/* Status strip */}
        {(result.testsTotal > 0 || result.error) && (
          <div className="flex flex-wrap items-center gap-3 pb-2.5 border-b border-[#262626]">
            {result.testsTotal > 0 && (
              <Stamp
                seed={result.testsPassed ? 2 : 4}
                variant={result.testsPassed ? 'accent' : 'error'}
              >
                {result.testsPassed ? copy.passStamp : copy.failStamp}{' '}
                {result.testsSucceeded}/{result.testsTotal}
              </Stamp>
            )}
            <span className="font-mono-code text-[11px] text-[#686868] tabular-nums">
              {result.durationMs}ms
            </span>
          </div>
        )}

        {/* Logs */}
        {result.logs.length > 0 && (
          <div className="space-y-1.5 font-mono-code text-[12.5px]">
            {result.logs.map((entry) => {
              if (entry.level === 'table' && entry.tableData && entry.tableData.length > 0) {
                const cols = Array.from(
                  new Set(entry.tableData.flatMap((row) => Object.keys(row)))
                );
                return (
                  <div key={entry.id} className="overflow-x-auto border border-[#262626] my-2">
                    <table className="w-full text-left border-collapse text-[11.5px]">
                      <thead>
                        <tr className="bg-[#0f0f0f] border-b border-[#262626]">
                          {cols.map((col) => (
                            <th key={col} className="py-1.5 px-2.5 text-[#d1bc8c] font-medium">
                              {col}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {entry.tableData.map((row, ri) => (
                          <tr key={ri} className="border-b border-[#1d1d1d] last:border-b-0">
                            {cols.map((col) => (
                              <td key={col} className="py-1.5 px-2.5 text-[#e8dec5] tabular-nums">
                                {String(row[col] ?? '')}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                );
              }

              const colorClass =
                entry.level === 'error'
                  ? 'text-[#dc1f3a]'
                  : entry.level === 'warn'
                    ? 'text-[#d1bc8c]'
                    : 'text-[#e8dec5]';

              return (
                <div
                  key={entry.id}
                  className={`whitespace-pre-wrap break-words py-0.5 border-b border-[#191919] last:border-b-0 ${colorClass}`}
                >
                  <span className="text-[#686868] select-none mr-2">
                    {entry.level === 'warn' ? '!' : entry.level === 'error' ? '×' : '>'}
                  </span>
                  {entry.args.join(' ')}
                </div>
              );
            })}
          </div>
        )}

        {/* Assertions */}
        {result.assertions.length > 0 && (
          <div className="pt-2 border-t border-[#262626] space-y-1.5 font-mono-code text-[12px]">
            {result.assertions.map((a, idx) => (
              <div
                key={idx}
                className={`flex items-start gap-2 ${
                  a.passed ? 'text-[#d1bc8c]' : 'text-[#dc1f3a]'
                }`}
              >
                <span className="shrink-0 font-bold">{a.passed ? 'PASS' : 'FAIL'}</span>
                <span className="text-[#e8dec5]">{a.message}</span>
              </div>
            ))}
          </div>
        )}

        {/* Inline Error */}
        {result.error && (
          <div
            dir={isFa ? 'rtl' : 'ltr'}
            className="mt-2 border border-[#dc1f3a]/60 bg-[#1a0b0e] p-3 space-y-1.5"
          >
            <div className="flex flex-wrap items-center gap-2" dir="ltr">
              <Stamp seed={5} variant="error">
                {result.error.name}
              </Stamp>
              {result.error.line && (
                <span className="font-mono-code text-[11px] text-[#e8dec5] tabular-nums">
                  {copy.lineLabel} {result.error.line}
                  {result.error.column ? `:${result.error.column}` : ''}
                </span>
              )}
            </div>
            <p className="text-[12.5px] text-white leading-relaxed">
              <BidiText text={result.error.message[lang]} />
            </p>
            <p className="text-[11.5px] text-[#a8a195] leading-relaxed">
              <BidiText text={result.error.tip[lang]} />
            </p>
            <pre
              dir="ltr"
              className="font-mono-code text-[11px] text-[#dc1f3a] bg-[#0a0a0a] p-2 overflow-x-auto m-0"
            >
              {result.error.rawMessage}
            </pre>
          </div>
        )}

        {result.logs.length === 0 &&
          result.assertions.length === 0 &&
          !result.error && (
            <p className="text-[12px] text-[#686868] font-mono-code">
              {`// executed in ${result.durationMs}ms (no console output)`}
            </p>
          )}
      </div>
    );
  };

  const renderErrorsOnly = () => {
    if (!result?.error && (!result || result.assertions.every((a) => a.passed))) {
      return <p className="text-[12.5px] text-[#686868] p-3.5">{copy.noErrors}</p>;
    }
    return (
      <div className="p-3.5 space-y-3">
        {result.error && (
          <div className="border border-[#dc1f3a]/60 bg-[#1a0b0e] p-3 space-y-2">
            <div className="flex flex-wrap items-center gap-2" dir="ltr">
              <Stamp seed={3} variant="error">
                {result.error.name}
              </Stamp>
              {result.error.line && (
                <span className="font-mono-code text-[11px] text-[#e8dec5] tabular-nums">
                  {copy.lineLabel} {result.error.line}
                </span>
              )}
            </div>
            <p className="text-[12.5px] text-white">
              <BidiText text={result.error.message[lang]} />
            </p>
            <p className="text-[12px] text-[#a8a195]">
              <BidiText text={result.error.tip[lang]} />
            </p>
            <pre dir="ltr" className="font-mono-code text-[11px] text-[#dc1f3a] bg-[#0a0a0a] p-2 overflow-x-auto m-0">
              {result.error.rawMessage}
            </pre>
          </div>
        )}
        {result.assertions
          .filter((a) => !a.passed)
          .map((a, idx) => (
            <div key={idx} dir="ltr" className="font-mono-code text-[12px] text-[#dc1f3a] border border-[#262626] p-2.5">
              FAIL: {a.message}
            </div>
          ))}
      </div>
    );
  };

  const renderTrace = () => {
    if (trace.length === 0) {
      return <p className="text-[12.5px] text-[#686868] p-3.5">{copy.noTrace}</p>;
    }

    return (
      <div className="p-3.5 space-y-3">
        {/* Controls */}
        <div className="flex flex-wrap items-center gap-2 pb-2.5 border-b border-[#262626]">
          <button
            type="button"
            onClick={() => {
              setPlaying(false);
              setTraceIdx(0);
            }}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 text-[11.5px] border border-[#262626] bg-[#141414] hover:border-[#d1bc8c] text-[#e8dec5] cursor-pointer whitespace-nowrap"
          >
            <RotateCcw size={13} />
            {copy.stepReset}
          </button>
          <button
            type="button"
            onClick={() => {
              setPlaying(false);
              setTraceIdx((i) => Math.max(0, i - 1));
            }}
            disabled={traceIdx === 0}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 text-[11.5px] border border-[#262626] bg-[#141414] hover:border-[#d1bc8c] text-[#e8dec5] disabled:opacity-40 cursor-pointer whitespace-nowrap"
          >
            <ChevronLeft size={13} />
            {copy.stepPrev}
          </button>
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            className="inline-flex items-center gap-1 px-3 py-1.5 text-[11.5px] bg-[#d1bc8c] text-[#0a0a0a] font-bold hover:bg-[#e0ce9f] cursor-pointer whitespace-nowrap"
          >
            {playing ? <Pause size={13} /> : <Play size={13} />}
            {playing ? copy.stepPause : copy.stepPlay}
          </button>
          <button
            type="button"
            onClick={() => {
              setPlaying(false);
              setTraceIdx((i) => Math.min(trace.length - 1, i + 1));
            }}
            disabled={traceIdx >= trace.length - 1}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 text-[11.5px] border border-[#262626] bg-[#141414] hover:border-[#d1bc8c] text-[#e8dec5] disabled:opacity-40 cursor-pointer whitespace-nowrap"
          >
            {copy.stepNext}
            <ChevronRight size={13} />
          </button>

          <span className="ms-auto font-mono-code text-[11px] text-[#8a8a8a] tabular-nums">
            {copy.stepLabel} {traceIdx + 1}/{trace.length} · {copy.lineLabel}{' '}
            {currentFrame?.line ?? '-'}
          </span>
        </div>

        {/* Variable snapshot */}
        {currentFrame && (
          <div dir="ltr" className="border border-[#262626]">
            <div className="px-2.5 py-1.5 bg-[#0f0f0f] border-b border-[#262626] text-[11px] text-[#8a8a8a] uppercase tracking-wider font-mono-code">
              {copy.varsLabel} (Line {currentFrame.line})
            </div>
            {Object.keys(currentFrame.vars).length === 0 ? (
              <p className="p-2.5 text-[12px] text-[#686868] font-mono-code">
                (no locals yet)
              </p>
            ) : (
              <table className="w-full text-left border-collapse font-mono-code text-[12px]">
                <tbody>
                  {Object.entries(currentFrame.vars).map(([k, v]) => (
                    <tr key={k} className="border-b border-[#1c1c1c] last:border-b-0">
                      <td className="py-1.5 px-2.5 text-[#d1bc8c] w-1/3">{k}</td>
                      <td className="py-1.5 px-2.5 text-[#e8dec5] break-all">{v}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        )}
      </div>
    );
  };

  const renderDomPreview = () => (
    <div className="p-2 bg-[#0a0a0a] h-full min-h-[240px]">
      <iframe
        title="DOM Preview"
        sandbox="allow-scripts"
        srcDoc={buildDomPreviewDoc(html, css, js)}
        className="w-full h-[280px] border border-[#262626] bg-[#0a0a0a]"
      />
    </div>
  );

  const renderSymbols = () => (
    <div className="p-3.5 space-y-1" dir="ltr">
      {symbols.length === 0 ? (
        <p className="text-[12.5px] text-[#686868]">{t(lang).playground.noSymbols}</p>
      ) : (
        symbols.map((sym, idx) => (
          <div
            key={`${sym.name}-${sym.line}-${idx}`}
            className="flex items-center justify-between py-1.5 px-2 hover:bg-[#1b1b1b] font-mono-code text-[12px] border-b border-[#1b1b1b] last:border-b-0"
          >
            <span className="text-white">{sym.name}</span>
            <span className="flex items-center gap-3 text-[11px] tabular-nums">
              <span className="text-[#d1bc8c]">{sym.kind}</span>
              <span className="text-[#686868]">L{sym.line}</span>
            </span>
          </div>
        ))
      )}
    </div>
  );

  const tabItems: Array<{ id: RightPaneTab; label: string }> = [
    { id: 'output', label: copy.outputTab },
    { id: 'errors', label: copy.errorsTab },
    { id: 'dom', label: copy.domTab },
    { id: 'trace', label: copy.traceTab },
    { id: 'symbols', label: copy.symbolsTab },
  ];

  return (
    <div className="bg-[#141414] border border-[#262626] flex flex-col min-h-[200px]">
      {showTabs && onTabChange && (
        <div className="flex items-center gap-4 px-3.5 border-b border-[#262626] bg-[#0f0f0f] overflow-x-auto">
          {tabItems.map((tab) => {
            const active = activeTab === tab.id;
            const errBadge =
              tab.id === 'errors' && result?.error ? ' (1)' : '';
            const traceBadge =
              tab.id === 'trace' && trace.length > 0 ? ` (${trace.length})` : '';
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onTabChange(tab.id)}
                className={`relative py-2.5 whitespace-nowrap shrink-0 cursor-pointer text-[11px] font-medium tracking-[0.06em] transition-colors ${
                  active ? 'text-[#d1bc8c]' : 'text-[#8a8a8a] hover:text-white'
                } ${tab.id === 'errors' && result?.error ? 'text-[#dc1f3a]' : ''}`}
              >
                {tab.label}
                {errBadge}
                {traceBadge}
                {active && (
                  <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#d1bc8c]" />
                )}
              </button>
            );
          })}
        </div>
      )}

      <div className="flex-1 overflow-auto">
        {activeTab === 'output' && renderConsole()}
        {activeTab === 'errors' && renderErrorsOnly()}
        {activeTab === 'dom' && renderDomPreview()}
        {activeTab === 'trace' && renderTrace()}
        {activeTab === 'symbols' && renderSymbols()}
      </div>
    </div>
  );
}
