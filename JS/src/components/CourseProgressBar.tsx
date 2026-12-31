import React, { useEffect, useMemo, useRef, useState } from 'react';
import type { Chapter, Lang, Lesson } from '../types';
import { Stamp } from './InkMarks';
import { BidiText } from '../utils/bidi';

interface CourseProgressBarProps {
  lang: Lang;
  chapters: Chapter[];
  lessons: Lesson[];
  completedLessons: string[];
  activeLessonId: string;
  onSelectLesson: (lessonId: string) => void;
  onResetProgress?: () => void;
}

function formatNum(n: number, isFa: boolean): string {
  return isFa ? n.toLocaleString('fa-IR') : String(n);
}

function formatRemainingTime(minutes: number, isFa: boolean): string {
  if (minutes <= 0) {
    return isFa ? 'همهٔ درس‌ها تموم شدن' : 'All lessons finished';
  }
  if (minutes < 60) {
    return isFa
      ? `حدود ${formatNum(minutes, true)} دقیقه مونده`
      : `~${minutes} min left`;
  }
  const hrs = Math.floor(minutes / 60);
  const mins = minutes % 60;
  if (isFa) {
    return mins > 0
      ? `حدود ${formatNum(hrs, true)} ساعت و ${formatNum(mins, true)} دقیقه مونده`
      : `حدود ${formatNum(hrs, true)} ساعت مونده`;
  }
  return mins > 0 ? `~${hrs}h ${mins}m left` : `~${hrs}h left`;
}

function getMilestone(
  pct: number,
  doneCount: number,
  isFa: boolean
): { label: string; variant: 'accent' | 'muted'; seed: 1 | 2 | 3 | 4 | 5 } {
  if (doneCount === 0) {
    return {
      label: isFa ? 'نقطهٔ شروع' : 'START',
      variant: 'muted',
      seed: 1,
    };
  }
  if (pct >= 100) {
    return {
      label: isFa ? 'تکمیل شد!' : 'COMPLETE',
      variant: 'accent',
      seed: 5,
    };
  }
  if (pct >= 75) {
    return {
      label: isFa ? 'نزدیک خط پایان' : 'FINAL STRETCH',
      variant: 'accent',
      seed: 4,
    };
  }
  if (pct >= 50) {
    return {
      label: isFa ? 'نصف راه!' : 'HALFWAY',
      variant: 'accent',
      seed: 3,
    };
  }
  if (pct >= 20) {
    return {
      label: isFa ? 'توی ریتم خوبی' : 'IN FLOW',
      variant: 'accent',
      seed: 2,
    };
  }
  return {
    label: isFa ? 'شروع عالی' : 'ROLLING',
    variant: 'accent',
    seed: 1,
  };
}

export function CourseProgressBar({
  lang,
  chapters,
  lessons,
  completedLessons,
  activeLessonId,
  onSelectLesson,
  onResetProgress,
}: CourseProgressBarProps) {
  const isFa = lang === 'fa';
  const [hoveredChId, setHoveredChId] = useState<string | null>(null);
  const [flashKey, setFlashKey] = useState(0);
  const [confirmReset, setConfirmReset] = useState(false);

  const completedSet = useMemo(() => new Set(completedLessons), [completedLessons]);
  const readyLessons = useMemo(() => lessons.filter((l) => !l.comingSoon), [lessons]);

  const prevCountRef = useRef<number>(
    readyLessons.filter((l) => completedSet.has(l.id)).length
  );

  const activeLesson = useMemo(
    () => lessons.find((l) => l.id === activeLessonId) ?? lessons[0],
    [lessons, activeLessonId]
  );

  const chapterStats = useMemo(() => {
    return chapters.map((ch) => {
      const chLessons = readyLessons.filter((l) => l.chapterId === ch.id);
      const done = chLessons.filter((l) => completedSet.has(l.id)).length;
      const total = chLessons.length;
      const ratio = total > 0 ? done / total : 0;
      const pct = Math.round(ratio * 100);
      const remainingMins = chLessons
        .filter((l) => !completedSet.has(l.id))
        .reduce((sum, l) => sum + (l.minutes ?? 5), 0);
      const firstTodo = chLessons.find((l) => !completedSet.has(l.id)) ?? chLessons[0];
      return { ch, total, done, ratio, pct, remainingMins, firstTodo, isComplete: total > 0 && done === total };
    });
  }, [chapters, readyLessons, completedSet]);

  const doneCount = useMemo(
    () => readyLessons.filter((l) => completedSet.has(l.id)).length,
    [readyLessons, completedSet]
  );
  const totalCount = readyLessons.length;
  const overallPct = totalCount > 0 ? Math.round((doneCount / totalCount) * 100) : 0;
  const completedChaptersCount = chapterStats.filter((s) => s.isComplete).length;
  const totalRemainingMins = useMemo(
    () => chapterStats.reduce((sum, s) => sum + s.remainingMins, 0),
    [chapterStats]
  );

  useEffect(() => {
    if (doneCount > prevCountRef.current) {
      setFlashKey((k) => k + 1);
    }
    prevCountRef.current = doneCount;
  }, [doneCount]);

  useEffect(() => {
    if (!confirmReset) return;
    const timer = window.setTimeout(() => setConfirmReset(false), 3200);
    return () => window.clearTimeout(timer);
  }, [confirmReset]);

  const milestone = getMilestone(overallPct, doneCount, isFa);
  const activeChId = activeLesson?.chapterId ?? chapters[0]?.id;
  const previewStat =
    chapterStats.find((s) => s.ch.id === (hoveredChId ?? activeChId)) ?? chapterStats[0];

  const handleReset = () => {
    if (!confirmReset) {
      setConfirmReset(true);
      return;
    }
    setConfirmReset(false);
    onResetProgress?.();
  };

  return (
    <section
      aria-label={isFa ? 'پیشرفت دوره' : 'Course progress'}
      className="border border-[#242424] bg-[#0f0f0f] rounded-[2px] px-4 py-3.5 sm:px-5 sm:py-4 space-y-3"
    >
      {/* Top editorial readout */}
      <div className="flex flex-wrap items-end justify-between gap-x-4 gap-y-2">
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1.5">
          <div className="flex items-baseline gap-1.5 leading-none">
            <span
              className={`text-[28px] sm:text-[32px] tabular-nums tracking-tight ${
                overallPct > 0 ? 'text-[#d1bc8c]' : 'text-[#8a8a8a]'
              } ${isFa ? 'font-display-fa' : 'font-display-en'}`}
            >
              <bdi dir="ltr">{formatNum(overallPct, isFa)}%</bdi>
            </span>
          </div>

          <Stamp seed={milestone.seed} variant={milestone.variant} className="text-[10px]">
            {milestone.label}
          </Stamp>

          <span className="text-[12px] text-[#a8a195] tabular-nums">
            {isFa
              ? `${formatNum(doneCount, true)} از ${formatNum(totalCount, true)} درس`
              : `${doneCount} / ${totalCount} lessons`}
          </span>

          <span className="hidden sm:inline text-[#303030]" aria-hidden="true">
            ·
          </span>

          <span className="hidden sm:inline text-[11.5px] text-[#686868] tabular-nums">
            {isFa
              ? `${formatNum(completedChaptersCount, true)}/${formatNum(chapters.length, true)} فصل کامل`
              : `${completedChaptersCount}/${chapters.length} chapters`}
          </span>
        </div>

        <div className="flex items-center gap-3 text-[11.5px]">
          <span className="text-[#686868] tabular-nums">
            {formatRemainingTime(totalRemainingMins, isFa)}
          </span>
          {doneCount > 0 && onResetProgress && (
            <button
              type="button"
              onClick={handleReset}
              className={`cursor-pointer transition-colors whitespace-nowrap ${
                confirmReset
                  ? 'text-[#dc1f3a] font-medium'
                  : 'text-[#525252] hover:text-[#d1bc8c]'
              }`}
            >
              {confirmReset
                ? isFa
                  ? 'مطمئنی؟ دوباره بزن'
                  : 'confirm?'
                : isFa
                  ? 'صفر کردن'
                  : 'reset'}
            </button>
          )}
        </div>
      </div>

      {/* 12-chapter proportional segmented progress track */}
      <div
        role="progressbar"
        aria-valuenow={overallPct}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={isFa ? 'درصد پیشرفت کل دوره' : 'Overall course completion'}
        className="flex items-stretch gap-[3px] w-full"
        onMouseLeave={() => setHoveredChId(null)}
      >
        {chapterStats.map((stat) => {
          const isActive = stat.ch.id === activeChId;
          const isHovered = stat.ch.id === hoveredChId;
          return (
            <button
              key={stat.ch.id}
              type="button"
              onClick={() => {
                if (stat.firstTodo) onSelectLesson(stat.firstTodo.id);
              }}
              onMouseEnter={() => setHoveredChId(stat.ch.id)}
              onFocus={() => setHoveredChId(stat.ch.id)}
              onBlur={() => setHoveredChId(null)}
              title={`${stat.ch.number} ${stat.ch.title[lang]} — ${stat.done}/${stat.total}`}
              aria-label={
                isFa
                  ? `فصل ${stat.ch.number}: ${stat.ch.title.fa}، ${stat.done} از ${stat.total} انجام‌شده`
                  : `Chapter ${stat.ch.number}: ${stat.ch.title.en}, ${stat.done} of ${stat.total} done`
              }
              style={{ flexGrow: Math.max(1, stat.total) }}
              className="group relative h-[18px] flex-1 basis-0 flex flex-col justify-center cursor-pointer focus:outline-none"
            >
              {/* Tiny top marker pin for the active chapter */}
              <span
                aria-hidden="true"
                className={`block h-[2px] w-full mb-[2px] transition-colors ${
                  isActive
                    ? 'bg-[#d1bc8c]'
                    : isHovered
                      ? 'bg-[#8a8a8a]'
                      : 'bg-transparent'
                }`}
              />

              {/* Textured hairline channel */}
              <span
                className={`relative block w-full h-[10px] rounded-[1px] overflow-hidden border transition-colors ${
                  stat.isComplete
                    ? 'border-[#d1bc8c]/70 bg-[#1a1814]'
                    : isHovered
                      ? 'border-[#8a8a8a] bg-[#1a1a1a]'
                      : isActive
                        ? 'border-[#3a3529] bg-[#161513]'
                        : 'border-[#242424] bg-[#141414]'
                }`}
              >
                <span
                  key={isActive ? `seg-${flashKey}` : undefined}
                  className={`block h-full w-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isFa ? 'origin-right' : 'origin-left'
                  } ${stat.isComplete ? 'ink-progress-fill-done' : 'ink-progress-fill'}`}
                  style={{ transform: `scaleX(${stat.ratio})` }}
                />

                {/* Subtle flash sheen on the active chapter when you tick a lesson */}
                {isActive && flashKey > 0 && stat.ratio > 0 && (
                  <span
                    key={`flash-${flashKey}`}
                    aria-hidden="true"
                    className="ink-edge-flash pointer-events-none absolute inset-0 bg-[#ffffff]/40"
                  />
                )}
              </span>

              {/* Tiny bottom chapter number on wider screens */}
              <span
                aria-hidden="true"
                className={`hidden md:block text-[9px] font-mono-code leading-none mt-[3px] text-center tabular-nums transition-colors ${
                  stat.isComplete
                    ? 'text-[#d1bc8c]'
                    : isActive || isHovered
                      ? 'text-white'
                      : 'text-[#484848]'
                }`}
              >
                {stat.ch.number}
              </span>
            </button>
          );
        })}
      </div>

      {/* Live chapter preview / interactive hint line */}
      {previewStat && (
        <div
          aria-live="polite"
          className="flex flex-wrap items-center justify-between gap-2 pt-1.5 border-t border-[#191919] text-[11.5px] leading-snug"
        >
          <div className="flex items-center gap-2 min-w-0">
            <span className="text-[#d1bc8c] shrink-0" aria-hidden="true">
              {isFa ? '◂' : '▸'}
            </span>
            <bdi dir="ltr" className="font-mono-code text-[11px] text-[#d1bc8c] shrink-0 tabular-nums">
              {previewStat.ch.number}
            </bdi>
            <span className="text-[#e8dec5] font-medium truncate">
              <BidiText text={previewStat.ch.title[lang]} />
            </span>
            <span className="text-[#686868] shrink-0 tabular-nums">
              ({isFa
                ? `${formatNum(previewStat.done, true)}/${formatNum(previewStat.total, true)}`
                : `${previewStat.done}/${previewStat.total}`})
            </span>
          </div>

          <span className="text-[#686868] text-[11px] shrink-0 tabular-nums">
            {hoveredChId
              ? isFa
                ? `برای رفتن به فصل کلیک کن · ${formatNum(previewStat.pct, true)}٪`
                : `click to jump · ${previewStat.pct}%`
              : previewStat.isComplete
                ? isFa
                  ? 'این فصل کامل شده'
                  : 'Chapter complete'
                : formatRemainingTime(previewStat.remainingMins, isFa)}
          </span>
        </div>
      )}
    </section>
  );
}
