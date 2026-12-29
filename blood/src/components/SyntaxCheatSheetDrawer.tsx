import { useEffect, useMemo, useRef, useState } from 'react';
import { Check, Copy, Plus, Search, X } from 'lucide-react';
import { BLOOD_CHEAT_SHEET, CHEAT_CATEGORIES, type CheatCategory } from '../data/cheatSheet';
import { BLOOD_GLOSSARY, GLOSSARY_CATEGORY_LABELS, type GlossaryCategory } from '../data/glossary';
import { tokenizeBloodLine, type BloodTokenKind } from '../lib/bloodEngine';
import { useI18n } from '../lib/i18n';
import { InkTabs, Stamp } from './InkPrimitives';
import { BidiText } from './BidiText';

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

interface SyntaxCheatSheetDrawerProps {
  open: boolean;
  onClose: () => void;
  /** Provided when opened from the Playground so users can insert snippets directly */
  onInsert?: (snippet: string) => void;
  initialTab?: 'snippets' | 'glossary';
  initialQuery?: string;
}

export function SyntaxCheatSheetDrawer({
  open,
  onClose,
  onInsert,
  initialTab = 'snippets',
  initialQuery = '',
}: SyntaxCheatSheetDrawerProps) {
  const { t, lang, isRtl } = useI18n();
  const isFa = lang === 'fa';
  const [drawerTab, setDrawerTab] = useState<'snippets' | 'glossary'>(initialTab);
  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState<'All' | CheatCategory>('All');
  const [glossaryCat, setGlossaryCat] = useState<'all' | GlossaryCategory>('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [insertedId, setInsertedId] = useState<string | null>(null);
  const searchRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    setDrawerTab(initialTab);
    if (initialQuery) setQuery(initialQuery);
  }, [open, initialTab, initialQuery]);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      searchRef.current?.focus();
    }, 60);

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKey);
    };
  }, [open, onClose]);

  const filteredSnippets = useMemo(() => {
    const q = query.trim().toLowerCase();
    return BLOOD_CHEAT_SHEET.filter((item) => {
      if (category !== 'All' && item.category !== category) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.note.toLowerCase().includes(q) ||
        item.code.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
      );
    });
  }, [query, category]);

  const filteredGlossary = useMemo(() => {
    const q = query.trim().toLowerCase();
    return BLOOD_GLOSSARY.filter((entry) => {
      if (glossaryCat !== 'all' && entry.category !== glossaryCat) return false;
      if (!q) return true;
      return (
        entry.term.toLowerCase().includes(q) ||
        (entry.aliases?.some((a) => a.toLowerCase().includes(q)) ?? false) ||
        entry.shortEn.toLowerCase().includes(q) ||
        entry.shortFa.toLowerCase().includes(q) ||
        entry.detailEn.toLowerCase().includes(q) ||
        entry.detailFa.toLowerCase().includes(q)
      );
    });
  }, [query, glossaryCat]);

  if (!open) return null;

  const categoryTabs = CHEAT_CATEGORIES.map((cat) => ({ id: cat, label: cat }));
  const glossaryTabs: Array<{ id: 'all' | GlossaryCategory; label: string }> = (
    ['all', 'core', 'memory', 'testing', 'types', 'tools'] as const
  ).map((cat) => ({
    id: cat,
    label: isFa ? GLOSSARY_CATEGORY_LABELS[cat].fa : GLOSSARY_CATEGORY_LABELS[cat].en,
  }));

  const handleCopy = async (id: string, code: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId((cur) => (cur === id ? null : cur)), 1500);
    } catch {
      setCopiedId(null);
    }
  };

  const handleInsert = (id: string, code: string) => {
    if (!onInsert) return;
    onInsert(code);
    setInsertedId(id);
    window.setTimeout(() => setInsertedId((cur) => (cur === id ? null : cur)), 1400);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Blood quick reference and glossary"
    >
      <div onClick={onClose} className="absolute inset-0 bg-black/80 transition-opacity" />

      <aside
        className={`relative z-10 flex h-full w-full max-w-[580px] flex-col bg-[#0a0a0a] animate-panel-in ${
          isRtl ? 'border-r' : 'border-l'
        } border-[#242424]`}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 px-6 py-5 border-b border-[#1c1c1c]">
          <div className="space-y-3">
            <div>
              <p className="text-[11px] text-[#dc1f3a] uppercase tracking-[0.05em]">
                {drawerTab === 'glossary'
                  ? isFa
                    ? 'فرهنگ اصطلاحات ساده'
                    : 'plain-language reference'
                  : t.cheatSheet.eyebrow}
              </p>
              <h2 className="mt-1 ink-section-title">
                {drawerTab === 'glossary'
                  ? isFa
                    ? 'واژه‌نامه فنی'
                    : 'GLOSSARY'
                  : t.cheatSheet.title}
              </h2>
            </div>

            <InkTabs
              ariaLabel="Reference mode"
              activeId={drawerTab}
              onChange={(tab) => {
                setDrawerTab(tab);
                setQuery('');
              }}
              tabs={[
                { id: 'snippets', label: isFa ? 'برگه تقلب' : 'SNIPPETS' },
                { id: 'glossary', label: isFa ? `واژه‌نامه (${BLOOD_GLOSSARY.length})` : `GLOSSARY (${BLOOD_GLOSSARY.length})` },
              ]}
            />
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close reference drawer"
            className="inline-flex h-8 w-8 items-center justify-center text-[#8a8a8a] hover:text-white transition-colors cursor-pointer shrink-0"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Search & category ink tabs */}
        <div className="space-y-4 px-6 py-4 border-b border-[#1c1c1c]">
          <div className="relative">
            <Search
              className={`pointer-events-none absolute top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#686868] ${
                isRtl ? 'right-3' : 'left-3'
              }`}
            />
            <input
              ref={searchRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                drawerTab === 'glossary'
                  ? isFa
                    ? 'جستجو مثل LLVM، GC، MemFs، lifetime...'
                    : 'search LLVM, GC, LLM, MemFs, lifetime...'
                  : t.cheatSheet.searchPlaceholder
              }
              aria-label="Search reference drawer"
              className={`h-10 w-full rounded-[2px] border-0 bg-[#141414] text-sm text-white placeholder:text-[#686868] focus:outline-none ${
                isRtl ? 'pr-9 pl-3' : 'pl-9 pr-3'
              }`}
            />
          </div>

          {drawerTab === 'snippets' ? (
            <InkTabs
              tabs={categoryTabs}
              activeId={category}
              onChange={setCategory}
              ariaLabel="Cheat sheet categories"
            />
          ) : (
            <InkTabs
              tabs={glossaryTabs}
              activeId={glossaryCat}
              onChange={setGlossaryCat}
              ariaLabel="Glossary categories"
            />
          )}
        </div>

        {/* Scrollable list */}
        <div className="flex-1 overflow-y-auto px-6 py-2 divide-y divide-[#1a1a1a]">
          {drawerTab === 'snippets' ? (
            filteredSnippets.length === 0 ? (
              <div className="py-12 text-start">
                <p className="text-sm text-[#8a8a8a]">
                  {t.cheatSheet.noMatches} &quot;{query}&quot;.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setQuery('');
                    setCategory('All');
                  }}
                  className="mt-3 text-sm text-[#dc1f3a] hover:text-[#f23652] cursor-pointer"
                >
                  {t.cheatSheet.resetFilters}
                </button>
              </div>
            ) : (
              filteredSnippets.map((item, idx) => {
                const seed = ((idx % 5) + 1) as 1 | 2 | 3 | 4 | 5;
                return (
                  <div key={item.id} className="py-5 space-y-3">
                    <div className="flex items-start justify-between gap-4">
                      <div className="min-w-0 space-y-1.5">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <Stamp seed={seed} tone={idx % 2 === 0 ? 'crimson' : 'muted'}>
                            {item.category}
                          </Stamp>
                          <span className="text-white font-medium text-sm">{item.title}</span>
                        </div>
                        <p className="text-sm leading-[1.6] text-[#8a8a8a]">{item.note}</p>
                      </div>

                      <div className="flex items-center gap-3 shrink-0 pt-0.5 text-xs">
                        {onInsert && (
                          <button
                            type="button"
                            onClick={() => handleInsert(item.id, item.code)}
                            className="inline-flex items-center gap-1 text-[#dc1f3a] hover:text-[#f23652] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            {insertedId === item.id ? (
                              <>
                                <Check className="h-3.5 w-3.5 text-white" />
                                <span className="text-white">{t.cheatSheet.added}</span>
                              </>
                            ) : (
                              <>
                                <Plus className="h-3.5 w-3.5" />
                                <span>{t.cheatSheet.insert}</span>
                              </>
                            )}
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => handleCopy(item.id, item.code)}
                          aria-label={`Copy ${item.title}`}
                          className="inline-flex items-center gap-1 text-[#8a8a8a] hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          {copiedId === item.id ? (
                            <>
                              <Check className="h-3.5 w-3.5 text-white" />
                              <span className="text-white">{t.cheatSheet.copied}</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" />
                              <span>{t.cheatSheet.copy}</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>

                    <div dir="ltr" className="overflow-x-auto bg-[#141414]/60 px-3.5 py-2.5 rounded-[2px]">
                      <pre className="font-mono text-[13px] leading-[1.7] m-0 whitespace-pre blood-ltr">
                        {item.code.split('\n').map((line, lIdx) => (
                          <div key={lIdx} className="min-h-[20px]">
                            {tokenizeBloodLine(line).map((tok, tIdx) => (
                              <span key={tIdx} className={TOKEN_CLASS[tok.kind]}>
                                {tok.value}
                              </span>
                            ))}
                          </div>
                        ))}
                      </pre>
                    </div>
                  </div>
                );
              })
            )
          ) : filteredGlossary.length === 0 ? (
            <div className="py-12 text-start">
              <p className="text-sm text-[#8a8a8a]">
                {isFa ? 'اصطلاحی پیدا نشد برای' : 'no terms matched'} &quot;{query}&quot;.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setGlossaryCat('all');
                }}
                className="mt-3 text-sm text-[#dc1f3a] hover:text-[#f23652] cursor-pointer"
              >
                {t.cheatSheet.resetFilters}
              </button>
            </div>
          ) : (
            filteredGlossary.map((entry, idx) => {
              const seed = ((idx % 5) + 1) as 1 | 2 | 3 | 4 | 5;
              return (
                <div key={entry.id} className="py-5 space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span dir="ltr" className="font-mono text-sm font-semibold text-white blood-ltr">
                        {entry.term}
                      </span>
                      {entry.aliases && entry.aliases.length > 0 && (
                        <span dir="ltr" className="text-[11px] text-[#686868] blood-ltr">
                          ({entry.aliases.slice(0, 2).join(', ')})
                        </span>
                      )}
                    </div>
                    <Stamp seed={seed} tone={entry.category === 'memory' ? 'crimson' : entry.category === 'testing' ? 'white' : 'muted'}>
                      {isFa ? GLOSSARY_CATEGORY_LABELS[entry.category].fa : entry.category}
                    </Stamp>
                  </div>

                  <p className="text-sm text-white leading-[1.6]">
                    <BidiText text={isFa ? entry.shortFa : entry.shortEn} />
                  </p>
                  <p className="text-xs text-[#8a8a8a] leading-[1.7]">
                    <BidiText text={isFa ? entry.detailFa : entry.detailEn} />
                  </p>
                  <p className="text-xs text-[#d1bc8c] leading-[1.6]">
                    {isFa ? 'مثال ساده: ' : 'analogy: '}
                    <BidiText text={isFa ? entry.analogyFa : entry.analogyEn} />
                  </p>
                  {entry.example && (
                    <pre dir="ltr" className="font-mono text-[12px] leading-[1.65] bg-[#141414]/70 px-3 py-2 rounded-[2px] text-[#a8a195] overflow-x-auto blood-ltr">
                      {entry.example}
                    </pre>
                  )}
                </div>
              );
            })
          )}
        </div>

        {/* Footer keyboard hint */}
        <div className="flex items-center justify-between gap-3 border-t border-[#1c1c1c] px-6 py-3 text-xs text-[#686868]">
          <span className="tabular-nums">
            {drawerTab === 'snippets'
              ? `${filteredSnippets.length} ${t.cheatSheet.entriesOf} ${BLOOD_CHEAT_SHEET.length}`
              : `${filteredGlossary.length} ${t.cheatSheet.entriesOf} ${BLOOD_GLOSSARY.length}`}
          </span>
          <span>{t.cheatSheet.footerHint}</span>
        </div>
      </aside>
    </div>
  );
}
