import { UI } from '../lib/i18n';
import type { Lang, MainView } from '../types';

interface HeaderProps {
  lang: Lang;
  onToggleLang: (next: Lang) => void;
  activeView: MainView;
  onNavigate: (view: MainView) => void;
  onOpenCmd: () => void;
}

const LOL_HUB_URL = import.meta.env.VITE_LOL_HUB_URL || 'https://lolelol.vercel.app';

export function Header({ lang, onToggleLang, activeView, onNavigate, onOpenCmd }: HeaderProps) {
  const navItems: { id: MainView; label: string }[] = [
    { id: 'home', label: UI.nav.home[lang] },
    { id: 'learn', label: UI.nav.learn[lang] },
    { id: 'playground', label: UI.nav.playground[lang] },
    { id: 'docs', label: UI.nav.docs[lang] },
    { id: 'examples', label: UI.nav.examples[lang] },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-[#191919] bg-[#0a0a0a]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-3 px-[clamp(16px,4vw,48px)] py-3">
        {/* Start side: subtle hub backlink */}
        <a
          href={LOL_HUB_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="font-code text-xs text-[#686868] hover:text-[#5ea4b8] transition-colors shrink-0"
        >
          {UI.hubBack[lang]}
        </a>

        {/* End side: nav links + segmented FA / EN + cmd+k */}
        <div className="flex items-center gap-4 sm:gap-5 min-w-0">
          <nav
            aria-label={lang === 'fa' ? 'ناوبری اصلی' : 'Primary navigation'}
            className="hidden md:flex items-center gap-4"
          >
            {navItems.map((item) => {
              const active = item.id === activeView;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigate(item.id)}
                  className={`text-xs transition-colors cursor-pointer ${
                    active
                      ? 'text-white font-semibold'
                      : 'text-[#686868] hover:text-[#ffffff]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Exact segmented language toggle: FA / EN, dir="ltr" */}
          <div
            dir="ltr"
            className="inline-flex items-center gap-1 border-b border-transparent hover:border-[#5ea4b8] pb-0.5 transition-colors font-code text-xs shrink-0"
          >
            <button
              type="button"
              onClick={() => onToggleLang('fa')}
              aria-pressed={lang === 'fa'}
              className={`cursor-pointer transition-colors ${
                lang === 'fa' ? 'font-bold text-[#ffffff]' : 'text-[#686868] hover:text-[#a8a195]'
              }`}
            >
              FA
            </button>
            <span className="text-[#686868]">/</span>
            <button
              type="button"
              onClick={() => onToggleLang('en')}
              aria-pressed={lang === 'en'}
              className={`cursor-pointer transition-colors ${
                lang === 'en' ? 'font-bold text-[#ffffff]' : 'text-[#686868] hover:text-[#a8a195]'
              }`}
            >
              EN
            </button>
          </div>

          <button
            type="button"
            onClick={onOpenCmd}
            aria-label={UI.modals.cmdTitle[lang]}
            dir="ltr"
            className="font-code text-xs text-[#686868] hover:text-[#5ea4b8] transition-colors cursor-pointer shrink-0"
          >
            ⌘k
          </button>
        </div>
      </div>

      {/* Compact mobile nav mirror */}
      <nav
        aria-label={lang === 'fa' ? 'ناوبری موبایل' : 'Mobile navigation'}
        className="flex md:hidden flex-wrap items-center justify-center gap-x-4 gap-y-1.5 border-t border-[#141414] px-4 py-2"
      >
        {navItems.map((item) => {
          const active = item.id === activeView;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              className={`text-xs whitespace-nowrap cursor-pointer ${
                active ? 'text-[#5ea4b8] font-semibold' : 'text-[#686868] hover:text-white'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </nav>
    </header>
  );
}
