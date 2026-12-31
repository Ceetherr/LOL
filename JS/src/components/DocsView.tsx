import React, { useMemo, useState } from 'react';
import { ExternalLink, Play, Search } from 'lucide-react';
import type { DocEntry, ExecutionResult, Lang } from '../types';
import { DOC_ENTRIES } from '../data/docs';
import { t } from '../data/translations';
import { CodeBlock } from '../utils/highlight';
import { BidiText } from '../utils/bidi';
import { runJavaScript } from '../runner/jsRunner';
import { OutputPanel } from './OutputPanel';

const CATEGORIES: Array<{ id: 'all' | DocEntry['category']; label: string }> = [
  { id: 'all', label: 'All' },
  { id: 'syntax', label: 'syntax' },
  { id: 'types', label: 'types' },
  { id: 'strings', label: 'strings' },
  { id: 'arrays', label: 'arrays' },
  { id: 'objects', label: 'objects' },
  { id: 'functions', label: 'functions' },
  { id: 'dom', label: 'dom' },
  { id: 'async', label: 'async' },
  { id: 'errors', label: 'errors' },
];

export function DocsView({
  lang,
  onOpenInPlayground,
}: {
  lang: Lang;
  onOpenInPlayground: (code: string) => void;
}) {
  const copy = t(lang).docs;
  const isFa = lang === 'fa';
  const [query, setQuery] = useState('');
  const [cat, setCat] = useState<'all' | DocEntry['category']>('all');
  const [runResults, setRunResults] = useState<Record<string, ExecutionResult>>({});

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return DOC_ENTRIES.filter((entry) => {
      const catOk = cat === 'all' || entry.category === cat;
      const qOk =
        !q ||
        entry.title.toLowerCase().includes(q) ||
        entry.signature.toLowerCase().includes(q) ||
        entry.summary.en.toLowerCase().includes(q) ||
        entry.summary.fa.toLowerCase().includes(q);
      return catOk && qOk;
    });
  }, [query, cat]);

  const handleRun = async (entry: DocEntry) => {
    const res = await runJavaScript(entry.example, { enableTrace: false });
    setRunResults((prev) => ({ ...prev, [entry.id]: res }));
  };

  return (
    <div className="ink-container py-8 sm:py-10 space-y-8 ink-fade-in">
      <header className="space-y-2 border-b border-[#262626] pb-6">
        <h1
          className={`text-[30px] sm:text-[38px] text-[#d1bc8c] m-0 ${
            isFa ? 'font-display-fa' : 'font-display-en uppercase'
          }`}
        >
          {copy.title}
        </h1>
        <p className="text-[14px] text-[#8a8a8a] m-0">{copy.subtitle}</p>
      </header>

      {/* Search + filter */}
      <div className="space-y-4">
        <div className="relative max-w-[460px]">
          <Search
            size={15}
            className={`absolute top-1/2 -translate-y-1/2 text-[#686868] ${
              isFa ? 'right-3' : 'left-3'
            }`}
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={copy.searchPlaceholder}
            className={`w-full bg-[#141414] border border-[#262626] py-2.5 text-[13px] text-white outline-none focus:border-[#d1bc8c] ${
              isFa ? 'pr-9 pl-3' : 'pl-9 pr-3'
            }`}
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {CATEGORIES.map((c) => {
            const active = cat === c.id;
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => setCat(c.id)}
                className={`px-3 py-1.5 text-[11.5px] font-mono-code border cursor-pointer transition-colors ${
                  active
                    ? 'border-[#d1bc8c] bg-[#d1bc8c] text-[#0a0a0a] font-bold'
                    : 'border-[#262626] text-[#8a8a8a] hover:text-white hover:border-[#444]'
                }`}
              >
                {c.id === 'all' ? copy.all : c.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Reference list */}
      {filtered.length === 0 ? (
        <p className="text-[13.5px] text-[#686868]">{copy.noResults}</p>
      ) : (
        <div className="space-y-8">
          {filtered.map((entry) => (
            <article
              key={entry.id}
              className="border-t border-[#262626] pt-6 space-y-3"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <div className="space-y-1">
                  <h2 className="font-mono-code text-[18px] text-white m-0">
                    {entry.title}
                  </h2>
                  <p className="font-mono-code text-[11.5px] text-[#d1bc8c] m-0" dir="ltr">
                    {entry.signature}
                  </p>
                </div>
                <div className="flex items-center gap-3 text-[12px]">
                  <span className="font-mono-code text-[#686868]">{entry.category}</span>
                  <a
                    href={`https://developer.mozilla.org/en-US/docs/${entry.mdnPath}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-[#8a8a8a] hover:text-[#d1bc8c]"
                  >
                    {copy.mdnLink}
                    <ExternalLink size={11} />
                  </a>
                </div>
              </div>

              <p className="text-[13.5px] text-[#e8dec5] max-w-[70ch] m-0">
                <BidiText text={entry.summary[lang]} />
              </p>

              <CodeBlock code={entry.example} className="!p-3 !text-[12px]" />

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => handleRun(entry)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#d1bc8c] text-[#0a0a0a] font-bold text-[12px] hover:bg-[#e0ce9f] cursor-pointer"
                >
                  <Play size={12} />
                  {copy.runSnippet}
                </button>
                <button
                  type="button"
                  onClick={() => onOpenInPlayground(entry.example)}
                  className="text-[12px] text-[#8a8a8a] hover:text-[#d1bc8c] cursor-pointer"
                >
                  {copy.openPlayground}
                </button>
              </div>

              {runResults[entry.id] && (
                <OutputPanel result={runResults[entry.id]} lang={lang} />
              )}
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
