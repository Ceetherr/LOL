import React, { useState } from 'react';
import { Download, X } from 'lucide-react';
import type { Lang } from '../types';
import { useOnlineStatus, usePWAInstall } from '../hooks/usePWAInstall';

export function PWAInstallButton({ lang }: { lang: Lang }) {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);
  const isFa = lang === 'fa';

  if (isInstalled) return null;

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={() => void install()}
        className="inline-flex items-center gap-1.5 text-[11.5px] font-mono-code text-[#d1bc8c] hover:text-white border border-[#d1bc8c]/50 hover:border-[#d1bc8c] px-2 py-0.5 cursor-pointer bg-transparent whitespace-nowrap shrink-0 transition-colors"
      >
        <Download size={12} aria-hidden="true" />
        <span>{isFa ? 'نصب اپ' : 'Install'}</span>
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          type="button"
          onClick={() => setShowIOSGuide(true)}
          className="inline-flex items-center gap-1.5 text-[11.5px] font-mono-code text-[#a8a195] hover:text-[#d1bc8c] border border-[#262626] hover:border-[#d1bc8c]/60 px-2 py-0.5 cursor-pointer bg-transparent whitespace-nowrap shrink-0 transition-colors"
        >
          <Download size={12} aria-hidden="true" />
          <span>{isFa ? 'نصب iOS' : 'Install'}</span>
        </button>

        {showIOSGuide && (
          <div
            role="dialog"
            aria-modal="true"
            className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4"
            onClick={() => setShowIOSGuide(false)}
          >
            <div
              className="w-full max-w-[380px] bg-[#141414] border border-[#262626] p-5 space-y-4"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-[15px] font-bold text-white m-0">
                  {isFa ? 'نصب روی آیفون و آیپد' : 'Install on iPhone / iPad'}
                </h3>
                <button
                  type="button"
                  onClick={() => setShowIOSGuide(false)}
                  aria-label={isFa ? 'بستن' : 'Close'}
                  className="text-[#686868] hover:text-white cursor-pointer"
                >
                  <X size={16} />
                </button>
              </div>
              <ol className="space-y-2 text-[13px] text-[#e8dec5] ps-5 m-0 list-decimal">
                {isFa ? (
                  <>
                    <li>توی نوار پایین Safari روی دکمهٔ <strong>Share</strong> بزن.</li>
                    <li>بیا پایین و گزینهٔ <strong>Add to Home Screen</strong> رو انتخاب کن.</li>
                  </>
                ) : (
                  <>
                    <li>Tap the <strong>Share</strong> button in the Safari toolbar.</li>
                    <li>Scroll down and choose <strong>Add to Home Screen</strong>.</li>
                  </>
                )}
              </ol>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="w-full py-2 border border-[#d1bc8c] text-[#d1bc8c] hover:bg-[#d1bc8c] hover:text-[#0a0a0a] text-[12.5px] font-bold cursor-pointer transition-colors"
              >
                {isFa ? 'باشه' : 'Got it'}
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
}

export function OfflineIndicator({ lang }: { lang: Lang }) {
  const isOnline = useOnlineStatus();
  const isFa = lang === 'fa';

  if (isOnline) return null;

  return (
    <div
      role="status"
      className="fixed bottom-4 start-4 z-50 flex items-center gap-2 bg-[#141414] border border-[#d1bc8c]/60 px-3 py-1.5 text-[11.5px] font-mono-code text-[#d1bc8c]"
    >
      <span className="h-1.5 w-1.5 rounded-full bg-[#d1bc8c]" aria-hidden="true" />
      <span>{isFa ? 'حالت آفلاین — نسخهٔ کش‌شده فعاله' : 'Offline — using cached copy'}</span>
    </div>
  );
}
