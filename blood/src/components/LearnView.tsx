import { useEffect, useMemo, useState } from 'react';
import { BLOOD_LESSONS, CHAPTERS, PLAIN_ERROR_TRANSLATOR } from '../data/lessons';
import {
  CHAPTERS_FA,
  CHALLENGES_FA,
  LESSONS_FA,
  PLAIN_ERROR_TRANSLATOR_FA,
  getChallengeFeedbackFa,
  getLessonFeedbackFa,
} from '../data/lessonsFa';
import { DEBUGGING_CHALLENGES } from '../data/challenges';
import { GUIDED_STEPS } from '../data/guidedTutorial';
import { MINI_PROJECTS } from '../data/miniProjects';
import { BREAK_IT_EXPERIMENTS, LANGUAGE_COMPARISONS } from '../data/lessonExtras';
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
import { AutoTermText } from './AutoTermText';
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
  const [activeChallengeIdx, setActiveChallengeIdx] = useState(0);
  const [code, setCode] = useState(BLOOD_LESSONS[0].starterCode);
  const [showHint, setShowHint] = useState(false);
  const [walkStep, setWalkStep] = useState(0);
  const [selectedQuizOption, setSelectedQuizOption] = useState<number | null>(null);
  const [showWalkthrough, setShowWalkthrough] = useState(true);
  const [showCompare, setShowCompare] = useState(false);
  const [compareLang, setCompareLang] = useState<'python' | 'js'>('python');
  const [brokenActive, setBrokenActive] = useState(false);
  const [hitKey, setHitKey] = useState(0);
  const [showTracer, setShowTracer] = useState(false);
  const [activeTraceLine, setActiveTraceLine] = useState<number | null>(null);
  const [jumpTarget, setJumpTarget] = useState<{ line: number; col: number; nonce: number } | null>(null);
  const [reviewState, setReviewState] = useState<ReviewStateMap>(() => loadReviewState());

  const [result, setResult] = useState<{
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
    () => getReviewStats(BLOOD_LESSONS.map((l) => l.id), reviewState).due,
    [reviewState]
  );

  const rawLesson = BLOOD_LESSONS[activeLessonIdx];
  const lessonFa = lang === 'fa' ? LESSONS_FA[rawLesson.id] : undefined;
  const lesson = lessonFa ? { ...rawLesson, ...lessonFa } : rawLesson;

  const rawChallenge = DEBUGGING_CHALLENGES[activeChallengeIdx];
  const challengeFa = lang === 'fa' ? CHALLENGES_FA[rawChallenge.id] : undefined;
  const challenge = challengeFa ? { ...rawChallenge, ...challengeFa } : rawChallenge;

  const chapters = lang === 'fa' ? CHAPTERS_FA : CHAPTERS;
  const errorTranslator = lang === 'fa' ? PLAIN_ERROR_TRANSLATOR_FA : PLAIN_ERROR_TRANSLATOR;

  const activeStarter = mode === 'lessons' ? rawLesson.starterCode : rawChallenge.starterCode;
  const activeSolution = mode === 'lessons' ? rawLesson.solutionCode : rawChallenge.solutionCode;
  const activeId = mode === 'lessons' ? rawLesson.id : rawChallenge.id;

  const analysis = useMemo(() => analyzeBlood(code), [code]);
  const errorCount = analysis.diagnostics.filter((d) => d.severity === 'error').length;

  const lessonTimelineStages: TimelineStage[] = chapters.map((ch) => ({
    id: `ch-${ch.id}`,
    num: `0${ch.id}`,
    title: ch.title,
    subtitle: ch.subtitle,
    imageSrc: '',
    imageAlt: '',
    fallbackGradient: '',
  }));

  const lessonTimelineNodes: TimelineNode[] = BLOOD_LESSONS.map((l) => {
    const fa = lang === 'fa' ? LESSONS_FA[l.id] : undefined;
    return {
      id: l.id,
      stageId: `ch-${l.chapter}`,
      num: l.number,
      shortLabel: fa?.shortTitle ?? l.shortTitle,
      fullTitle: fa?.title ?? l.title,
      meta: fa?.duration ?? l.duration,
      sublabel: fa?.concept ?? l.concept,
    };
  });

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

  const challengeTimelineNodes: TimelineNode[] = DEBUGGING_CHALLENGES.map((c) => {
    const fa = lang === 'fa' ? CHALLENGES_FA[c.id] : undefined;
    return {
      id: c.id,
      stageId: 'debug-lab',
      num: c.number,
      shortLabel: c.errorFocus.split(' · ')[0],
      fullTitle: fa?.title ?? c.title,
      meta: t.learn.difficulty[c.difficulty],
      sublabel: c.errorFocus,
    };
  });

  const activeBreakIt = mode === 'lessons' ? BREAK_IT_EXPERIMENTS[rawLesson.id] : undefined;
  const activeCompare = mode === 'lessons' ? LANGUAGE_COMPARISONS[rawLesson.id] : undefined;

  useEffect(() => {
    setCode(activeStarter);
    setShowHint(false);
    setResult(null);
    setShowTracer(false);
    setActiveTraceLine(null);
    setWalkStep(0);
    setSelectedQuizOption(null);
    setBrokenActive(false);
    setShowCompare(false);
  }, [activeStarter]);

  const handleCheck = () => {
    if (audioPrefs.enabled && audioPrefs.executionClick) {
      playExecutionClick(audioPrefs.volume);
    }
    setHitKey((k) => k + 1);

    if (mode === 'lessons') {
      const run = runBloodCode(code, rawLesson.mode);
      const check = rawLesson.verify(run.stdout, run.ok, code);
      const feedback =
        lang === 'fa'
          ? getLessonFeedbackFa(rawLesson.id, run.stdout, run.ok, code)
          : check.feedback;
      setResult({
        passed: check.passed,
        feedback,
        stdout: run.stdout,
        stderr: run.stderr,
        trace: run.trace || [],
      });
      if (audioPrefs.enabled && audioPrefs.buildChimes) {
        window.setTimeout(() => {
          if (check.passed) playBuildSuccess(audioPrefs.volume);
          else playBuildError(audioPrefs.volume);
        }, 65);
      }
      if (check.passed && !completedLessons.includes(rawLesson.id)) {
        const next = [...completedLessons, rawLesson.id];
        setCompletedLessons(next);
        try {
          localStorage.setItem(PROGRESS_KEY, JSON.stringify(next));
        } catch {
          // Ignore
        }
      }
    } else {
      const run = runBloodCode(code, rawChallenge.mode);
      const errCount = run.diagnostics.filter((d) => d.severity === 'error').length;
      const passedCount = run.tests.filter((item) => item.passed).length;
      const check = rawChallenge.verify({
        ok: run.ok,
        errorCount: errCount,
        testsPassed: passedCount,
        testsTotal: run.tests.length,
        stdout: run.stdout,
        code,
      });
      const feedback =
        lang === 'fa'
          ? getChallengeFeedbackFa(rawChallenge.id, {
              ok: run.ok,
              errorCount: errCount,
              testsPassed: passedCount,
              testsTotal: run.tests.length,
              code,
            })
          : check.feedback;
      const testsSummary =
        run.tests.length > 0
          ? lang === 'fa'
            ? `${passedCount} از ${run.tests.length} تست پاس شد`
            : `${passedCount}/${run.tests.length} tests passed`
          : undefined;
      setResult({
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
          // Ignore
        }
      }
    }
  };

  const handleResetProgress = () => {
    if (mode === 'lessons') {
      setCompletedLessons([]);
      try {
        localStorage.removeItem(PROGRESS_KEY);
      } catch {
        // Ignore
      }
    } else {
      setCompletedChallenges([]);
      try {
        localStorage.removeItem(CHALLENGE_KEY);
      } catch {
        // Ignore
      }
    }
  };

  const handleQuizAnswer = (idx: number) => {
    setSelectedQuizOption(idx);
    const isRight = idx === lesson.quiz.correctIndex;
    const nextState = recordReviewAnswer(rawLesson.id, isRight);
    setReviewState(nextState);
    if (audioPrefs.enabled && isRight) {
      playQuickFix(audioPrefs.volume);
    }
  };

  return (
    <section className="ink-container py-12 md:py-16 space-y-10 animate-panel-in">
      {/* Header row with title + track tabs */}
      <div className="space-y-6">
        <div className="space-y-2">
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
          <p className="text-[#8a8a8a]">
            {mode === 'primer'
              ? lang === 'fa'
                ? 'مفاهیم پایه مثل LLVM، GC و تفاوت return با println به زبان ساده.'
                : 'plain-language primer for LLVM, GC, memory safety, and core terms.'
              : mode === 'guided'
                ? lang === 'fa'
                  ? '۳ بخش کوتاه و کاربردی برای شروع از صفر.'
                  : 'nine bite-sized steps across variables, functions, and safety rails.'
                : mode === 'lessons'
                  ? lang === 'fa'
                    ? `${BLOOD_LESSONS.length} درس قدم‌به‌قدم در ${chapters.length} فصل با تمرین زنده، مقایسه زبان‌ها و آزمایش خراب‌کردن کد.`
                    : `${BLOOD_LESSONS.length} guided lessons across ${chapters.length} chapters with glossary, break-it drills, and Python/JS comparisons.`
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
                  ? `درس‌ها (${completedLessons.length}/${BLOOD_LESSONS.length})`
                  : `CURRICULUM ${completedLessons.length}/${BLOOD_LESSONS.length}`,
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
            const idx = BLOOD_LESSONS.findIndex((l) => l.id === lessonId);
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
            const idx = BLOOD_LESSONS.findIndex((l) => l.id === lessonId);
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
      ) : (
        <div className="space-y-10">
          {mode === 'lessons' ? (
            <LearningPathTimeline
              stages={lessonTimelineStages}
              nodes={lessonTimelineNodes}
              activeNodeId={rawLesson.id}
              completedIds={completedLessons}
              onSelectNode={(nodeId) => {
                const idx = BLOOD_LESSONS.findIndex((l) => l.id === nodeId);
                if (idx !== -1) setActiveLessonIdx(idx);
              }}
              eyebrowLabel={lang === 'fa' ? `مسیر ${BLOOD_LESSONS.length} درس کامل` : 'zero to Blood path'}
              progressLabel={
                lang === 'fa'
                  ? `${completedLessons.length} از ${BLOOD_LESSONS.length} درس تمام شده`
                  : `${completedLessons.length}/${BLOOD_LESSONS.length} ${t.learn.stepsSuffix}`
              }
              onClearProgress={handleResetProgress}
              clearLabel={t.learn.clear}
            />
          ) : (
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
          )}

          {/* Main two-column learning workspace */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left: Clean unboxed explanation prose */}
            <div className="lg:col-span-5 space-y-7">
              {mode === 'lessons' ? (
                <>
                  <div className="space-y-2.5">
                    <div className="flex flex-wrap items-center gap-3 text-[12px]">
                      <Stamp seed={1}>
                        {rawLesson.number}/{BLOOD_LESSONS.length}
                      </Stamp>
                      <span className="text-[#8a8a8a]">{lesson.chapterTitle}</span>
                      <span className="text-[#686868]">· {lesson.duration}</span>
                    </div>
                    <h2 className="ink-section-title">
                      <BidiText text={lesson.title} />
                    </h2>
                  </div>

                  <div className="space-y-4">
                    {lesson.explanation.map((p, idx) => (
                      <p key={idx} className="text-[#8a8a8a] leading-[1.75]">
                        <AutoTermText text={p} onOpenGlossary={onOpenGlossary} />
                      </p>
                    ))}
                  </div>

                  {/* Glossary (unboxed typographic list) */}
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-[11px] uppercase tracking-[0.05em] text-[#686868]">
                        {t.learn.newWords}
                      </p>
                      {onOpenGlossary && (
                        <button
                          type="button"
                          onClick={() => onOpenGlossary('')}
                          className="text-[11px] text-[#dc1f3a] hover:text-[#f23652] cursor-pointer"
                        >
                          {lang === 'fa' ? 'واژه‌نامه کامل ↗' : 'all terms ↗'}
                        </button>
                      )}
                    </div>
                    <dl className="space-y-2">
                      {lesson.glossary.map((g) => (
                        <div key={g.term} className="text-[13px] leading-relaxed">
                          <dt dir="ltr" className="inline-block text-[#d1bc8c] font-medium me-2 blood-ltr">
                            {g.term}
                          </dt>
                          <dd className="inline text-[#8a8a8a]">
                            <BidiText text={g.meaning} />
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>

                  {/* Optional Python / JS comparison (collapsed by default) */}
                  {activeCompare && (
                    <div className="space-y-2.5">
                      <button
                        type="button"
                        onClick={() => setShowCompare((s) => !s)}
                        className="flex items-center gap-2 text-[11px] uppercase tracking-[0.05em] text-[#8a8a8a] hover:text-white cursor-pointer"
                      >
                        <span className="text-[#dc1f3a]">{showCompare ? '▾' : '▸'}</span>
                        <span>
                          {lang === 'fa'
                            ? 'از Python یا JS می‌آیید؟ (مقایسه اختیاری)'
                            : 'coming from Python or JS?'}
                        </span>
                      </button>

                      {showCompare && (
                        <div className="bg-[#141414] rounded-[2px] p-4 space-y-3 animate-panel-in">
                          <InkTabs
                            ariaLabel="Language comparison"
                            activeId={compareLang}
                            onChange={setCompareLang}
                            tabs={[
                              { id: 'python', label: 'PYTHON' },
                              { id: 'js', label: 'JAVASCRIPT' },
                            ]}
                          />
                          <pre
                            dir="ltr"
                            className="bg-[#0a0a0a] rounded-[2px] px-3 py-2.5 text-[12px] text-[#a8a195] overflow-x-auto blood-ltr"
                          >
                            {compareLang === 'python' ? activeCompare.python : activeCompare.js}
                          </pre>
                          <p className="text-[12px] text-[#8a8a8a] leading-[1.6]">
                            <BidiText
                              text={lang === 'fa' ? activeCompare.noteFa : activeCompare.noteEn}
                            />
                          </p>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Line-by-line walkthrough */}
                  <div className="space-y-2.5">
                    <button
                      type="button"
                      onClick={() => setShowWalkthrough((s) => !s)}
                      className="flex items-baseline gap-3 text-[11px] uppercase tracking-[0.05em] text-[#ffffff] hover:text-[#dc1f3a] cursor-pointer"
                    >
                      <span>{t.learn.walkthrough}</span>
                      <span className="text-[#686868]">
                        {walkStep + 1}/{lesson.walkthrough.length} ({showWalkthrough ? t.learn.hide : t.learn.show})
                      </span>
                    </button>
                    {showWalkthrough && (
                      <div className="space-y-2">
                        {lesson.walkthrough.map((w, idx) => {
                          const active = idx === walkStep;
                          return (
                            <button
                              key={idx}
                              type="button"
                              onClick={() => setWalkStep(idx)}
                              className={`w-full text-start px-3 py-2 rounded-[2px] transition-colors cursor-pointer ${
                                active ? 'bg-[#141414]' : 'hover:bg-[#141414]/60'
                              }`}
                            >
                              <code
                                dir="ltr"
                                className={`block text-[12px] truncate blood-ltr ${
                                  active ? 'text-[#dc1f3a]' : 'text-[#a8a195]'
                                }`}
                              >
                                {w.line}
                              </code>
                              {active && (
                                <p className="mt-1.5 text-[12.5px] leading-relaxed text-[#ffffff]">
                                  <BidiText text={w.meaning} />
                                </p>
                              )}
                            </button>
                          );
                        })}
                        <div className="flex items-center justify-between pt-1 text-[12px]">
                          <button
                            type="button"
                            disabled={walkStep === 0}
                            onClick={() => setWalkStep((s) => Math.max(0, s - 1))}
                            className="text-[#8a8a8a] hover:text-[#ffffff] disabled:opacity-30 cursor-pointer"
                          >
                            {t.learn.prevLine}
                          </button>
                          <button
                            type="button"
                            disabled={walkStep === lesson.walkthrough.length - 1}
                            onClick={() => setWalkStep((s) => Math.min(lesson.walkthrough.length - 1, s + 1))}
                            className="text-[#dc1f3a] hover:text-[#f23652] disabled:opacity-30 cursor-pointer"
                          >
                            {t.learn.nextLine}
                          </button>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Quick check */}
                  <div className="space-y-3">
                    <p className="text-[11px] uppercase tracking-[0.05em] text-[#686868]">
                      {t.learn.quickCheck}
                    </p>
                    <p className="text-[13.5px] text-[#ffffff]">
                      <BidiText text={lesson.quiz.question} />
                    </p>
                    <div className="space-y-1.5">
                      {lesson.quiz.options.map((opt, idx) => {
                        const picked = selectedQuizOption === idx;
                        const isRight = idx === lesson.quiz.correctIndex;
                        const hasPersian = /[\u0600-\u06FF]/.test(opt);
                        return (
                          <button
                            key={opt}
                            type="button"
                            dir={hasPersian ? undefined : 'ltr'}
                            onClick={() => handleQuizAnswer(idx)}
                            className={`w-full ${hasPersian ? 'text-start' : 'text-left'} rounded-[2px] px-3 py-2 text-[12.5px] transition-colors cursor-pointer ${
                              picked
                                ? isRight
                                  ? 'bg-[#141414] text-[#d1bc8c]'
                                  : 'bg-[#141414] text-[#dc1f3a]'
                                : 'bg-[#141414]/60 text-[#8a8a8a] hover:bg-[#141414] hover:text-[#ffffff]'
                            }`}
                          >
                            <span className="mr-2">{picked ? (isRight ? '✓' : '×') : '▸'}</span>
                            <BidiText text={opt} />
                          </button>
                        );
                      })}
                    </div>
                    {selectedQuizOption !== null && (
                      <p className="text-[12.5px] text-[#8a8a8a]">
                        <span
                          className={
                            selectedQuizOption === lesson.quiz.correctIndex
                              ? 'text-[#d1bc8c] font-medium me-1.5'
                              : 'text-[#dc1f3a] font-medium me-1.5'
                          }
                        >
                          {selectedQuizOption === lesson.quiz.correctIndex ? t.learn.correct : t.learn.notQuite}
                        </span>
                        <BidiText text={lesson.quiz.explanation} />
                      </p>
                    )}
                  </div>

                  {/* Your turn */}
                  <div className="space-y-1.5">
                    <p className="text-[12px] uppercase tracking-[0.05em] text-[#dc1f3a]">
                      {t.learn.yourTurn}
                    </p>
                    <p className="text-[#ffffff]">
                      <BidiText text={lesson.task} />
                    </p>
                    <p className="text-[12.5px] text-[#686868]">
                      {t.learn.remember} <BidiText text={lesson.keyTakeaway} />
                    </p>
                  </div>
                </>
              ) : (
                <>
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
                </>
              )}

              {/* Help links + break-it drill */}
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[12.5px]">
                <button
                  type="button"
                  onClick={() => setShowHint((h) => !h)}
                  className="text-[#8a8a8a] hover:text-[#ffffff] cursor-pointer"
                >
                  {showHint ? t.learn.hideHint : t.learn.needHint}
                </button>
                {activeBreakIt && (
                  <button
                    type="button"
                    onClick={() => {
                      if (brokenActive) {
                        setCode(activeStarter);
                        setBrokenActive(false);
                        setResult(null);
                      } else {
                        setCode(activeBreakIt.brokenCode);
                        setBrokenActive(true);
                        setResult(null);
                        setHitKey((k) => k + 1);
                      }
                    }}
                    className="text-[#d1bc8c] hover:text-white cursor-pointer"
                  >
                    {brokenActive
                      ? lang === 'fa'
                        ? 'برگرداندن کد سالم'
                        : 'restore code'
                      : lang === 'fa'
                        ? 'عمداً خرابش کن'
                        : 'break it'}
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => {
                    setBrokenActive(false);
                    setCode(activeSolution);
                  }}
                  className="text-[#8a8a8a] hover:text-[#ffffff] cursor-pointer"
                >
                  {t.learn.showAnswer}
                </button>
                <button
                  type="button"
                  onClick={() => onOpenInPlayground(code, `${activeId}.blood`)}
                  className="text-[#dc1f3a] hover:text-[#f23652] cursor-pointer"
                >
                  {t.learn.openInPlayground} ↗
                </button>
              </div>

              {brokenActive && activeBreakIt && (
                <div className="bg-[#141414] rounded-[2px] px-4 py-3 text-[12.5px] space-y-1.5 animate-panel-in">
                  <Stamp seed={4} tone="crimson" hit>
                    {lang === 'fa' ? 'حالت آزمایش خطا' : 'BREAK-IT MODE'}
                  </Stamp>
                  <p className="text-[#8a8a8a] pt-1">
                    <BidiText
                      text={lang === 'fa' ? activeBreakIt.expectFa : activeBreakIt.expectEn}
                    />
                  </p>
                </div>
              )}

              {showHint && (
                <p className="bg-[#141414] rounded-[2px] px-4 py-3 text-[12.5px] text-[#d1bc8c]">
                  <BidiText text={mode === 'lessons' ? lesson.hint : challenge.hint} />
                </p>
              )}

              <div className="flex items-center justify-between pt-2 text-[13px]">
                {mode === 'lessons' ? (
                  <>
                    <button
                      type="button"
                      disabled={activeLessonIdx === 0}
                      onClick={() => setActiveLessonIdx((i) => Math.max(0, i - 1))}
                      className="text-[#8a8a8a] hover:text-[#ffffff] disabled:opacity-30 cursor-pointer"
                    >
                      {isRtl ? '→ ' : '← '}
                      {t.learn.prevStep}
                    </button>
                    <button
                      type="button"
                      disabled={activeLessonIdx === BLOOD_LESSONS.length - 1}
                      onClick={() => setActiveLessonIdx((i) => Math.min(BLOOD_LESSONS.length - 1, i + 1))}
                      className="text-[#dc1f3a] hover:text-[#f23652] disabled:opacity-30 cursor-pointer"
                    >
                      {t.learn.nextStep}
                      {isRtl ? ' ←' : ' →'}
                    </button>
                  </>
                ) : (
                  <>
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
                  </>
                )}
              </div>
            </div>

            {/* Right: Sticky interactive editor demo window */}
            <div className="lg:col-span-7 lg:sticky lg:top-8 ink-demo-window">
              <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-2.5 bg-[#141414]">
                <span dir="ltr" className="text-[12px] text-[#8a8a8a] blood-ltr">
                  {activeId}.blood
                </span>
                <div className="flex items-center gap-4 text-[12px]">
                  <AudioSettingsPopover prefs={audioPrefs} onChange={onAudioPrefsChange} />
                  <button
                    type="button"
                    onClick={() => {
                      setCode(activeStarter);
                      setResult(null);
                    }}
                    className="text-[#8a8a8a] hover:text-[#ffffff] cursor-pointer"
                  >
                    {lang === 'fa' ? t.learn.reset : 'reset'}
                  </button>
                  <button
                    type="button"
                    onClick={handleCheck}
                    className="ink-crimson-btn px-3 py-1 text-[12px] uppercase tracking-[0.04em] cursor-pointer"
                  >
                    {mode === 'lessons' ? t.learn.runAndCheck : t.learn.verifyFix}
                  </button>
                </div>
              </div>

              <div className="h-[360px]">
                <BloodCodeEditor
                  value={code}
                  onChange={setCode}
                  diagnostics={analysis.diagnostics}
                  onRunShortcut={handleCheck}
                  onApplyQuickFix={(diag) => {
                    if (!diag.quickFix) return;
                    if (audioPrefs.enabled) playQuickFix(audioPrefs.volume);
                    setCode(diag.quickFix.apply(code));
                  }}
                  workspaceSymbols={{
                    functions: analysis.functions,
                    enums: analysis.enums,
                    structs: analysis.structs,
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
                {analysis.diagnostics.length > 0 && (
                  <div className="space-y-2">
                    {analysis.diagnostics.slice(0, 3).map((d) => (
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

                {result ? (
                  <div key={hitKey} className="space-y-3 animate-panel-in">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <Stamp seed={result.passed ? 2 : 3} tone={result.passed ? 'white' : 'crimson'} hit>
                            {result.passed ? t.learn.stepComplete : t.learn.almostThere}
                          </Stamp>
                          {result.testsSummary && (
                            <span className="text-[#8a8a8a] text-[12px]">{result.testsSummary}</span>
                          )}
                        </div>
                        <p className="text-[#ffffff] pt-1" dir={isRtl ? 'rtl' : 'ltr'}>
                          <BidiText text={result.feedback} />
                        </p>
                      </div>

                      {result.passed && mode === 'lessons' && activeLessonIdx < BLOOD_LESSONS.length - 1 && (
                        <button
                          type="button"
                          onClick={() => setActiveLessonIdx((i) => i + 1)}
                          className="ink-crimson-btn px-3 py-1.5 text-[12px] whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          {t.learn.continueToStep} {BLOOD_LESSONS[activeLessonIdx + 1].number}
                        </button>
                      )}

                      {result.passed && mode === 'lessons' && activeLessonIdx === BLOOD_LESSONS.length - 1 && (
                        <button
                          type="button"
                          onClick={() => setMode('challenges')}
                          className="ink-crimson-btn px-3 py-1.5 text-[12px] whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          {t.learn.tryDebugging}
                        </button>
                      )}
                    </div>

                    {result.stdout.length > 0 && (
                      <pre dir="ltr" className="text-[#d1bc8c] whitespace-pre-wrap blood-ltr pt-1">
                        {result.stdout.join('\n')}
                      </pre>
                    )}

                    {result.trace.length > 0 && (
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
                              ? `ردیابی قدم‌به‌قدم (${result.trace.length} گام)`
                              : `step-through trace (${result.trace.length} steps)`}
                          </span>
                        </button>

                        {showTracer && (
                          <div className="bg-[#0a0a0a] rounded-[2px] p-3.5 animate-panel-in">
                            <StepTracerPanel
                              trace={result.trace}
                              stdout={result.stdout}
                              onJumpToLine={(line) =>
                                setJumpTarget({ line, col: 1, nonce: Date.now() })
                              }
                              onActiveLineChange={setActiveTraceLine}
                              onRunProgram={handleCheck}
                            />
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                ) : (
                  <p className="text-[#686868]">
                    {mode === 'lessons' ? t.learn.promptLessons : t.learn.promptChallenges}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
