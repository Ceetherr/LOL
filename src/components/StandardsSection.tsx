import {useState} from 'react';
import type {Locale} from '../data/languages';
import {GLOSSARY_ITEMS, STANDARDS, getUiCopy} from '../data/content';
import {Stamp} from './Stamp';
import {BidiText} from './BidiText';

interface StandardsSectionProps {
  locale: Locale;
}

export function StandardsSection({locale}: StandardsSectionProps) {
  const copy = getUiCopy(locale);
  const [selectedTerm, setSelectedTerm] = useState<string>(GLOSSARY_ITEMS[0].term);

  const activeGlossary =
    GLOSSARY_ITEMS.find((item) => item.term === selectedTerm) ??
    GLOSSARY_ITEMS[0];

  return (
    <section
      id="about"
      className="py-20 sm:py-24 border-b border-[var(--hairline)]"
    >
      <div className="lol-container">
        <div className="grid grid-cols-1 lg:grid-cols-[260px_minmax(0,1fr)] gap-12 lg:gap-14 items-start">
          {/* Editorial left/start rail */}
          <div className="space-y-5">
            <div>
              <p className="text-[12px] text-[#8a8a8a] mb-2">
                {copy.standards.kicker}
              </p>
              <h2 className="text-[26px] sm:text-[32px] font-bold text-[#eae6df] tracking-tight leading-snug text-balance">
                {copy.standards.heading}
              </h2>
            </div>

            <p className="text-[14px] text-[#8a8a8a] leading-[1.8]">
              <BidiText text={copy.standards.intro} locale={locale} />
            </p>

            <div className="pt-1">
              <Stamp seed={3} locale={locale}>
                {copy.standards.freeStamp}
              </Stamp>
            </div>
          </div>

          {/* Numbered editorial list */}
          <div>
            <ul className="border-t border-[var(--hairline)]">
              {STANDARDS.map((item) => (
                <li
                  key={item.index}
                  className="py-6 border-b border-[var(--hairline)]"
                >
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-baseline">
                    <div className="md:col-span-5 flex items-baseline gap-3">
                      <span className="font-mono-num text-[12px] text-[#686868] shrink-0">
                        {item.index}
                      </span>
                      <h3 className="text-[16px] font-bold text-[#f4f4f2]">
                        {locale === 'fa' ? item.titleFa : item.titleEn}
                      </h3>
                    </div>

                    <div className="md:col-span-7 space-y-4">
                      <p className="text-[14px] text-[#8a8a8a] leading-[1.8]">
                        <BidiText
                          text={locale === 'fa' ? item.descFa : item.descEn}
                          locale={locale}
                        />
                      </p>

                      {item.hasGlossary && (
                        <div className="pt-3 border-t border-[var(--hairline)] space-y-3">
                          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                            <span className="text-[12px] text-[#686868]">
                              {copy.standards.glossaryLabel}
                            </span>
                            {GLOSSARY_ITEMS.map((entry) => {
                              const active = entry.term === selectedTerm;
                              return (
                                <button
                                  key={entry.term}
                                  type="button"
                                  aria-pressed={active}
                                  onClick={() => setSelectedTerm(entry.term)}
                                  className={`cursor-pointer font-mono-num text-[12px] py-0.5 border-b transition-colors whitespace-nowrap shrink-0 ${
                                    active
                                      ? 'text-[#eae6df] font-bold border-[#eae6df]'
                                      : 'text-[#8a8a8a] border-transparent hover:text-[#f4f4f2]'
                                  }`}
                                  dir="ltr"
                                >
                                  {entry.term}
                                </button>
                              );
                            })}
                          </div>

                          <div
                            key={activeGlossary.term}
                            className="animate-ink-in text-[13px] leading-[1.8] bg-[#141414] px-4 py-3"
                          >
                            <span className="text-[#eae6df] font-bold">
                              <bdi dir="ltr" className="font-mono-num">
                                {activeGlossary.term}
                              </bdi>
                            </span>
                            <span aria-hidden="true" className="mx-2 text-[#686868]">
                              —
                            </span>
                            <span className="text-[#f4f4f2]">
                              {locale === 'fa'
                                ? activeGlossary.shortFa
                                : activeGlossary.shortEn}
                              .
                            </span>{' '}
                            <span className="text-[#8a8a8a]">
                              <BidiText
                                text={
                                  locale === 'fa'
                                    ? activeGlossary.detailFa
                                    : activeGlossary.detailEn
                                }
                                locale={locale}
                              />
                            </span>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
