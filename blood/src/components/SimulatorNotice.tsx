import { Terminal } from 'lucide-react';
import { BLOOD_STATUS_COPY, BLOOD_VERSION } from '../lib/bloodMeta';
import { useI18n } from '../lib/i18n';

interface SimulatorNoticeProps {
  realOnly?: boolean;
  cliCommand?: string;
  compact?: boolean;
  className?: string;
}

/**
 * Visible "Simulator vs Real Blood" honesty banner pinned to BLOOD_VERSION (v0.0.30).
 */
export function SimulatorNotice({
  realOnly = false,
  cliCommand,
  compact = false,
  className = '',
}: SimulatorNoticeProps) {
  const { lang } = useI18n();
  const copy = BLOOD_STATUS_COPY[lang];

  if (compact && !realOnly) {
    return (
      <div
        className={`flex flex-wrap items-center gap-x-3 gap-y-1 border-s-2 border-[#dc1f3a] ps-3 py-1 text-[11.5px] text-[#8a8a8a] ${className}`}
      >
        <span className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-[#d1bc8c]" dir="ltr">
          {copy.simulatorShort}
        </span>
        <span className="text-[#686868]">
          {lang === 'fa'
            ? 'شبیه‌ساز آموزشی — نه کامپایلر واقعی'
            : 'educational simulator — not the real compiler'}
        </span>
      </div>
    );
  }

  return (
    <div
      className={`border border-[#242424] bg-[#0f0f0f] px-3.5 py-2.5 text-[12px] leading-[1.65] ${
        realOnly ? 'border-s-2 border-s-[#dc1f3a]' : 'border-s-2 border-s-[#d1bc8c]'
      } ${className}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span
          className={`font-mono text-[10.5px] uppercase tracking-[0.1em] ${
            realOnly ? 'text-[#ff7b8a]' : 'text-[#d1bc8c]'
          }`}
        >
          {realOnly ? copy.realOnlyBadge : copy.simulatorTitle}
        </span>
        <span dir="ltr" className="font-mono text-[10px] text-[#686868]">
          {BLOOD_VERSION}
        </span>
      </div>

      <p className="mt-1 text-[#9a9a9a]">{copy.simulatorBody}</p>

      {cliCommand && (
        <div className="mt-2 flex flex-wrap items-center gap-2 text-[11.5px]">
          <Terminal className="w-3.5 h-3.5 text-[#8a8a8a] shrink-0" />
          <span className="text-[#8a8a8a]">{copy.cliHintPrefix}</span>
          <code
            dir="ltr"
            className="font-mono text-[11.5px] text-white bg-[#171717] border border-[#2a2a2a] px-2 py-0.5 rounded-[2px]"
          >
            {cliCommand}
          </code>
        </div>
      )}
    </div>
  );
}
