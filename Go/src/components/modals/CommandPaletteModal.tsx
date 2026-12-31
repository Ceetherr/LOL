import { Search, X } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { ALL_LESSON_META } from '../../data/curriculumMeta';
import { DEBUG_CHALLENGES } from '../../data/debugLab';
import { DOC_ENTRIES } from '../../data/docsRef';
import { CURATED_EXAMPLES } from '../../data/examples';
import { GLOSSARY_TERMS } from '../../data/glossary';
import { MINI_PROJECTS } from '../../data/projects';
import { UI } from '../../lib/i18n';
import type { Lang, LearnTab, MainView } from '../../types';

interface CommandPaletteModalProps {
  open: boolean;
  onClose: () => void;
  lang: Lang;
  onSelectLesson: (lessonId: string) => void;
  onSelectDebug: (challengeId: string) => void;
  onSelectProject: (projectId: string) => void;
  onSelectPlaygroundCode: (code: string) => void;
  onNavigate: (view: MainView, learnTab?: LearnTab) => void;
  onOpenGlossary: () => void;
  onOpenBackup: () => void;
}

interface PaletteEntry {
  id: string;
  kind: string;
  title: string;
  subtitle: string;
  action: () => void;
}

export function CommandPaletteModal({
  open,
  onClose,
  lang,
  onSelectLesson,
  onSelectDebug,
  onSelectProject,
  onSelectPlaygroundCode,
  onNavigate,
  onOpenGlossary,
  onOpenBackup,
}: CommandPaletteModalProps) {
  const [query, setQuery] = useState('');
  const [selectedIdx, setSelectedIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (open) {
      setQuery('');
      setSelectedIdx(0);
      window.setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  const entries = useMemo<PaletteEntry[]>(() => {
    const items: PaletteEntry[] = [
      {
        id: 'nav-playground',
        kind: lang === 'fa' ? 'ناوبری' : 'VIEW',
        title: UI.nav.playground[lang],
        subtitle: lang === 'fa' ? 'باز کردن محیط چندفایلی Go' : 'Multi-file Go workspace & concurrency visualizer',
        action: () => {
          onNavigate('playground');
          onClose();
        },
      },
      {
        id: 'nav-glossary',
        kind: lang === 'fa' ? 'ابزار' : 'TOOL',
        title: UI.modals.glossaryTitle[lang],
        subtitle: lang === 'fa' ? '۲۶ واژه کلیدی با توضیح ساده' : '26 Go concepts in plain language',
        action: () => {
          onClose();
          onOpenGlossary();
        },
      },
      {
        id: 'nav-backup',
        kind: lang === 'fa' ? 'ابزار' : 'TOOL',
        title: UI.modals.backupTitle[lang],
        subtitle: lang === 'fa' ? 'خروجی / بازیابی JSON و تنظیمات صدا' : 'JSON export/import & Web Audio tones',
        action: () => {
          onClose();
          onOpenBackup();
        },
      },
    ];

    for (const l of ALL_LESSON_META) {
      items.push({
        id: `lesson-${l.id}`,
        kind: `${lang === 'fa' ? 'درس' : 'LESSON'} ${String(l.number).padStart(2, '0')}`,
        title: l.title[lang],
        subtitle: l.summary[lang],
        action: () => {
          onSelectLesson(l.id);
          onClose();
        },
      });
    }

    for (const d of DEBUG_CHALLENGES) {
      items.push({
        id: `dbg-${d.id}`,
        kind: `DEBUG #${d.number}`,
        title: d.title[lang],
        subtitle: d.category[lang],
        action: () => {
          onSelectDebug(d.id);
          onClose();
        },
      });
    }

    for (const p of MINI_PROJECTS) {
      items.push({
        id: `proj-${p.id}`,
        kind: `PROJECT #${p.number}`,
        title: p.title[lang],
        subtitle: p.brief[lang],
        action: () => {
          onSelectProject(p.id);
          onClose();
        },
      });
    }

    for (const doc of DOC_ENTRIES) {
      items.push({
        id: `doc-${doc.id}`,
        kind: `DOC · ${doc.pkg}`,
        title: doc.title[lang],
        subtitle: doc.signature,
        action: () => {
          onNavigate('docs');
          onClose();
        },
      });
    }

    for (const ex of CURATED_EXAMPLES) {
      items.push({
        id: `ex-${ex.id}`,
        kind: 'EXAMPLE',
        title: ex.title[lang],
        subtitle: ex.description[lang],
        action: () => {
          onSelectPlaygroundCode(ex.code);
          onClose();
        },
      });
    }

    for (const g of GLOSSARY_TERMS) {
      items.push({
        id: `term-${g.id}`,
        kind: 'TERM',
        title: g.term,
        subtitle: g.short[lang],
        action: () => {
          onClose();
          onOpenGlossary();
        },
      });
    }

    return items;
  }, [lang, onClose, onNavigate, onOpenBackup, onOpenGlossary, onSelectDebug, onSelectLesson, onSelectPlaygroundCode, onSelectProject]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return entries.slice(0, 18);
    return entries
      .filter(
        (e) =>
          e.title.toLowerCase().includes(q) ||
          e.subtitle.toLowerCase().includes(q) ||
          e.kind.toLowerCase().includes(q),
      )
      .slice(0, 24);
  }, [entries, query]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIdx((i) => Math.min(filtered.length - 1, i + 1));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIdx((i) => Math.max(0, i - 1));
      } else if (e.key === 'Enter' && filtered[selectedIdx]) {
        e.preventDefault();
        filtered[selectedIdx].action();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [filtered, open, onClose, selectedIdx]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/75 px-4 pt-16 sm:pt-24"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={UI.modals.cmdTitle[lang]}
        className="w-full max-w-[640px] rounded-[3px] border border-[#262626] bg-[#0e0e0e] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-2.5 border-b border-[#1d1d1d] px-4 py-3">
          <Search className="h-4 w-4 text-[#5ea4b8] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIdx(0);
            }}
            placeholder={UI.modals.cmdPlaceholder[lang]}
            className="w-full bg-transparent text-sm text-white placeholder-[#686868] outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label={UI.modals.close[lang]}
            className="text-[#686868] hover:text-white cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-[380px] overflow-y-auto divide-y divide-[#151515]">
          {filtered.length === 0 ? (
            <div className="px-4 py-8 text-center text-xs text-[#686868]">
              {lang === 'fa' ? 'موردی پیدا نشد.' : 'No matching items found.'}
            </div>
          ) : (
            filtered.map((item, idx) => {
              const active = idx === selectedIdx;
              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setSelectedIdx(idx)}
                  onClick={item.action}
                  className={`flex w-full items-start justify-between gap-4 px-4 py-2.5 text-start transition-colors cursor-pointer ${
                    active ? 'bg-[#1b1b1b]' : 'hover:bg-[#141414]'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="text-xs font-medium text-white truncate">
                      {item.title}
                    </div>
                    <div className="mt-0.5 text-[11px] text-[#8a8a8a] truncate">
                      {item.subtitle}
                    </div>
                  </div>
                  <span
                    dir="ltr"
                    className="shrink-0 font-code text-[10px] text-[#5ea4b8] pt-0.5"
                  >
                    {item.kind}
                  </span>
                </button>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
