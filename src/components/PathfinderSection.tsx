import type {CSSProperties} from 'react';
import {ArrowUpRight} from 'lucide-react';
import {
  LANGUAGE_BY_ID,
  LEARNING_PATHS,
  type Locale,
  type PathGoalId,
} from '../data/languages';
import {STATUS_LABELS, getUiCopy} from '../data/content';
import {Stamp} from './Stamp';
import {BidiText} from './BidiText';

interface PathfinderSectionProps {
  locale: Locale;
  activePathId: PathGoalId;
  onSelectPath: (id: PathGoalId) => void;
}

export function PathfinderSection({
  locale,
  activePathId,
  onSelectPath,
}: PathfinderSectionProps) {
  const copy = getUiCopy(locale);
  const currentPath =
    LEARNING_PATHS.find((item) => item.id === activePathId) ??
    LEARNING_PATHS[0];

  return (
    <section
      id="paths"
      className="py-20 sm:py-24 border-b border-[var(--hairline)]"
    >
      <div className="lol-container">
        <div className="mb-10 max-w-2xl">
          <p className="text-[12px] text-[#8a8a8a] mb-2">
            {copy.pathfinder.kicker}
          </p>
          <h2 className="text-[26px] sm:text-[34px] font-bold text-[#eae6df] tracking-tight text-balance">
            {copy.pathfinder.heading}
          </h2>
        </div>

        {/* Flat text tabs with thin grey baseline and hand-inked active stroke */}
        <div
          role="tablist"
          aria-label={copy.pathfinder.heading}
          className="flex flex-wrap items-end gap-x-6 gap-y-2 border-b border-[var(--hairline)] mb-8"
        >
          {LEARNING_PATHS.map((path) => {
            const isActive = path.id === activePathId;
            return (
              <button
                key={path.id}
                type="button"
                role="tab"
                id={`tab-${path.id}`}
                aria-selected={isActive}
                aria-controls={`panel-${path.id}`}
                onClick={() => onSelectPath(path.id)}
                className={`relative cursor-pointer pb-3.5 pt-2 text-[14px] whitespace-nowrap shrink-0 transition-colors ${
                  isActive
                    ? 'text-[#eae6df] font-bold'
                    : 'text-[#8a8a8a] hover:text-[#f4f4f2]'
                }`}
              >
                <BidiText text={path.tabLabel[locale]} locale={locale} />
                {isActive && (
                  <span aria-hidden="true" className="tab-ink-stroke" />
                )}
              </button>
            );
          })}
        </div>

        {/* Active roadmap panel */}
        <div
          role="tabpanel"
          id={`panel-${currentPath.id}`}
          aria-labelledby={`tab-${currentPath.id}`}
          key={currentPath.id}
          className="animate-ink-in"
        >
          <p className="text-[15px] text-[#f4f4f2] max-w-[65ch] mb-8 leading-[1.8]">
            <BidiText text={currentPath.summary[locale]} locale={locale} />
          </p>

          <ol className="border-t border-[var(--hairline)]">
            {currentPath.steps.map((step, idx) => {
              const lang = LANGUAGE_BY_ID[step.languageId];
              if (!lang) return null;
              const isLive = lang.status === 'LIVE' && Boolean(lang.url);
              const stepNumber = String(idx + 1).padStart(2, '0');
              const rowStyle = {
                '--lang-accent': lang.accentColor,
              } as CSSProperties;

              return (
                <li
                  key={lang.id}
                  style={rowStyle}
                  className="path-step py-6 px-2 sm:px-3 grid grid-cols-1 md:grid-cols-12 gap-4 items-start md:items-center"
                >
                  <div className="md:col-span-3 flex items-center gap-3">
                    <span className="font-mono-num text-[12px] text-[#686868] w-6 shrink-0">
                      {stepNumber}
                    </span>
                    <span
                      aria-hidden="true"
                      className="h-2 w-2 rounded-full shrink-0"
                      style={{backgroundColor: lang.accentColor}}
                    />
                    <bdi
                      dir="ltr"
                      className="text-[16px] font-bold text-[#f4f4f2] font-mono-num"
                    >
                      {lang.name[locale]}
                    </bdi>
                  </div>

                  <div className="md:col-span-6 text-[14px] text-[#8a8a8a] leading-[1.75]">
                    <BidiText text={step.note[locale]} locale={locale} />
                  </div>

                  <div className="md:col-span-3 flex items-center md:justify-end gap-4">
                    <Stamp
                      seed={lang.stampSeed}
                      variant={
                        lang.statusBadge
                          ? 'subtle'
                          : isLive
                            ? 'solid'
                            : 'muted'
                      }
                      locale={locale}
                    >
                      {(lang.statusBadge ?? STATUS_LABELS[lang.status])[locale]}
                    </Stamp>

                    {isLive && lang.url ? (
                      <a
                        href={lang.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="path-step-link inline-flex items-center gap-1 text-[13px] text-[#eae6df] hover:underline underline-offset-4 whitespace-nowrap shrink-0 transition-colors"
                      >
                        <span>{copy.pathfinder.openGuide}</span>
                        <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
                      </a>
                    ) : (
                      <span className="text-[12px] text-[#686868] whitespace-nowrap shrink-0">
                        {copy.pathfinder.soonNote}
                      </span>
                    )}
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
