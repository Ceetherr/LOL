import { useState } from 'react';
import { BidiText } from '../components/BidiText';
import { CodeBlock } from '../components/CodeBlock';
import { RunResultSummary } from '../components/RunOutputPanel';
import { SectionLayout } from '../components/SectionLayout';
import { CURATED_EXAMPLES } from '../data/examples';
import { runGoWithApi } from '../lib/remoteRunner';
import { playFeedbackTone } from '../lib/sound';
import type { GoRunResult, Lang } from '../types';

interface ExamplesViewProps {
  lang: Lang;
  onOpenInPlayground: (code: string) => void;
}

export function ExamplesView({ lang, onOpenInPlayground }: ExamplesViewProps) {
  const [results, setResults] = useState<Record<string, GoRunResult>>({});
  const [runningIds, setRunningIds] = useState<Record<string, boolean>>({});

  const runSnippet = async (id: string, code: string) => {
    setRunningIds((prev) => ({ ...prev, [id]: true }));
    const res = await runGoWithApi(code, { mode: 'run' });
    setRunningIds((prev) => ({ ...prev, [id]: false }));
    setResults((prev) => ({ ...prev, [id]: res }));
    playFeedbackTone(res.ok ? 'pass' : 'fail');
  };

  return (
    <SectionLayout className="py-10 space-y-8">
      <div className="space-y-2 border-b border-[#191919] pb-6">
        <div className="font-code text-xs text-[#5ea4b8]">CURATED GO EXAMPLES</div>
        <h1 className="text-2xl font-bold text-white">
          {lang === 'fa' ? 'مثال‌های برگزیده و آماده اجرا' : 'Curated Runnable Go Programs'}
        </h1>
        <p className="text-xs leading-relaxed text-[#8a8a8a] max-w-[60ch]">
          {lang === 'fa'
            ? 'هر برنامه را مستقیماً همین‌جا اجرا کنید یا برای ویرایش و دیباگ کامل به پلی‌گراند بفرستید.'
            : 'Run any example right here in one click or send it directly into the multi-file Playground.'}
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        {CURATED_EXAMPLES.map((ex) => (
          <div key={ex.id} className="min-w-0 space-y-3 border-b border-[#181818] pb-6">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-base font-semibold text-white">{ex.title[lang]}</h2>
              <span className={`text-[11px] text-[#5ea4b8] ${lang === 'en' ? 'font-code' : ''}`}>
                {ex.category[lang]}
              </span>
            </div>
            <p className="text-xs text-[#8a8a8a]">
              <BidiText text={ex.description[lang]} />
            </p>
            <CodeBlock
              code={ex.code}
              lang={lang}
              compact
              running={!!runningIds[ex.id]}
              onRun={() => runSnippet(ex.id, ex.code)}
              onTryInPlayground={() => onOpenInPlayground(ex.code)}
            />
            {results[ex.id] && <RunResultSummary result={results[ex.id]} lang={lang} />}
          </div>
        ))}
      </div>
    </SectionLayout>
  );
}
