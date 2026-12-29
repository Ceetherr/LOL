import type {Locale} from '../data/languages';
import {getUiCopy} from '../data/content';

interface FooterProps {
  locale: Locale;
}

export function Footer({locale}: FooterProps) {
  const copy = getUiCopy(locale);

  return (
    <footer className="py-16 sm:py-20">
      <div className="lol-container flex flex-col items-center text-center gap-4">
        <p
          className="text-[14px] font-bold text-[#eae6df] font-mono-num tracking-[0.04em]"
          dir="ltr"
        >
          {copy.footer.title}
        </p>

        <p className="max-w-[56ch] text-[13px] text-[#8a8a8a] leading-[1.8]">
          {copy.footer.note}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 pt-2 text-[12px] text-[#686868]">
          <a
            href="https://github.com/learn-out-loud"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#eae6df] transition-colors underline-offset-4 hover:underline whitespace-nowrap shrink-0"
          >
            {copy.footer.github} ↗
          </a>
          <span aria-hidden="true">·</span>
          <a
            href="https://learn-out-loud.pages.dev"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#eae6df] transition-colors underline-offset-4 hover:underline whitespace-nowrap shrink-0"
          >
            {copy.footer.mirror} ↗
          </a>
        </div>

        <p className="text-[11px] text-[#686868] pt-2">
          {copy.footer.offlineNote}
        </p>
      </div>
    </footer>
  );
}
