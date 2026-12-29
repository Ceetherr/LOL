import { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import {
  playBuildError,
  playBuildSuccess,
  playExecutionClick,
  playKeyClick,
  type AudioPrefs,
} from '../lib/audioFeedback';

interface AudioSettingsPopoverProps {
  prefs: AudioPrefs;
  onChange: (next: AudioPrefs) => void;
}

export function AudioSettingsPopover({ prefs, onChange }: AudioSettingsPopoverProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const handleOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('mousedown', handleOutside);
    window.addEventListener('keydown', handleEsc);
    return () => {
      window.removeEventListener('mousedown', handleOutside);
      window.removeEventListener('keydown', handleEsc);
    };
  }, [open]);

  const update = (patch: Partial<AudioPrefs>) => {
    onChange({ ...prefs, ...patch });
  };

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-label="Audio feedback settings"
        className={`ink-fill-btn h-8 px-3 text-xs flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer ${
          open ? 'text-white' : 'text-[#8a8a8a] hover:text-white'
        }`}
      >
        {prefs.enabled ? (
          <Volume2 className="w-3.5 h-3.5 text-[#dc1f3a]" />
        ) : (
          <VolumeX className="w-3.5 h-3.5 text-[#686868]" />
        )}
        <span>{prefs.enabled ? 'sound' : 'muted'}</span>
      </button>

      {open && (
        <div
          className="absolute end-0 mt-2 w-72 z-40 rounded-[2px] border border-[#262626] bg-[#141414] p-4 animate-panel-in"
          role="dialog"
          aria-label="Audio feedback options"
        >
          <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#242424]">
            <div>
              <p className="text-xs font-medium text-white">audio feedback</p>
              <p className="text-[11px] text-[#686868]">subtle Web Audio synthesis</p>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={prefs.enabled}
              onClick={() => update({ enabled: !prefs.enabled })}
              className={`h-5 w-9 rounded-[2px] transition-colors relative cursor-pointer ${
                prefs.enabled ? 'bg-[#dc1f3a]' : 'bg-[#262626]'
              }`}
            >
              <span
                className={`block h-3.5 w-3.5 rounded-[1px] transition-transform absolute top-[3px] ${
                  prefs.enabled ? 'translate-x-[18px] bg-[#0a0a0a]' : 'translate-x-[3px] bg-[#8a8a8a]'
                }`}
              />
            </button>
          </div>

          <div className={`mt-3 space-y-3 ${prefs.enabled ? '' : 'opacity-40 pointer-events-none'}`}>
            {/* Mechanical key clicks */}
            <div className="flex items-center justify-between gap-2">
              <label className="flex items-center gap-2 text-xs text-white cursor-pointer">
                <input
                  type="checkbox"
                  checked={prefs.keyClicks}
                  onChange={(e) => {
                    const checked = e.target.checked;
                    update({ keyClicks: checked });
                    if (checked) playKeyClick(prefs.volume);
                  }}
                  className="accent-[#dc1f3a] cursor-pointer"
                />
                <span>key clicks</span>
              </label>
              <button
                type="button"
                onClick={() => playKeyClick(prefs.volume)}
                className="text-[11px] text-[#8a8a8a] hover:text-white cursor-pointer"
              >
                test
              </button>
            </div>

            {/* Execution click */}
            <div className="flex items-center justify-between gap-2">
              <label className="flex items-center gap-2 text-xs text-white cursor-pointer">
                <input
                  type="checkbox"
                  checked={prefs.executionClick}
                  onChange={(e) => {
                    const checked = e.target.checked;
                    update({ executionClick: checked });
                    if (checked) playExecutionClick(prefs.volume);
                  }}
                  className="accent-[#dc1f3a] cursor-pointer"
                />
                <span>execution click</span>
              </label>
              <button
                type="button"
                onClick={() => playExecutionClick(prefs.volume)}
                className="text-[11px] text-[#8a8a8a] hover:text-white cursor-pointer"
              >
                test
              </button>
            </div>

            {/* Build & test chimes */}
            <div className="flex items-center justify-between gap-2">
              <label className="flex items-center gap-2 text-xs text-white cursor-pointer">
                <input
                  type="checkbox"
                  checked={prefs.buildChimes}
                  onChange={(e) => {
                    const checked = e.target.checked;
                    update({ buildChimes: checked });
                    if (checked) playBuildSuccess(prefs.volume);
                  }}
                  className="accent-[#dc1f3a] cursor-pointer"
                />
                <span>compile chimes</span>
              </label>
              <div className="flex items-center gap-2.5 text-[11px]">
                <button
                  type="button"
                  onClick={() => playBuildSuccess(prefs.volume)}
                  className="text-[#d1bc8c] hover:text-white cursor-pointer"
                >
                  pass
                </button>
                <button
                  type="button"
                  onClick={() => playBuildError(prefs.volume)}
                  className="text-[#dc1f3a] hover:text-[#f23652] cursor-pointer"
                >
                  fail
                </button>
              </div>
            </div>

            {/* Volume slider */}
            <div className="pt-2.5 border-t border-[#242424]">
              <div className="flex items-center justify-between text-[11px] text-[#8a8a8a] mb-1.5">
                <span>volume</span>
                <span className="tabular-nums text-white">{Math.round(prefs.volume * 100)}%</span>
              </div>
              <input
                type="range"
                min={5}
                max={100}
                value={Math.round(prefs.volume * 100)}
                onChange={(e) => update({ volume: Number(e.target.value) / 100 })}
                aria-label="Audio feedback volume"
                className="w-full accent-[#dc1f3a] cursor-pointer"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
