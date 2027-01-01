import { useMemo, useState } from 'react';
import {
  analyzeBlood,
  runBloodCode,
  tokenizeBloodLine,
  type BloodDiagnostic,
  type BloodTokenKind,
  type RunResult,
} from '../lib/bloodEngine';
import { useI18n } from '../lib/i18n';
import { BloodCodeEditor } from './BloodCodeEditor';
import { Stamp } from './InkPrimitives';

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

interface RunnableDocSnippetProps {
  label: string;
  initialCode: string;
  onOpenInPlayground: (code: string) => void;
}

export function RunnableDocSnippet({
  label,
  initialCode,
  onOpenInPlayground,
}: RunnableDocSnippetProps) {
  const { lang } = useI18n();
  const [code, setCode] = useState(initialCode);
  const [editing, setEditing] = useState(false);
  const [copied, setCopied] = useState(false);
  const [result, setResult] = useState<RunResult | null>(null);
  const [hitKey, setHitKey] = useState(0);

  const analysis = useMemo(() => analyzeBlood(code), [code]);
  const isDirty = code !== initialCode;
  const errCount = analysis.diagnostics.filter((d) => d.severity === 'error').length;

  const handleRun = () => {
    const mode = /\btest\s+"/.test(code) ? 'test' : 'run';
    setResult(runBloodCode(code, mode));
    setHitKey((k) => k + 1);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopied(false);
    }
  };

  const handleQuickFix = (diag: BloodDiagnostic) => {
    if (!diag.quickFix) return;
    const patched = diag.quickFix.apply(code);
    setCode(patched);
    const mode = /\btest\s+"/.test(patched) ? 'test' : 'run';
    setResult(runBloodCode(patched, mode));
    setHitKey((k) => k + 1);
  };

  const editorHeight = `${Math.max(150, Math.min(340, code.split('\n').length * 24 + 44))}px`;

  return (
    <div dir="ltr" className="space-y-3 blood-ltr">
      {/* Minimal unboxed action header */}
      <div className="flex flex-wrap items-baseline justify-between gap-3 text-[12px]">
        <div className="flex items-center gap-3 min-w-0">
          <span className="text-[#686868] truncate">{label}</span>
          {errCount > 0 && <Stamp seed={3}>{errCount} ERR</Stamp>}
        </div>
        <div className="flex flex-wrap items-baseline gap-4 shrink-0">
          <button
            type="button"
            onClick={handleRun}
            className="text-[#dc1f3a] hover:text-[#f23652] transition-colors cursor-pointer"
          >
            {lang === 'fa' ? 'اجرا' : 'play'}
          </button>
          <button
            type="button"
            onClick={() => setEditing((e) => !e)}
            className="text-[#8a8a8a] hover:text-[#ffffff] transition-colors cursor-pointer"
          >
            {editing
              ? lang === 'fa'
                ? 'بستن'
                : 'done'
              : lang === 'fa'
                ? 'ویرایش'
                : 'edit'}
          </button>
          {isDirty && (
            <button
              type="button"
              onClick={() => {
                setCode(initialCode);
                setResult(null);
              }}
              className="text-[#8a8a8a] hover:text-[#ffffff] transition-colors cursor-pointer"
            >
              {lang === 'fa' ? 'بازنشانی' : 'reset'}
            </button>
          )}
          <button
            type="button"
            onClick={handleCopy}
            className="text-[#8a8a8a] hover:text-[#ffffff] transition-colors cursor-pointer"
          >
            {copied ? (lang === 'fa' ? 'کپی شد' : 'copied') : lang === 'fa' ? 'کپی' : 'copy'}
          </button>
          <button
            type="button"
            onClick={() => onOpenInPlayground(code)}
            className="text-[#dc1f3a] hover:text-[#f23652] transition-colors cursor-pointer"
          >
            {lang === 'fa' ? 'پلی‌گراند' : 'playground'} ↗
          </button>
        </div>
      </div>

      {/* Body: flat boxless code when reading, subtle framed window when actively editing */}
      {editing ? (
        <div className="ink-demo-window" style={{ height: editorHeight }}>
          <BloodCodeEditor
            value={code}
            onChange={setCode}
            diagnostics={analysis.diagnostics}
            onRunShortcut={handleRun}
            onApplyQuickFix={handleQuickFix}
            workspaceSymbols={{
              functions: analysis.functions,
              enums: analysis.enums,
              structs: analysis.structs,
            }}
            minHeight={editorHeight}
          />
        </div>
      ) : (
        <div className="overflow-x-auto py-1">
          <pre className="blood-editor-metrics m-0 text-[#ffffff]">
            {code.split('\n').map((line, idx) => {
              const tokens = tokenizeBloodLine(line);
              return (
                <div key={idx} className="flex min-h-[23px]">
                  <span className="select-none w-8 pr-4 text-right text-[#686868] shrink-0 tabular-nums">
                    {idx + 1}
                  </span>
                  <span className="flex-1">
                    {tokens.length === 0
                      ? ' '
                      : tokens.map((tok, tIdx) => (
                          <span key={tIdx} className={TOKEN_CLASS[tok.kind]}>
                            {tok.value}
                          </span>
                        ))}
                  </span>
                </div>
              );
            })}
          </pre>
        </div>
      )}

      {/* Flat output strip */}
      {result && (
        <div key={hitKey} className="bg-[#141414] rounded-[2px] px-4 py-3 space-y-2 animate-panel-in text-[12.5px]">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <Stamp seed={result.ok ? 2 : 3} tone={result.ok ? 'white' : 'crimson'} hit>
              {result.ok ? (result.mode === 'test' ? 'SIMULATED PASS' : 'SIMULATED OK') : `EXIT ${result.exitCode}`}
            </Stamp>
            <span className="text-[#686868] tabular-nums">
              simulator · {result.mode} · {result.durationMs}ms
            </span>
          </div>

          {result.stdout.length > 0 && (
            <pre className="text-[#ffffff] whitespace-pre-wrap leading-relaxed">
              {result.stdout.join('\n')}
            </pre>
          )}

          {result.tests.length > 0 && (
            <div className="space-y-1">
              {result.tests.map((testItem) => (
                <div
                  key={testItem.name}
                  className={`flex items-center justify-between gap-2 ${
                    testItem.passed ? 'text-[#d1bc8c]' : 'text-[#dc1f3a]'
                  }`}
                >
                  <span className="truncate">
                    {testItem.passed ? 'pass' : 'fail'}  {testItem.name}
                  </span>
                  <span className="text-[#686868] tabular-nums shrink-0">{testItem.durationMs}ms</span>
                </div>
              ))}
            </div>
          )}

          {result.diagnostics.length > 0 && (
            <div className="space-y-1.5">
              {result.diagnostics.slice(0, 3).map((d) => (
                <div
                  key={d.id}
                  className="flex flex-wrap items-center justify-between gap-2 text-[12px]"
                >
                  <span className="text-[#dc1f3a]">
                    {d.code} L{d.line}: {d.message}
                  </span>
                  {d.quickFix && (
                    <button
                      type="button"
                      onClick={() => handleQuickFix(d)}
                      className="text-[#ffffff] hover:text-[#dc1f3a] underline underline-offset-4 cursor-pointer shrink-0"
                    >
                      {d.quickFix.label}
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}

          {result.stdout.length === 0 &&
            result.tests.length === 0 &&
            result.diagnostics.length === 0 && (
              <p className="text-[#686868]">exited cleanly with no stdout output.</p>
            )}
        </div>
      )}
    </div>
  );
}
