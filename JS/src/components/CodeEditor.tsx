import React, { useRef } from 'react';
import { HighlightedCode } from '../utils/highlight';
import { playKeyClick } from '../utils/audio';

interface CodeEditorProps {
  value: string;
  onChange: (next: string) => void;
  language?: 'js' | 'html' | 'css';
  onRun?: () => void;
  activeLine?: number;
  errorLine?: number;
  minHeight?: number;
  readOnly?: boolean;
  className?: string;
}

export function CodeEditor({
  value,
  onChange,
  language = 'js',
  onRun,
  activeLine,
  errorLine,
  minHeight = 220,
  readOnly = false,
  className = '',
}: CodeEditorProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const preRef = useRef<HTMLPreElement>(null);
  const gutterRef = useRef<HTMLDivElement>(null);

  const lines = value.split('\n');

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

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
      e.preventDefault();
      onRun?.();
      return;
    }

    if (e.key === 'Tab' && !readOnly) {
      e.preventDefault();
      const ta = e.currentTarget;
      const start = ta.selectionStart;
      const end = ta.selectionEnd;
      const next = `${value.slice(0, start)}  ${value.slice(end)}`;
      onChange(next);
      requestAnimationFrame(() => {
        ta.selectionStart = ta.selectionEnd = start + 2;
      });
      playKeyClick();
      return;
    }

    if (!e.metaKey && !e.ctrlKey && !e.altKey && e.key.length === 1) {
      playKeyClick();
    }
  };

  return (
    <div
      dir="ltr"
      className={`relative flex bg-[#141414] border border-[#262626] overflow-hidden ${className}`}
      style={{ minHeight }}
    >
      {/* Line number gutter */}
      <div
        ref={gutterRef}
        aria-hidden="true"
        className="w-11 shrink-0 py-3 bg-[#0f0f0f] border-r border-[#262626] overflow-hidden select-none text-center font-[family-name:var(--font-mono)] text-[13px] leading-[1.65] tabular-nums"
      >
        {lines.map((_, idx) => {
          const ln = idx + 1;
          const isActive = activeLine === ln;
          const isError = errorLine === ln;
          return (
            <div
              key={ln}
              className={
                isError
                  ? 'text-[#dc1f3a] font-bold'
                  : isActive
                    ? 'text-[#d1bc8c] font-bold'
                    : 'text-[#686868]'
              }
            >
              {ln}
            </div>
          );
        })}
      </div>

      {/* Layered highlight + editable textarea */}
      <div className="relative flex-1 overflow-hidden">
        {/* Highlighted background layer */}
        <pre
          ref={preRef}
          aria-hidden="true"
          className="code-editor-layer absolute inset-0 m-0 py-3 px-3.5 overflow-hidden pointer-events-none"
        >
          {lines.map((line, idx) => {
            const ln = idx + 1;
            const isActive = activeLine === ln;
            const isError = errorLine === ln;
            return (
              <div
                key={ln}
                className="min-h-[1.65em]"
                style={{
                  backgroundColor: isError
                    ? 'rgba(220, 31, 58, 0.16)'
                    : isActive
                      ? 'rgba(209, 188, 140, 0.15)'
                      : 'transparent',
                  marginLeft: '-14px',
                  marginRight: '-14px',
                  paddingLeft: '14px',
                  paddingRight: '14px',
                }}
              >
                <HighlightedCode code={line || ' '} language={language} />
              </div>
            );
          })}
        </pre>

        {/* Interactive textarea overlay */}
        <textarea
          ref={textareaRef}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onScroll={syncScroll}
          onKeyDown={handleKeyDown}
          readOnly={readOnly}
          spellCheck={false}
          autoCapitalize="off"
          autoComplete="off"
          autoCorrect="off"
          aria-label={`${language.toUpperCase()} code editor`}
          className="code-editor-layer relative z-10 w-full h-full min-h-full py-3 px-3.5 bg-transparent text-transparent caret-[#d1bc8c] resize-none outline-none overflow-auto selection:bg-[#d1bc8c]/30"
          style={{ minHeight }}
        />
      </div>
    </div>
  );
}
