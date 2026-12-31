import { Download, Upload, Volume2, VolumeX, X } from 'lucide-react';
import { useRef, useState } from 'react';
import { UI } from '../../lib/i18n';
import { isAudioEnabled, playFeedbackTone, setAudioEnabled } from '../../lib/sound';
import { exportAllProgress, importAllProgress, type BackupPayload } from '../../lib/storage';
import type { Lang } from '../../types';
import { Stamp } from '../Stamp';

interface BackupModalProps {
  open: boolean;
  onClose: () => void;
  lang: Lang;
  onProgressRestored: () => void;
}

export function BackupModal({ open, onClose, lang, onProgressRestored }: BackupModalProps) {
  const fileRef = useRef<HTMLInputElement | null>(null);
  const [audioOn, setAudioOn] = useState(() => isAudioEnabled());
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  if (!open) return null;

  const handleExport = () => {
    const payload = exportAllProgress();
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    const day = new Date().toISOString().slice(0, 10);
    a.href = url;
    a.download = `go-progress-${day}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setStatusMsg(lang === 'fa' ? 'فایل پشتیبان دانلود شد.' : 'Backup JSON downloaded.');
  };

  const handleImportFile = async (file: File | undefined) => {
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text) as BackupPayload;
      if (parsed.version !== 1) {
        setStatusMsg(lang === 'fa' ? 'فرمت فایل معتبر نیست.' : 'Unsupported backup file version.');
        return;
      }
      importAllProgress(parsed);
      onProgressRestored();
      setStatusMsg(lang === 'fa' ? 'پیشرفت با موفقیت بازیابی شد!' : 'Progress restored successfully!');
    } catch {
      setStatusMsg(lang === 'fa' ? 'خطا در خواندن فایل JSON.' : 'Failed to parse backup JSON.');
    }
  };

  const toggleAudio = () => {
    const next = !audioOn;
    setAudioOn(next);
    setAudioEnabled(next);
    if (next) {
      playFeedbackTone('pass');
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={UI.modals.backupTitle[lang]}
        className="w-full max-w-[460px] rounded-[3px] border border-[#262626] bg-[#0e0e0e] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#1d1d1d] bg-[#141414] px-4 py-3">
          <h2 className="text-sm font-semibold text-white">{UI.modals.backupTitle[lang]}</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={UI.modals.close[lang]}
            className="text-[#686868] hover:text-white cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="p-4 space-y-4">
          <p className="text-xs leading-relaxed text-[#8a8a8a]">
            {lang === 'fa'
              ? 'تمام پیشرفت درس‌ها، آزمایشگاه دیباگ، پروژه‌ها، مرور هوشمند و کدهای پلی‌گراند فقط در localStorage مرورگر شما ذخیره می‌شود.'
              : 'All lesson progress, debug labs, projects, spaced-repetition boxes, and saved snippets are stored 100% locally in your browser.'}
          </p>

          <div className="flex flex-wrap gap-2.5">
            <Stamp variant={2} onClick={handleExport}>
              <Download className="h-3.5 w-3.5" />
              <span>{UI.modals.exportBtn[lang]}</span>
            </Stamp>

            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              className="ink-btn"
            >
              <Upload className="h-3.5 w-3.5" />
              <span>{UI.modals.importBtn[lang]}</span>
            </button>
            <input
              ref={fileRef}
              type="file"
              accept="application/json"
              className="hidden"
              onChange={(e) => handleImportFile(e.target.files?.[0])}
            />
          </div>

          <div className="border-t border-[#1b1b1b] pt-3 flex items-center justify-between gap-3">
            <span className="text-xs text-[#d4d4d4]">{UI.modals.audioLabel[lang]}</span>
            <button
              type="button"
              onClick={toggleAudio}
              className={`ink-btn !py-1.5 ${audioOn ? '!border-[#5ea4b8] !text-[#5ea4b8]' : ''}`}
            >
              {audioOn ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
              <span>{audioOn ? (lang === 'fa' ? 'روشن' : 'On') : (lang === 'fa' ? 'خاموش' : 'Off')}</span>
            </button>
          </div>

          {statusMsg && (
            <p className="text-xs text-[#5ea4b8]">{statusMsg}</p>
          )}
        </div>
      </div>
    </div>
  );
}
