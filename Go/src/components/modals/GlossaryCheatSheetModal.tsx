import { Search, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import { GLOSSARY_TERMS } from '../../data/glossary';
import { UI } from '../../lib/i18n';
import type { Lang } from '../../types';
import { BidiText } from '../BidiText';

interface GlossaryCheatSheetModalProps {
  open: boolean;
  onClose: () => void;
  lang: Lang;
}

const CHEAT_ROWS: { label: string; syntax: string }[] = [
  { label: 'Variable / Short Decl', syntax: 'var x int = 10  |  y := "go"' },
  { label: 'Zero Values', syntax: '0 (num), false (bool), "" (string), nil (slice/map/ptr)' },
  { label: 'Slice & Append', syntax: 's := make([]int, 0, 4); s = append(s, 1, 2)' },
  { label: 'Map Lookup', syntax: 'v, ok := m["key"]; delete(m, "key")' },
  { label: 'For / Range', syntax: 'for i, v := range items { ... }' },
  { label: 'Error Guard', syntax: 'if v, err := fn(); err != nil { return err }' },
  { label: 'Pointer Receiver', syntax: 'func (u *User) Rename(n string) { u.Name = n }' },
  { label: 'Goroutine & Channel', syntax: 'ch := make(chan int, 1); go func(){ ch <- 42 }()' },
];

export function GlossaryCheatSheetModal({ open, onClose, lang }: GlossaryCheatSheetModalProps) {
  const [query, setQuery] = useState('');

  const terms = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return GLOSSARY_TERMS;
    return GLOSSARY_TERMS.filter(
      (t) =>
        t.term.toLowerCase().includes(q) ||
        t.short[lang].toLowerCase().includes(q) ||
        t.detail[lang].toLowerCase().includes(q),
    );
  }, [lang, query]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={UI.modals.glossaryTitle[lang]}
        className="flex max-h-[85vh] w-full max-w-[780px] flex-col rounded-[3px] border border-[#262626] bg-[#0e0e0e] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-3 border-b border-[#1d1d1d] bg-[#141414] px-4 py-3">
          <h2 className="text-sm font-semibold text-white">{UI.modals.glossaryTitle[lang]}</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={UI.modals.close[lang]}
            className="text-[#686868] hover:text-white cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex items-center gap-2 border-b border-[#181818] px-4 py-2.5">
          <Search className="h-3.5 w-3.5 text-[#5ea4b8]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={lang === 'fa' ? 'فیلتر واژه‌ها...' : 'Filter glossary terms...'}
            className="w-full bg-transparent text-xs text-white placeholder-[#686868] outline-none"
          />
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-6">
          {/* Quick Cheat Sheet */}
          <div>
            <h3
              className={`mb-2 text-[11px] text-[#5ea4b8] ${
                lang === 'en' ? 'font-code uppercase tracking-wider' : 'font-semibold'
              }`}
            >
              {lang === 'fa' ? 'تقلب‌نامه سریع Go' : 'Quick Syntax Cheat Sheet'}
            </h3>
            <div className="overflow-x-auto border-t border-b border-[#1c1c1c]" dir="ltr">
              <table className="w-full text-left font-code text-xs">
                <tbody>
                  {CHEAT_ROWS.map((row) => (
                    <tr key={row.label} className="border-b border-[#161616] last:border-0">
                      <td className="py-1.5 pr-4 text-[#a8a195] whitespace-nowrap">{row.label}</td>
                      <td className="py-1.5 text-[#d1bc8c]">{row.syntax}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Terms List */}
          <div className="space-y-4">
            {terms.map((term) => (
              <div key={term.id} className="border-b border-[#181818] pb-3.5 last:border-0">
                <div className="flex items-center justify-between gap-2">
                  <bdi dir="ltr" className="font-code text-xs font-bold text-[#5ea4b8]">
                    {term.term}
                  </bdi>
                  <span className="text-[11px] text-[#8a8a8a]">
                    <BidiText text={term.short[lang]} />
                  </span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[#bdbdbd]">
                  <BidiText text={term.detail[lang]} />
                </p>
                {term.example && (
                  <pre
                    dir="ltr"
                    className="mt-2 overflow-x-auto rounded-[2px] bg-[#141414] px-2.5 py-1.5 font-code text-[11px] text-[#d1bc8c]"
                  >
                    {term.example}
                  </pre>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
