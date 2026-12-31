import { Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { AutoTermText } from '../components/AutoTermText';
import { CodeBlock } from '../components/CodeBlock';
import { RunResultSummary } from '../components/RunOutputPanel';
import { SectionLayout } from '../components/SectionLayout';
import { DOC_ENTRIES, type DocEntry } from '../data/docsRef';
import { runGoWithApi } from '../lib/remoteRunner';
import { playFeedbackTone } from '../lib/sound';
import type { GoRunResult, Lang } from '../types';

interface DocsViewProps {
  lang: Lang;
  onOpenInPlayground: (code: string) => void;
}

const PACKAGES: ('all' | DocEntry['pkg'])[] = [
  'all',
  'fmt',
  'strings',
  'strconv',
  'slices',
  'maps',
  'errors',
  'sync',
  'cli',
];

export function DocsView({ lang, onOpenInPlayground }: DocsViewProps) {
  const [pkg, setPkg] = useState<'all' | DocEntry['pkg']>('all');
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Record<string, GoRunResult>>({});
  const [runningIds, setRunningIds] = useState<Record<string, boolean>>({});

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return DOC_ENTRIES.filter((entry) => {
      if (pkg !== 'all' && entry.pkg !== pkg) return false;
      if (!q) return true;
      return (
        entry.signature.toLowerCase().includes(q) ||
        entry.title[lang].toLowerCase().includes(q) ||
        entry.summary[lang].toLowerCase().includes(q) ||
        entry.pkg.includes(q)
      );
    });
  }, [lang, pkg, query]);

  const handleRun = async (entry: DocEntry) => {
    setRunningIds((prev) => ({ ...prev, [entry.id]: true }));
    const res = await runGoWithApi(entry.snippet, { mode: 'run' });
    setRunningIds((prev) => ({ ...prev, [entry.id]: false }));
    setResults((prev) => ({ ...prev, [entry.id]: res }));
    playFeedbackTone(res.ok ? 'pass' : 'fail');
  };

  return (
    <SectionLayout className="py-10 space-y-8">
      <div className="space-y-2 border-b border-[#191919] pb-6">
        <div className="font-code text-xs text-[#5ea4b8]">DOCS & STDLIB REFERENCE</div>
        <h1 className="text-2xl font-bold text-white">
          {lang === 'fa' ? 'مرجع کتابخانه استاندارد و دستورهای Go' : 'Go Standard Library & CLI Reference'}
        </h1>
        <p className="text-xs leading-relaxed text-[#8a8a8a] max-w-[66ch]">
          {lang === 'fa'
            ? 'این محیط از یک مفسر آموزشی سریع در مرورگر استفاده می‌کند (نه کامپایلر بومی gc) و پرکاربردترین توابع fmt، strings، strconv، slices، maps، errors، sync و time را بدون اینترنت اجرا می‌کند.'
            : 'This reference runs inside our fast offline educational Go runtime in your browser (not native `gc`), supporting core `fmt`, `strings`, `strconv`, `slices`, `maps`, `errors`, `sync`, `math`, and `time` packages.'}
        </p>
      </div>

      {/* Filters & Search */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-1.5" dir="ltr">
          {PACKAGES.map((p) => {
            const active = p === pkg;
            return (
              <button
                key={p}
                type="button"
                onClick={() => setPkg(p)}
                className={`rounded-[2px] border px-2.5 py-1 font-code text-xs cursor-pointer transition-colors ${
                  active
                    ? 'border-[#5ea4b8] bg-[#141414] text-white'
                    : 'border-[#202020] text-[#8a8a8a] hover:text-white'
                }`}
              >
                {p}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2 rounded-[2px] border border-[#262626] bg-[#0e0e0e] px-3 py-1.5 sm:w-72">
          <Search className="h-3.5 w-3.5 text-[#5ea4b8] shrink-0" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={lang === 'fa' ? 'جستجو در مستندات...' : 'Search stdlib & CLI...'}
            className="w-full bg-transparent text-xs text-white placeholder-[#686868] outline-none"
          />
        </div>
      </div>

      {/* Entries */}
      <div className="space-y-8">
        {filtered.map((entry) => (
          <article key={entry.id} className="space-y-3 border-b border-[#181818] pb-8 last:border-0">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="text-base font-semibold text-white">{entry.title[lang]}</h2>
              <span dir="ltr" className="font-code text-xs text-[#5ea4b8]">
                pkg: {entry.pkg}
              </span>
            </div>

            <div dir="ltr" className="font-code text-xs text-[#a8a195] break-words overflow-x-auto">
              {entry.signature}
            </div>

            <p className="text-sm leading-relaxed text-[#bdbdbd]">
              <AutoTermText text={entry.summary[lang]} lang={lang} />
            </p>

            <CodeBlock
              code={entry.snippet}
              lang={lang}
              compact
              running={!!runningIds[entry.id]}
              onRun={() => handleRun(entry)}
              onTryInPlayground={() => onOpenInPlayground(entry.snippet)}
            />

            {results[entry.id] && <RunResultSummary result={results[entry.id]} lang={lang} />}
          </article>
        ))}
      </div>
    </SectionLayout>
  );
}
