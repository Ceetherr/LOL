import { useState } from 'react';
import { BLOOD_PRESETS, type BloodPreset } from '../data/presets';
import { runBloodCode, type RunResult } from '../lib/bloodEngine';
import { useI18n } from '../lib/i18n';
import { BLOOD_VERSION } from '../lib/bloodMeta';
import { BloodCodeView } from './BloodCodeView';
import { InkTabs, SectionLayout, Stamp } from './InkPrimitives';

const CATEGORIES: Array<'All' | BloodPreset['category']> = [
  'All',
  'Basics',
  'Effects',
  'Errors',
  'Testing',
  'Diagnostics',
];

interface ExamplesViewProps {
  onOpenPreset: (presetId: string) => void;
}

export function ExamplesView({ onOpenPreset }: ExamplesViewProps) {
  const { t, lang } = useI18n();
  const [filter, setFilter] = useState<'All' | BloodPreset['category']>('All');
  const [results, setResults] = useState<Record<string, RunResult>>({});
  const [hitMap, setHitMap] = useState<Record<string, number>>({});

  const visible = filter === 'All' ? BLOOD_PRESETS : BLOOD_PRESETS.filter((p) => p.category === filter);

  const handleQuickRun = (preset: BloodPreset) => {
    const res = runBloodCode(preset.code, preset.defaultMode);
    setResults((prev) => ({ ...prev, [preset.id]: res }));
    setHitMap((prev) => ({ ...prev, [preset.id]: (prev[preset.id] || 0) + 1 }));
  };

  return (
    <SectionLayout
      title={lang === 'fa' ? t.examples.title : 'EXAMPLES'}
      description={
        <p>
          {lang === 'fa'
            ? 'مجموعه کدهای واقعی و قابل اجرا برای آشنایی با Blood، مجوزها و تست‌های ایزوله.'
            : 'runnable Blood snippets covering effects, exhaustive matching, testing, and live diagnostics.'}
        </p>
      }
      className="animate-panel-in"
    >
      <div className="space-y-12">
        <InkTabs
          ariaLabel="Filter examples by category"
          activeId={filter}
          onChange={setFilter}
          tabs={CATEGORIES.map((cat) => ({
            id: cat,
            label: cat === 'All' ? t.examples.all : cat,
          }))}
        />

        <div className="space-y-16">
          {visible.map((preset, idx) => {
            const res = results[preset.id];
            const seed = ((idx % 5) + 1) as 1 | 2 | 3 | 4 | 5;
            return (
              <article key={preset.id} className="space-y-5">
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-3 text-[12px]">
                    <Stamp seed={seed}>{preset.category}</Stamp>
                    <span dir="ltr" className="text-[#686868]">
                      {preset.filename}
                    </span>
                    <span
                      dir="ltr"
                      className={`font-mono text-[10px] uppercase tracking-[0.14em] ${
                        preset.verification === 'verified' ? 'text-[#d1bc8c]' : 'text-[#8a8a8a]'
                      }`}
                    >
                      {preset.verification === 'verified'
                        ? `verified · ${BLOOD_VERSION}`
                        : 'unverified'}
                    </span>
                  </div>
                  <h2 className="text-[#ffffff] font-medium">
                    {lang === 'fa' ? preset.title : preset.title.toLowerCase()}
                  </h2>
                  <p className="text-[#8a8a8a] max-w-[65ch]">
                    {lang === 'fa' ? preset.summary : preset.summary.toLowerCase()}
                  </p>
                </div>

                {/* Boxless printed code with clean flat actions */}
                <BloodCodeView code={preset.code} showLineNumbers={false} />

                <div dir="ltr" className="bg-[#0f0f0f] border-l-2 border-[#2a2a2a] px-4 py-2.5 text-[12px] blood-ltr">
                  <div className="text-[10px] uppercase tracking-[0.16em] text-[#686868] mb-1">
                    {preset.verification === 'verified'
                      ? `stored output · verified ${BLOOD_VERSION}`
                      : 'expected output · unverified'}
                  </div>
                  <pre className="text-[#d4d4d4] font-mono whitespace-pre-wrap">{preset.storedOutput}</pre>
                </div>

                {res && (
                  <div
                    key={hitMap[preset.id]}
                    dir="ltr"
                    className="bg-[#141414] rounded-[2px] px-4 py-3.5 text-[12.5px] space-y-2 blood-ltr animate-panel-in"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <Stamp seed={res.ok ? 2 : 3} tone={res.ok ? 'white' : 'crimson'} hit>
                        {res.ok
                          ? `SIMULATED ${res.mode.toUpperCase()}`
                          : `${res.diagnostics.filter((d) => d.severity === 'error').length} DIAGNOSTICS`}
                      </Stamp>
                      <span className="text-[#686868] tabular-nums">{res.durationMs}ms · simulator</span>
                    </div>
                    {res.stdout.length > 0 && (
                      <pre className="text-[#ffffff] whitespace-pre-wrap">{res.stdout.join('\n')}</pre>
                    )}
                    {res.tests.length > 0 && (
                      <div className="text-[#d1bc8c]">
                        {res.tests.map((testItem) => `pass  ${testItem.name}`).join('\n')}
                      </div>
                    )}
                    {res.stderr.length > 0 && (
                      <pre className="text-[#dc1f3a] whitespace-pre-wrap">{res.stderr.slice(0, 3).join('\n')}</pre>
                    )}
                  </div>
                )}

                <div className="flex flex-wrap items-center gap-6 text-[13px]">
                  <button
                    type="button"
                    onClick={() => handleQuickRun(preset)}
                    className="text-[#dc1f3a] hover:text-[#f23652] transition-colors cursor-pointer"
                  >
                    {lang === 'fa'
                      ? `${t.examples.runPrefix} ${preset.defaultMode}`
                      : `run ${preset.defaultMode}`}
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenPreset(preset.id)}
                    className="text-[#8a8a8a] hover:text-[#ffffff] transition-colors cursor-pointer"
                  >
                    {lang === 'fa' ? t.examples.editInPlayground : 'open in playground'} ↗
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </SectionLayout>
  );
}
