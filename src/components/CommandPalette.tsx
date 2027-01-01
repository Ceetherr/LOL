import { useEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  Code2,
  CornerDownLeft,
  FileCode2,
  Play,
  Search,
  Terminal,
  Volume2,
  Wrench,
} from 'lucide-react';
import { useI18n } from '../lib/i18n';

export interface PaletteCommand {
  id: string;
  group: 'Navigation' | 'Actions' | 'Presets' | 'Documentation';
  label: string;
  hint?: string;
  keywords?: string;
  icon: 'nav' | 'action' | 'preset' | 'doc' | 'audio' | 'debug';
  run: () => void;
}

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  commands: PaletteCommand[];
}

export function CommandPalette({ open, onClose, commands }: CommandPaletteProps) {
  const { t } = useI18n();
  const [query, setQuery] = useState('');
  const [selectedIdx, setSelectedIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    setQuery('');
    setSelectedIdx(0);
    const timer = window.setTimeout(() => inputRef.current?.focus(), 30);
    return () => window.clearTimeout(timer);
  }, [open]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter(
      (c) =>
        c.label.toLowerCase().includes(q) ||
        c.group.toLowerCase().includes(q) ||
        (c.hint && c.hint.toLowerCase().includes(q)) ||
        (c.keywords && c.keywords.toLowerCase().includes(q))
    );
  }, [commands, query]);

  useEffect(() => {
    setSelectedIdx(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIdx((i) => Math.min(Math.max(0, filtered.length - 1), i + 1));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIdx((i) => Math.max(0, i - 1));
      } else if (e.key === 'Enter' && filtered[selectedIdx]) {
        e.preventDefault();
        filtered[selectedIdx].run();
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, filtered, selectedIdx, onClose]);

  if (!open) return null;

  const renderIcon = (kind: PaletteCommand['icon'], active: boolean) => {
    const cls = `w-3.5 h-3.5 shrink-0 ${active ? 'text-[#dc1f3a]' : 'text-[#686868]'}`;
    if (kind === 'action') return <Play className={cls} />;
    if (kind === 'preset') return <FileCode2 className={cls} />;
    if (kind === 'doc') return <Terminal className={cls} />;
    if (kind === 'audio') return <Volume2 className={cls} />;
    if (kind === 'debug') return <Wrench className={cls} />;
    return <BookOpen className={cls} />;
  };

  const groups: Array<PaletteCommand['group']> = ['Actions', 'Navigation', 'Presets', 'Documentation'];
  let flatIndex = -1;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-[12vh] px-4"
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
    >
      <div onClick={onClose} className="absolute inset-0 bg-black/80" />

      <div className="relative z-10 w-full max-w-xl rounded-[2px] border border-[#242424] bg-[#0e0e0e] overflow-hidden animate-panel-in">
        {/* Search header */}
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[#1f1f1f]">
          <Search className="w-4 h-4 text-[#dc1f3a] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.palette.placeholder}
            aria-label="Search commands"
            className="w-full bg-transparent text-sm text-white placeholder:text-[#686868] focus:outline-none"
          />
          <kbd className="hidden sm:inline-flex items-center px-1.5 py-0.5 text-[11px] text-[#686868] bg-[#141414] rounded-[2px]">
            esc
          </kbd>
        </div>

        {/* Results */}
        <div className="max-h-[380px] overflow-y-auto py-2">
          {filtered.length === 0 ? (
            <p className="px-4 py-10 text-start text-sm text-[#686868]">
              {t.palette.noMatches} &quot;{query}&quot;.
            </p>
          ) : (
            groups.map((group) => {
              const items = filtered.filter((c) => c.group === group);
              if (items.length === 0) return null;
              return (
                <div key={group} className="mb-3 last:mb-0">
                  <p className="px-4 py-1.5 text-[11px] uppercase tracking-[0.06em] text-[#686868]">
                    {t.palette.groups[group]}
                  </p>
                  {items.map((cmd) => {
                    flatIndex += 1;
                    const idx = flatIndex;
                    const active = idx === selectedIdx;
                    return (
                      <button
                        key={cmd.id}
                        type="button"
                        onMouseEnter={() => setSelectedIdx(idx)}
                        onClick={() => {
                          cmd.run();
                          onClose();
                        }}
                        className={`w-full flex items-center justify-between gap-3 px-4 py-2 text-start transition-colors cursor-pointer ${
                          active ? 'bg-[#141414] text-white' : 'text-[#8a8a8a] hover:bg-[#141414]/60 hover:text-white'
                        }`}
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <span
                            aria-hidden="true"
                            className={`text-xs shrink-0 w-3 ${active ? 'text-[#dc1f3a]' : 'text-transparent'}`}
                          >
                            ▸
                          </span>
                          {renderIcon(cmd.icon, active)}
                          <span className="text-sm truncate">{cmd.label}</span>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          {cmd.hint && (
                            <span dir="ltr" className="text-xs text-[#686868]">
                              {cmd.hint}
                            </span>
                          )}
                          {active && <CornerDownLeft className="w-3.5 h-3.5 text-[#dc1f3a]" />}
                        </div>
                      </button>
                    );
                  })}
                </div>
              );
            })
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between gap-3 px-4 py-2.5 border-t border-[#1f1f1f] bg-[#0a0a0a] text-[11px] text-[#686868]">
          <span className="flex items-center gap-1.5">
            <Code2 className="w-3.5 h-3.5" />
            <span>{t.palette.footerNav}</span>
          </span>
          <span dir="ltr">cmd/ctrl + k</span>
        </div>
      </div>
    </div>
  );
}
