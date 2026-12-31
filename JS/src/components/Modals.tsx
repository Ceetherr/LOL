import React, { useMemo, useRef, useState } from 'react';
import {
  Download,
  Search,
  Upload,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import type { AudioPrefs, Lang, LearnTab, TopView } from '../types';
import { LESSONS } from '../data/curriculum';
import { DOC_ENTRIES } from '../data/docs';
import { GLOSSARY_TERMS } from '../data/glossary';
import { DEBUG_CHALLENGES } from '../data/debugLab';
import { PROJECTS } from '../data/projects';
import { t } from '../data/translations';
import { BidiText } from '../utils/bidi';
import {
  downloadBackupFile,
  importBackupPayload,
  resetAllProgress,
} from '../utils/storage';
import { playPassChime } from '../utils/audio';

/* ============ COMMAND PALETTE (⌘K) ============ */
export function CommandPalette({
  open,
  lang,
  onClose,
  onJumpView,
  onJumpLesson,
  onOpenModal,
  onToggleLang,
}: {
  open: boolean;
  lang: Lang;
  onClose: () => void;
  onJumpView: (view: TopView, learnTab?: LearnTab) => void;
  onJumpLesson: (id: string) => void;
  onOpenModal: (modal: 'glossary' | 'backup' | 'audio') => void;
  onToggleLang: () => void;
}) {
  const copy = t(lang).modals;
  const [query, setQuery] = useState('');

  const items = useMemo(() => {
    const base: Array<{ id: string; group: string; label: string; run: () => void }> = [
      { id: 'v-home', group: 'Nav', label: t(lang).nav.home, run: () => onJumpView('home') },
      { id: 'v-learn', group: 'Nav', label: t(lang).nav.learn, run: () => onJumpView('learn', 'curriculum') },
      { id: 'v-play', group: 'Nav', label: t(lang).nav.playground, run: () => onJumpView('playground') },
      { id: 'v-docs', group: 'Nav', label: t(lang).nav.docs, run: () => onJumpView('docs') },
      { id: 'v-ex', group: 'Nav', label: t(lang).nav.examples, run: () => onJumpView('examples') },
      { id: 't-start', group: 'Learn', label: t(lang).learn.tabs.startHere, run: () => onJumpView('learn', 'start-here') },
      { id: 't-quick', group: 'Learn', label: t(lang).learn.tabs.quickStart, run: () => onJumpView('learn', 'quick-start') },
      { id: 't-debug', group: 'Learn', label: `${t(lang).learn.tabs.debugLab} (${DEBUG_CHALLENGES.length})`, run: () => onJumpView('learn', 'debug-lab') },
      { id: 't-proj', group: 'Learn', label: `${t(lang).learn.tabs.projects} (${PROJECTS.length})`, run: () => onJumpView('learn', 'projects') },
      { id: 't-rev', group: 'Learn', label: t(lang).learn.tabs.review, run: () => onJumpView('learn', 'review') },
      { id: 'u-glos', group: 'Tools', label: copy.glossaryTitle, run: () => onOpenModal('glossary') },
      { id: 'u-bak', group: 'Tools', label: copy.backupTitle, run: () => onOpenModal('backup') },
      { id: 'u-aud', group: 'Tools', label: copy.audioTitle, run: () => onOpenModal('audio') },
      { id: 'u-lang', group: 'Tools', label: lang === 'fa' ? 'Switch to English (LTR)' : 'تغییر به فارسی (RTL)', run: onToggleLang },
      ...LESSONS.map((l) => ({
        id: l.id,
        group: l.comingSoon ? (lang === 'fa' ? 'به‌زودی' : 'Soon') : 'Lesson',
        label: `${String(l.order).padStart(2, '0')} · ${l.title[lang]}`,
        run: () => onJumpLesson(l.id),
      })),
      ...DOC_ENTRIES.map((d) => ({
        id: d.id,
        group: 'Docs',
        label: d.title,
        run: () => onJumpView('docs'),
      })),
    ];

    const q = query.trim().toLowerCase();
    if (!q) return base.slice(0, 20);
    return base.filter((it) => it.label.toLowerCase().includes(q) || it.group.toLowerCase().includes(q)).slice(0, 24);
  }, [query, lang]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 bg-black/75 flex items-start justify-center pt-[12vh] px-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[580px] bg-[#141414] border border-[#262626] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-2.5 px-3.5 py-3 border-b border-[#262626]">
          <Search size={15} className="text-[#8a8a8a] shrink-0" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={copy.cmdPlaceholder}
            className="flex-1 bg-transparent text-white text-[13.5px] outline-none"
          />
          <button type="button" onClick={onClose} className="text-[#686868] hover:text-white cursor-pointer">
            <X size={16} />
          </button>
        </div>
        <div className="max-h-[55vh] overflow-y-auto divide-y divide-[#1f1f1f]">
          {items.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                item.run();
                onClose();
                setQuery('');
              }}
              className="w-full flex items-center justify-between gap-3 px-4 py-2.5 text-start text-[13px] text-[#e8dec5] hover:bg-[#1b1b1b] hover:text-[#d1bc8c] cursor-pointer"
            >
              <span className="truncate">
                <BidiText text={item.label} />
              </span>
              <span className="font-mono-code text-[10.5px] text-[#686868] shrink-0">
                {item.group}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ============ GLOSSARY & CHEAT SHEET DRAWER (?) ============ */
export function GlossaryDrawer({
  open,
  lang,
  onClose,
}: {
  open: boolean;
  lang: Lang;
  onClose: () => void;
}) {
  const copy = t(lang).modals;
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return GLOSSARY_TERMS;
    return GLOSSARY_TERMS.filter(
      (g) =>
        g.term.toLowerCase().includes(q) ||
        g.title.en.toLowerCase().includes(q) ||
        g.title.fa.toLowerCase().includes(q) ||
        g.definition.en.toLowerCase().includes(q) ||
        g.definition.fa.toLowerCase().includes(q)
    );
  }, [query]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 bg-black/75 flex justify-end"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[460px] h-full bg-[#0a0a0a] border-s border-[#262626] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-[#262626]">
          <h2 className="text-[16px] font-bold text-[#d1bc8c] m-0">{copy.glossaryTitle}</h2>
          <button type="button" onClick={onClose} className="text-[#8a8a8a] hover:text-white cursor-pointer">
            <X size={18} />
          </button>
        </div>
        <div className="p-4 border-b border-[#262626]">
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={copy.glossarySearch}
            className="w-full bg-[#141414] border border-[#262626] px-3 py-2 text-[13px] text-white outline-none focus:border-[#d1bc8c]"
          />
        </div>
        <div className="flex-1 overflow-y-auto p-5 space-y-5">
          {filtered.map((g) => (
            <div key={g.id} className="border-t border-[#262626] pt-3 first:border-t-0 first:pt-0 space-y-1.5">
              <h3 className="text-[14px] font-bold text-white m-0">
                <BidiText text={g.title[lang]} />
              </h3>
              <p className="text-[12.5px] text-[#a8a195] leading-relaxed m-0">
                <BidiText text={g.definition[lang]} />
              </p>
              {g.example && (
                <pre dir="ltr" className="font-mono-code text-[11px] bg-[#141414] border border-[#262626] p-2 text-[#e8dec5] overflow-x-auto m-0">
                  {g.example}
                </pre>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ============ BACKUP & RESTORE MODAL ============ */
export function BackupModal({
  open,
  lang,
  onClose,
}: {
  open: boolean;
  lang: Lang;
  onClose: () => void;
}) {
  const copy = t(lang).modals;
  const fileRef = useRef<HTMLInputElement>(null);
  const [mode, setMode] = useState<'merge' | 'replace'>('merge');
  const [status, setStatus] = useState<string | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  if (!open) return null;

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const text = await file.text();
    const res = importBackupPayload(text, mode);
    if (res.ok) {
      setStatus(
        lang === 'fa'
          ? `بازیابی شد: ${res.stats.lessons} درس، ${res.stats.challenges} خطایابی و ${res.stats.projects} پروژه.`
          : `Restored: ${res.stats.lessons} lessons, ${res.stats.challenges} bugs, ${res.stats.projects} projects.`
      );
      playPassChime();
    } else {
      setStatus(res.error || 'Import failed.');
    }
    e.target.value = '';
  };

  const handleReset = () => {
    if (!confirmReset) {
      setConfirmReset(true);
      setTimeout(() => setConfirmReset(false), 4000);
      return;
    }
    resetAllProgress();
    setConfirmReset(false);
    setStatus(lang === 'fa' ? 'همه پیشرفت‌ها پاک شدن.' : 'All progress cleared.');
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center px-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[480px] bg-[#141414] border border-[#262626] p-6 space-y-5"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between">
          <h2 className="text-[17px] font-bold text-[#d1bc8c] m-0">{copy.backupTitle}</h2>
          <button type="button" onClick={onClose} className="text-[#8a8a8a] hover:text-white cursor-pointer">
            <X size={18} />
          </button>
        </div>

        <p className="text-[13px] text-[#a8a195] m-0">
          <BidiText text={copy.backupDesc} />
        </p>

        <button
          type="button"
          onClick={() => downloadBackupFile()}
          className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#d1bc8c] text-[#0a0a0a] font-bold text-[13px] hover:bg-[#e0ce9f] cursor-pointer"
        >
          <Download size={15} />
          {copy.exportBtn}
        </button>

        <div className="border-t border-[#262626] pt-4 space-y-3">
          <div className="flex items-center gap-4 text-[12.5px]">
            <label className="inline-flex items-center gap-2 text-[#e8dec5] cursor-pointer">
              <input
                type="radio"
                checked={mode === 'merge'}
                onChange={() => setMode('merge')}
                className="accent-[#d1bc8c]"
              />
              {copy.mergeMode}
            </label>
            <label className="inline-flex items-center gap-2 text-[#e8dec5] cursor-pointer">
              <input
                type="radio"
                checked={mode === 'replace'}
                onChange={() => setMode('replace')}
                className="accent-[#d1bc8c]"
              />
              {copy.replaceMode}
            </label>
          </div>

          <input ref={fileRef} type="file" accept=".json,application/json" onChange={handleFile} className="hidden" />
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 border border-[#303030] text-[#e8dec5] hover:border-[#d1bc8c] hover:text-[#d1bc8c] text-[13px] cursor-pointer"
          >
            <Upload size={15} />
            {copy.importLabel}
          </button>
        </div>

        {status && <p className="text-[12.5px] text-[#d1bc8c] m-0">{status}</p>}

        <div className="border-t border-[#262626] pt-4 flex items-center justify-between">
          <button
            type="button"
            onClick={handleReset}
            className={`text-[12px] cursor-pointer ${
              confirmReset ? 'text-[#dc1f3a] font-bold' : 'text-[#8a8a8a] hover:text-[#dc1f3a]'
            }`}
          >
            {confirmReset ? copy.resetConfirm : copy.resetBtn}
          </button>
          <button type="button" onClick={onClose} className="text-[12px] text-[#a8a195] hover:text-white cursor-pointer">
            {copy.close}
          </button>
        </div>
      </div>
    </div>
  );
}

/* ============ AUDIO POPOVER ============ */
export function AudioModal({
  open,
  lang,
  prefs,
  onChange,
  onClose,
}: {
  open: boolean;
  lang: Lang;
  prefs: AudioPrefs;
  onChange: (next: AudioPrefs) => void;
  onClose: () => void;
}) {
  const copy = t(lang).modals;
  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center px-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[360px] bg-[#141414] border border-[#262626] p-5 space-y-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between">
          <h2 className="text-[15px] font-bold text-[#d1bc8c] flex items-center gap-2 m-0">
            {prefs.enabled ? <Volume2 size={16} /> : <VolumeX size={16} />}
            {copy.audioTitle}
          </h2>
          <button type="button" onClick={onClose} className="text-[#8a8a8a] hover:text-white cursor-pointer">
            <X size={16} />
          </button>
        </div>

        <label className="flex items-center justify-between text-[13px] text-white cursor-pointer">
          <span>{copy.audioEnable}</span>
          <input
            type="checkbox"
            checked={prefs.enabled}
            onChange={(e) => onChange({ ...prefs, enabled: e.target.checked })}
            className="accent-[#d1bc8c]"
          />
        </label>

        <label className="flex items-center justify-between text-[13px] text-[#a8a195] cursor-pointer">
          <span>{copy.audioClicks}</span>
          <input
            type="checkbox"
            disabled={!prefs.enabled}
            checked={prefs.keyClicks}
            onChange={(e) => onChange({ ...prefs, keyClicks: e.target.checked })}
            className="accent-[#d1bc8c]"
          />
        </label>

        <label className="flex items-center justify-between text-[13px] text-[#a8a195] cursor-pointer">
          <span>{copy.audioChimes}</span>
          <input
            type="checkbox"
            disabled={!prefs.enabled}
            checked={prefs.chimes}
            onChange={(e) => onChange({ ...prefs, chimes: e.target.checked })}
            className="accent-[#d1bc8c]"
          />
        </label>

        <div className="space-y-1.5">
          <div className="flex justify-between text-[12px] text-[#8a8a8a] font-mono-code tabular-nums">
            <span>{copy.volume}</span>
            <span>{Math.round(prefs.volume * 100)}%</span>
          </div>
          <input
            type="range"
            min="0"
            max="1"
            step="0.05"
            disabled={!prefs.enabled}
            value={prefs.volume}
            onChange={(e) => onChange({ ...prefs, volume: parseFloat(e.target.value) })}
            className="w-full accent-[#d1bc8c]"
          />
        </div>
      </div>
    </div>
  );
}
