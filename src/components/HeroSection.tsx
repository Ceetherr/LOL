import type {Locale, PathGoalId} from '../data/languages';
import {getUiCopy} from '../data/content';
import {BrandMark} from './BrandMark';
import {HalftonePathMap} from './HalftonePathMap';
import {Stamp} from './Stamp';
import {BidiText} from './BidiText';

interface HeroSectionProps {
  locale: Locale;
  activePath: PathGoalId;
}

export function HeroSection({locale, activePath}: HeroSectionProps) {
  const copy = getUiCopy(locale);

  return (
    <section
      id="top"
      className="pt-12 pb-20 sm:pt-20 sm:pb-24 border-b border-[var(--hairline)]"
    >
      <div className="lol-container grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        <div className="lg:col-span-7 flex flex-col items-start">
          {/* Geometric emblem + LOL wordmark */}
          <div className="flex items-center gap-4 sm:gap-5 mb-5">
            <BrandMark className="h-12 w-12 sm:h-14 sm:w-14 shrink-0" />
            <div className="flex flex-col">
              <h1
                className={
                  locale === 'fa'
                    ? 'font-wordmark-fa text-[50px] sm:text-[64px] text-[#eae6df] tracking-normal'
                    : 'font-wordmark-en text-[54px] sm:text-[68px] text-[#eae6df]'
                }
                dir="ltr"
              >
                LOL
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-3 mb-7">
            <span
              className="text-[14px] sm:text-[15px] text-[#eae6df] font-mono-num tracking-[0.04em]"
              dir="ltr"
            >
              {copy.hero.wordmarkSub}
            </span>
            <span aria-hidden="true" className="text-[#686868]">
              ·
            </span>
            <Stamp seed={2} locale={locale}>
              {copy.hero.editionStamp}
            </Stamp>
          </div>

          {/* 3-4 short intro lines */}
          <div className="max-w-[54ch] space-y-1.5 text-[15px] sm:text-[16px] text-[#f4f4f2] mb-7">
            {copy.hero.lines.map((line, idx) => (
              <p key={idx} className="leading-[1.75]">
                <BidiText text={line} locale={locale} />
              </p>
            ))}
          </div>

          {/* One-line notice: first words #eae6df, rest grey */}
          <p className="text-[13px] mb-9 leading-relaxed">
            <span className="text-[#eae6df] font-bold">
              {copy.hero.noticeLead}
            </span>
            <span aria-hidden="true" className="mx-2 text-[#686868]">
              ·
            </span>
            <span className="text-[#8a8a8a]">{copy.hero.noticeRest}</span>
          </p>

          {/* Primary CTA + secondary text link */}
          <div className="flex flex-wrap items-center gap-6">
            <a
              href="#paths"
              className="inline-flex items-center justify-center min-h-[44px] px-6 py-2.5 bg-[#eae6df] text-[#0a0a0a] font-bold text-[14px] hover:bg-white transition-colors whitespace-nowrap shrink-0"
            >
              {copy.hero.primaryCta}
            </a>
            <a
              href="#languages"
              className="inline-flex items-center min-h-[44px] text-[14px] text-[#8a8a8a] hover:text-[#eae6df] border-b border-[#686868] hover:border-[#eae6df] transition-colors whitespace-nowrap shrink-0"
            >
              {copy.hero.secondaryCta}
            </a>
          </div>
        </div>

        {/* Halftone dot-matrix illustration dissolving into #0a0a0a */}
        <div className="lg:col-span-5 flex justify-center lg:justify-end">
          <HalftonePathMap activePath={activePath} />
        </div>
      </div>
    </section>
  );
}
