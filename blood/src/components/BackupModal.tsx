import { useEffect, useRef, useState } from 'react';
import { Download, Upload, X } from 'lucide-react';
import {
  downloadBackupFile,
  getCurrentBackupCounts,
  importBackupJson,
  type BackupCounts,
} from '../lib/backup';
import { useI18n } from '../lib/i18n';
import { BidiText } from './BidiText';
import { InkTabs, Stamp } from './InkPrimitives';

interface BackupModalProps {
  open: boolean;
  onClose: () => void;
}

export function BackupModal({ open, onClose }: BackupModalProps) {
  const { lang } = useI18n();
  const isFa = lang === 'fa';
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [counts, setCounts] = useState<BackupCounts>(() => getCurrentBackupCounts());
  const [importMode, setImportMode] = useState<'merge' | 'replace'>('merge');
  const [notice, setNotice] = useState<{ kind: 'ok' | 'err'; text: string } | null>(null);

  useEffect(() => {
    if (open) {
      setCounts(getCurrentBackupCounts());
      setNotice(null);
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const handleExport = () => {
    const exported = downloadBackupFile();
    setNotice({
      kind: 'ok',
      text: isFa
        ? `نسخه پشتیبان ذخیره شد (${exported.snippets} کد، ${exported.guided} تمرین، ${exported.lessons} درس، ${exported.challenges} چالش، ${exported.projects} پروژه).`
        : `backup downloaded (${exported.snippets} snippets, ${exported.guided} guided, ${exported.lessons} lessons, ${exported.challenges} challenges, ${exported.projects} projects).`,
    });
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      const text = await file.text();
      const res = importBackupJson(text, importMode);
      if (!res.ok) {
        setNotice({ kind: 'err', text: res.error });
        return;
      }
      setCounts(res.counts);
      setNotice({
        kind: 'ok',
        text: isFa
          ? `اطلاعاتتون با موفقیت بازیابی شد (${res.counts.snippets} کد، ${res.counts.guided} تمرین، ${res.counts.lessons} درس، ${res.counts.challenges} چالش، ${res.counts.projects} پروژه).`
          : `backup restored (${res.counts.snippets} snippets, ${res.counts.guided} guided, ${res.counts.lessons} lessons, ${res.counts.challenges} challenges, ${res.counts.projects} projects).`,
      });
    } catch {
      setNotice({
        kind: 'err',
        text: isFa ? 'این فایل خونده نشد. یه بار دیگه امتحان کنید.' : 'failed to read the selected file.',
      });
    }
  };

  const stats = [
    { label: isFa ? 'شروع سریع' : 'guided', value: counts.guided },
    { label: isFa ? 'درس‌ها' : 'lessons', value: counts.lessons },
    { label: isFa ? 'دیباگ' : 'challenges', value: counts.challenges },
    { label: isFa ? 'پروژه‌ها' : 'projects', value: counts.projects },
    { label: isFa ? 'کدها' : 'snippets', value: counts.snippets },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80"
      role="dialog"
      aria-modal="true"
      aria-label={isFa ? 'نسخه پشتیبان پیشرفت' : 'Progress backup'}
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-[2px] border border-[#242424] bg-[#0e0e0e] overflow-hidden animate-panel-in"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-3 px-6 py-5 border-b border-[#1f1f1f]">
          <div>
            <p className="text-[11px] uppercase tracking-[0.05em] text-[#dc1f3a]">
              {isFa ? 'ذخیره روی مرورگر شما' : 'local browser storage'}
            </p>
            <h2 className="mt-1 ink-section-title">
              {isFa ? 'نسخه پشتیبان و بازیابی' : 'Export & Import Progress'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close backup dialog"
            className="w-8 h-8 flex items-center justify-center text-[#8a8a8a] hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Flat stat cells without grid lines */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
            {stats.map((s) => (
              <div key={s.label} className="bg-[#141414] rounded-[2px] p-3">
                <p className="text-xl font-semibold text-white tabular-nums">{s.value}</p>
                <p className="mt-1 text-[11px] text-[#8a8a8a] leading-tight">{s.label}</p>
              </div>
            ))}
          </div>

          {/* Export */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1 border-t border-[#1c1c1c]">
            <div>
              <p className="text-sm font-medium text-white">
                {isFa ? 'گرفتن نسخه پشتیبان' : 'download backup file'}
              </p>
              <p className="mt-0.5 text-xs text-[#8a8a8a]">
                {isFa
                  ? 'همه درس‌های حل‌شده، کدهای ذخیره‌شده و تنظیماتتون توی یه فایل JSON ذخیره می‌شه.'
                  : 'saves completed steps, challenges, snippets, and preferences as JSON.'}
              </p>
            </div>
            <button
              type="button"
              onClick={handleExport}
              className="ink-crimson-btn h-9 px-4 text-xs inline-flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>{isFa ? 'دانلود فایل' : 'export JSON'}</span>
            </button>
          </div>

          {/* Import */}
          <div className="space-y-4 pt-5 border-t border-[#1c1c1c]">
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <p className="text-sm font-medium text-white">
                {isFa ? 'برگردوندن از فایل قبلی' : 'restore from backup'}
              </p>
              <InkTabs
                tabs={[
                  { id: 'merge' as const, label: isFa ? 'ادغام با قبلی' : 'merge' },
                  { id: 'replace' as const, label: isFa ? 'جایگزین کردن' : 'replace' },
                ]}
                activeId={importMode}
                onChange={setImportMode}
                ariaLabel="Backup import mode"
              />
            </div>

            <p className="text-xs text-[#8a8a8a]">
              {importMode === 'merge'
                ? isFa
                  ? 'اطلاعات فایل رو اضافه می‌کنه روی چیزهایی که الان دارید و هیچی پاک نمی‌شه.'
                  : 'combines imported progress and snippets with what is currently stored.'
                : isFa
                  ? 'چیزهایی که الان دارید پاک می‌شه و دقیقاً محتوای فایل میاد جاش.'
                  : 'replaces current browser progress and saved snippets with the backup file.'}
            </p>

            <input
              ref={fileInputRef}
              type="file"
              accept=".json,application/json"
              onChange={handleFileChange}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="ink-fill-btn h-9 px-4 text-xs inline-flex items-center gap-2 cursor-pointer"
            >
              <Upload className="w-3.5 h-3.5 text-[#dc1f3a]" />
              <span>{isFa ? 'انتخاب فایل پشتیبان' : 'choose JSON file'}</span>
            </button>
          </div>

          {notice && (
            <div className="bg-[#141414] rounded-[2px] px-4 py-3 text-xs flex items-start gap-2.5">
              <Stamp
                seed={notice.kind === 'ok' ? 2 : 4}
                tone={notice.kind === 'ok' ? 'white' : 'crimson'}
                hit
                className="shrink-0 mt-0.5"
              >
                {notice.kind === 'ok' ? (isFa ? 'انجام شد' : 'OK') : isFa ? 'خطا' : 'ERR'}
              </Stamp>
              <span className={`leading-relaxed ${notice.kind === 'ok' ? 'text-white' : 'text-[#d1bc8c]'}`}>
                <BidiText text={notice.text} />
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
