import { useState } from 'react';
import { BLOOD_LESSONS, CHAPTERS } from '../data/lessons';
import { CHAPTERS_FA } from '../data/lessonsFa';
import { DEBUGGING_CHALLENGES } from '../data/challenges';
import { MINI_PROJECTS } from '../data/miniProjects';
import { GUIDED_STEPS } from '../data/guidedTutorial';
import { useI18n } from '../lib/i18n';
import { Stamp } from './InkPrimitives';

interface MasterySummaryPanelProps {
  completedLessons: string[];
  completedChallenges: string[];
  guidedDoneCount: number;
  projectsDoneCount: number;
  onJumpToLesson: (lessonId: string) => void;
  onOpenChallenges: () => void;
  onOpenProjects: () => void;
  onOpenPlayground: () => void;
}

export function MasterySummaryPanel({
  completedLessons,
  completedChallenges,
  guidedDoneCount,
  projectsDoneCount,
  onJumpToLesson,
  onOpenChallenges,
  onOpenProjects,
  onOpenPlayground,
}: MasterySummaryPanelProps) {
  const { lang } = useI18n();
  const [copied, setCopied] = useState(false);

  const totalCore = BLOOD_LESSONS.length + DEBUGGING_CHALLENGES.length + MINI_PROJECTS.length;
  const doneCore = completedLessons.length + completedChallenges.length + projectsDoneCount;
  const pct = totalCore > 0 ? Math.round((doneCore / totalCore) * 100) : 0;
  const isComplete =
    completedLessons.length >= BLOOD_LESSONS.length &&
    completedChallenges.length >= DEBUGGING_CHALLENGES.length &&
    projectsDoneCount >= MINI_PROJECTS.length;

  const chapters = lang === 'fa' ? CHAPTERS_FA : CHAPTERS;
  const nextLesson = BLOOD_LESSONS.find((l) => !completedLessons.includes(l.id));

  const tierLabel = isComplete
    ? lang === 'fa'
      ? 'تسلط کامل'
      : 'BLOOD MASTER'
    : pct >= 75
      ? lang === 'fa'
        ? 'سطح پیشرفته'
        : 'ADVANCED'
      : pct >= 35
        ? lang === 'fa'
          ? 'سطح متوسط'
          : 'BUILDER'
        : lang === 'fa'
          ? 'در حال یادگیری'
          : 'APPRENTICE';

  const handleCopySummary = async () => {
    const lines = [
      `Blood Language Mastery — ${tierLabel} (${pct}%)`,
      `Lessons: ${completedLessons.length}/${BLOOD_LESSONS.length}`,
      `Debug Lab: ${completedChallenges.length}/${DEBUGGING_CHALLENGES.length}`,
      `Mini-Projects: ${projectsDoneCount}/${MINI_PROJECTS.length}`,
      `Quick Start: ${guidedDoneCount}/${GUIDED_STEPS.length}`,
    ];
    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard may be unavailable inside restricted iframes
    }
  };

  return (
    <div className="space-y-12 animate-panel-in">
      {/* Printed-ink mastery sheet */}
      <div className="bg-[#141414] rounded-[2px] p-6 sm:p-8 space-y-6 border-l-2 border-[#dc1f3a]">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-2">
            <p className="text-[11px] uppercase tracking-[0.05em] text-[#686868]">
              {lang === 'fa' ? 'خلاصه مهارت Blood' : 'blood mastery summary'}
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-[28px] sm:text-[32px] font-bold text-white tabular-nums leading-none" dir="ltr">
                {pct}%
              </span>
              <Stamp seed={isComplete ? 5 : 3} tone={isComplete ? 'crimson' : 'white'} hit>
                {tierLabel}
              </Stamp>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-[12px]">
            <button
              type="button"
              onClick={handleCopySummary}
              className="text-[#8a8a8a] hover:text-white cursor-pointer uppercase tracking-[0.05em]"
            >
              {copied
                ? lang === 'fa'
                  ? 'کپی شد'
                  : 'copied'
                : lang === 'fa'
                  ? 'کپی خلاصه'
                  : 'copy summary'}
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="text-[#dc1f3a] hover:text-[#f23652] cursor-pointer uppercase tracking-[0.05em]"
            >
              {lang === 'fa' ? 'چاپ کارنامه ↗' : 'print sheet ↗'}
            </button>
          </div>
        </div>

        {/* Overall hairline progress bar */}
        <div className="w-full h-1.5 bg-[#0a0a0a] rounded-[1px] overflow-hidden">
          <div
            className="h-full bg-[#dc1f3a] transition-all duration-300"
            style={{ width: `${pct}%` }}
          />
        </div>

        <p className="text-[#8a8a8a] max-w-[64ch]">
          {isComplete
            ? lang === 'fa'
              ? 'تبریک! تمام ۲۴ درس، ۴ چالش دیباگ و ۳ مینی‌پروژه را کامل کردید. حالا می‌توانید کدهای واقعی Blood بنویسید، با خطاهای صریح کار کنید و تست‌های ایزوله بسازید.'
              : 'every lesson, debug challenge, and mini-project is complete. you can now design, debug, and hermetically test real Blood services from scratch.'
            : lang === 'fa'
              ? `تا این لحظه ${doneCore} از ${totalCore} بخش اصلی دوره را تمام کرده‌اید. روی بخش‌های باقی‌مانده پایین بزنید تا مسیر را کامل کنید.`
              : `you have completed ${doneCore} of ${totalCore} core milestones. pick up where you left off below to reach full mastery.`}
        </p>

        {/* Key counters */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-2">
          <div>
            <p className="text-[11px] uppercase tracking-[0.05em] text-[#686868]">
              {lang === 'fa' ? 'درس‌ها' : 'curriculum'}
            </p>
            <p className="text-[18px] text-white tabular-nums mt-1" dir="ltr">
              {completedLessons.length}/{BLOOD_LESSONS.length}
            </p>
          </div>
          <div>
            <p className="text-[11px] uppercase tracking-[0.05em] text-[#686868]">
              {lang === 'fa' ? 'دیباگ' : 'debug lab'}
            </p>
            <p className="text-[18px] text-white tabular-nums mt-1" dir="ltr">
              {completedChallenges.length}/{DEBUGGING_CHALLENGES.length}
            </p>
          </div>
          <div>
            <p className="text-[11px] uppercase tracking-[0.05em] text-[#686868]">
              {lang === 'fa' ? 'پروژه‌ها' : 'projects'}
            </p>
            <p className="text-[18px] text-white tabular-nums mt-1" dir="ltr">
              {projectsDoneCount}/{MINI_PROJECTS.length}
            </p>
          </div>
          <div>
            <p className="text-[11px] uppercase tracking-[0.05em] text-[#686868]">
              {lang === 'fa' ? 'شروع سریع' : 'quick start'}
            </p>
            <p className="text-[18px] text-[#8a8a8a] tabular-nums mt-1" dir="ltr">
              {guidedDoneCount}/{GUIDED_STEPS.length}
            </p>
          </div>
        </div>
      </div>

      {/* Chapter-by-chapter readiness breakdown */}
      <div className="space-y-4">
        <h2 className="text-[11px] uppercase tracking-[0.05em] text-[#686868]">
          {lang === 'fa' ? 'وضعیت هر فصل' : 'chapter readiness'}
        </h2>

        <div className="space-y-5">
          {chapters.map((ch) => {
            const chLessons = BLOOD_LESSONS.filter((l) => l.chapter === ch.id);
            const chDone = chLessons.filter((l) => completedLessons.includes(l.id)).length;
            const chPct = chLessons.length > 0 ? Math.round((chDone / chLessons.length) * 100) : 0;
            const firstOpen = chLessons.find((l) => !completedLessons.includes(l.id));

            return (
              <div key={ch.id} className="space-y-2">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div className="space-y-0.5">
                    <p className="text-white text-[14px]">{ch.title}</p>
                    <p className="text-[#686868] text-[12px]">{ch.subtitle}</p>
                  </div>
                  <div className="flex items-center gap-3 text-[12px] tabular-nums">
                    <span className={chDone === chLessons.length ? 'text-[#dc1f3a]' : 'text-[#8a8a8a]'} dir="ltr">
                      {chDone}/{chLessons.length}
                    </span>
                    {firstOpen && (
                      <button
                        type="button"
                        onClick={() => onJumpToLesson(firstOpen.id)}
                        className="text-[#dc1f3a] hover:text-[#f23652] cursor-pointer"
                      >
                        {lang === 'fa' ? `ادامه (${firstOpen.number})` : `resume ${firstOpen.number}`}
                      </button>
                    )}
                  </div>
                </div>
                <div className="w-full h-1 bg-[#141414] overflow-hidden">
                  <div
                    className={`h-full transition-all duration-300 ${
                      chDone === chLessons.length ? 'bg-[#dc1f3a]' : 'bg-[#8a8a8a]'
                    }`}
                    style={{ width: `${chPct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Next actions */}
      <div className="flex flex-wrap items-center gap-6 pt-2">
        {nextLesson && (
          <button
            type="button"
            onClick={() => onJumpToLesson(nextLesson.id)}
            className="ink-crimson-btn px-4 py-2 text-[12px] cursor-pointer"
          >
            {lang === 'fa'
              ? `رفتن به درس بعدی (${nextLesson.number})`
              : `continue lesson ${nextLesson.number}`}
          </button>
        )}
        <button
          type="button"
          onClick={onOpenChallenges}
          className="text-[12px] uppercase tracking-[0.05em] text-[#8a8a8a] hover:text-white cursor-pointer"
        >
          {lang === 'fa' ? 'رفتن به آزمایشگاه دیباگ ↗' : 'open debug lab ↗'}
        </button>
        <button
          type="button"
          onClick={onOpenProjects}
          className="text-[12px] uppercase tracking-[0.05em] text-[#8a8a8a] hover:text-white cursor-pointer"
        >
          {lang === 'fa' ? 'رفتن به مینی‌پروژه‌ها ↗' : 'open projects ↗'}
        </button>
        <button
          type="button"
          onClick={onOpenPlayground}
          className="text-[12px] uppercase tracking-[0.05em] text-[#dc1f3a] hover:text-[#f23652] cursor-pointer"
        >
          {lang === 'fa' ? 'ساخت پروژه در playground ↗' : 'build in playground ↗'}
        </button>
      </div>
    </div>
  );
}
