import { useEffect, useMemo, useState } from 'react';
import { Menu, X, Check } from 'lucide-react';
import { BLOOD_LESSONS, PLAIN_ERROR_TRANSLATOR } from '../data/lessons';
import { ALL_BLOOD_LESSONS, BLOOD_CHAPTERS } from '../data/lessons/index';
import { PLAIN_ERROR_TRANSLATOR_FA } from '../data/lessonsFa';
import { DEBUGGING_CHALLENGES } from '../data/challenges';
import { GUIDED_STEPS } from '../data/guidedTutorial';
import { MINI_PROJECTS } from '../data/miniProjects';
import { analyzeBlood, runBloodCode, type TraceFrame } from '../lib/bloodEngine';
import {
  getReviewStats,
  loadReviewState,
  recordReviewAnswer,
  type ReviewStateMap,
} from '../lib/reviewStore';
import { useI18n } from '../lib/i18n';
import {
  playBuildError,
  playBuildSuccess,
  playExecutionClick,
  playKeyClick,
  playQuickFix,
  type AudioPrefs,
} from '../lib/audioFeedback';
import { BloodCodeEditor } from './BloodCodeEditor';
import { AudioSettingsPopover } from './AudioSettingsPopover';
import { GuidedTutorialPanel } from './GuidedTutorialPanel';
import { LessonZeroPanel } from './LessonZeroPanel';
import { MiniProjectsPanel } from './MiniProjectsPanel';
import { MasterySummaryPanel } from './MasterySummaryPanel';
import { ReviewQuizPanel } from './ReviewQuizPanel';
import { StepTracerPanel } from './StepTracerPanel';
import { LessonViewer } from './LessonViewer';
import { HeartbeatProgressRail, type ProgressRailChapter } from './HeartbeatProgressRail';
import {
  LearningPathTimeline,
  type TimelineNode,
  type TimelineStage,
} from './LearningPathTimeline';
import { BidiText } from './BidiText';
import { InkTabs, Stamp } from './InkPrimitives';

const PROGRESS_KEY = 'blood_completed_lessons_v1';
const CHALLENGE_KEY = 'blood_completed_challenges_v1';
const GUIDED_STORAGE_KEY = 'blood_guided_steps_v1';
const PROJECTS_KEY = 'blood_completed_projects_v1';

type LearnMode = 'primer' | 'guided' | 'lessons' | 'challenges' | 'projects' | 'review' | 'mastery';

interface LearnViewProps {
  onOpenInPlayground: (code: string, label: string) => void;
  onOpenGlossary?: (term?: string) => void;
  audioPrefs: AudioPrefs;
  onAudioPrefsChange: (prefs: AudioPrefs) => void;
  initialMode?: LearnMode;
}

export function LearnView({
  onOpenInPlayground,
  onOpenGlossary,
  audioPrefs,
  onAudioPrefsChange,
  initialMode = 'lessons',
}: LearnViewProps) {
  const { lang, isRtl, t } = useI18n();
  const [mode, setMode] = useState<LearnMode>(initialMode);
  const [activeLessonIdx, setActiveLessonIdx] = useState(0);
  const [tocOpen, setTocOpen] = useState(false);
  const [activeChallengeIdx, setActiveChallengeIdx] = useState(0);
  const [challengeCode, setChallengeCode] = useState(DEBUGGING_CHALLENGES[0].starterCode);
  const [showHint, setShowHint] = useState(false);
  const [hitKey, setHitKey] = useState(0);
  const [showTracer, setShowTracer] = useState(false);
  const [activeTraceLine, setActiveTraceLine] = useState<number | null>(null);
  const [jumpTarget, setJumpTarget] = useState<{ line: number; col: number; nonce: number } | null>(null);
  const [reviewState, setReviewState] = useState<ReviewStateMap>(() => loadReviewState());

  const [challengeResult, setChallengeResult] = useState<{
    passed: boolean;
    feedback: string;
    stdout: string[];
    stderr: string[];
    testsSummary?: string;
    trace: TraceFrame[];
  } | null>(null);

  const [completedLessons, setCompletedLessons] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(PROGRESS_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const [completedChallenges, setCompletedChallenges] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(CHALLENGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const [guidedDoneCount, setGuidedDoneCount] = useState<number>(() => {
    try {
      const raw = localStorage.getItem(GUIDED_STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed.length : 0;
    } catch {
      return 0;
    }
  });

  const [projectsDoneCount, setProjectsDoneCount] = useState<number>(() => {
    try {
      const raw = localStorage.getItem(PROJECTS_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed.length : 0;
    } catch {
      return 0;
    }
  });

  useEffect(() => {
    setMode(initialMode);
  }, [initialMode]);

  useEffect(() => {
    const syncProgress = () => {
      try {
        const rawL = localStorage.getItem(PROGRESS_KEY);
        const rawC = localStorage.getItem(CHALLENGE_KEY);
        const rawG = localStorage.getItem(GUIDED_STORAGE_KEY);
        const rawP = localStorage.getItem(PROJECTS_KEY);
        setCompletedLessons(rawL ? JSON.parse(rawL) : []);
        setCompletedChallenges(rawC ? JSON.parse(rawC) : []);
        const parsedG = rawG ? JSON.parse(rawG) : [];
        setGuidedDoneCount(Array.isArray(parsedG) ? parsedG.length : 0);
        const parsedP = rawP ? JSON.parse(rawP) : [];
        setProjectsDoneCount(Array.isArray(parsedP) ? parsedP.length : 0);
        setReviewState(loadReviewState());
      } catch {
        // ignore
      }
    };
    const syncReview = () => setReviewState(loadReviewState());
    window.addEventListener('blood-backup-imported', syncProgress);
    window.addEventListener('blood-review-updated', syncReview);
    return () => {
      window.removeEventListener('blood-backup-imported', syncProgress);
      window.removeEventListener('blood-review-updated', syncReview);
    };
  }, []);

  const dueReviewCount = useMemo(
    () => getReviewStats(ALL_BLOOD_LESSONS.map((l) => l.id), reviewState).due,
    [reviewState]
  );

  const safeLessonIdx = Math.min(activeLessonIdx, ALL_BLOOD_LESSONS.length - 1);
  const activeLesson = ALL_BLOOD_LESSONS[safeLessonIdx];

  const chapterLessonGroups = useMemo(
    () =>
      BLOOD_CHAPTERS.map((ch) => ({
        chapter: ch,
        lessons: ALL_BLOOD_LESSONS.map((lesson, idx) => ({ lesson, idx })).filter(
          (item) => item.lesson.chapter === ch.id
        ),
      })),
    []
  );

  const activeChapterIds = useMemo(
    () =>
      ALL_BLOOD_LESSONS.filter((l) => l.chapter === activeLesson.chapter).map((l) => l.id),
    [activeLesson.chapter]
  );

  const persistCompletedLessons = (next: string[]) => {
    setCompletedLessons(next);
    try {
      localStorage.setItem(PROGRESS_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
  };

  const handleMarkLessonComplete = (lessonId: string) => {
    if (!completedLessons.includes(lessonId)) {
      persistCompletedLessons([...completedLessons, lessonId]);
    }
  };

  const handleToggleLessonComplete = () => {
    if (completedLessons.includes(activeLesson.id)) {
      persistCompletedLessons(completedLessons.filter((id) => id !== activeLesson.id));
    } else {
      persistCompletedLessons([...completedLessons, activeLesson.id]);
    }
  };

  const handleSelectLesson = (idx: number) => {
    setActiveLessonIdx(idx);
    setTocOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleResetProgress = () => {
    if (mode === 'lessons') {
      persistCompletedLessons([]);
    } else {
      setCompletedChallenges([]);
      try {
        localStorage.removeItem(CHALLENGE_KEY);
      } catch {
        // ignore
      }
    }
  };

  const handleLessonQuizAnswer = (lessonId: string, correct: boolean) => {
    const nextState = recordReviewAnswer(lessonId, correct);
    setReviewState(nextState);
  };

  // Debugging Lab state
  const rawChallenge = DEBUGGING_CHALLENGES[activeChallengeIdx];
  const challenge =
    lang === 'fa'
      ? {
          ...rawChallenge,
          title: rawChallenge.titleFa,
          brief: rawChallenge.briefFa,
          checklist: rawChallenge.checklistFa,
          hint: rawChallenge.hintFa,
        }
      : rawChallenge;
  const errorTranslator = lang === 'fa' ? PLAIN_ERROR_TRANSLATOR_FA : PLAIN_ERROR_TRANSLATOR;
  const challengeAnalysis = useMemo(() => analyzeBlood(challengeCode), [challengeCode]);
  const errorCount = challengeAnalysis.diagnostics.filter((d) => d.severity === 'error').length;

  useEffect(() => {
    setChallengeCode(rawChallenge.starterCode);
    setShowHint(false);
    setChallengeResult(null);
    setShowTracer(false);
    setActiveTraceLine(null);
  }, [rawChallenge.starterCode]);

  const challengeTimelineStages: TimelineStage[] = [
    {
      id: 'debug-lab',
      num: lang === 'fa' ? 'آزمایشگاه دیباگ' : 'debugging lab',
      title:
        lang === 'fa'
          ? 'رفع خطاهای واقعی با چک زنده کامپایلر'
          : 'fix real compiler errors against live checks',
      subtitle: '',
      imageSrc: '',
      imageAlt: '',
      fallbackGradient: '',
    },
  ];

  const challengeTimelineNodes: TimelineNode[] = DEBUGGING_CHALLENGES.map((c) => ({
    id: c.id,
    stageId: 'debug-lab',
    num: c.number,
    shortLabel: c.errorFocus.split(' · ')[0],
    fullTitle: lang === 'fa' ? c.titleFa : c.title,
    meta: t.learn.difficulty[c.difficulty],
    sublabel: c.errorFocus,
  }));

  const handleCheckChallenge = () => {
    if (audioPrefs.enabled && audioPrefs.executionClick) {
      playExecutionClick(audioPrefs.volume);
    }
    setHitKey((k) => k + 1);

    const run = runBloodCode(challengeCode, rawChallenge.mode);
    const errCount = run.diagnostics.filter(
      (d) => d.severity === 'error' && d.code !== 'unsupported'
    ).length;
    const passedCount = run.tests.filter((item) => item.passed).length;
    const check = rawChallenge.verify({
      ok: run.ok,
      errorCount: errCount,
      testsPassed: passedCount,
      testsTotal: run.tests.length,
      stdout: run.stdout,
      code: challengeCode,
    });
    const feedback = lang === 'fa' ? check.feedbackFa || check.feedback : check.feedback;
    const testsSummary =
      run.tests.length > 0
        ? lang === 'fa'
          ? `${passedCount} از ${run.tests.length} تست پاس شد`
          : `${passedCount}/${run.tests.length} tests passed`
        : undefined;
    setChallengeResult({
      passed: check.passed,
      feedback,
      stdout: run.stdout,
      stderr: run.stderr,
      testsSummary,
      trace: run.trace || [],
    });
    if (audioPrefs.enabled && audioPrefs.buildChimes) {
      window.setTimeout(() => {
        if (check.passed) playBuildSuccess(audioPrefs.volume);
        else playBuildError(audioPrefs.volume);
      }, 65);
    }
    if (check.passed && !completedChallenges.includes(rawChallenge.id)) {
      const next = [...completedChallenges, rawChallenge.id];
      setCompletedChallenges(next);
      try {
        localStorage.setItem(CHALLENGE_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
    }
  };

  const progressPct = Math.round(
    (completedLessons.length / Math.max(1, ALL_BLOOD_LESSONS.length)) * 100
  );

  const railChapters: ProgressRailChapter[] = useMemo(
    () =>
      chapterLessonGroups.map(({ chapter, lessons }) => ({
        id: chapter.id,
        code: chapter.code,
        label: lang === 'fa' ? chapter.title.fa : chapter.title.en,
        total: lessons.length,
        done: lessons.filter(({ lesson }) => completedLessons.includes(lesson.id)).length,
        isCurrent: chapter.id === activeLesson.chapter,
      })),
    [chapterLessonGroups, completedLessons, activeLesson.chapter, lang]
  );

  const handleSelectChapter = (chapterId: number) => {
    const group = chapterLessonGroups.find((g) => g.chapter.id === chapterId);
    if (!group || group.lessons.length === 0) return;
    const firstUnfinished =
      group.lessons.find(({ lesson }) => !completedLessons.includes(lesson.id)) ??
      group.lessons[0];
    handleSelectLesson(firstUnfinished.idx);
  };

  const sidebarContent = (
    <div className="space-y-5">
      {/* Compact progress summary with restored slim crimson heartbeat rail */}
      <div className="space-y-1.5 pb-3 border-b border-[#1f1f1f]">
        <div className="flex items-center justify-between text-[11.5px] text-[#8a8a8a]">
          <span>
            {lang === 'fa'
              ? `${completedLessons.length} از ${ALL_BLOOD_LESSONS.length} درس`
              : `${completedLessons.length} / ${ALL_BLOOD_LESSONS.length} done`}
          </span>
          <span className="font-mono text-[#d1bc8c]">{progressPct}%</span>
        </div>
        <HeartbeatProgressRail
          chapters={railChapters}
          completedCount={completedLessons.length}
          totalCount={ALL_BLOOD_LESSONS.length}
          onSelectChapter={handleSelectChapter}
          compact
        />
        {completedLessons.length > 0 && (
          <button
            type="button"
            onClick={handleResetProgress}
            className="text-[11px] text-[#686868] hover:text-[#dc1f3a] cursor-pointer"
          >
            {t.learn.clear}
          </button>
        )}
      </div>

      {/* Chapter groups */}
      {chapterLessonGroups.map(({ chapter, lessons }) => {
        const chDone = lessons.filter(({ lesson }) => completedLessons.includes(lesson.id)).length;
        return (
          <div key={chapter.id} className="space-y-1.5">
            <div className="flex items-baseline justify-between gap-2 px-1">
              <span className="text-[10.5px] font-semibold uppercase tracking-[0.06em] text-[#8a8a8a]">
                {lang === 'fa' ? chapter.title.fa : chapter.title.en}
              </span>
              <span dir="ltr" className="font-mono text-[10px] text-[#686868] shrink-0">
                {chDone}/{lessons.length}
              </span>
            </div>
            <ul className="space-y-0.5">
              {lessons.map(({ lesson, idx }) => {
                const isActive = idx === safeLessonIdx;
                const isDone = completedLessons.includes(lesson.id);
                return (
                  <li key={lesson.id}>
                    <button
                      type="button"
                      onClick={() => handleSelectLesson(idx)}
                      className={`w-full flex items-center gap-2 px-2 py-1.5 rounded-[2px] text-start text-[12.5px] leading-snug transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-[#dc1f3a]/15 text-white font-medium'
                          : 'text-[#8a8a8a] hover:bg-[#141414] hover:text-[#e5e5e5]'
                      }`}
                    >
                      <span
                        className={`font-mono text-[10px] w-5 shrink-0 ${
                          isActive ? 'text-[#dc1f3a]' : 'text-[#555555]'
                        }`}
                      >
                        {lesson.number}
                      </span>
                      <span className="min-w-0 flex-1 truncate">
                        {lang === 'fa' ? lesson.shortTitle.fa : lesson.shortTitle.en}
                      </span>
                      {!lesson.simulatorRunnable && !isDone && (
                        <span
                          title={lang === 'fa' ? 'فقط Blood واقعی' : 'Real Blood only'}
                          className="text-[9px] font-mono text-[#686868] shrink-0"
                        >
                          CLI
                        </span>
                      )}
                      {isDone && (
                        <Check className="w-3.5 h-3.5 text-[#d1bc8c] shrink-0" strokeWidth={2.2} />
                      )}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        );
      })}
    </div>
  );

  return (
    <section className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 py-8 md:py-12 space-y-8 animate-panel-in">
      {/* Compact Header row with track tabs */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-1.5">
            <h1 className="ink-section-title">
              {mode === 'primer'
                ? lang === 'fa'
                  ? 'درس صفر: قبل از شروع'
                  : 'BEFORE YOU START'
                : mode === 'guided'
                  ? lang === 'fa'
                    ? 'شروع سریع برای تازه‌کارها'
                    : 'GUIDED TRACK'
                  : mode === 'lessons'
                    ? lang === 'fa'
                      ? t.learn.titleLessons
                      : 'LEARN BLOOD'
                    : mode === 'challenges'
                      ? lang === 'fa'
                        ? t.learn.titleChallenges
                        : 'DEBUGGING LAB'
                      : mode === 'projects'
                        ? lang === 'fa'
                          ? 'مینی‌پروژه‌های آزاد'
                          : 'MINI PROJECTS'
                        : mode === 'review'
                          ? lang === 'fa'
                            ? 'مرور فاصله‌دار'
                            : 'SPACED REVIEW'
                          : lang === 'fa'
                            ? 'کارنامه و جمع‌بندی'
                            : 'MASTERY SUMMARY'}
            </h1>
            <p className="text-[14px] text-[#8a8a8a]">
              {mode === 'primer'
                ? lang === 'fa'
                  ? 'مفاهیم پایه مثل LLVM، GC و تفاوت return با write_out به زبان ساده.'
                  : 'plain-language primer for LLVM, GC, memory safety, and core terms.'
                : mode === 'guided'
                  ? lang === 'fa'
                    ? '۳ بخش کوتاه و کاربردی برای شروع از صفر.'
                    : 'nine bite-sized steps across variables, functions, and safety rails.'
                  : mode === 'lessons'
                    ? lang === 'fa'
                      ? `${ALL_BLOOD_LESSONS.length} درس در ${BLOOD_CHAPTERS.length} فصل — از صفر تا نوشتن برنامه‌های واقعی Blood.`
                      : `${ALL_BLOOD_LESSONS.length} lessons across ${BLOOD_CHAPTERS.length} chapters — from absolute zero to real Blood.`
                    : mode === 'challenges'
                      ? lang === 'fa'
                        ? `${DEBUGGING_CHALLENGES.length} باگ واقعی کامپایلر برای حل کردن در مرورگر.`
                        : `${DEBUGGING_CHALLENGES.length} realistic broken Blood snippets to repair against live checks.`
                      : mode === 'projects'
                        ? lang === 'fa'
                          ? `${MINI_PROJECTS.length} پروژه کوچک از صفحه خالی تا مهارت واقعی بنویسید.`
                          : `${MINI_PROJECTS.length} blank-canvas projects to build and verify from scratch.`
                        : mode === 'review'
                          ? lang === 'fa'
                            ? 'سؤال‌های مرور هوشمندانه‌ای که بر اساس پاسخ‌های قبلی شما دوباره زمان‌بندی می‌شوند.'
                            : 'offline spaced-repetition quiz cards scheduled automatically from your lesson answers.'
                          : lang === 'fa'
                            ? 'پیشرفت شما در تمام فصل‌ها، دیباگ و مینی‌پروژه‌ها به همراه خلاصه قابل چاپ.'
                            : 'your readiness across every chapter, debug challenge, and mini-project.'}
            </p>
          </div>

          {mode === 'lessons' && (
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => onOpenInPlayground(activeLesson.task.starter, `${activeLesson.id}.blood`)}
                className="px-3 py-1.5 rounded-[2px] border border-[#2a2a2a] text-[12px] text-[#c7c7c7] hover:text-white hover:border-[#404040] cursor-pointer"
              >
                {lang === 'fa' ? 'باز کردن زمین بازی ↗' : 'Open playground ↗'}
              </button>
              <button
                type="button"
                onClick={() => setTocOpen(true)}
                className="lg:hidden inline-flex items-center gap-2 px-3 py-1.5 rounded-[2px] border border-[#2a2a2a] bg-[#141414] text-[12.5px] text-white cursor-pointer"
              >
                <Menu className="w-4 h-4" />
                <span>{lang === 'fa' ? 'فهرست' : 'Chapters'}</span>
              </button>
            </div>
          )}
        </div>

        <InkTabs
          ariaLabel="Learning track"
          activeId={mode}
          onChange={setMode}
          tabs={[
            {
              id: 'primer',
              label: lang === 'fa' ? 'درس صفر' : 'START HERE',
            },
            {
              id: 'guided',
              label:
                lang === 'fa'
                  ? `شروع سریع (${guidedDoneCount}/${GUIDED_STEPS.length})`
                  : `QUICK START ${guidedDoneCount}/${GUIDED_STEPS.length}`,
            },
            {
              id: 'lessons',
              label:
                lang === 'fa'
                  ? `درس‌ها (${completedLessons.length}/${ALL_BLOOD_LESSONS.length})`
                  : `CURRICULUM ${completedLessons.length}/${ALL_BLOOD_LESSONS.length}`,
            },
            {
              id: 'challenges',
              label:
                lang === 'fa'
                  ? `دیباگ (${completedChallenges.length}/${DEBUGGING_CHALLENGES.length})`
                  : `DEBUG LAB ${completedChallenges.length}/${DEBUGGING_CHALLENGES.length}`,
            },
            {
              id: 'projects',
              label:
                lang === 'fa'
                  ? `پروژه‌ها (${projectsDoneCount}/${MINI_PROJECTS.length})`
                  : `PROJECTS ${projectsDoneCount}/${MINI_PROJECTS.length}`,
            },
            {
              id: 'review',
              label:
                lang === 'fa'
                  ? `مرور${dueReviewCount > 0 ? ` (${dueReviewCount})` : ''}`
                  : `REVIEW${dueReviewCount > 0 ? ` ${dueReviewCount}` : ''}`,
            },
            {
              id: 'mastery',
              label: lang === 'fa' ? 'کارنامه' : 'MASTERY',
            },
          ]}
        />
      </div>

      {mode === 'primer' ? (
        <LessonZeroPanel
          onStartGuided={() => setMode('guided')}
          onStartLessons={() => setMode('lessons')}
          onOpenGlossary={onOpenGlossary}
        />
      ) : mode === 'guided' ? (
        <GuidedTutorialPanel
          onOpenInPlayground={onOpenInPlayground}
          onFinishToLessons={() => setMode('lessons')}
          audioPrefs={audioPrefs}
          onAudioPrefsChange={onAudioPrefsChange}
          onCompletedCountChange={setGuidedDoneCount}
        />
      ) : mode === 'projects' ? (
        <MiniProjectsPanel
          onOpenInPlayground={onOpenInPlayground}
          audioPrefs={audioPrefs}
          onAudioPrefsChange={onAudioPrefsChange}
          onCompletedCountChange={setProjectsDoneCount}
        />
      ) : mode === 'review' ? (
        <ReviewQuizPanel
          reviewState={reviewState}
          onReviewStateChange={setReviewState}
          audioPrefs={audioPrefs}
          onOpenLesson={(lessonId) => {
            const idx = ALL_BLOOD_LESSONS.findIndex((l) => l.id === lessonId);
            if (idx >= 0) {
              setActiveLessonIdx(idx);
              setMode('lessons');
            }
          }}
        />
      ) : mode === 'mastery' ? (
        <MasterySummaryPanel
          completedLessons={completedLessons}
          completedChallenges={completedChallenges}
          guidedDoneCount={guidedDoneCount}
          projectsDoneCount={projectsDoneCount}
          onJumpToLesson={(lessonId) => {
            const idx = ALL_BLOOD_LESSONS.findIndex((l) => l.id === lessonId);
            if (idx >= 0) {
              setActiveLessonIdx(idx);
              setMode('lessons');
            }
          }}
          onOpenChallenges={() => setMode('challenges')}
          onOpenProjects={() => setMode('projects')}
          onOpenPlayground={() =>
            onOpenInPlayground(
              BLOOD_LESSONS[BLOOD_LESSONS.length - 1].solutionCode,
              'capstone.blood'
            )
          }
        />
      ) : mode === 'lessons' ? (
        /* Clean benchmark layout: compact sticky side TOC (right in RTL, left in LTR) + full-width ~74ch prose */
        <div className="flex items-start gap-8 lg:gap-10">
          {/* Mobile / tablet drawer overlay */}
          {tocOpen && (
            <div className="fixed inset-0 z-50 lg:hidden flex">
              <div
                className="fixed inset-0 bg-black/70"
                onClick={() => setTocOpen(false)}
                aria-hidden="true"
              />
              <aside className="relative z-10 w-[280px] max-w-[85vw] h-full bg-[#0d0d0d] border-e border-[#242424] overflow-y-auto p-5">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[12px] font-semibold uppercase tracking-[0.06em] text-[#e5e5e5]">
                    {lang === 'fa' ? 'فهرست درس‌ها' : 'Chapters'}
                  </span>
                  <button
                    type="button"
                    onClick={() => setTocOpen(false)}
                    className="p-1 text-[#8a8a8a] hover:text-white cursor-pointer"
                    aria-label="Close chapters"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
                {sidebarContent}
              </aside>
            </div>
          )}

          {/* Desktop sticky side TOC: automatically right in RTL/FA, left in LTR/EN */}
          <aside className="hidden lg:block w-[260px] shrink-0 sticky top-16 max-h-[calc(100vh-5rem)] overflow-y-auto pe-4 border-e border-[#1f1f1f]">
            {sidebarContent}
          </aside>

          {/* Main full-width readable lesson column */}
          <div className="min-w-0 flex-1">
            <LessonViewer
              key={activeLesson.id}
              lesson={activeLesson}
              lessonIndex={safeLessonIdx}
              totalLessons={ALL_BLOOD_LESSONS.length}
              completedIds={completedLessons}
              chapterLessonIds={activeChapterIds}
              railChapters={railChapters}
              onSelectChapter={handleSelectChapter}
              isCompleted={completedLessons.includes(activeLesson.id)}
              onToggleComplete={handleToggleLessonComplete}
              onPrev={() => handleSelectLesson(Math.max(0, safeLessonIdx - 1))}
              onNext={() =>
                handleSelectLesson(Math.min(ALL_BLOOD_LESSONS.length - 1, safeLessonIdx + 1))
              }
              hasPrev={safeLessonIdx > 0}
              hasNext={safeLessonIdx < ALL_BLOOD_LESSONS.length - 1}
              onQuizAnswer={handleLessonQuizAnswer}
              onMarkComplete={handleMarkLessonComplete}
              onOpenInPlayground={onOpenInPlayground}
              onOpenGlossary={onOpenGlossary}
              audioPrefs={audioPrefs}
            />
          </div>
        </div>
      ) : (
        /* Debugging Lab (interactive repair workspace) */
        <div className="space-y-10">
          <LearningPathTimeline
            stages={challengeTimelineStages}
            nodes={challengeTimelineNodes}
            activeNodeId={rawChallenge.id}
            completedIds={completedChallenges}
            onSelectNode={(nodeId) => {
              const idx = DEBUGGING_CHALLENGES.findIndex((c) => c.id === nodeId);
              if (idx !== -1) setActiveChallengeIdx(idx);
            }}
            eyebrowLabel={lang === 'fa' ? 'آزمایشگاه دیباگ' : 'debugging lab'}
            progressLabel={
              lang === 'fa'
                ? `${completedChallenges.length} از ${DEBUGGING_CHALLENGES.length} باگ حل شده`
                : `${completedChallenges.length}/${DEBUGGING_CHALLENGES.length} ${t.learn.fixedSuffix}`
            }
            onClearProgress={handleResetProgress}
            clearLabel={t.learn.clear}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div className="space-y-2.5">
                <div className="flex flex-wrap items-center gap-3 text-[12px]">
                  <Stamp seed={3}>{rawChallenge.number}</Stamp>
                  <span className="text-[#8a8a8a]">{t.learn.difficulty[rawChallenge.difficulty]}</span>
                  <span className="text-[#dc1f3a]" dir="ltr">{rawChallenge.errorFocus}</span>
                </div>
                <h2 className="ink-section-title">
                  <BidiText text={challenge.title} />
                </h2>
              </div>

              <p className="text-[#8a8a8a] leading-[1.75]">
                <BidiText text={challenge.brief} />
              </p>

              <div className="space-y-2.5">
                <p className="text-[11px] uppercase tracking-[0.05em] text-[#dc1f3a]">
                  {t.learn.repairChecklist}
                </p>
                <ul className="space-y-2 text-[13px] text-[#ffffff]">
                  {challenge.checklist.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="text-[#dc1f3a]">▸</span>
                      <BidiText text={item} />
                    </li>
                  ))}
                </ul>
                <p className="pt-1 text-[12px] text-[#686868]">
                  {t.learn.liveCompilerStatus}{' '}
                  <span className={errorCount > 0 ? 'text-[#dc1f3a]' : 'text-[#d1bc8c]'}>
                    {errorCount} {errorCount === 1 ? t.learn.errorWord : t.learn.errorsWord}
                  </span>
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[12.5px]">
                <button
                  type="button"
                  onClick={() => setShowHint((h) => !h)}
                  className="text-[#8a8a8a] hover:text-[#ffffff] cursor-pointer"
                >
                  {showHint ? t.learn.hideHint : t.learn.needHint}
                </button>
                <button
                  type="button"
                  onClick={() => setChallengeCode(rawChallenge.solutionCode)}
                  className="text-[#8a8a8a] hover:text-[#ffffff] cursor-pointer"
                >
                  {t.learn.showAnswer}
                </button>
                <button
                  type="button"
                  onClick={() => onOpenInPlayground(challengeCode, `${rawChallenge.id}.blood`)}
                  className="text-[#dc1f3a] hover:text-[#f23652] cursor-pointer"
                >
                  {t.learn.openInPlayground} ↗
                </button>
              </div>

              {showHint && (
                <p className="bg-[#141414] rounded-[2px] px-4 py-3 text-[12.5px] text-[#d1bc8c]">
                  <BidiText text={challenge.hint} />
                </p>
              )}

              <div className="flex items-center justify-between pt-2 text-[13px]">
                <button
                  type="button"
                  disabled={activeChallengeIdx === 0}
                  onClick={() => setActiveChallengeIdx((i) => Math.max(0, i - 1))}
                  className="text-[#8a8a8a] hover:text-[#ffffff] disabled:opacity-30 cursor-pointer"
                >
                  {isRtl ? '→ ' : '← '}
                  {t.learn.prev}
                </button>
                <button
                  type="button"
                  disabled={activeChallengeIdx === DEBUGGING_CHALLENGES.length - 1}
                  onClick={() =>
                    setActiveChallengeIdx((i) => Math.min(DEBUGGING_CHALLENGES.length - 1, i + 1))
                  }
                  className="text-[#dc1f3a] hover:text-[#f23652] disabled:opacity-30 cursor-pointer"
                >
                  {t.learn.nextChallenge}
                  {isRtl ? ' ←' : ' →'}
                </button>
              </div>
            </div>

            <div className="lg:col-span-7 ink-demo-window">
              <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-2.5 bg-[#141414]">
                <span dir="ltr" className="text-[12px] text-[#8a8a8a] blood-ltr">
                  {rawChallenge.id}.blood
                </span>
                <div className="flex items-center gap-4 text-[12px]">
                  <AudioSettingsPopover prefs={audioPrefs} onChange={onAudioPrefsChange} />
                  <button
                    type="button"
                    onClick={() => {
                      setChallengeCode(rawChallenge.starterCode);
                      setChallengeResult(null);
                    }}
                    className="text-[#8a8a8a] hover:text-[#ffffff] cursor-pointer"
                  >
                    {lang === 'fa' ? t.learn.reset : 'reset'}
                  </button>
                  <button
                    type="button"
                    onClick={handleCheckChallenge}
                    className="ink-crimson-btn px-3 py-1 text-[12px] uppercase tracking-[0.04em] cursor-pointer"
                  >
                    {t.learn.verifyFix}
                  </button>
                </div>
              </div>

              <div className="h-[360px]">
                <BloodCodeEditor
                  value={challengeCode}
                  onChange={setChallengeCode}
                  diagnostics={challengeAnalysis.diagnostics}
                  onRunShortcut={handleCheckChallenge}
                  onApplyQuickFix={(diag) => {
                    if (!diag.quickFix) return;
                    if (audioPrefs.enabled) playQuickFix(audioPrefs.volume);
                    setChallengeCode(diag.quickFix.apply(challengeCode));
                  }}
                  workspaceSymbols={{
                    functions: challengeAnalysis.functions,
                    enums: challengeAnalysis.enums,
                    structs: challengeAnalysis.structs,
                  }}
                  onKeyClick={
                    audioPrefs.enabled && audioPrefs.keyClicks
                      ? () => playKeyClick(audioPrefs.volume)
                      : undefined
                  }
                  jumpTarget={jumpTarget}
                  activeTraceLine={showTracer ? activeTraceLine : null}
                  minHeight="360px"
                />
              </div>

              <div className="bg-[#141414] px-4 py-4 space-y-3 text-[12.5px]">
                {challengeAnalysis.diagnostics.length > 0 && (
                  <div className="space-y-2">
                    {challengeAnalysis.diagnostics.slice(0, 3).map((d) => (
                      <div key={d.id} className="space-y-1">
                        <p dir="ltr" className="text-[#dc1f3a] blood-ltr">
                          {d.code} · line {d.line}: {d.message}
                        </p>
                        {errorTranslator[d.code] && (
                          <p className="text-[#8a8a8a]">
                            {t.learn.inPlainWords} <BidiText text={errorTranslator[d.code]} />
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                )}

                {challengeResult ? (
                  <div key={hitKey} className="space-y-3 animate-panel-in">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <Stamp seed={challengeResult.passed ? 2 : 3} tone={challengeResult.passed ? 'white' : 'crimson'} hit>
                            {challengeResult.passed ? t.learn.stepComplete : t.learn.almostThere}
                          </Stamp>
                          {challengeResult.testsSummary && (
                            <span className="text-[#8a8a8a] text-[12px]">{challengeResult.testsSummary}</span>
                          )}
                        </div>
                        <p className="text-[#ffffff] pt-1" dir={isRtl ? 'rtl' : 'ltr'}>
                          <BidiText text={challengeResult.feedback} />
                        </p>
                      </div>
                    </div>

                    {challengeResult.stdout.length > 0 && (
                      <pre dir="ltr" className="text-[#d1bc8c] whitespace-pre-wrap blood-ltr pt-1">
                        {challengeResult.stdout.join('\n')}
                      </pre>
                    )}

                    {challengeResult.trace.length > 0 && (
                      <div className="pt-2 space-y-3">
                        <button
                          type="button"
                          onClick={() => {
                            setShowTracer((open) => {
                              if (open) setActiveTraceLine(null);
                              return !open;
                            });
                          }}
                          className="flex items-center gap-2 text-[11.5px] uppercase tracking-[0.04em] text-[#8a8a8a] hover:text-[#ffffff] cursor-pointer"
                        >
                          <span className="text-[#dc1f3a]">{showTracer ? '▾' : '▸'}</span>
                          <span>
                            {lang === 'fa'
                              ? `ردیابی قدم‌به‌گام (${challengeResult.trace.length} گام)`
                              : `step-through trace (${challengeResult.trace.length} steps)`}
                          </span>
                        </button>

                        {showTracer && (
                          <div className="bg-[#0a0a0a] rounded-[2px] p-3.5 animate-panel-in">
                            <StepTracerPanel
                              trace={challengeResult.trace}
                              stdout={challengeResult.stdout}
                              onJumpToLine={(line) =>
                                setJumpTarget({ line, col: 1, nonce: Date.now() })
                              }
                              onActiveLineChange={setActiveTraceLine}
                              onRunProgram={handleCheckChallenge}
                            />
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                ) : (
                  <p className="text-[#686868]">{t.learn.promptChallenges}</p>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
