import {COMPARED_LANGUAGES, type Locale} from '../data/languages';
import {STATUS_LABELS, getUiCopy} from '../data/content';
import {BidiText} from './BidiText';

interface CompareSectionProps {
  locale: Locale;
}

export function CompareSection({locale}: CompareSectionProps) {
  const copy = getUiCopy(locale);

  return (
    <section
      id="compare"
      className="py-20 sm:py-24 border-b border-[var(--hairline)]"
    >
      <div className="lol-container">
        <div className="max-w-2xl mb-12">
          <p className="text-[12px] text-[#8a8a8a] mb-2">
            {copy.compare.kicker}
          </p>
          <h2 className="text-[26px] sm:text-[34px] font-bold text-[#eae6df] tracking-tight mb-4 text-balance">
            {copy.compare.heading}
          </h2>
          <p className="text-[14px] sm:text-[15px] text-[#8a8a8a] leading-[1.8]">
            <BidiText text={copy.compare.intro} locale={locale} />
          </p>
        </div>

        {/* Minimal borderless comparison table — no vertical or outer grid lines */}
        <div className="overflow-x-auto editorial-scroll -mx-2 px-2">
          <table className="w-full min-w-[840px] border-collapse text-start">
            <thead>
              <tr className="border-b border-[#eae6df]/25 text-[12px] text-[#8a8a8a] font-normal">
                <th className="py-3.5 pe-6 font-normal text-start w-[22%]">
                  {copy.compare.columns.language}
                </th>
                <th className="py-3.5 pe-6 font-normal text-start w-[18%]">
                  {copy.compare.columns.firstResult}
                </th>
                <th className="py-3.5 pe-6 font-normal text-start w-[18%]">
                  {copy.compare.columns.mainUse}
                </th>
                <th className="py-3.5 pe-6 font-normal text-start w-[14%]">
                  {copy.compare.columns.curve}
                </th>
                <th className="py-3.5 pe-6 font-normal text-start w-[14%]">
                  {copy.compare.columns.runs}
                </th>
                <th className="py-3.5 font-normal text-start w-[14%]">
                  {copy.compare.columns.model}
                </th>
              </tr>
            </thead>
            <tbody>
              {COMPARED_LANGUAGES.map((lang) => {
                const cmp = lang.compare;
                if (!cmp) return null;
                const isLive = lang.status === 'LIVE';

                return (
                  <tr
                    key={lang.id}
                    className="border-b border-[var(--hairline)] align-top hover:bg-[#141414] transition-colors"
                  >
                    <td className="py-5 pe-6">
                      <div className="flex items-center gap-2.5">
                        <span
                          aria-hidden="true"
                          className="h-2 w-2 rounded-full shrink-0"
                          style={{backgroundColor: lang.accentColor}}
                        />
                        <bdi
                          dir="ltr"
                          className="font-mono-num text-[14px] font-bold text-[#eae6df] rtl:text-right ltr:text-left whitespace-nowrap"
                        >
                          {lang.name[locale]}
                        </bdi>
                      </div>
                      <span
                        className={`block mt-1 ps-[18px] text-[11px] ${
                          lang.statusBadge
                            ? 'text-[#8a8a8a]'
                            : isLive
                              ? 'text-[#eae6df]'
                              : 'text-[#686868]'
                        }`}
                      >
                        {(lang.statusBadge ?? STATUS_LABELS[lang.status])[locale]}
                      </span>
                    </td>
                    <td className="py-5 pe-6 text-[13px] text-[#f4f4f2] leading-[1.7]">
                      <BidiText
                        text={cmp.firstResult[locale]}
                        locale={locale}
                      />
                    </td>
                    <td className="py-5 pe-6 text-[13px] text-[#8a8a8a] leading-[1.7]">
                      <BidiText text={cmp.mainUse[locale]} locale={locale} />
                    </td>
                    <td className="py-5 pe-6 text-[13px] text-[#eae6df] leading-[1.7]">
                      <BidiText
                        text={cmp.learningCurve[locale]}
                        locale={locale}
                      />
                    </td>
                    <td className="py-5 pe-6 text-[13px] text-[#8a8a8a] leading-[1.7]">
                      <BidiText text={cmp.runsWhere[locale]} locale={locale} />
                    </td>
                    <td className="py-5 text-[13px] text-[#8a8a8a] leading-[1.7]">
                      <BidiText
                        text={cmp.mentalModel[locale]}
                        locale={locale}
                      />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
