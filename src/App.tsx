import {useEffect, useState} from 'react';
import type {Locale, PathGoalId} from './data/languages';
import {getUiCopy} from './data/content';
import {SvgFilters} from './components/SvgFilters';
import {Header} from './components/Header';
import {HeroSection} from './components/HeroSection';
import {ProgrammingBasicsSection} from './components/ProgrammingBasicsSection';
import {PathfinderSection} from './components/PathfinderSection';
import {DirectorySection} from './components/DirectorySection';
import {StandardsSection} from './components/StandardsSection';
import {CompareSection} from './components/CompareSection';
import {Footer} from './components/Footer';

const LOCALE_STORAGE_KEY = 'lol-locale';

function getInitialLocale(): Locale {
  try {
    const saved = window.localStorage.getItem(LOCALE_STORAGE_KEY);
    if (saved === 'en' || saved === 'fa') {
      return saved;
    }
  } catch {
    // Ignore storage access errors in restricted contexts
  }
  return 'fa';
}

export default function App() {
  const [locale, setLocale] = useState<Locale>(getInitialLocale);
  const [activePathId, setActivePathId] = useState<PathGoalId>('from-zero');

  useEffect(() => {
    const copy = getUiCopy(locale);
    const root = document.documentElement;
    root.lang = locale;
    root.dir = locale === 'fa' ? 'rtl' : 'ltr';

    document.title = copy.siteTitle;

    const metaUpdates: Array<[string, string]> = [
      ['meta[name="description"]', copy.siteDescription],
      ['meta[property="og:title"]', copy.siteTitle],
      ['meta[property="og:description"]', copy.siteDescription],
    ];

    for (const [selector, content] of metaUpdates) {
      const el = document.querySelector(selector);
      if (el) el.setAttribute('content', content);
    }

    try {
      window.localStorage.setItem(LOCALE_STORAGE_KEY, locale);
    } catch {
      // Ignore storage access errors
    }
  }, [locale]);

  const handleToggleLocale = () => {
    setLocale((prev) => (prev === 'fa' ? 'en' : 'fa'));
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-[#f4f4f2] relative">
      <SvgFilters />

      <Header locale={locale} onToggleLocale={handleToggleLocale} />

      <main>
        <HeroSection locale={locale} activePath={activePathId} />
        <ProgrammingBasicsSection locale={locale} />
        <PathfinderSection
          locale={locale}
          activePathId={activePathId}
          onSelectPath={setActivePathId}
        />
        <DirectorySection locale={locale} />
        <StandardsSection locale={locale} />
        <CompareSection locale={locale} />
      </main>

      <Footer locale={locale} />
    </div>
  );
}
