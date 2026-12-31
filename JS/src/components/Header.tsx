import React from 'react';
import type { Lang, TopView } from '../types';
import { t } from '../data/translations';
import { PWAInstallButton } from './PWAInstallButton';

interface HeaderProps {
  lang: Lang;
  view: TopView;
  hubUrl: string;
  onNavigate: (view: TopView) => void;
  onSetLang: (lang: Lang) => void;
  onOpenCmd: () => void;
}

export function Header({
  lang,
  view,
  hubUrl,
  onNavigate,
  onSetLang,
  onOpenCmd,
}: HeaderProps) {
  const copy = t(lang);
  const isFa = lang === 'fa';

  const navItems: Array<{ id: TopView; label: string }> = [
    { id: 'home', label: copy.nav.home },
    { id: 'learn', label: copy.nav.learn },
    { id: 'playground', label: copy.nav.playground },
    { id: 'docs', label: copy.nav.docs },
    { id: 'examples', label: copy.nav.examples },
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#0a0a0a]/95 backdrop-blur-sm border-b border-[#191919]">
      {/* Primary top utility row */}
      <div className="ink-container h-12 sm:h-14 flex items-center justify-between gap-4">
        {/* Start side: subtle hub backlink */}
        <a
          href={hubUrl}
          target="_blank"
          rel="noreferrer"
          className="text-[12.5px] font-mono-code text-[#8a8a8a] hover:text-[#d1bc8c] transition-colors whitespace-nowrap shrink-0"
        >
          {copy.lolHubLink}
        </a>

        {/* End side: desktop nav links + segmented FA / EN toggle + ⌘k */}
        <div className="flex items-center gap-3.5 sm:gap-5">
          <nav aria-label={isFa ? 'منوی اصلی' : 'Main navigation'} className="hidden md:flex items-center gap-5">
            {navItems.map((item) => {
              const active = view === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigate(item.id)}
                  aria-current={active ? 'page' : undefined}
                  className={`text-[12.5px] whitespace-nowrap shrink-0 cursor-pointer bg-transparent p-0 transition-colors ${
                    active
                      ? 'text-[#d1bc8c] font-bold'
                      : 'text-[#8a8a8a] hover:text-[#ffffff]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <span className="hidden md:block h-3.5 w-[1px] bg-[#262626] shrink-0" aria-hidden="true" />

          {/* Compact segmented language toggle (always LTR) */}
          <div
            dir="ltr"
            role="group"
            aria-label={isFa ? 'انتخاب زبان' : 'Language selector'}
            className="inline-flex items-center gap-1.5 font-mono-code text-[11.5px] shrink-0"
          >
            <button
              type="button"
              onClick={() => onSetLang('fa')}
              aria-pressed={lang === 'fa'}
              className={`px-0.5 py-0.5 border-b border-transparent cursor-pointer bg-transparent transition-colors ${
                lang === 'fa'
                  ? 'font-bold text-[#ffffff]'
                  : 'text-[#686868] hover:text-[#ffffff] hover:border-[#d1bc8c]'
              }`}
            >
              FA
            </button>
            <span className="text-[#444] select-none" aria-hidden="true">
              /
            </span>
            <button
              type="button"
              onClick={() => onSetLang('en')}
              aria-pressed={lang === 'en'}
              className={`px-0.5 py-0.5 border-b border-transparent cursor-pointer bg-transparent transition-colors ${
                lang === 'en'
                  ? 'font-bold text-[#ffffff]'
                  : 'text-[#686868] hover:text-[#ffffff] hover:border-[#d1bc8c]'
              }`}
            >
              EN
            </button>
          </div>

          <PWAInstallButton lang={lang} />

          <button
            type="button"
            onClick={onOpenCmd}
            title={isFa ? 'پالت فرمان (Ctrl+K)' : 'Command palette (Cmd+K)'}
            aria-label={isFa ? 'باز کردن پالت فرمان' : 'Open command palette'}
            className="font-mono-code text-[11px] text-[#8a8a8a] hover:text-[#d1bc8c] border border-[#262626] hover:border-[#d1bc8c]/60 px-2 py-0.5 cursor-pointer bg-transparent whitespace-nowrap shrink-0 transition-colors"
          >
            {copy.cmdKey}
          </button>
        </div>
      </div>

      {/* Secondary mobile navigation row */}
      <nav
        aria-label={isFa ? 'منوی موبایل' : 'Mobile navigation'}
        className="flex md:hidden flex-wrap justify-center gap-x-4 gap-y-1.5 border-t border-[#141414] px-4 py-2"
      >
        {navItems.map((item) => {
          const active = view === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              aria-current={active ? 'page' : undefined}
              className={`text-[12px] whitespace-nowrap cursor-pointer bg-transparent p-0 transition-colors ${
                active
                  ? 'text-[#d1bc8c] font-bold'
                  : 'text-[#8a8a8a] hover:text-[#ffffff]'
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
