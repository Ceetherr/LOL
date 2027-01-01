import { useI18n } from '../lib/i18n';

export interface ProgressRailChapter {
  id: number;
  code: string;
  label: string;
  total: number;
  done: number;
  isCurrent: boolean;
}

interface HeartbeatProgressRailProps {
  chapters: ProgressRailChapter[];
  completedCount: number;
  totalCount: number;
  onSelectChapter?: (chapterId: number) => void;
  compact?: boolean;
}

/**
 * Restored slim Blood progress rail: hairline baseline, proportional crimson fill line
 * with subtle lub-dub pulse glow, 10 chapter dots (white done, crimson ring current
 * with double-beat heartbeat, hollow upcoming). Zero vertical bloat, RTL/LTR safe.
 */
export function HeartbeatProgressRail({
  chapters,
  completedCount,
  totalCount,
  onSelectChapter,
  compact = false,
}: HeartbeatProgressRailProps) {
  const { lang, isRtl } = useI18n();
  const fraction = totalCount > 0 ? Math.min(1, Math.max(0, completedCount / totalCount)) : 0;
  const pct = Math.round(fraction * 100);

  return (
    <div
      className={`relative w-full ${compact ? 'py-2' : 'py-1.5'}`}
      role="group"
      aria-label={
        lang === 'fa'
          ? `پیشرفت دوره: ${completedCount} از ${totalCount} درس (${pct}٪)`
          : `Course progress: ${completedCount} of ${totalCount} lessons (${pct}%)`
      }
    >
      <div className="relative flex items-center justify-between h-4">
        {/* Hairline baseline */}
        <div
          aria-hidden="true"
          className="absolute inset-x-1 top-1/2 -translate-y-1/2 h-px bg-[#2a2a2a]"
        />

        {/* Thin crimson filled progress line with subtle lub-dub pulse */}
        <div
          aria-hidden="true"
          className={`absolute inset-x-1 top-1/2 -translate-y-1/2 h-px bg-[#dc1f3a] transition-transform duration-500 ease-out ${
            isRtl ? 'origin-right' : 'origin-left'
          } ${fraction > 0 ? 'blood-heartbeat-line' : ''}`}
          style={{ transform: `scaleX(${fraction})` }}
        />

        {/* Subtle crimson heartbeat tip when partially through the course */}
        {fraction > 0 && fraction < 1 && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-[#dc1f3a] blood-heartbeat-dot z-10"
            style={
              isRtl
                ? { right: `calc(${fraction * 100}% - 3px)` }
                : { left: `calc(${fraction * 100}% - 3px)` }
            }
          />
        )}

        {/* 10 chapter dots */}
        {chapters.map((ch) => {
          const allDone = ch.total > 0 && ch.done >= ch.total;
          const partial = ch.done > 0 && !allDone;
          const stateLabel = ch.isCurrent
            ? lang === 'fa'
              ? 'فصل فعلی'
              : 'current'
            : allDone
              ? lang === 'fa'
                ? 'کامل‌شده'
                : 'done'
              : partial
                ? lang === 'fa'
                  ? 'در حال انجام'
                  : 'in progress'
                : lang === 'fa'
                  ? 'در صف'
                  : 'upcoming';

          const dotClasses = ch.isCurrent
            ? 'w-2.5 h-2.5 bg-[#dc1f3a] ring-[3px] ring-[#dc1f3a]/25 blood-heartbeat-dot'
            : allDone
              ? 'w-2 h-2 bg-white hover:scale-125'
              : partial
                ? 'w-2 h-2 bg-[#0a0a0a] border border-[#dc1f3a] hover:scale-125'
                : 'w-2 h-2 bg-[#0a0a0a] border border-[#686868] hover:border-[#dc1f3a] hover:scale-125';

          if (!onSelectChapter) {
            return (
              <span
                key={ch.id}
                title={`${ch.code} · ${ch.label} (${ch.done}/${ch.total}) — ${stateLabel}`}
                className={`relative z-20 rounded-full transition-all duration-200 ${dotClasses}`}
              />
            );
          }

          return (
            <button
              key={ch.id}
              type="button"
              onClick={() => onSelectChapter(ch.id)}
              title={`${ch.code} · ${ch.label} (${ch.done}/${ch.total}) — ${stateLabel}`}
              aria-label={`${ch.label}: ${ch.done}/${ch.total} (${stateLabel})`}
              aria-current={ch.isCurrent ? 'step' : undefined}
              className="relative z-20 flex items-center justify-center w-4 h-4 rounded-full cursor-pointer focus:outline-none focus-visible:ring-1 focus-visible:ring-[#dc1f3a]"
            >
              <span className={`block rounded-full transition-all duration-200 ${dotClasses}`} />
            </button>
          );
        })}
      </div>
    </div>
  );
}
