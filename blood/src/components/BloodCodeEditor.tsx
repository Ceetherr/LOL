import { useEffect, useMemo, useRef, useState } from 'react';
import { Wrench } from 'lucide-react';
import { tokenizeBloodLine, type BloodDiagnostic, type BloodTokenKind } from '../lib/bloodEngine';
import {
  buildDynamicCompletions,
  lookupHoverDoc,
  type BloodCompletionItem,
  type BloodHoverDoc,
  type CompletionKind,
  type WorkspaceSymbolBundle,
} from '../data/bloodIntelligence';
import { useI18n } from '../lib/i18n';
import { BidiText } from './BidiText';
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

const KIND_BADGE: Record<CompletionKind, { short: string; cls: string }> = {
  keyword: { short: 'kw', cls: 'text-[#dc1f3a]' },
  effect: { short: 'eff', cls: 'text-[#dc1f3a]' },
  type: { short: 'typ', cls: 'text-[#a8a195]' },
  fn: { short: 'fn', cls: 'text-white' },
  api: { short: 'api', cls: 'text-white' },
  snippet: { short: 'snp', cls: 'text-[#d1bc8c]' },
  variant: { short: 'var', cls: 'text-[#a8a195]' },
};

// Matches .blood-editor-metrics: font-size 13.5px * line-height 1.7 = 22.95px
const LINE_HEIGHT_PX = 22.95;
const PAD_PX = 16;

interface HoverState {
  x: number;
  y: number;
  diag?: BloodDiagnostic;
  doc?: BloodHoverDoc;
}

interface AutocompleteState {
  items: BloodCompletionItem[];
  index: number;
  replaceStart: number;
  replaceEnd: number;
  top: number;
  left: number;
}

interface BloodCodeEditorProps {
  value: string;
  onChange: (value: string) => void;
  diagnostics: BloodDiagnostic[];
  onRunShortcut?: () => void;
  onKeyClick?: () => void;
  onApplyQuickFix?: (diagnostic: BloodDiagnostic) => void;
  workspaceSymbols?: WorkspaceSymbolBundle;
  jumpTarget?: { line: number; col: number; nonce: number } | null;
  activeTraceLine?: number | null;
  minHeight?: string;
}

function getWordRangeAt(line: string, col0: number): { word: string; start: number; end: number } | null {
  if (!line) return null;
  const idx = Math.max(0, Math.min(line.length - 1, col0));
  const isWordChar = (ch: string | undefined) => Boolean(ch && /[A-Za-z0-9_.]/.test(ch));

  // Check for `??` operator directly under cursor
  if (line[idx] === '?' && (line[idx + 1] === '?' || line[idx - 1] === '?')) {
    const start = line[idx - 1] === '?' ? idx - 1 : idx;
    return { word: '??', start, end: start + 2 };
  }

  if (!isWordChar(line[idx])) return null;
  let start = idx;
  let end = idx + 1;
  while (start > 0 && isWordChar(line[start - 1])) start--;
  while (end < line.length && isWordChar(line[end])) end++;
  const word = line.slice(start, end).replace(/\.+$/, '');
  if (!word) return null;
  return { word, start, end: start + word.length };
}

function getPrefixBeforeCursor(text: string, pos: number): { prefix: string; start: number } | null {
  let i = pos;
  while (i > 0 && /[A-Za-z0-9_.]/.test(text[i - 1])) i--;
  const prefix = text.slice(i, pos);
  if (!prefix) return null;
  return { prefix, start: i };
}

export function BloodCodeEditor({
  value,
  onChange,
  diagnostics,
  onRunShortcut,
  onKeyClick,
  onApplyQuickFix,
  workspaceSymbols,
  jumpTarget,
  activeTraceLine = null,
  minHeight = '420px',
}: BloodCodeEditorProps) {
  const { lang } = useI18n();
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const preRef = useRef<HTMLPreElement>(null);
  const gutterRef = useRef<HTMLDivElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const hoverTimerRef = useRef<number | null>(null);
  const charWidthRef = useRef<number>(8.1);

  const [activeLine, setActiveLine] = useState(1);
  const [ac, setAc] = useState<AutocompleteState | null>(null);
  const [hover, setHover] = useState<HoverState | null>(null);
  const [hoverPinned, setHoverPinned] = useState(false);

  const lines = value.split('\n');

  // Measure monospace glyph width once for accurate caret/hover alignment
  useEffect(() => {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.font = '13.5px "JetBrains Mono", ui-monospace, SFMono-Regular, monospace';
      const w = ctx.measureText('MMMMMMMMMM').width / 10;
      if (w > 4 && w < 20) charWidthRef.current = w;
    }
  }, []);

  // Index diagnostics by 1-based line number
  const diagByLine = useMemo(() => {
    const map = new Map<number, BloodDiagnostic[]>();
    for (const d of diagnostics) {
      const arr = map.get(d.line) || [];
      arr.push(d);
      map.set(d.line, arr);
    }
    return map;
  }, [diagnostics]);

  // Dynamic + static autocomplete pool
  const completionPool = useMemo(
    () => buildDynamicCompletions(value, workspaceSymbols),
    [value, workspaceSymbols]
  );

  // Clean up pending hover timer
  useEffect(() => {
    return () => {
      if (hoverTimerRef.current) window.clearTimeout(hoverTimerRef.current);
    };
  }, []);

  // Handle jump-to-line from diagnostics panel
  useEffect(() => {
    if (!jumpTarget || !textareaRef.current) return;
    const ls = value.split('\n');
    const targetIdx = Math.max(0, Math.min(ls.length - 1, jumpTarget.line - 1));
    let offset = 0;
    for (let i = 0; i < targetIdx; i++) offset += ls[i].length + 1;
    offset += Math.max(0, Math.min(ls[targetIdx].length, jumpTarget.col - 1));

    const el = textareaRef.current;
    el.focus();
    el.setSelectionRange(offset, offset);
    setActiveLine(jumpTarget.line);
    setAc(null);

    const desiredTop = Math.max(0, targetIdx * LINE_HEIGHT_PX - el.clientHeight * 0.35);
    el.scrollTop = desiredTop;
    if (preRef.current) preRef.current.scrollTop = desiredTop;
    if (gutterRef.current) gutterRef.current.scrollTop = desiredTop;
  }, [jumpTarget, value]);

  const syncScroll = () => {
    const el = textareaRef.current;
    if (!el) return;
    if (preRef.current) {
      preRef.current.scrollTop = el.scrollTop;
      preRef.current.scrollLeft = el.scrollLeft;
    }
    if (gutterRef.current) {
      gutterRef.current.scrollTop = el.scrollTop;
    }
    setAc(null);
    if (!hoverPinned) setHover(null);
  };

  const updateCursorLine = () => {
    const el = textareaRef.current;
    if (!el) return;
    const pos = el.selectionStart || 0;
    const lineNum = value.slice(0, pos).split('\n').length;
    setActiveLine(lineNum);
  };

  const openAutocomplete = (text: string, pos: number, force = false) => {
    const el = textareaRef.current;
    if (!el) return;

    const info = getPrefixBeforeCursor(text, pos);
    const prefix = info?.prefix ?? '';
    const replaceStart = info?.start ?? pos;

    // Require 2+ chars or dot trigger unless user pressed Ctrl/Cmd+Space
    if (!force) {
      if (prefix.length < 2 && !prefix.endsWith('.')) {
        setAc(null);
        return;
      }
      // Avoid opening inside comments or simple string literals
      const lineStart = text.lastIndexOf('\n', pos - 1) + 1;
      const lineBefore = text.slice(lineStart, pos);
      if (lineBefore.trimStart().startsWith('//')) {
        setAc(null);
        return;
      }
      const quotes = (lineBefore.match(/"/g) || []).length;
      if (quotes % 2 === 1 && !prefix.startsWith('$')) {
        setAc(null);
        return;
      }
    }

    const q = prefix.toLowerCase();
    const matches = completionPool
      .filter((item) => {
        if (!q) return true;
        const lbl = item.label.toLowerCase();
        if (lbl === q) return false;
        return lbl.startsWith(q) || lbl.includes(q);
      })
      .sort((a, b) => {
        const aStarts = a.label.toLowerCase().startsWith(q) ? 0 : 1;
        const bStarts = b.label.toLowerCase().startsWith(q) ? 0 : 1;
        return aStarts - bStarts || a.label.length - b.label.length;
      })
      .slice(0, 8);

    if (matches.length === 0) {
      setAc(null);
      return;
    }

    const before = text.slice(0, pos);
    const lineIdx = before.split('\n').length - 1;
    const colIdx = pos - (before.lastIndexOf('\n') + 1);

    const rawTop = PAD_PX + (lineIdx + 1) * LINE_HEIGHT_PX - el.scrollTop + 4;
    const maxTop = Math.max(24, el.clientHeight - 230);
    const top = rawTop > maxTop ? Math.max(8, PAD_PX + lineIdx * LINE_HEIGHT_PX - el.scrollTop - 196) : rawTop;
    const left = Math.max(
      8,
      Math.min(el.clientWidth - 310, PAD_PX + colIdx * charWidthRef.current - el.scrollLeft)
    );

    setAc({
      items: matches,
      index: 0,
      replaceStart,
      replaceEnd: pos,
      top,
      left,
    });
  };

  const applyCompletion = (item: BloodCompletionItem) => {
    if (!ac || !textareaRef.current) return;
    const next = value.slice(0, ac.replaceStart) + item.insertText + value.slice(ac.replaceEnd);
    const nextCursor = ac.replaceStart + item.insertText.length + (item.cursorBack ?? 0);
    onChange(next);
    setAc(null);
    onKeyClick?.();
    const el = textareaRef.current;
    window.requestAnimationFrame(() => {
      el.focus();
      el.setSelectionRange(nextCursor, nextCursor);
      updateCursorLine();
    });
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if ((e.ctrlKey || e.metaKey) && e.code === 'Space') {
      e.preventDefault();
      openAutocomplete(value, e.currentTarget.selectionStart || 0, true);
      return;
    }

    if (ac) {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setAc((cur) => (cur ? { ...cur, index: (cur.index + 1) % cur.items.length } : null));
        return;
      }
      if (e.key === 'ArrowUp') {
        e.preventDefault();
        setAc((cur) =>
          cur ? { ...cur, index: (cur.index - 1 + cur.items.length) % cur.items.length } : null
        );
        return;
      }
      if (e.key === 'Escape') {
        e.preventDefault();
        setAc(null);
        return;
      }
      if (e.key === 'Enter' || e.key === 'Tab') {
        e.preventDefault();
        applyCompletion(ac.items[ac.index]);
        return;
      }
    }

    if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
      e.preventDefault();
      onRunShortcut?.();
      return;
    }
    if (e.key === 'Tab') {
      e.preventDefault();
      onKeyClick?.();
      const el = e.currentTarget;
      const start = el.selectionStart;
      const end = el.selectionEnd;
      const next = value.slice(0, start) + '    ' + value.slice(end);
      onChange(next);
      window.requestAnimationFrame(() => {
        el.selectionStart = el.selectionEnd = start + 4;
      });
      return;
    }
    if (
      !e.metaKey &&
      !e.ctrlKey &&
      !e.altKey &&
      (e.key.length === 1 || e.key === 'Backspace' || e.key === 'Enter' || e.key === 'Delete')
    ) {
      onKeyClick?.();
    }
  };

  const handlePointerMove = (e: React.MouseEvent<HTMLTextAreaElement>) => {
    if (hoverPinned) return;
    const el = textareaRef.current;
    const wrap = wrapperRef.current;
    if (!el || !wrap) return;

    const rect = el.getBoundingClientRect();
    const wrapRect = wrap.getBoundingClientRect();
    const relX = e.clientX - rect.left + el.scrollLeft - PAD_PX;
    const relY = e.clientY - rect.top + el.scrollTop - PAD_PX;

    const lineIdx = Math.floor(relY / LINE_HEIGHT_PX);
    const col0 = Math.floor(relX / charWidthRef.current);

    if (hoverTimerRef.current) window.clearTimeout(hoverTimerRef.current);

    if (lineIdx < 0 || lineIdx >= lines.length || col0 < 0) {
      setHover(null);
      return;
    }

    const lineNum = lineIdx + 1;
    const lineText = lines[lineIdx];
    const lineDiags = diagByLine.get(lineNum) || [];

    const matchedDiag = lineDiags.find((d) => col0 >= d.col - 2 && col0 <= Math.max(d.endCol, d.col + 2));

    let matchedDoc: BloodHoverDoc | null = null;
    if (!matchedDiag && col0 < lineText.length + 1) {
      const wr = getWordRangeAt(lineText, col0);
      if (wr) {
        matchedDoc = lookupHoverDoc(wr.word, workspaceSymbols);
        if (!matchedDoc && wr.word.includes('.')) {
          const tail = wr.word.slice(wr.word.lastIndexOf('.'));
          matchedDoc = lookupHoverDoc(tail, workspaceSymbols);
        }
      }
    }

    if (!matchedDiag && !matchedDoc) {
      setHover(null);
      return;
    }

    const tipX = Math.max(12, Math.min(wrapRect.width - 330, e.clientX - wrapRect.left + 8));
    const rawTipY = e.clientY - wrapRect.top + 16;
    const tipY = rawTipY > wrapRect.height - 150 ? Math.max(10, e.clientY - wrapRect.top - 125) : rawTipY;

    hoverTimerRef.current = window.setTimeout(() => {
      setHover({
        x: tipX,
        y: tipY,
        diag: matchedDiag,
        doc: matchedDoc ?? undefined,
      });
    }, 190);
  };

  const renderHighlightedLine = (line: string, lineNumber: number) => {
    const lineDiags = diagByLine.get(lineNumber) || [];
    const tokens = tokenizeBloodLine(line);
    if (line.length === 0) return '\n';

    const hasError = lineDiags.some((d) => d.severity === 'error');
    const hasWarn = !hasError && lineDiags.some((d) => d.severity === 'warning');

    return tokens.map((tok, idx) => {
      const diagOverlap = lineDiags.find(
        (d) => tok.end > d.col - 1 && tok.start < Math.max(d.endCol - 1, d.col)
      );
      const squiggle =
        diagOverlap?.severity === 'error'
          ? 'blood-squiggle-error'
          : diagOverlap?.severity === 'warning'
            ? 'blood-squiggle-warning'
            : '';

      return (
        <span
          key={idx}
          className={`${TOKEN_CLASS[tok.kind]} ${squiggle}`}
          data-diag-level={hasError ? 'error' : hasWarn ? 'warning' : undefined}
        >
          {tok.value}
        </span>
      );
    });
  };

  return (
    <div
      ref={wrapperRef}
      dir="ltr"
      onMouseLeave={() => {
        if (hoverTimerRef.current) window.clearTimeout(hoverTimerRef.current);
        if (!hoverPinned) setHover(null);
      }}
      className="relative flex w-full overflow-hidden bg-[#0a0a0a] text-left"
      style={{ minHeight, height: '100%' }}
    >
      {/* Line number gutter with quick-fix wrench */}
      <div
        ref={gutterRef}
        className="select-none overflow-hidden py-4 pl-1.5 pr-2.5 border-r border-[#1c1c1c] bg-[#0c0c0c] text-right shrink-0"
        style={{ width: '58px' }}
      >
        <div className="blood-editor-metrics">
          {lines.map((_, i) => {
            const lineNum = i + 1;
            const ld = diagByLine.get(lineNum) || [];
            const isErr = ld.some((d) => d.severity === 'error');
            const isWarn = !isErr && ld.some((d) => d.severity === 'warning');
            const fixable = ld.find((d) => d.quickFix);
            const isActive = lineNum === activeLine;
            const isTraced = activeTraceLine !== null && lineNum === activeTraceLine;
            return (
              <div
                key={lineNum}
                className={`relative flex items-center justify-end gap-1 tabular-nums ${
                  isTraced
                    ? 'text-[#dc1f3a] font-semibold'
                    : isErr
                      ? 'text-[#dc1f3a] font-semibold'
                      : isWarn
                        ? 'text-[#d1bc8c] font-semibold'
                        : isActive
                          ? 'text-white'
                          : 'text-[#686868]'
                }`}
              >
                {fixable && onApplyQuickFix ? (
                  <button
                    type="button"
                    title={`Quick Fix: ${fixable.quickFix!.label}`}
                    onClick={() => {
                      onApplyQuickFix(fixable);
                      setHover(null);
                    }}
                    className="text-[#dc1f3a] hover:text-white transition-colors cursor-pointer leading-none p-0.5"
                    aria-label={`Apply quick fix for line ${lineNum}`}
                  >
                    <Wrench className="w-2.5 h-2.5" />
                  </button>
                ) : null}
                <span>{lineNum}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Editor overlay stack */}
      <div className="relative flex-1 min-w-0 overflow-hidden">
        {/* Highlighted code layer */}
        <pre
          ref={preRef}
          aria-hidden="true"
          dir="ltr"
          className="blood-editor-metrics pointer-events-none absolute inset-0 m-0 overflow-hidden p-4 blood-ltr"
        >
          {lines.map((line, i) => {
            const lineNum = i + 1;
            const ld = diagByLine.get(lineNum) || [];
            const isErr = ld.some((d) => d.severity === 'error');
            const isActive = lineNum === activeLine;
            const isTraced = activeTraceLine !== null && lineNum === activeTraceLine;
            return (
              <div
                key={lineNum}
                className={`min-h-[22.95px] -mx-4 px-4 ${
                  isTraced
                    ? 'bg-[#dc1f3a]/[0.12] border-l-2 border-[#dc1f3a] pl-[14px]'
                    : isErr
                      ? 'bg-[#dc1f3a]/[0.08]'
                      : isActive
                        ? 'bg-white/[0.03]'
                        : ''
                }`}
              >
                {renderHighlightedLine(line, lineNum)}
              </div>
            );
          })}
        </pre>

        {/* Editable transparent textarea */}
        <textarea
          ref={textareaRef}
          dir="ltr"
          value={value}
          onChange={(e) => {
            const nextVal = e.target.value;
            const pos = e.target.selectionStart || 0;
            onChange(nextVal);
            setHover(null);
            window.requestAnimationFrame(() => {
              updateCursorLine();
              openAutocomplete(nextVal, pos, false);
            });
          }}
          onScroll={syncScroll}
          onClick={() => {
            updateCursorLine();
            setAc(null);
          }}
          onKeyUp={(e) => {
            if (['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(e.key)) {
              setAc(null);
            }
            updateCursorLine();
          }}
          onKeyDown={handleKeyDown}
          onMouseMove={handlePointerMove}
          onBlur={() => {
            window.setTimeout(() => setAc(null), 160);
          }}
          spellCheck={false}
          autoCapitalize="off"
          autoComplete="off"
          autoCorrect="off"
          aria-label="Blood code editor"
          className="code-input blood-editor-metrics absolute inset-0 h-full w-full resize-none overflow-auto bg-transparent p-4 text-transparent caret-[#dc1f3a] focus:outline-none blood-ltr"
        />

        {/* Inline Autocomplete Popup */}
        {ac && (
          <div
            role="listbox"
            aria-label="Code completions"
            style={{ top: ac.top, left: ac.left }}
            className="absolute z-30 w-[300px] max-w-[92%] rounded-[2px] border border-[#262626] bg-[#141414] overflow-hidden"
          >
            <div className="max-h-[210px] overflow-y-auto divide-y divide-[#1f1f1f]">
              {ac.items.map((item, idx) => {
                const active = idx === ac.index;
                const badge = KIND_BADGE[item.kind];
                return (
                  <button
                    key={item.label}
                    type="button"
                    role="option"
                    aria-selected={active}
                    onMouseDown={(e) => {
                      e.preventDefault();
                      applyCompletion(item);
                    }}
                    onMouseEnter={() => setAc((cur) => (cur ? { ...cur, index: idx } : null))}
                    className={`w-full px-2.5 py-1.5 text-left flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                      active ? 'bg-[#0a0a0a] text-white' : 'text-[#8a8a8a] hover:bg-[#1a1a1a] hover:text-white'
                    }`}
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <span className={`font-mono text-[10px] uppercase shrink-0 w-6 ${badge.cls}`}>
                        {badge.short}
                      </span>
                      <span className="font-mono text-xs truncate">{item.label}</span>
                    </div>
                    <span className="font-mono text-[10px] text-[#686868] truncate max-w-[115px] shrink-0">
                      {item.detail}
                    </span>
                  </button>
                );
              })}
            </div>
            <div className="px-2.5 py-1.5 border-t border-[#242424] bg-[#0a0a0a] flex items-center justify-between gap-2 text-[10px] text-[#8a8a8a]">
              <span className="truncate" dir={lang === 'fa' ? 'rtl' : 'ltr'}>
                <BidiText
                  text={(lang === 'fa' ? ac.items[ac.index]?.docFa : ac.items[ac.index]?.docEn) ?? ''}
                />
              </span>
              <span className="font-mono text-[#686868] shrink-0">tab</span>
            </div>
          </div>
        )}
      </div>

      {/* Live Hover Tooltip */}
      {hover && !ac && (
        <div
          onMouseEnter={() => setHoverPinned(true)}
          onMouseLeave={() => {
            setHoverPinned(false);
            setHover(null);
          }}
          style={{ left: hover.x, top: hover.y }}
          className="absolute z-40 w-[320px] max-w-[90%] rounded-[2px] border border-[#262626] bg-[#141414] p-3 space-y-2"
        >
          {hover.diag ? (
            <>
              <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
                <Stamp
                  seed={hover.diag.severity === 'error' ? 1 : 3}
                  tone={hover.diag.severity === 'error' ? 'crimson' : 'muted'}
                >
                  {hover.diag.severity} {hover.diag.code}
                </Stamp>
                <span className="text-[#686868] tabular-nums">
                  L{hover.diag.line}:{hover.diag.col}
                </span>
              </div>
              <p className="text-xs text-white leading-relaxed">{hover.diag.message}</p>
              {hover.diag.hint && (
                <p className="text-[11px] text-[#8a8a8a] leading-relaxed">{hover.diag.hint}</p>
              )}
              {hover.diag.quickFix && onApplyQuickFix && (
                <button
                  type="button"
                  onClick={() => {
                    onApplyQuickFix(hover.diag!);
                    setHoverPinned(false);
                    setHover(null);
                  }}
                  className="ink-crimson-btn inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] cursor-pointer"
                >
                  <Wrench className="w-3 h-3" />
                  <span>{hover.diag.quickFix.label}</span>
                </button>
              )}
            </>
          ) : hover.doc ? (
            <>
              <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
                <span className="text-white font-semibold">{hover.doc.title}</span>
                <span className={`uppercase text-[10px] ${KIND_BADGE[hover.doc.kind].cls}`}>
                  {hover.doc.kind}
                </span>
              </div>
              <code className="block rounded-[2px] bg-[#0a0a0a] px-2 py-1 font-mono text-[11px] text-[#d1bc8c] break-all">
                {hover.doc.signature}
              </code>
              <p
                dir={lang === 'fa' ? 'rtl' : 'ltr'}
                className={`text-xs text-[#8a8a8a] leading-relaxed ${
                  lang === 'fa' ? 'text-right' : 'text-left'
                }`}
              >
                <BidiText text={lang === 'fa' ? hover.doc.docFa : hover.doc.docEn} />
              </p>
            </>
          ) : null}
        </div>
      )}
    </div>
  );
}
