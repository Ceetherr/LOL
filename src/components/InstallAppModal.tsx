import { Check, Download, Monitor, Smartphone, WifiOff, X } from 'lucide-react';
import { useI18n } from '../lib/i18n';
import { BloodLogo } from './BloodLogo';

interface InstallAppModalProps {
  open: boolean;
  onClose: () => void;
  canPromptNative: boolean;
  onNativeInstall: () => void;
  offlineReady: boolean;
  isOnline: boolean;
}

export function InstallAppModal({
  open,
  onClose,
  canPromptNative,
  onNativeInstall,
  offlineReady,
  isOnline,
}: InstallAppModalProps) {
  const { lang } = useI18n();

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="install-app-modal-title"
    >
      <div
        className="w-full max-w-[460px] rounded-[4px] border border-[#262626] bg-[#0e0e0e] text-white shadow-2xl overflow-hidden animate-panel-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-3 px-5 py-4 border-b border-[#1f1f1f] bg-[#121212]">
          <div className="flex items-center gap-2.5">
            <BloodLogo size={18} className="shrink-0" />
            <h2 id="install-app-modal-title" className="text-[15px] font-semibold">
              {lang === 'fa' ? 'نصب اپ و استفادهٔ آفلاین' : 'Install app & offline mode'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={lang === 'fa' ? 'بستن' : 'Close'}
            className="text-[#8a8a8a] hover:text-white cursor-pointer p-1"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 space-y-5 text-[13.5px] leading-[1.7] text-[#b8b8b8]">
          {/* Offline status */}
          <div className="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-[2px] border border-[#242424] bg-[#141414] text-[12.5px]">
            <span className="inline-flex items-center gap-2">
              {offlineReady ? (
                <Check className="w-3.5 h-3.5 text-[#d1bc8c]" strokeWidth={2.5} />
              ) : (
                <WifiOff className="w-3.5 h-3.5 text-[#8a8a8a]" />
              )}
              <span className={offlineReady ? 'text-[#d1bc8c]' : 'text-[#9a9a9a]'}>
                {offlineReady
                  ? lang === 'fa'
                    ? 'آماده برای استفادهٔ آفلاین'
                    : 'Ready offline'
                  : lang === 'fa'
                    ? 'کش آفلاین در نسخهٔ نهایی فعال می‌شه'
                    : 'Offline cache activates in the live build'}
              </span>
            </span>
            {!isOnline && (
              <span className="font-mono text-[11px] text-[#dc1f3a]">
                {lang === 'fa' ? 'آفلاین' : 'offline'}
              </span>
            )}
          </div>

          <p>
            {lang === 'fa'
              ? 'این اپ خود سایت آموزشی Blood هست (نه نصب کامپایلر Blood). بعد از فقط یک بار باز کردن سایت با اینترنت، همهٔ ۷۴ درس، فونت‌ها، مستندات و شبیه‌ساز مرورگر آفلاین کار می‌کنن و پیشرفت شما محلی روی دستگاه ذخیره می‌مونه.'
              : 'This installs the Blood — Learn Out Loud web app (separate from the Blood CLI toolchain). After one online visit, all 74 lessons, fonts, docs, and the browser simulator work offline and your progress stays local on your device.'}
          </p>

          {canPromptNative && (
            <button
              type="button"
              onClick={onNativeInstall}
              className="w-full ink-crimson-btn py-2.5 px-4 text-[13px] inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>{lang === 'fa' ? 'نصب مستقیم اپ' : 'Install app now'}</span>
            </button>
          )}

          {/* Platform instructions */}
          <div className="space-y-3 border-t border-[#1f1f1f] pt-4 text-[13px]">
            <div className="flex items-start gap-3">
              <Monitor className="w-4 h-4 text-[#dc1f3a] mt-1 shrink-0" />
              <div>
                <p className="text-white font-medium">
                  {lang === 'fa' ? 'Chrome / Edge روی دسکتاپ' : 'Chrome / Edge (Desktop)'}
                </p>
                <p className="text-[#8a8a8a]">
                  {lang === 'fa'
                    ? 'روی آیکون نصب داخل نوار آدرس بزنید و Install رو تأیید کنید.'
                    : 'Click the install icon in the address bar and confirm Install.'}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Smartphone className="w-4 h-4 text-[#dc1f3a] mt-1 shrink-0" />
              <div>
                <p className="text-white font-medium">
                  {lang === 'fa' ? 'Chrome روی اندروید' : 'Android Chrome'}
                </p>
                <p className="text-[#8a8a8a]">
                  {lang === 'fa'
                    ? 'منوی سه‌نقطه ← Install app یا Add to home screen.'
                    : 'Menu (⋮) → Install app or Add to home screen.'}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Smartphone className="w-4 h-4 text-[#d1bc8c] mt-1 shrink-0" />
              <div>
                <p className="text-white font-medium">
                  {lang === 'fa' ? 'Safari روی آیفون / آیپد' : 'iOS Safari (iPhone / iPad)'}
                </p>
                <p className="text-[#8a8a8a]">
                  {lang === 'fa'
                    ? 'دکمهٔ Share ← گزینهٔ Add to Home Screen.'
                    : 'Tap Share → Add to Home Screen.'}
                </p>
              </div>
            </div>
          </div>

          <div className="flex justify-end pt-1">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-1.5 rounded-[2px] border border-[#2a2a2a] text-[12.5px] text-[#c7c7c7] hover:text-white hover:border-[#404040] cursor-pointer"
            >
              {lang === 'fa' ? 'باشه' : 'Close'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
