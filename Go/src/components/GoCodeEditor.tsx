import { useRef, type KeyboardEvent } from 'react';
import { tokenClassName, tokenizeGoForHighlight } from '../lib/goHighlight';
import type { Diagnostic, Lang } from '../types';

interface GoCodeEditorProps {
  value: string;
  onChange: (next: string) => void;
  lang: Lang;
  diagnostics?: Diagnostic[];
  activeLine?: number;
  minHeight?: number;
  maxHeight?: number;
  readOnly?: boolean;
  onRunShortcut?: () => void;
}

export function GoCodeEditor({
  value,
  onChange,
  lang,
  diagnostics = [],
  activeLine,
  minHeight = 220,
  maxHeight = 520,
  readOnly = false,
  onRunShortcut,
}: GoCodeEditorProps) {
  const preRef = useRef<HTMLPreElement | null>(null);
  const gutterRef = useRef<HTMLDivElement | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  const lines = value.split('\n');
  const diagMap = new Map<number, Diagnostic[]>();
  for (const d of diagnostics) {
    const arr = diagMap.get(d.line) ?? [];
    arr.push(d);
    diagMap.set(d.line, arr);
  }

  const syncScroll = () => {
    const ta = textareaRef.current;
    if (!ta) return;
    if (preRef.current) {
      preRef.current.scrollTop = ta.scrollTop;
      preRef.current.scrollLeft = ta.scrollLeft;
    }
    if (gutterRef.current) {
      gutterRef.current.scrollTop = ta.scrollTop;
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if ((e.metaKey || e.ctrlKey) && e.key === 'Enter' && onRunShortcut) {
      e.preventDefault();
      onRunShortcut();
      return;
    }
    if (readOnly) return;
    if (e.key === 'Tab') {
      e.preventDefault();
      const ta = e.currentTarget;
      const start = ta.selectionStart;
      const end = ta.selectionEnd;
      const updated = value.slice(0, start) + '\t' + value.slice(end);
      onChange(updated);
      window.requestAnimationFrame(() => {
        ta.selectionStart = start + 1;
        ta.selectionEnd = start + 1;
      });
    }
  };

  return (
    <div className="flex w-full max-w-full min-w-0 flex-col rounded-[3px] border border-[#262626] bg-[#0d0d0d] overflow-hidden">
      <div
        dir="ltr"
        className="relative flex font-code text-[13px] leading-[1.65]"
        style={{ minHeight, maxHeight }}
      >
        {/* Line number gutter */}
        <div
          ref={gutterRef}
          aria-hidden="true"
          className="w-11 shrink-0 select-none overflow-hidden border-r border-[#1c1c1c] bg-[#111111] py-3 text-right"
        >
          {lines.map((_, idx) => {
            const lineNum = idx + 1;
            const lineDiags = diagMap.get(lineNum);
            const hasErr = lineDiags?.some((d) => d.severity === 'error');
            const hasWarn = !hasErr && lineDiags && lineDiags.length > 0;
            const isTrace = activeLine === lineNum;
            return (
              <div
                key={idx}
                className={`px-2 text-[11px] tabular-nums ${
                  isTrace
                    ? 'bg-[#5ea4b8]/25 text-[#5ea4b8] font-bold'
                    : hasErr
                      ? 'text-[#dc1f3a] font-bold'
                      : hasWarn
                        ? 'text-[#d1bc8c]'
                        : 'text-[#484848]'
                }`}
              >
                {lineNum}
              </div>
            );
          })}
        </div>

        {/* Overlaid syntax highlight + transparent editable textarea */}
        <div className="relative flex-1 min-w-0 overflow-hidden">
          <pre
            ref={preRef}
            aria-hidden="true"
            className="pointer-events-none m-0 h-full w-full overflow-hidden py-3 px-3.5 font-code text-[13px] leading-[1.65] whitespace-pre"
            style={{ tabSize: 4 }}
          >
            {lines.map((lineText, idx) => {
              const lineNum = idx + 1;
              const isTrace = activeLine === lineNum;
              const lineDiags = diagMap.get(lineNum);
              const hasErr = lineDiags?.some((d) => d.severity === 'error');
              const tokens = tokenizeGoForHighlight(lineText);
              return (
                <div
                  key={idx}
                  className={
                    isTrace
                      ? 'bg-[#5ea4b8]/15 -mx-3.5 px-3.5'
                      : hasErr
                        ? 'bg-[#dc1f3a]/10 -mx-3.5 px-3.5'
                        : ''
                  }
                >
                  {tokens.length === 0 ? ' ' : tokens.map((tk, ti) => (
                    <span key={ti} className={tokenClassName(tk.kind)}>
                      {tk.text}
                    </span>
                  ))}
                </div>
              );
            })}
          </pre>

          <textarea
            ref={textareaRef}
            value={value}
            readOnly={readOnly}
            onChange={(e) => onChange(e.target.value)}
            onScroll={syncScroll}
            onKeyDown={handleKeyDown}
            spellCheck={false}
            autoCapitalize="off"
            autoComplete="off"
            autoCorrect="off"
            aria-label={lang === 'fa' ? 'ویرایشگر کد Go' : 'Go code editor'}
            className="go-code-input absolute inset-0 h-full w-full resize-none overflow-auto bg-transparent py-3 px-3.5 font-code text-[13px] leading-[1.65] text-transparent caret-[#5ea4b8] outline-none whitespace-pre"
            style={{ tabSize: 4, WebkitTextFillColor: 'transparent' }}
          />
        </div>
      </div>

      {/* Inline diagnostics strip if any */}
      {diagnostics.length > 0 && (
        <div className="border-t border-[#1e1e1e] bg-[#141414] px-3 py-2 space-y-1.5">
          {diagnostics.slice(0, 4).map((d, idx) => (
            <div
              key={`${d.code}-${d.line}-${idx}`}
              className="flex flex-wrap items-center justify-between gap-2 text-xs"
            >
              <div className="flex items-center gap-2 min-w-0">
                <span
                  className={`font-code text-[10.5px] font-bold uppercase ${
                    d.severity === 'error' ? 'text-[#dc1f3a]' : 'text-[#d1bc8c]'
                  }`}
                >
                  {d.severity} L{d.line}
                </span>
                <span className="text-[#d4d4d4]">
                  {lang === 'fa' ? d.messageFa : d.messageEn}
                </span>
              </div>
              {d.quickFix && !readOnly && (
                <button
                  type="button"
                  onClick={() => onChange(d.quickFix!.apply(value))}
                  className="shrink-0 rounded-[2px] border border-[#5ea4b8]/40 bg-[#0a0a0a] px-2 py-0.5 text-[11px] text-[#5ea4b8] hover:border-[#5ea4b8] hover:text-white cursor-pointer"
                >
                  {lang === 'fa' ? d.quickFix.labelFa : d.quickFix.labelEn}
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
