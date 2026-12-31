import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Check } from 'lucide-react';
import type { Chapter, Lang, Lesson } from '../types';
import { Stamp } from './InkMarks';
import { BidiText } from '../utils/bidi';

interface LearningPathTimelineProps {
  lang: Lang;
  chapters: Chapter[];
  lessons: Lesson[];
  completedLessons: string[];
  activeLessonId: string;
  onSelectLesson: (lessonId: string) => void;
  onToggleLesson?: (lessonId: string) => void;
  onResetProgress?: () => void;
  className?: string;
}

function estimateDuration(lesson: Lesson, isFa: boolean): string {
  if (lesson.comingSoon) {
    return isFa ? 'به‌زودی' : 'soon';
  }
  const complexity =
    lesson.explanation.length +
    (lesson.miniExamples?.length ?? 0) * 0.6 +
    (lesson.gotchas?.length ?? 0) * 0.5 +
    (lesson.referenceTable?.rows.length ? 1 : 0);
  const mins = Math.max(4, Math.min(14, Math.round(3 + complexity * 0.85)));
  return isFa ? `~${mins} دقیقه` : `~${mins} min`;
}

export function LearningPathTimeline({
  lang,
  chapters,
  lessons,
  completedLessons,
  activeLessonId,
  onSelectLesson,
  onToggleLesson,
  onResetProgress,
  className = '',
}: LearningPathTimelineProps) {
  const isFa = lang === 'fa';
  const [hoveredLessonId, setHoveredLessonId] = useState<string | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const trackScrollRef = useRef<HTMLDivElement>(null);
  const dotRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const completedSet = useMemo(() => new Set(completedLessons), [completedLessons]);
  const readyLessons = useMemo(() => lessons.filter((l) => !l.comingSoon), [lessons]);
  const readyIds = useMemo(() => new Set(readyLessons.map((l) => l.id)), [readyLessons]);

  const doneCount = useMemo(
    () => completedLessons.filter((id) => readyIds.has(id)).length,
    [completedLessons, readyIds]
  );

  const totalReady = readyLessons.length || lessons.length;
  const pct = totalReady > 0 ? Math.round((doneCount / totalReady) * 100) : 0;

  const activeLesson = useMemo(
    () => lessons.find((l) => l.id === activeLessonId) ?? lessons[0],
    [lessons, activeLessonId]
  );

  const activeChapterId = activeLesson?.chapterId ?? chapters[0]?.id ?? '';

  const chapterLessons = useMemo(
    () => lessons.filter((l) => l.chapterId === activeChapterId),
    [lessons, activeChapterId]
  );

  const chapterStats = useMemo(() => {
    const map = new Map<string, { done: number; ready: number; total: number; firstTarget?: Lesson }>();
    for (const ch of chapters) {
      const items = lessons.filter((l) => l.chapterId === ch.id);
      const ready = items.filter((l) => !l.comingSoon);
      const done = ready.filter((l) => completedSet.has(l.id)).length;
      const firstUncompletedReady = ready.find((l) => !completedSet.has(l.id));
      const firstTarget = firstUncompletedReady ?? ready[0] ?? items[0];
      map.set(ch.id, { done, ready: ready.length, total: items.length, firstTarget });
    }
    return map;
  }, [chapters, lessons, completedSet]);

  const activeDotIndex = useMemo(
    () => chapterLessons.findIndex((l) => l.id === activeLesson?.id),
    [chapterLessons, activeLesson]
  );

  // Calculate active line scaleX inside the visible chapter strip
  const lineRatio = useMemo(() => {
    if (chapterLessons.length <= 1) return doneCount > 0 && activeLesson && completedSet.has(activeLesson.id) ? 1 : 0;
    // Reach through the furthest consecutive completed lesson or current active dot
    let furthestIndex = Math.max(0, activeDotIndex);
    for (let i = 0; i < chapterLessons.length; i += 1) {
      if (!chapterLessons[i].comingSoon && completedSet.has(chapterLessons[i].id) && i > furthestIndex) {
        furthestIndex = i;
      }
    }
    return Math.max(0, Math.min(1, furthestIndex / (chapterLessons.length - 1)));
  }, [chapterLessons, activeDotIndex, completedSet, doneCount, activeLesson]);

  // Reset inline confirm timeout
  useEffect(() => {
    if (!confirmReset) return;
    const id = window.setTimeout(() => setConfirmReset(false), 4000);
    return () => window.clearTimeout(id);
  }, [confirmReset]);

  // Auto-scroll active dot into view inside the horizontal track
  useEffect(() => {
    if (!activeLesson) return;
    const el = dotRefs.current[activeLesson.id];
    const container = trackScrollRef.current;
    if (!el || !container) return;
    if (container.scrollWidth <= container.clientWidth + 2) return;

    const elRect = el.getBoundingClientRect();
    const contRect = container.getBoundingClientRect();
    const delta = elRect.left + elRect.width / 2 - (contRect.left + contRect.width / 2);
    container.scrollBy({ left: delta, behavior: 'smooth' });
  }, [activeLesson?.id, activeChapterId]);

  const previewLesson = useMemo(() => {
    if (hoveredLessonId) {
      const hovered = chapterLessons.find((l) => l.id === hoveredLessonId);
      if (hovered) return hovered;
    }
    return activeLesson;
  }, [hoveredLessonId, chapterLessons, activeLesson]);

  const handleResetClick = () => {
    if (!onResetProgress) return;
    if (!confirmReset) {
      setConfirmReset(true);
      return;
    }
    setConfirmReset(false);
    onResetProgress();
  };

  if (!activeLesson || chapters.length === 0) return null;

  const sublabel = previewLesson.comingSoon
    ? isFa
      ? 'سرفصل ثبت‌شده در مسیر — محتوای تعاملی به‌زودی اضافه می‌شه'
      : 'Mapped in the full path — interactive content coming soon'
    : previewLesson.objective[lang];

  return (
    <section
      dir={isFa ? 'rtl' : 'ltr'}
      aria-label={isFa ? 'مسیر یادگیری جاوااسکریپت' : 'JavaScript learning path'}
      className={`space-y-6 ${className}`}
    >
      {/* 1. Top status readout row */}
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
        <div className="flex flex-wrap items-center gap-3">
          <span
            className={`text-[11px] font-medium text-[#8a8a8a] ${
              isFa ? '' : 'uppercase tracking-[0.14em]'
            }`}
          >
            {isFa ? 'مسیر یادگیری جاوااسکریپت' : 'JS LEARNING PATH'}
          </span>

          <span className="text-[12px] text-[#686868]">
            <bdi dir="ltr" className="font-mono-code text-[#a8a195] tabular-nums">
              {doneCount}/{totalReady}
            </bdi>{' '}
            <span>{isFa ? 'درس' : 'lessons'}</span>
          </span>

          <Stamp seed={1} className="text-[10.5px]">
            <bdi dir="ltr" className="font-mono-code tabular-nums">
              {pct}%
            </bdi>
          </Stamp>
        </div>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[11.5px] text-[#8a8a8a]">
          {doneCount > 0 && onResetProgress && (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleResetClick}
                className={`cursor-pointer transition-colors whitespace-nowrap ${
                  confirmReset
                    ? 'text-[#dc1f3a] font-medium'
                    : 'text-[#686868] hover:text-[#d1bc8c]'
                }`}
              >
                {confirmReset
                  ? isFa
                    ? 'مطمئنی؟ دوباره بزن'
                    : 'confirm reset?'
                  : isFa
                    ? 'پاک کردن پیشرفت'
                    : 'reset progress'}
              </button>
              {confirmReset && (
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="text-[#686868] hover:text-white cursor-pointer"
                >
                  {isFa ? 'لغو' : 'cancel'}
                </button>
              )}
            </div>
          )}

          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#ffffff]" aria-hidden="true" />
              <span>{isFa ? 'تمام‌شده' : 'done'}</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#d1bc8c]" aria-hidden="true" />
              <span>{isFa ? 'فعلی' : 'current'}</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span
                className="w-2 h-2 rounded-full bg-[#0a0a0a] border border-[#686868]"
                aria-hidden="true"
              />
              <span>{isFa ? 'در صف' : 'upcoming'}</span>
            </span>
          </div>
        </div>
      </div>

      {/* 2. Unboxed Chapter Jump Row */}
      <nav
        aria-label={isFa ? 'فصل‌های مسیر یادگیری' : 'Curriculum chapters'}
        className="flex flex-wrap items-baseline gap-x-5 gap-y-2.5"
      >
        {chapters.map((ch) => {
          const isActiveChapter = ch.id === activeChapterId;
          const st = chapterStats.get(ch.id);
          const countText =
            st && st.ready > 0 ? `${st.done}/${st.ready}` : `0/${st?.total ?? 0}`;

          return (
            <button
              key={ch.id}
              type="button"
              onClick={() => {
                if (st?.firstTarget) {
                  setHoveredLessonId(null);
                  onSelectLesson(st.firstTarget.id);
                }
              }}
              aria-current={isActiveChapter ? 'true' : undefined}
              className={`group inline-flex items-baseline gap-1.5 text-[12.5px] bg-transparent p-0 cursor-pointer transition-colors whitespace-nowrap ${
                isActiveChapter
                  ? 'text-[#ffffff] font-medium'
                  : 'text-[#686868] hover:text-[#ffffff]'
              }`}
            >
              <bdi dir="ltr" className="font-mono-code text-[11px] text-[#d1bc8c] tabular-nums">
                {ch.number}
              </bdi>
              <span><BidiText text={ch.title[lang]} /></span>
              <bdi
                dir="ltr"
                className="font-mono-code text-[10.5px] text-[#686868] group-hover:text-[#a8a195] tabular-nums"
              >
                {countText}
              </bdi>
            </button>
          );
        })}
      </nav>

      {/* 3. Thin Timeline Track with Round Dots */}
      <div
        ref={trackScrollRef}
        className="overflow-x-auto pb-2 -mx-1 px-1"
      >
        <div
          className="relative flex items-start pt-3"
          style={{
            minWidth: `${chapterLessons.length * 76}px`,
          }}
        >
          {/* Baseline connecting center of first dot to center of last dot */}
          {chapterLessons.length > 1 && (
            <div
              aria-hidden="true"
              className="absolute top-[19px] h-[1px] bg-[#2a2a2a]"
              style={{
                left: `${100 / (chapterLessons.length * 2)}%`,
                right: `${100 / (chapterLessons.length * 2)}%`,
              }}
            >
              <div
                className={`h-full w-full bg-[#d1bc8c] transition-transform duration-300 ease-out ${
                  isFa ? 'origin-right' : 'origin-left'
                }`}
                style={{
                  transform: `scaleX(${lineRatio})`,
                }}
              />
            </div>
          )}

          {chapterLessons.map((lesson) => {
            const isActive = lesson.id === activeLesson.id;
            const isDone = !lesson.comingSoon && completedSet.has(lesson.id);
            const num = String(lesson.order).padStart(2, '0');
            const statusText = isActive
              ? isFa
                ? 'فعلی'
                : 'current'
              : isDone
                ? isFa
                  ? 'تمام‌شده'
                  : 'done'
                : lesson.comingSoon
                  ? isFa
                    ? 'به‌زودی'
                    : 'coming soon'
                  : isFa
                    ? 'در صف'
                    : 'upcoming';

            return (
              <button
                key={lesson.id}
                ref={(node) => {
                  dotRefs.current[lesson.id] = node;
                }}
                type="button"
                onClick={() => onSelectLesson(lesson.id)}
                onMouseEnter={() => setHoveredLessonId(lesson.id)}
                onMouseLeave={() => setHoveredLessonId(null)}
                onFocus={() => setHoveredLessonId(lesson.id)}
                onBlur={() => setHoveredLessonId(null)}
                aria-current={isActive ? 'step' : undefined}
                aria-label={`${num} ${lesson.title[lang]} — ${statusText}`}
                className="group relative flex-1 min-w-[72px] flex flex-col items-center text-center bg-transparent p-0 cursor-pointer focus-visible:outline-none"
              >
                {/* Round dot aligned on the 1px track */}
                <span className="relative z-10 flex items-center justify-center h-3.5 w-3.5 mb-2.5">
                  <span
                    className={`block w-3.5 h-3.5 rounded-full transition-all duration-150 ${
                      isActive
                        ? 'bg-[#d1bc8c] scale-125 ring-4 ring-[#d1bc8c]/20'
                        : isDone
                          ? 'bg-[#ffffff] group-hover:scale-110'
                          : 'bg-[#0a0a0a] border border-[#686868] group-hover:border-[#d1bc8c]'
                    } group-focus-visible:ring-2 group-focus-visible:ring-[#d1bc8c] group-focus-visible:ring-offset-2 group-focus-visible:ring-offset-[#0a0a0a]`}
                  />
                </span>

                {/* Tabular lesson number */}
                <bdi
                  dir="ltr"
                  className={`font-mono-code text-[11px] tabular-nums leading-none mb-1 transition-colors ${
                    isActive
                      ? 'text-[#d1bc8c]'
                      : isDone
                        ? 'text-[#a8a195]'
                        : 'text-[#686868] group-hover:text-[#a8a195]'
                  }`}
                >
                  {num}
                </bdi>

                {/* Short lesson label */}
                <span
                  className={`px-1 max-w-[116px] text-[11px] leading-snug line-clamp-2 transition-colors ${
                    isActive
                      ? 'text-[#ffffff] font-medium'
                      : isDone
                        ? 'text-[#a8a195] group-hover:text-[#ffffff]'
                        : 'text-[#686868] group-hover:text-[#ffffff]'
                  }`}
                >
                  <BidiText text={lesson.shortTitle[lang]} />
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 4. Quiet Hover/Active Preview Line underneath + Quick Check-off */}
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <p
          aria-live="polite"
          className="m-0 min-w-0 flex-1 text-[12.5px] leading-relaxed text-[#8a8a8a] truncate"
        >
          <span className="text-[#d1bc8c] me-1.5" aria-hidden="true">
            {isFa ? '◂' : '▸'}
          </span>
          <bdi dir="ltr" className="font-mono-code text-[11.5px] text-[#d1bc8c] tabular-nums me-2">
            {String(previewLesson.order).padStart(2, '0')}
          </bdi>
          <span className="text-[#ffffff] font-medium">
            <BidiText text={previewLesson.title[lang]} />
          </span>
          <span className="mx-1.5 text-[#686868]" aria-hidden="true">
            ·
          </span>
          <span className="text-[#8a8a8a] whitespace-nowrap">
            {estimateDuration(previewLesson, isFa)}
          </span>
          <span className="mx-1.5 text-[#686868]" aria-hidden="true">
            —
          </span>
          <span className="text-[#686868]">
            <BidiText text={sublabel} />
          </span>
        </p>

        {onToggleLesson && !previewLesson.comingSoon && (() => {
          const previewDone = completedSet.has(previewLesson.id);
          return (
            <button
              type="button"
              onClick={() => onToggleLesson(previewLesson.id)}
              aria-pressed={previewDone}
              className={`shrink-0 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[2px] border text-[11.5px] cursor-pointer transition-colors whitespace-nowrap ${
                previewDone
                  ? 'border-[#d1bc8c]/70 bg-[#1a1814] text-[#d1bc8c] hover:border-[#d1bc8c]'
                  : 'border-[#2a2a2a] bg-[#0f0f0f] text-[#8a8a8a] hover:border-[#d1bc8c] hover:text-white'
              }`}
            >
              <span
                className={`inline-flex items-center justify-center w-3.5 h-3.5 rounded-[2px] border transition-colors ${
                  previewDone
                    ? 'bg-[#d1bc8c] border-[#d1bc8c] text-[#0a0a0a] ink-check-pop'
                    : 'border-[#525252] bg-[#0a0a0a]'
                }`}
              >
                {previewDone && <Check size={10} strokeWidth={3} />}
              </span>
              <span>
                {previewDone
                  ? isFa
                    ? 'انجام شد'
                    : 'Done'
                  : isFa
                    ? 'تیک بزن'
                    : 'Mark done'}
              </span>
            </button>
          );
        })()}
      </div>
    </section>
  );
}
