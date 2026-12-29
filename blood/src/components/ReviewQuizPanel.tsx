import { useMemo, useState } from 'react';
import { BLOOD_LESSONS, CHAPTERS } from '../data/lessons';
import { CHAPTERS_FA, LESSONS_FA } from '../data/lessonsFa';
import {
  buildReviewQueue,
  formatBoxInterval,
  getReviewStats,
  recordReviewAnswer,
  resetReviewState,
  type ReviewStateMap,
} from '../lib/reviewStore';
import { useI18n } from '../lib/i18n';
import { BidiText } from './BidiText';
import { Stamp } from './InkPrimitives';
import { playBuildError, playQuickFix, type AudioPrefs } from '../lib/audioFeedback';

interface ReviewQuizPanelProps {
  reviewState: ReviewStateMap;
  onReviewStateChange: (next: ReviewStateMap) => void;
  onOpenLesson: (lessonId: string) => void;
  audioPrefs: AudioPrefs;
}

export function ReviewQuizPanel({
  reviewState,
  onReviewStateChange,
  onOpenLesson,
  audioPrefs,
}: ReviewQuizPanelProps) {
  const { lang, isRtl } = useI18n();
  const allLessonIds = useMemo(() => BLOOD_LESSONS.map((l) => l.id), []);
  const chapters = lang === 'fa' ? CHAPTERS_FA : CHAPTERS;

  const [sessionQueue, setSessionQueue] = useState<string[]>(() =>
    buildReviewQueue(allLessonIds, reviewState, 8)
  );
  const [cursor, setCursor] = useState(0);
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [sessionCorrect, setSessionCorrect] = useState(0);
  const [sessionMissed, setSessionMissed] = useState(0);
  const [finished, setFinished] = useState(false);

  const stats = useMemo(
    () => getReviewStats(allLessonIds, reviewState),
    [allLessonIds, reviewState]
  );

  const currentLessonId = sessionQueue[cursor];
  const rawLesson = BLOOD_LESSONS.find((l) => l.id === currentLessonId);
  const lessonFa = rawLesson && lang === 'fa' ? LESSONS_FA[rawLesson.id] : undefined;
  const lesson = rawLesson ? (lessonFa ? { ...rawLesson, ...lessonFa } : rawLesson) : undefined;
  const currentCard = currentLessonId ? reviewState[currentLessonId] : undefined;

  const chapterStats = useMemo(() => {
    return chapters.map((ch) => {
      const ids = BLOOD_LESSONS.filter((l) => l.chapter === ch.id).map((l) => l.id);
      const s = getReviewStats(ids, reviewState);
      return { chapter: ch, ...s };
    });
  }, [chapters, reviewState]);

  const startFreshSession = (mode: 'due' | 'full', stateOverride?: ReviewStateMap) => {
    const base = stateOverride ?? reviewState;
    const queue = buildReviewQueue(allLessonIds, base, mode === 'full' ? 12 : 8);
    setSessionQueue(queue);
    setCursor(0);
    setSelectedIdx(null);
    setSessionCorrect(0);
    setSessionMissed(0);
    setFinished(false);
  };

  const handleSelect = (idx: number) => {
    if (selectedIdx !== null || !rawLesson) return;
    setSelectedIdx(idx);
    const isRight = idx === rawLesson.quiz.correctIndex;
    const nextState = recordReviewAnswer(rawLesson.id, isRight);
    onReviewStateChange(nextState);
    if (isRight) {
      setSessionCorrect((c) => c + 1);
      if (audioPrefs.enabled) playQuickFix(audioPrefs.volume);
    } else {
      setSessionMissed((m) => m + 1);
      if (audioPrefs.enabled && audioPrefs.buildChimes) playBuildError(audioPrefs.volume);
    }
  };

  const handleNext = () => {
    if (cursor + 1 >= sessionQueue.length) {
      setFinished(true);
    } else {
      setCursor((c) => c + 1);
      setSelectedIdx(null);
    }
  };

  const handleResetAll = () => {
    resetReviewState();
    onReviewStateChange({});
    startFreshSession('due', {});
  };

  return (
    <div className="space-y-10 animate-panel-in">
      {/* Top stats strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-[#141414] rounded-[2px] p-4 space-y-1">
          <p className="text-[11px] uppercase tracking-[0.05em] text-[#686868]">
            {lang === 'fa' ? 'آماده مرور' : 'due now'}
          </p>
          <p className="text-[22px] text-[#dc1f3a] tabular-nums">{stats.due}</p>
        </div>
        <div className="bg-[#141414] rounded-[2px] p-4 space-y-1">
          <p className="text-[11px] uppercase tracking-[0.05em] text-[#686868]">
            {lang === 'fa' ? 'تسلط بالا' : 'mastered'}
          </p>
          <p className="text-[22px] text-[#d1bc8c] tabular-nums">
            {stats.mastered}/{stats.total}
          </p>
        </div>
        <div className="bg-[#141414] rounded-[2px] p-4 space-y-1">
          <p className="text-[11px] uppercase tracking-[0.05em] text-[#686868]">
            {lang === 'fa' ? 'نیاز به تمرین' : 'missed'}
          </p>
          <p className="text-[22px] text-[#ffffff] tabular-nums">{stats.missed}</p>
        </div>
        <div className="bg-[#141414] rounded-[2px] p-4 space-y-1">
          <p className="text-[11px] uppercase tracking-[0.05em] text-[#686868]">
            {lang === 'fa' ? 'دیده نشده' : 'unseen'}
          </p>
          <p className="text-[22px] text-[#8a8a8a] tabular-nums">{stats.unseen}</p>
        </div>
      </div>

      {/* Main session area + chapter readiness */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-8 space-y-6">
          {finished || !lesson || !rawLesson ? (
            <div className="bg-[#141414] rounded-[2px] p-6 sm:p-8 space-y-5">
              <div className="flex flex-wrap items-center gap-3">
                <Stamp seed={2} tone="white" hit>
                  {lang === 'fa' ? 'پایان دور مرور' : 'SESSION COMPLETE'}
                </Stamp>
                <span className="text-[12px] text-[#8a8a8a] tabular-nums">
                  {sessionCorrect}/{sessionQueue.length}{' '}
                  {lang === 'fa' ? 'پاسخ درست' : 'correct'}
                </span>
              </div>

              <p className="text-[#8a8a8a] leading-[1.75]">
                {lang === 'fa'
                  ? `در این دور به ${sessionCorrect} سؤال درست و ${sessionMissed} سؤال اشتباه پاسخ دادید. کارت‌های اشتباه دوباره به جعبه ۱ برگشتند تا زودتر مرور شوند.`
                  : `you answered ${sessionCorrect} correctly and missed ${sessionMissed}. missed cards returned to box 1 so they come back soon.`}
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-1 text-[12.5px]">
                <button
                  type="button"
                  onClick={() => startFreshSession('due')}
                  className="ink-crimson-btn px-4 py-2 uppercase tracking-[0.04em] cursor-pointer"
                >
                  {lang === 'fa' ? 'شروع دور بعدی (۸ سؤال)' : 'next round (8)'}
                </button>
                <button
                  type="button"
                  onClick={() => startFreshSession('full')}
                  className="text-[#ffffff] hover:text-[#dc1f3a] cursor-pointer"
                >
                  {lang === 'fa' ? 'مرور سریع ۱۲ سؤال' : 'quick sprint (12)'}
                </button>
              </div>
            </div>
          ) : (
            <div className="bg-[#141414] rounded-[2px] p-6 sm:p-8 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2.5 text-[12px]">
                  <Stamp seed={1}>
                    {cursor + 1}/{sessionQueue.length}
                  </Stamp>
                  <span className="text-[#8a8a8a]">
                    {rawLesson.number} · {lesson.shortTitle}
                  </span>
                  {currentCard ? (
                    <span
                      className={`text-[11px] ${
                        currentCard.lastResult === 'missed'
                          ? 'text-[#dc1f3a]'
                          : 'text-[#d1bc8c]'
                      }`}
                    >
                      {formatBoxInterval(currentCard.box, lang)}
                    </span>
                  ) : (
                    <span className="text-[11px] text-[#686868]">
                      {lang === 'fa' ? 'کارت جدید' : 'new card'}
                    </span>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => onOpenLesson(rawLesson.id)}
                  className="text-[12px] text-[#dc1f3a] hover:text-[#f23652] cursor-pointer"
                >
                  {lang === 'fa' ? 'باز کردن درس ↗' : 'open lesson ↗'}
                </button>
              </div>

              <div className="space-y-2">
                <p className="text-[11px] uppercase tracking-[0.05em] text-[#686868]">
                  {lesson.chapterTitle}
                </p>
                <h3 className="text-[16px] sm:text-[18px] text-[#ffffff] leading-[1.6]">
                  <BidiText text={lesson.quiz.question} />
                </h3>
              </div>

              <div className="space-y-2">
                {lesson.quiz.options.map((opt, idx) => {
                  const picked = selectedIdx === idx;
                  const isRight = idx === rawLesson.quiz.correctIndex;
                  const showReveal = selectedIdx !== null && isRight;
                  const hasPersian = /[\u0600-\u06FF]/.test(opt);
                  return (
                    <button
                      key={`${rawLesson.id}-${idx}`}
                      type="button"
                      disabled={selectedIdx !== null}
                      dir={hasPersian ? undefined : 'ltr'}
                      onClick={() => handleSelect(idx)}
                      className={`w-full ${hasPersian ? 'text-start' : 'text-left'} rounded-[2px] px-4 py-3 text-[13px] transition-colors cursor-pointer disabled:cursor-default ${
                        picked
                          ? isRight
                            ? 'bg-[#0a0a0a] text-[#d1bc8c] border border-[#d1bc8c]/50'
                            : 'bg-[#0a0a0a] text-[#dc1f3a] border border-[#dc1f3a]/60'
                          : showReveal
                            ? 'bg-[#0a0a0a] text-[#d1bc8c] border border-[#d1bc8c]/35'
                            : 'bg-[#0a0a0a]/80 text-[#8a8a8a] hover:text-[#ffffff] hover:bg-[#0a0a0a]'
                      }`}
                    >
                      <span className="me-2.5">
                        {picked ? (isRight ? '✓' : '×') : showReveal ? '✓' : '▸'}
                      </span>
                      <BidiText text={opt} />
                    </button>
                  );
                })}
              </div>

              {selectedIdx !== null && (
                <div className="space-y-4 pt-2 animate-panel-in">
                  <div className="space-y-1.5 text-[13px]">
                    <span
                      className={
                        selectedIdx === rawLesson.quiz.correctIndex
                          ? 'text-[#d1bc8c] font-medium me-2'
                          : 'text-[#dc1f3a] font-medium me-2'
                      }
                    >
                      {selectedIdx === rawLesson.quiz.correctIndex
                        ? lang === 'fa'
                          ? 'درست! رفت به جعبه بعدی.'
                          : 'correct — promoted.'
                        : lang === 'fa'
                          ? 'اشتباه — برگشت به جعبه ۱ برای مرور نزدیک.'
                          : 'missed — reset to box 1.'}
                    </span>
                    <span className="text-[#8a8a8a]">
                      <BidiText text={lesson.quiz.explanation} />
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="text-[11.5px] text-[#686868]">
                      {lang === 'fa' ? 'نکته کلیدی: ' : 'takeaway: '}
                      <BidiText text={lesson.keyTakeaway} />
                    </span>
                    <button
                      type="button"
                      onClick={handleNext}
                      className="ink-crimson-btn px-4 py-1.5 text-[12px] uppercase tracking-[0.04em] cursor-pointer shrink-0"
                    >
                      {cursor + 1 >= sessionQueue.length
                        ? lang === 'fa'
                          ? 'دیدن نتیجه'
                          : 'finish round'
                        : lang === 'fa'
                          ? isRtl
                            ? 'سؤال بعدی ←'
                            : 'سؤال بعدی →'
                          : 'next card →'}
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Right rail: chapter readiness */}
        <aside className="lg:col-span-4 space-y-5">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-[11px] uppercase tracking-[0.05em] text-[#686868]">
              {lang === 'fa' ? 'آمادگی فصل‌ها' : 'chapter recall'}
            </h3>
            {stats.seen > 0 && (
              <button
                type="button"
                onClick={handleResetAll}
                className="text-[11px] text-[#686868] hover:text-[#dc1f3a] cursor-pointer"
              >
                {lang === 'fa' ? 'بازنشانی' : 'reset'}
              </button>
            )}
          </div>

          <div className="space-y-3.5">
            {chapterStats.map(({ chapter, mastered, total, due }) => {
              const pct = total > 0 ? Math.round((mastered / total) * 100) : 0;
              return (
                <div key={chapter.id} className="space-y-1.5">
                  <div className="flex items-baseline justify-between gap-2 text-[12px]">
                    <span className="text-[#ffffff] truncate">
                      0{chapter.id} · {chapter.title}
                    </span>
                    <span className="text-[#686868] tabular-nums shrink-0">
                      {mastered}/{total}
                      {due > 0 && (
                        <span className="text-[#dc1f3a] ms-1.5">
                          ({due})
                        </span>
                      )}
                    </span>
                  </div>
                  <div className="h-1 bg-[#141414] overflow-hidden">
                    <div
                      className="h-full bg-[#dc1f3a] transition-all duration-300"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          <p className="text-[12px] text-[#686868] leading-[1.6]">
            {lang === 'fa'
              ? 'هر جوابی که توی درس‌ها یا این بخش می‌دهید کاملاً آفلاین داخل مرورگر ذخیره می‌شود و زمان مرور بعدی کارت را تنظیم می‌کند.'
              : 'every quiz answer inside lessons or here is saved offline in localStorage and schedules the next review interval automatically.'}
          </p>
        </aside>
      </div>
    </div>
  );
}
