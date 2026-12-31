import type {Locale} from '../data/languages';
import {getUiCopy} from '../data/content';

interface HeaderProps {
  locale: Locale;
  onToggleLocale: () => void;
}

export function Header({locale, onToggleLocale}: HeaderProps) {
  const copy = getUiCopy(locale);

  return (
    <header className="w-full pt-6 pb-4">
      <div className="lol-container flex items-center justify-between gap-4 sm:gap-8">
        <a
          href="#top"
          className="whitespace-nowrap shrink-0 text-[15px] font-bold tracking-wider text-[#eae6df] hover:text-white transition-colors font-mono-num"
          dir="ltr"
        >
          LOL
        </a>

        <div className="flex items-center gap-4 sm:gap-7 min-w-0">
          <nav
            aria-label={locale === 'fa' ? 'منوی اصلی' : 'Primary navigation'}
            className="flex items-center gap-4 sm:gap-6 text-[12px] sm:text-[13px] text-[#8a8a8a]"
          >
            <a
              href="#start-here"
              className="whitespace-nowrap shrink-0 py-1 hover:text-[#eae6df] transition-colors underline-offset-4 hover:underline"
            >
              {copy.nav.startHere}
            </a>
            <a
              href="#languages"
              className="whitespace-nowrap shrink-0 py-1 hover:text-[#eae6df] transition-colors underline-offset-4 hover:underline"
            >
              {copy.nav.languages}
            </a>
            <a
              href="#paths"
              className="whitespace-nowrap shrink-0 py-1 hover:text-[#eae6df] transition-colors underline-offset-4 hover:underline"
            >
              {copy.nav.paths}
            </a>
            <a
              href="#about"
              className="hidden sm:inline whitespace-nowrap shrink-0 py-1 hover:text-[#eae6df] transition-colors underline-offset-4 hover:underline"
            >
              {copy.nav.about}
            </a>
            <a
              href="#compare"
              className="hidden md:inline whitespace-nowrap shrink-0 py-1 hover:text-[#eae6df] transition-colors underline-offset-4 hover:underline"
            >
              {copy.nav.compare}
            </a>
          </nav>

          <button
            type="button"
            onClick={onToggleLocale}
            aria-label={copy.langToggleAria}
            className="whitespace-nowrap shrink-0 cursor-pointer py-1 px-1.5 text-[12px] font-mono-num text-[#8a8a8a] hover:text-[#eae6df] transition-colors border-b border-transparent hover:border-[#eae6df]"
            dir="ltr"
          >
            <span className={locale === 'fa' ? 'text-[#eae6df] font-bold' : 'text-[#686868]'}>
              FA
            </span>
            <span className="mx-1 text-[#686868]">/</span>
            <span className={locale === 'en' ? 'text-[#eae6df] font-bold' : 'text-[#686868]'}>
              EN
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
