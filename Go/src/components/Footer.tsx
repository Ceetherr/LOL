import { UI } from '../lib/i18n';
import type { Lang, LearnTab, MainView } from '../types';

interface FooterProps {
  lang: Lang;
  onNavigate: (view: MainView, learnTab?: LearnTab) => void;
  onOpenCmd: () => void;
  onOpenBackup: () => void;
  onOpenGlossary: () => void;
}

const LOL_HUB_URL = import.meta.env.VITE_LOL_HUB_URL || 'https://lolelol.vercel.app';

export function Footer({ lang, onNavigate, onOpenCmd, onOpenBackup, onOpenGlossary }: FooterProps) {
  return (
    <footer className="mt-20 border-t border-[#171717] py-10">
      <div className="mx-auto max-w-[1200px] px-[clamp(16px,4vw,48px)] text-center">
        <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[11.5px] text-[#686868]">
          <button
            type="button"
            onClick={onOpenCmd}
            className="hover:text-[#5ea4b8] transition-colors cursor-pointer"
          >
            {UI.footer.commands[lang]}
          </button>
          <button
            type="button"
            onClick={onOpenBackup}
            className="hover:text-[#5ea4b8] transition-colors cursor-pointer"
          >
            {UI.footer.backup[lang]}
          </button>
          <button
            type="button"
            onClick={() => onNavigate('learn', 'debug')}
            className="hover:text-[#5ea4b8] transition-colors cursor-pointer"
          >
            {UI.footer.debugging[lang]}
          </button>
          <button
            type="button"
            onClick={onOpenGlossary}
            className="hover:text-[#5ea4b8] transition-colors cursor-pointer"
          >
            {UI.footer.glossary[lang]}
          </button>
          <button
            type="button"
            onClick={() => onNavigate('docs')}
            className="hover:text-[#5ea4b8] transition-colors cursor-pointer"
          >
            {UI.footer.docs[lang]}
          </button>
          <a
            href={LOL_HUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            dir="ltr"
            className="font-code hover:text-[#5ea4b8] transition-colors"
          >
            {UI.footer.lolHub[lang]}
          </a>
          <a
            href="https://github.com/Ceetherr"
            target="_blank"
            rel="noopener noreferrer"
            dir="ltr"
            className="font-code hover:text-[#5ea4b8] transition-colors"
          >
            {UI.footer.github[lang]}
          </a>
          <a
            href="https://go.dev"
            target="_blank"
            rel="noopener noreferrer"
            dir="ltr"
            className="font-code hover:text-[#5ea4b8] transition-colors"
          >
            {UI.footer.goDev[lang]}
          </a>
        </div>
        <p className="mt-4 text-[11px] text-[#555]">
          {UI.footer.tagline[lang]}
        </p>
      </div>
    </footer>
  );
}
