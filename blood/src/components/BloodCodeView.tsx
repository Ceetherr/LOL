import { useState } from 'react';
import { tokenizeBloodLine, type BloodTokenKind } from '../lib/bloodEngine';
import { useI18n } from '../lib/i18n';

const TOKEN_CLASS: Record<BloodTokenKind, string> = {
  keyword: 'tok-keyword',
  effect: 'tok-effect',
  type: 'tok-type',
  fn: 'tok-fn',
  string: 'tok-string',
  interp: 'tok-interp',
  number: 'tok-number',
  comment: 'tok-comment',
  variant: 'tok-variant',
  attr: 'tok-attr',
  operator: 'tok-operator',
  bool: 'tok-bool',
  plain: 'tok-plain',
};

interface BloodCodeViewProps {
  code: string;
  label?: string;
  showLineNumbers?: boolean;
  onOpenInPlayground?: () => void;
  /** Optional single token string to highlight with a rough crimson rubber stamp */
  stampToken?: string;
  /** Flat boxless mode (default true) matching printed-ink spec */
  framed?: boolean;
  className?: string;
}

export function BloodCodeView({
  code,
  label,
  showLineNumbers = true,
  onOpenInPlayground,
  stampToken,
  framed = false,
  className = '',
}: BloodCodeViewProps) {
  const { t, lang } = useI18n();
  const [copied, setCopied] = useState(false);
  const lines = code.split('\n');

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };

  let stampedOnce = false;

  return (
    <div
      className={`${
        framed ? 'ink-demo-window' : 'bg-transparent'
      } ${className}`}
    >
      {(label || onOpenInPlayground) && (
        <div className="flex items-baseline justify-between gap-4 pb-2.5 mb-2 text-[12px]">
          <span className="font-mono text-[#686868] truncate blood-ltr">
            {label || 'snippet.blood'}
          </span>
          <div className="flex items-baseline gap-4 shrink-0">
            <button
              type="button"
              onClick={handleCopy}
              className="text-[#8a8a8a] hover:text-[#ffffff] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {copied
                ? lang === 'fa'
                  ? t.codeView.copied
                  : 'copied'
                : lang === 'fa'
                  ? t.codeView.copy
                  : 'copy'}
            </button>
            {onOpenInPlayground && (
              <button
                type="button"
                onClick={onOpenInPlayground}
                className="text-[#dc1f3a] hover:text-[#f23652] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {lang === 'fa' ? t.codeView.openInPlayground : 'open in playground'} ↗
              </button>
            )}
          </div>
        </div>
      )}
      <div className="overflow-x-auto py-1" dir="ltr">
        <pre className="blood-editor-metrics m-0 text-[#ffffff] blood-ltr">
          {lines.map((line, idx) => {
            const tokens = tokenizeBloodLine(line);
            return (
              <div key={idx} className="flex min-h-[23px]">
                {showLineNumbers && (
                  <span className="select-none w-8 pr-4 text-right text-[#686868] shrink-0 tabular-nums">
                    {idx + 1}
                  </span>
                )}
                <span className="flex-1">
                  {tokens.length === 0 ? (
                    ' '
                  ) : (
                    tokens.map((tok, tIdx) => {
                      const shouldStamp =
                        !stampedOnce &&
                        stampToken &&
                        tok.value.trim() === stampToken &&
                        (tok.kind === 'keyword' || tok.kind === 'effect' || tok.kind === 'plain');
                      if (shouldStamp) stampedOnce = true;
                      return (
                        <span
                          key={tIdx}
                          className={shouldStamp ? 'tok-stamp' : TOKEN_CLASS[tok.kind]}
                        >
                          {tok.value}
                        </span>
                      );
                    })
                  )}
                </span>
              </div>
            );
          })}
        </pre>
      </div>
    </div>
  );
}
