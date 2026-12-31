import {useMemo, useState, type CSSProperties} from 'react';
import {ArrowUpRight} from 'lucide-react';
import {
  LANGUAGES,
  type GuideStatus,
  type LanguageCategory,
  type Locale,
} from '../data/languages';
import {
  CATEGORY_LABELS,
  STATUS_FILTER_LABELS,
  STATUS_LABELS,
  getUiCopy,
} from '../data/content';
import {Stamp} from './Stamp';
import {BidiText} from './BidiText';

const CATEGORY_KEYS: Array<'ALL' | LanguageCategory> = [
  'ALL',
  'WEB',
  'CORE',
  'SYSTEMS',
  'DATA',
];

const STATUS_KEYS: Array<'ALL' | GuideStatus> = [
  'ALL',
  'LIVE',
  'BUILDING',
  'PLANNED',
];

interface DirectorySectionProps {
  locale: Locale;
}

export function DirectorySection({locale}: DirectorySectionProps) {
  const copy = getUiCopy(locale);
  const [categoryFilter, setCategoryFilter] = useState<'ALL' | LanguageCategory>('ALL');
  const [statusFilter, setStatusFilter] = useState<'ALL' | GuideStatus>('ALL');

  const liveTotal = useMemo(
    () => LANGUAGES.filter((item) => item.status === 'LIVE').length,
    [],
  );

  const filteredLanguages = useMemo(() => {
    return LANGUAGES.filter((lang) => {
      const catMatch =
        categoryFilter === 'ALL' || lang.category === categoryFilter;
      const statusMatch =
        statusFilter === 'ALL' || lang.status === statusFilter;
      return catMatch && statusMatch;
    });
  }, [categoryFilter, statusFilter]);

  const hasFilters = categoryFilter !== 'ALL' || statusFilter !== 'ALL';

  const resetFilters = () => {
    setCategoryFilter('ALL');
    setStatusFilter('ALL');
  };

  return (
    <section
      id="languages"
      className="py-20 sm:py-24 border-b border-[var(--hairline)]"
    >
      <div className="lol-container">
        <div className="grid grid-cols-1 lg:grid-cols-[260px_minmax(0,1fr)] gap-12 lg:gap-14 items-start">
          {/* 260px Filter Rail */}
          <aside className="lg:sticky lg:top-8 space-y-8">
            <div>
              <p className="text-[12px] text-[#8a8a8a] mb-2">
                {copy.directory.kicker}
              </p>
              <h2 className="text-[26px] sm:text-[32px] font-bold text-[#eae6df] tracking-tight mb-4">
                {copy.directory.heading}
              </h2>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[12px] text-[#8a8a8a]">
                <span>
                  {copy.directory.liveCountPrefix}{' '}
                  <strong className="font-mono-num text-[#eae6df]">
                    {liveTotal}
                  </strong>
                </span>
                <span aria-hidden="true" className="text-[#686868]">
                  ·
                </span>
                <span>
                  {copy.directory.totalCountPrefix}{' '}
                  <strong className="font-mono-num text-[#f4f4f2]">
                    {LANGUAGES.length}
                  </strong>
                </span>
              </div>
            </div>

            {/* Category filter */}
            <div>
              <p className="text-[12px] text-[#686868] mb-3">
                {copy.directory.categoryLabel}
              </p>
              <div
                role="group"
                aria-label={copy.directory.categoryLabel}
                className="flex flex-wrap lg:flex-col items-start gap-x-4 gap-y-1.5"
              >
                {CATEGORY_KEYS.map((key) => {
                  const active = categoryFilter === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setCategoryFilter(key)}
                      className={`cursor-pointer text-[13px] py-1 transition-colors whitespace-nowrap shrink-0 border-b ${
                        active
                          ? 'text-[#eae6df] font-bold border-[#eae6df]'
                          : 'text-[#8a8a8a] hover:text-[#f4f4f2] border-transparent'
                      }`}
                    >
                      {CATEGORY_LABELS[key][locale]}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Status filter */}
            <div>
              <p className="text-[12px] text-[#686868] mb-3">
                {copy.directory.statusLabel}
              </p>
              <div
                role="group"
                aria-label={copy.directory.statusLabel}
                className="flex flex-wrap lg:flex-col items-start gap-x-4 gap-y-1.5"
              >
                {STATUS_KEYS.map((key) => {
                  const active = statusFilter === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setStatusFilter(key)}
                      className={`cursor-pointer text-[13px] py-1 transition-colors whitespace-nowrap shrink-0 border-b ${
                        active
                          ? 'text-[#eae6df] font-bold border-[#eae6df]'
                          : 'text-[#8a8a8a] hover:text-[#f4f4f2] border-transparent'
                      }`}
                    >
                      {STATUS_FILTER_LABELS[key][locale]}
                    </button>
                  );
                })}
              </div>
            </div>

            <p className="text-[12px] text-[#686868] leading-[1.75] pt-2 border-t border-[var(--hairline)]">
              <BidiText text={copy.directory.railNote} locale={locale} />
            </p>
          </aside>

          {/* Wide Directory Column */}
          <div>
            <div className="flex items-center justify-between gap-4 pb-4 border-b border-[var(--hairline)]">
              <p className="text-[12px] text-[#8a8a8a]">
                <span className="font-mono-num text-[#f4f4f2]">
                  {filteredLanguages.length}
                </span>{' '}
                {copy.directory.showingLabel}
              </p>

              {hasFilters && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="cursor-pointer text-[12px] text-[#eae6df] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
                >
                  {copy.directory.resetFilters}
                </button>
              )}
            </div>

            {filteredLanguages.length === 0 ? (
              <div className="py-16 text-center space-y-4">
                <p className="text-[14px] text-[#8a8a8a]">
                  {copy.directory.emptyState}
                </p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="cursor-pointer px-4 py-2 text-[13px] bg-[#eae6df] text-[#0a0a0a] font-bold hover:bg-white transition-colors"
                >
                  {copy.directory.resetFilters}
                </button>
              </div>
            ) : (
              <div>
                {filteredLanguages.map((lang) => {
                  const isLive = lang.status === 'LIVE' && Boolean(lang.url);
                  const rowStyle = {
                    '--lang-accent': lang.accentColor,
                    '--lang-stamp-ink': lang.stampInkColor,
                  } as CSSProperties;

                  return (
                    <article
                      key={lang.id}
                      style={rowStyle}
                      className="lang-row py-7 px-2 sm:px-3"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                        <div className="min-w-0 flex-1 space-y-2.5">
                          <div className="flex flex-wrap items-center gap-3">
                            <span className="font-mono-num text-[12px] text-[#686868]">
                              {lang.indexCode}
                            </span>
                            <span
                              aria-hidden="true"
                              className="h-2 w-2 rounded-full shrink-0"
                              style={{backgroundColor: lang.accentColor}}
                            />
                            <h3 className="text-[19px] sm:text-[21px] font-bold text-[#f4f4f2] leading-tight">
                              <bdi dir="ltr" className="font-mono-num">
                                {lang.name[locale]}
                              </bdi>
                            </h3>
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
                              className={isLive ? 'lang-row-live-stamp' : ''}
                            >
                              {(lang.statusBadge ?? STATUS_LABELS[lang.status])[locale]}
                            </Stamp>
                          </div>

                          <p className="text-[14px] text-[#f4f4f2]/90 max-w-[64ch] leading-[1.8]">
                            <BidiText
                              text={lang.description[locale]}
                              locale={locale}
                            />
                          </p>

                          {/* Zero-pill quiet metadata line */}
                          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[12px] text-[#8a8a8a]">
                            <span>{CATEGORY_LABELS[lang.category][locale]}</span>
                            <span aria-hidden="true" className="text-[#686868]">
                              ·
                            </span>
                            <span>{lang.difficulty[locale]}</span>
                            <span aria-hidden="true" className="text-[#686868]">
                              ·
                            </span>
                            <span>
                              <BidiText
                                text={lang.browserRunnable[locale]}
                                locale={locale}
                              />
                            </span>
                          </div>
                        </div>

                        <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-start gap-2 pt-1 shrink-0">
                          {isLive && lang.url ? (
                            <>
                              <a
                                href={lang.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="lang-row-link inline-flex items-center gap-1.5 text-[13px] font-bold text-[#eae6df] hover:underline underline-offset-4 whitespace-nowrap shrink-0 transition-colors"
                              >
                                <span>{copy.directory.openGuide}</span>
                                <ArrowUpRight className="h-4 w-4 shrink-0" />
                              </a>
                              {lang.mirrorUrl && (
                                <a
                                  href={lang.mirrorUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="text-[12px] text-[#686868] hover:text-[#eae6df] transition-colors whitespace-nowrap shrink-0"
                                >
                                  {copy.directory.mirrorLabel} ↗
                                </a>
                              )}
                            </>
                          ) : (
                            <span className="text-[12px] text-[#686868] whitespace-nowrap shrink-0">
                              {lang.status === 'BUILDING'
                                ? copy.directory.buildingHint
                                : copy.directory.plannedHint}
                            </span>
                          )}
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
