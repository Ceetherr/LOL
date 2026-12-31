import { Check, Copy, Play, Terminal } from 'lucide-react';
import { useState } from 'react';
import { tokenClassName, tokenizeGoForHighlight } from '../lib/goHighlight';
import type { Lang } from '../types';

interface CodeBlockProps {
  code: string;
  lang: Lang;
  title?: string;
  activeLine?: number;
  onRun?: () => void;
  running?: boolean;
  onTryInPlayground?: () => void;
  showLineNumbers?: boolean;
  compact?: boolean;
}

export function CodeBlock({
  code,
  lang,
  title,
  activeLine,
  onRun,
  running = false,
  onTryInPlayground,
  showLineNumbers = true,
  compact = false,
}: CodeBlockProps) {
  const [copied, setCopied] = useState(false);
  const lines = code.split('\n');

  const handleCopy = () => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(code).catch(() => {});
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1400);
  };

  return (
    <div className="w-full max-w-full min-w-0 rounded-[3px] border border-[#262626] bg-[#0e0e0e] overflow-hidden">
      {/* Subtle non-overlapping top bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#1c1c1c] bg-[#141414] px-3 py-1.5">
        <div className="flex items-center gap-2 min-w-0">
          <span className="font-code text-[11px] text-[#686868] truncate" dir="ltr">
            {title || 'main.go'}
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
          {onRun && (
            <button
              type="button"
              onClick={onRun}
              disabled={running}
              className="inline-flex items-center gap-1 rounded-[2px] bg-[#5ea4b8] px-2 py-0.5 text-[11px] font-semibold text-[#0a0a0a] hover:bg-[#76bdd1] disabled:opacity-60 cursor-pointer"
            >
              <Play className="h-3 w-3" />
              <span>
                {running
                  ? lang === 'fa'
                    ? 'در حال اجرا...'
                    : 'Running...'
                  : lang === 'fa'
                    ? 'اجرا'
                    : 'Run'}
              </span>
            </button>
          )}
          {onTryInPlayground && (
            <button
              type="button"
              onClick={onTryInPlayground}
              className="inline-flex items-center gap-1 rounded-[2px] border border-[#262626] bg-[#0a0a0a] px-2 py-0.5 text-[11px] text-[#a8a195] hover:text-white cursor-pointer"
            >
              <Terminal className="h-3 w-3" />
              <span>{lang === 'fa' ? 'در پلی‌گراند' : 'Playground'}</span>
            </button>
          )}
          <button
            type="button"
            onClick={handleCopy}
            aria-label={lang === 'fa' ? 'کپی کد' : 'Copy code'}
            className={`inline-flex items-center gap-1 rounded-[2px] px-1.5 py-0.5 text-[11px] text-[#686868] hover:text-white cursor-pointer ${
              lang === 'en' ? 'font-code' : ''
            }`}
          >
            {copied ? <Check className="h-3 w-3 text-[#5ea4b8]" /> : <Copy className="h-3 w-3" />}
            <span>{copied ? (lang === 'fa' ? 'کپی شد' : 'copied') : (lang === 'fa' ? 'کپی' : 'copy')}</span>
          </button>
        </div>
      </div>

      {/* Code lines strictly LTR */}
      <div
        dir="ltr"
        className={`w-full max-w-full overflow-x-auto font-code text-[12.5px] leading-[1.65] ${compact ? 'py-2' : 'py-3'}`}
      >
        {lines.map((lineText, idx) => {
          const lineNum = idx + 1;
          const isHighlighted = activeLine === lineNum;
          const tokens = tokenizeGoForHighlight(lineText);
          return (
            <div
              key={idx}
              className={`flex px-3 ${
                isHighlighted ? 'bg-[#5ea4b8]/15' : 'hover:bg-[#141414]/60'
              }`}
            >
              {showLineNumbers && (
                <span
                  className={`mr-4 w-7 shrink-0 select-none text-right text-[11px] tabular-nums ${
                    isHighlighted ? 'text-[#5ea4b8] font-bold' : 'text-[#444]'
                  }`}
                >
                  {lineNum}
                </span>
              )}
              <span className="whitespace-pre text-white">
                {tokens.length === 0 ? ' ' : tokens.map((tk, ti) => (
                  <span key={ti} className={tokenClassName(tk.kind)}>
                    {tk.text}
                  </span>
                ))}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
