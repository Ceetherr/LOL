import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import type { ExamplePreset, Lang } from '../types';
import { EXAMPLE_PRESETS } from '../data/examples';
import { t } from '../data/translations';
import { CodeBlock } from '../utils/highlight';
import { BidiText } from '../utils/bidi';
import { Stamp } from './InkMarks';

export function ExamplesView({
  lang,
  onOpenPreset,
}: {
  lang: Lang;
  onOpenPreset: (preset: ExamplePreset) => void;
}) {
  const copy = t(lang).examples;
  const isFa = lang === 'fa';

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

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {EXAMPLE_PRESETS.map((preset, idx) => {
          const jsFile = preset.files.find((f) => f.language === 'js') ?? preset.files[0];
          const preview = jsFile.content.split('\n').slice(0, 9).join('\n');
          return (
            <article
              key={preset.id}
              className="border-t border-[#262626] pt-5 flex flex-col gap-3"
            >
              <div className="flex items-center justify-between gap-3">
                <Stamp
                  seed={((idx % 5) + 1) as 1 | 2 | 3 | 4 | 5}
                  variant="muted"
                  className="text-[10.5px]"
                >
                  <BidiText text={preset.category[lang]} />
                </Stamp>
                <span className="font-mono-code text-[11px] text-[#686868]">
                  {preset.files.map((f) => f.name).join(' · ')}
                </span>
              </div>

              <h2 className="text-[18px] font-bold text-white m-0">
                <BidiText text={preset.title[lang]} />
              </h2>
              <p className="text-[13px] text-[#a8a195] leading-relaxed m-0">
                <BidiText text={preset.description[lang]} />
              </p>

              <CodeBlock code={preview} className="!p-3 !text-[11.5px] flex-1" />

              <div>
                <button
                  type="button"
                  onClick={() => onOpenPreset(preset)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#d1bc8c] text-[#0a0a0a] font-bold text-[12px] hover:bg-[#e0ce9f] cursor-pointer"
                >
                  {copy.openBtn}
                  <ArrowUpRight size={14} />
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
