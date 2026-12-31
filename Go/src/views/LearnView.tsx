import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  HelpCircle,
  Menu,
  Play,
  RotateCcw,
  Terminal,
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { AutoTermText } from '../components/AutoTermText';
import { BidiText } from '../components/BidiText';
import { CodeBlock } from '../components/CodeBlock';
import { GoCodeEditor } from '../components/GoCodeEditor';
import { InkTabs, type InkTabItem } from '../components/InkTabs';
import { RunResultSummary, StepTracer } from '../components/RunOutputPanel';
import { SectionLayout } from '../components/SectionLayout';
import { Stamp } from '../components/Stamp';
import {
  ALL_LESSON_META,
  CHAPTER_META,
  getCachedChapter,
  getChapterMetaForLesson,
  getLessonMetaById,
  loadAllChapters,
  loadChapter,
  TOTAL_LESSONS,
} from '../data/curriculumMeta';
import { DEBUG_CHALLENGES } from '../data/debugLab';
import { MINI_PROJECTS } from '../data/projects';
import { QUICK_START_STEPS } from '../data/quickStart';
import { MENTAL_MODEL_INTRO, MENTAL_MODELS } from '../data/startHere';
import { runGo } from '../lib/goEngine';
import { UI } from '../lib/i18n';
import { runGoWithApi } from '../lib/remoteRunner';
import { playFeedbackTone } from '../lib/sound';
import { BOX_INTERVALS_MS } from '../lib/storage';
import type { Chapter, GoRunResult, Lang, LearnTab, Lesson, ReviewItemState } from '../types';

interface LearnViewProps {
  lang: Lang;
  activeTab: LearnTab;
  onTabChange: (tab: LearnTab) => void;
  selectedLessonId: string;
  onSelectLesson: (id: string) => void;
  selectedDebugId: string;
  onSelectDebug: (id: string) => void;
  selectedProjectId: string;
  onSelectProject: (id: string) => void;
  guidedSteps: string[];
  onCompleteGuidedStep: (id: string) => void;
  completedLessons: string[];
  onToggleLessonComplete: (id: string, forceComplete?: boolean) => void;
  completedChallenges: string[];
  onCompleteChallenge: (id: string) => void;
  completedProjects: string[];
  onCompleteProject: (id: string) => void;
  reviewState: Record<string, ReviewItemState>;
  onRecordReviewAnswer: (lessonId: string, questionId: string, correct: boolean) => void;
  onOpenInPlayground: (code: string, testCode?: string) => void;
}

export function LearnView({
  lang,
  activeTab,
  onTabChange,
  selectedLessonId,
  onSelectLesson,
  selectedDebugId,
  onSelectDebug,
  selectedProjectId,
  onSelectProject,
  guidedSteps,
  onCompleteGuidedStep,
  completedLessons,
  onToggleLessonComplete,
  completedChallenges,
  onCompleteChallenge,
  completedProjects,
  onCompleteProject,
  reviewState,
  onRecordReviewAnswer,
  onOpenInPlayground,
}: LearnViewProps) {
  const tabs: InkTabItem<LearnTab>[] = [
    { id: 'start', label: UI.learn.tabs.start[lang] },
    { id: 'quickstart', label: UI.learn.tabs.quickstart[lang], badge: `${guidedSteps.length}/${QUICK_START_STEPS.length}` },
    { id: 'curriculum', label: UI.learn.tabs.curriculum[lang], badge: `${completedLessons.length}/${TOTAL_LESSONS}` },
    { id: 'debug', label: UI.learn.tabs.debug[lang], badge: `${completedChallenges.length}/${DEBUG_CHALLENGES.length}` },
    { id: 'projects', label: UI.learn.tabs.projects[lang], badge: `${completedProjects.length}/${MINI_PROJECTS.length}` },
    { id: 'review', label: UI.learn.tabs.review[lang] },
    { id: 'mastery', label: UI.learn.tabs.mastery[lang] },
  ];

  const lessonMeta = getLessonMetaById(selectedLessonId) ?? ALL_LESSON_META[0];
  const currentChapterMeta = getChapterMetaForLesson(lessonMeta.id) ?? CHAPTER_META[0];

  const [loadedChapter, setLoadedChapter] = useState<Chapter | undefined>(() =>
    getCachedChapter(currentChapterMeta.id),
  );
  const [chapterError, setChapterError] = useState<string | null>(null);

  useEffect(() => {
    if (activeTab !== 'curriculum') return;
    const cached = getCachedChapter(currentChapterMeta.id);
    if (cached) {
      setLoadedChapter(cached);
      setChapterError(null);
      return;
    }
    let cancelled = false;
    setChapterError(null);
    loadChapter(currentChapterMeta.id)
      .then((ch) => {
        if (!cancelled) setLoadedChapter(ch);
      })
      .catch((err) => {
        if (!cancelled) setChapterError(String(err));
      });
    return () => {
      cancelled = true;
    };
  }, [activeTab, currentChapterMeta.id]);

  const activeLesson =
    loadedChapter?.id === currentChapterMeta.id
      ? loadedChapter.lessons.find((l) => l.id === lessonMeta.id) ?? loadedChapter.lessons[0]
      : undefined;

  return (
    <div className="py-6 space-y-8">
      <div className="mx-auto max-w-[1200px] px-[clamp(16px,4vw,48px)]">
        <InkTabs tabs={tabs} active={activeTab} onChange={onTabChange} />
      </div>

      {activeTab === 'start' && (
        <StartHereSection
          lang={lang}
          onGoQuickStart={() => onTabChange('quickstart')}
          onGoCurriculum={() => onTabChange('curriculum')}
          onOpenInPlayground={onOpenInPlayground}
        />
      )}

      {activeTab === 'quickstart' && (
        <QuickStartSection
          lang={lang}
          guidedSteps={guidedSteps}
          onCompleteGuidedStep={onCompleteGuidedStep}
          onOpenInPlayground={onOpenInPlayground}
        />
      )}

      {activeTab === 'curriculum' &&
        (activeLesson ? (
          <CurriculumSection
            lang={lang}
            lesson={activeLesson}
            currentChapterId={currentChapterMeta.id}
            isAdvancedChapter={!!currentChapterMeta.isAdvanced}
            completedLessons={completedLessons}
            onSelectLesson={onSelectLesson}
            onToggleLessonComplete={onToggleLessonComplete}
            onRecordReviewAnswer={onRecordReviewAnswer}
            onOpenInPlayground={onOpenInPlayground}
          />
        ) : (
          <SectionLayout className="py-12">
            <div className="text-xs text-[#686868]">
              {chapterError
                ? lang === 'fa'
                  ? 'خطا در بارگذاری فصل.'
                  : `Failed to load chapter: ${chapterError}`
                : lang === 'fa'
                  ? 'در حال بارگذاری درس...'
                  : 'Loading lesson...'}
            </div>
          </SectionLayout>
        ))}

      {activeTab === 'debug' && (
        <DebugLabSection
          lang={lang}
          selectedId={selectedDebugId}
          onSelectId={onSelectDebug}
          completedChallenges={completedChallenges}
          onCompleteChallenge={onCompleteChallenge}
          onOpenInPlayground={onOpenInPlayground}
        />
      )}

      {activeTab === 'projects' && (
        <ProjectsSection
          lang={lang}
          selectedId={selectedProjectId}
          onSelectId={onSelectProject}
          completedProjects={completedProjects}
          onCompleteProject={onCompleteProject}
          onOpenInPlayground={onOpenInPlayground}
        />
      )}

      {activeTab === 'review' && (
        <ReviewSection
          lang={lang}
          reviewState={reviewState}
          onRecordReviewAnswer={onRecordReviewAnswer}
          onOpenLesson={onSelectLesson}
        />
      )}

      {activeTab === 'mastery' && (
        <MasterySection
          lang={lang}
          guidedSteps={guidedSteps}
          completedLessons={completedLessons}
          completedChallenges={completedChallenges}
          completedProjects={completedProjects}
          reviewState={reviewState}
          onOpenLesson={onSelectLesson}
        />
      )}
    </div>
  );
}

/* ==================== 1. START HERE (LESSON 00) ==================== */
function StartHereSection({
  lang,
  onGoQuickStart,
  onGoCurriculum,
  onOpenInPlayground,
}: {
  lang: Lang;
  onGoQuickStart: () => void;
  onGoCurriculum: () => void;
  onOpenInPlayground: (code: string) => void;
}) {
  const [exResults, setExResults] = useState<Record<string, GoRunResult>>({});
  const [runningIds, setRunningIds] = useState<Record<string, boolean>>({});

  return (
    <SectionLayout className="space-y-10">
      <div className="space-y-3 border-b border-[#191919] pb-6">
        <div className="font-code text-xs text-[#5ea4b8]">LESSON 00 · MENTAL MODELS</div>
        <h1 className="text-2xl font-bold text-white">
          {lang === 'fa' ? 'مدل ذهنی Go پیش از نوشتن اولین خط کد' : 'How to Think in Go Before Writing Line 1'}
        </h1>
        <p className="text-sm leading-relaxed text-[#bdbdbd] max-w-[70ch]">
          <BidiText text={MENTAL_MODEL_INTRO[lang]} />
        </p>
        <div className="flex flex-wrap gap-3 pt-2">
          <Stamp variant={2} onClick={onGoQuickStart}>
            <span>{lang === 'fa' ? 'شروع تمرین‌های سریع (۹ گام)' : 'Start 9-Step Quick Start'}</span>
          </Stamp>
          <button type="button" onClick={onGoCurriculum} className="ink-btn">
            <span>{lang === 'fa' ? `ورود به ${TOTAL_LESSONS} درس کامل` : `Jump to ${TOTAL_LESSONS} Lessons`}</span>
          </button>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        {MENTAL_MODELS.map((card) => (
          <div key={card.id} className="min-w-0 space-y-3 border-b border-[#181818] pb-6">
            <div className="flex items-center gap-2.5">
              <span className="font-code text-xs text-[#5ea4b8]">{card.number}</span>
              <h2 className="text-base font-semibold text-white">{card.title[lang]}</h2>
            </div>
            <p className="text-xs leading-relaxed text-[#bdbdbd]">
              <AutoTermText text={card.summary[lang]} lang={lang} />
            </p>
            <CodeBlock
              code={card.code.startsWith('package ') ? card.code : `package main\n\nimport (\n\t"fmt"\n\t"strconv"\n)\n\nvar _ = strconv.Atoi\n\nfunc main() {\n${card.code}\n}`}
              lang={lang}
              compact
              running={!!runningIds[card.id]}
              onRun={async () => {
                const runnable = card.code.startsWith('package ')
                  ? card.code
                  : card.code.includes('func demo()')
                    ? `package main\n\nimport "fmt"\n\n${card.code}\n\nfunc main() { demo() }`
                    : card.code.includes('type Greeter')
                      ? `package main\n\nimport "fmt"\n\n${card.code}\n\nfunc main() { fmt.Println(Bot{Name: "Go"}.Greet()) }`
                      : card.code.includes('func double(')
                        ? `package main\n\nimport "fmt"\n\n${card.code}\n\nfunc main() { fmt.Println(double(21)) }`
                        : `package main\n\nimport (\n\t"fmt"\n\t"strconv"\n)\n\nvar _ = strconv.Atoi\n\nfunc main() {\n${card.code}\n}`;
                setRunningIds((prev) => ({ ...prev, [card.id]: true }));
                const res = await runGoWithApi(runnable, { mode: 'run' });
                setRunningIds((prev) => ({ ...prev, [card.id]: false }));
                setExResults((prev) => ({ ...prev, [card.id]: res }));
                playFeedbackTone(res.ok ? 'pass' : 'fail');
              }}
              onTryInPlayground={() => onOpenInPlayground(card.code)}
            />
            {exResults[card.id] && <RunResultSummary result={exResults[card.id]} lang={lang} />}
            <p className="text-[11.5px] text-[#5ea4b8]">
              <BidiText text={card.takeaway[lang]} />
            </p>
          </div>
        ))}
      </div>
    </SectionLayout>
  );
}

/* ==================== 2. QUICK START (9 STEPS) ==================== */
function QuickStartSection({
  lang,
  guidedSteps,
  onCompleteGuidedStep,
  onOpenInPlayground,
}: {
  lang: Lang;
  guidedSteps: string[];
  onCompleteGuidedStep: (id: string) => void;
  onOpenInPlayground: (code: string, testCode?: string) => void;
}) {
  const [selectedId, setSelectedId] = useState(QUICK_START_STEPS[0].id);
  const step = QUICK_START_STEPS.find((s) => s.id === selectedId) ?? QUICK_START_STEPS[0];
  const [code, setCode] = useState(step.starterCode);
  const [result, setResult] = useState<GoRunResult | null>(null);
  const [running, setRunning] = useState(false);
  const [showSolution, setShowSolution] = useState(false);
  const reqRef = useRef(0);

  useEffect(() => {
    reqRef.current++;
    setCode(step.starterCode);
    setResult(null);
    setRunning(false);
    setShowSolution(false);
  }, [step]);

  const handleTest = async () => {
    const reqId = ++reqRef.current;
    setRunning(true);
    const res = await runGoWithApi(code, { mode: 'test', testCode: step.testCode });
    if (reqRef.current !== reqId) return;
    setRunning(false);
    setResult(res);
    const passedAll = res.ok && res.testResults.length > 0 && res.testResults.every((t) => t.passed);
    playFeedbackTone(passedAll ? 'pass' : 'fail');
    if (passedAll) {
      onCompleteGuidedStep(step.id);
    }
  };

  const handleRunOnly = async () => {
    const reqId = ++reqRef.current;
    setRunning(true);
    const res = await runGoWithApi(code, { mode: 'run' });
    if (reqRef.current !== reqId) return;
    setRunning(false);
    setResult(res);
    playFeedbackTone(res.ok ? 'pass' : 'fail');
  };

  return (
    <SectionLayout
      rail={
        <div className="space-y-4 border-b border-[#181818] pb-4 lg:border-b-0">
          <div className={`text-xs text-[#5ea4b8] ${lang === 'en' ? 'font-code' : 'font-semibold'}`}>
            {lang === 'fa' ? '۹ گام تعاملی سریع' : '9 GUIDED QUICK STEPS'}
          </div>
          {[1, 2, 3].map((stageNum) => {
            const stageSteps = QUICK_START_STEPS.filter((s) => s.stage === stageNum);
            return (
              <div key={stageNum} className="space-y-1.5">
                <div className="text-[11px] font-semibold text-[#8a8a8a]">
                  {stageSteps[0]?.stageTitle[lang]}
                </div>
                <div className="space-y-1">
                  {stageSteps.map((s) => {
                    const done = guidedSteps.includes(s.id);
                    const active = s.id === step.id;
                    return (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => setSelectedId(s.id)}
                        className={`flex w-full items-center justify-between gap-2 rounded-[2px] px-2.5 py-1.5 text-start text-xs cursor-pointer ${
                          active
                            ? 'bg-[#141414] text-white border-s-2 border-[#5ea4b8]'
                            : 'text-[#8a8a8a] hover:text-white hover:bg-[#111]'
                        }`}
                      >
                        <span className="truncate">{s.title[lang]}</span>
                        {done && <Check className="h-3.5 w-3.5 text-[#5ea4b8] shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      }
    >
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#181818] pb-4">
          <div>
            <div className={`text-xs text-[#5ea4b8] ${lang === 'en' ? 'font-code' : ''}`}>
              {step.stageTitle[lang]}
            </div>
            <h2 className="text-xl font-bold text-white mt-1">{step.title[lang]}</h2>
          </div>
          {guidedSteps.includes(step.id) && (
            <span className={`inline-flex items-center gap-1.5 text-xs text-[#5ea4b8] ${lang === 'en' ? 'font-code' : ''}`}>
              <CheckCircle2 className="h-4 w-4" />
              <span>{UI.learn.markDone[lang]}</span>
            </span>
          )}
        </div>

        <p className="text-sm leading-relaxed text-[#d4d4d4]">
          <BidiText text={step.goal[lang]} />
        </p>

        <GoCodeEditor
          value={code}
          onChange={setCode}
          lang={lang}
          minHeight={240}
          onRunShortcut={handleTest}
        />

        <div className="flex flex-wrap items-center gap-2.5">
          <Stamp variant={4} onClick={handleTest} disabled={running}>
            <Play className="h-3.5 w-3.5" />
            <span>{running ? (lang === 'fa' ? 'در حال بررسی...' : 'Running...') : UI.learn.runTests[lang]}</span>
          </Stamp>
          <button
            type="button"
            onClick={handleRunOnly}
            disabled={running}
            className="ink-btn disabled:opacity-60"
          >
            <span>{UI.learn.runExample[lang]}</span>
          </button>
          <button
            type="button"
            onClick={() => setShowSolution((v) => !v)}
            className="ink-btn"
          >
            <span>{UI.learn.showSolution[lang]}</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setCode(step.starterCode);
              setResult(null);
            }}
            className="ink-btn"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>{UI.learn.resetCode[lang]}</span>
          </button>
          <button
            type="button"
            onClick={() => onOpenInPlayground(code, step.testCode)}
            className="ink-btn"
          >
            <Terminal className="h-3.5 w-3.5 text-[#5ea4b8]" />
            <span>{UI.learn.tryInEditor[lang]}</span>
          </button>
        </div>

        <RunResultSummary result={result} lang={lang} />

        {showSolution && (
          <div className="space-y-2 pt-2">
            <div className={`text-xs text-[#a8a195] ${lang === 'en' ? 'font-code' : ''}`}>
              {UI.learn.showSolution[lang]}
            </div>
            <CodeBlock code={step.solutionCode} lang={lang} compact />
          </div>
        )}
      </div>
    </SectionLayout>
  );
}

/* ==================== 3. CURRICULUM ==================== */
function CurriculumSection({
  lang,
  lesson,
  currentChapterId,
  isAdvancedChapter,
  completedLessons,
  onSelectLesson,
  onToggleLessonComplete,
  onRecordReviewAnswer,
  onOpenInPlayground,
}: {
  lang: Lang;
  lesson: Lesson;
  currentChapterId: string;
  isAdvancedChapter: boolean;
  completedLessons: string[];
  onSelectLesson: (id: string) => void;
  onToggleLessonComplete: (id: string, forceComplete?: boolean) => void;
  onRecordReviewAnswer: (lessonId: string, questionId: string, correct: boolean) => void;
  onOpenInPlayground: (code: string, testCode?: string) => void;
}) {
  const [expandedChapters, setExpandedChapters] = useState<Record<string, boolean>>(() => ({
    [currentChapterId]: true,
  }));
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [exResults, setExResults] = useState<Record<string, GoRunResult>>({});
  const [exRunning, setExRunning] = useState<Record<string, boolean>>({});
  const [activeCompLang, setActiveCompLang] = useState<string>(
    lesson.comparisons?.[0]?.lang ?? 'Python',
  );
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [breakCode, setBreakCode] = useState(lesson.breakIt.brokenCode);
  const [breakHintOpen, setBreakHintOpen] = useState(false);
  const [breakFixOpen, setBreakFixOpen] = useState(false);
  const [breakResult, setBreakResult] = useState<GoRunResult | null>(null);
  const [breakRunning, setBreakRunning] = useState(false);

  const [taskCode, setTaskCode] = useState(lesson.task.starterCode);
  const [taskResult, setTaskResult] = useState<GoRunResult | null>(null);
  const [taskRunning, setTaskRunning] = useState(false);
  const [taskHintOpen, setTaskHintOpen] = useState(false);
  const [taskSolutionOpen, setTaskSolutionOpen] = useState(false);
  const [tracerResult, setTracerResult] = useState<GoRunResult | null>(null);
  const [activeTraceLine, setActiveTraceLine] = useState<number | undefined>(undefined);
  const lessonReqRef = useRef(0);

  useEffect(() => {
    lessonReqRef.current++;
    setExpandedChapters((prev) => ({ ...prev, [currentChapterId]: true }));
    setExResults({});
    setExRunning({});
    setActiveCompLang(lesson.comparisons?.[0]?.lang ?? 'Python');
    setQuizAnswers({});
    setBreakCode(lesson.breakIt.brokenCode);
    setBreakHintOpen(false);
    setBreakFixOpen(false);
    setBreakResult(null);
    setBreakRunning(false);
    setTaskCode(lesson.task.starterCode);
    setTaskResult(null);
    setTaskRunning(false);
    setTaskHintOpen(false);
    setTaskSolutionOpen(false);
    setTracerResult(null);
    setActiveTraceLine(undefined);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [lesson, currentChapterId]);

  const lessonIdx = ALL_LESSON_META.findIndex((l) => l.id === lesson.id);
  const prevLesson = lessonIdx > 0 ? ALL_LESSON_META[lessonIdx - 1] : null;
  const nextLesson = lessonIdx < ALL_LESSON_META.length - 1 ? ALL_LESSON_META[lessonIdx + 1] : null;
  const isCompleted = completedLessons.includes(lesson.id);

  const handleRunExample = async (exId: string, code: string) => {
    const reqScope = lessonReqRef.current;
    setExRunning((prev) => ({ ...prev, [exId]: true }));
    const res = await runGoWithApi(code, { mode: 'run' });
    if (lessonReqRef.current !== reqScope) return;
    setExRunning((prev) => ({ ...prev, [exId]: false }));
    setExResults((prev) => ({ ...prev, [exId]: res }));
    setTracerResult(res);
    setActiveTraceLine(undefined);
    playFeedbackTone(res.ok ? 'pass' : 'fail');
  };

  const handleRunBreak = async () => {
    const reqScope = lessonReqRef.current;
    setBreakRunning(true);
    const res = await runGoWithApi(breakCode, { mode: 'run' });
    if (lessonReqRef.current !== reqScope) return;
    setBreakRunning(false);
    setBreakResult(res);
    playFeedbackTone(res.ok ? 'pass' : 'fail');
  };

  const handleRunTaskOnly = async () => {
    const reqScope = lessonReqRef.current;
    setTaskRunning(true);
    const res = await runGoWithApi(taskCode, { mode: 'run' });
    if (lessonReqRef.current !== reqScope) return;
    setTaskRunning(false);
    setTaskResult(res);
    setTracerResult(res);
    playFeedbackTone(res.ok ? 'pass' : 'fail');
  };

  const handleRunTaskTests = async () => {
    const reqScope = lessonReqRef.current;
    setTaskRunning(true);

    if (lesson.task.expectedStdout !== undefined) {
      const res = await runGoWithApi(taskCode, { mode: 'run' });
      if (lessonReqRef.current !== reqScope) return;
      setTaskRunning(false);
      const want = lesson.task.expectedStdout.trim();
      const got = res.stdout.trim();
      const passedAll = res.ok && got === want;
      const merged: GoRunResult = {
        ...res,
        ok: passedAll,
        testResults: [
          {
            name: lang === 'fa' ? 'بررسی خروجی' : 'OutputCheck',
            passed: passedAll,
            logs: passedAll ? [got] : [],
            errors: passedAll
              ? []
              : [
                  res.ok
                    ? lang === 'fa'
                      ? `انتظار داشتیم: ${JSON.stringify(want)} — گرفتیم: ${JSON.stringify(got)}`
                      : `want ${JSON.stringify(want)}, got ${JSON.stringify(got)}`
                    : res.stderr.trim() || (lang === 'fa' ? 'خطای اجرا' : 'compile error'),
                ],
            durationMs: res.virtualTimeMs,
          },
        ],
      };
      setTaskResult(merged);
      setTracerResult(merged);
      playFeedbackTone(passedAll ? 'pass' : 'fail');
      if (passedAll) {
        onToggleLessonComplete(lesson.id, true);
      }
      return;
    }

    const res = await runGoWithApi(taskCode, { mode: 'test', testCode: lesson.task.testCode });
    if (lessonReqRef.current !== reqScope) return;
    setTaskRunning(false);
    setTaskResult(res);
    setTracerResult(res);
    const passedAll = res.ok && res.testResults.length > 0 && res.testResults.every((t) => t.passed);
    playFeedbackTone(passedAll ? 'pass' : 'fail');
    if (passedAll) {
      onToggleLessonComplete(lesson.id, true);
    }
  };

  const sidebarContent = (
    <div className="space-y-3 lg:max-h-[calc(100vh-110px)] lg:overflow-y-auto lg:pe-2">
      <div className="flex items-center justify-between text-xs text-[#5ea4b8]">
        <span className={lang === 'en' ? 'font-code' : 'font-semibold'}>{UI.learn.chaptersHeading[lang]}</span>
        <span className="font-code tabular-nums">
          {completedLessons.length}/{TOTAL_LESSONS}
        </span>
      </div>
      {CHAPTER_META.map((ch) => {
        const isOpen = !!expandedChapters[ch.id];
        const chDone = ch.lessons.filter((l) => completedLessons.includes(l.id)).length;
        return (
          <div key={ch.id} className="border-b border-[#161616] pb-2">
            <button
              type="button"
              onClick={() =>
                setExpandedChapters((prev) => ({ ...prev, [ch.id]: !prev[ch.id] }))
              }
              className="flex w-full items-center justify-between gap-2 py-1.5 text-start cursor-pointer hover:text-white"
            >
              <div className="min-w-0 flex flex-wrap items-center gap-1.5">
                <span className="font-code text-[10.5px] text-[#5ea4b8] me-1">
                  {String(ch.number).padStart(2, '0')}
                </span>{' '}
                <span className="text-xs font-semibold text-[#e2e2e2]">
                  {ch.title[lang]}
                </span>
                {ch.isAdvanced && (
                  <span className="rounded-[2px] border border-[#5ea4b8]/35 bg-[#5ea4b8]/10 px-1 py-0.2 text-[9.5px] text-[#76bdd1]">
                    {UI.learn.advancedBadge[lang]}
                  </span>
                )}
              </div>
              <div className="flex items-center gap-1.5 shrink-0 font-code text-[10px] text-[#686868]">
                <span>
                  {chDone}/{ch.lessons.length}
                </span>
                {isOpen ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
              </div>
            </button>

            {isOpen && (
              <div className="mt-1 space-y-0.5 ps-2">
                {ch.lessons.map((l) => {
                  const active = l.id === lesson.id;
                  const done = completedLessons.includes(l.id);
                  return (
                    <button
                      key={l.id}
                      type="button"
                      onClick={() => {
                        onSelectLesson(l.id);
                        setMobileMenuOpen(false);
                      }}
                      className={`flex w-full items-center justify-between gap-2 rounded-[2px] px-2 py-1.5 text-start text-xs cursor-pointer transition-colors ${
                        active
                          ? 'bg-[#141414] text-white border-s-2 border-[#5ea4b8]'
                          : 'text-[#8a8a8a] hover:bg-[#101010] hover:text-white'
                      }`}
                    >
                      <span className="truncate">
                        <span className="font-code text-[10px] text-[#686868] me-2">
                          {String(l.number).padStart(2, '0')}
                        </span>{' '}
                        {l.title[lang]}
                      </span>
                      {done && <Check className="h-3 w-3 text-[#5ea4b8] shrink-0" />}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );

  return (
    <SectionLayout
      rail={
        <div>
          {/* Mobile Accordion Trigger */}
          <div className="lg:hidden mb-3">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="ink-btn w-full justify-between text-start"
            >
              <span className="flex items-center gap-2 min-w-0">
                <Menu className="h-4 w-4 shrink-0 text-[#5ea4b8]" />
                <span className="truncate">
                  {UI.learn.lessonOf[lang]} {lesson.number}/{TOTAL_LESSONS} — {lesson.title[lang]}
                </span>
              </span>
              {mobileMenuOpen ? <ChevronUp className="h-4 w-4 shrink-0" /> : <ChevronDown className="h-4 w-4 shrink-0" />}
            </button>
            {mobileMenuOpen && <div className="mt-3 rounded-[2px] border border-[#222] bg-[#0e0e0e] p-3">{sidebarContent}</div>}
          </div>

          <div className="hidden lg:block">{sidebarContent}</div>
        </div>
      }
    >
      <div className="min-w-0 space-y-10">
        {/* Horizontal Chapter Progress Timeline Strip */}
        <div className="grid grid-cols-10 gap-1 min-w-0" title={lang === 'fa' ? 'پیشرفت ۱۰ فصل' : '10-Chapter Progress'}>
          {CHAPTER_META.map((ch) => {
            const total = ch.lessons.length;
            const done = ch.lessons.filter((l) => completedLessons.includes(l.id)).length;
            const isCurr = ch.id === currentChapterId;
            return (
              <button
                key={ch.id}
                type="button"
                onClick={() => ch.lessons[0] && onSelectLesson(ch.lessons[0].id)}
                className="group min-w-0 space-y-1 text-start cursor-pointer"
              >
                <div className="h-1.5 w-full bg-[#1a1a1a] overflow-hidden rounded-[1px]">
                  <div
                    className={`h-full transition-all ${isCurr ? 'bg-[#76bdd1]' : 'bg-[#5ea4b8]'}`}
                    style={{ width: `${Math.round((done / Math.max(1, total)) * 100)}%` }}
                  />
                </div>
                <div
                  className={`font-code text-[9px] sm:text-[9.5px] truncate ${
                    isCurr ? 'text-[#5ea4b8] font-bold' : 'text-[#555] group-hover:text-[#8a8a8a]'
                  }`}
                >
                  C{ch.number}
                </div>
              </button>
            );
          })}
        </div>

        {/* Lesson Header */}
        <header className="space-y-3 border-b border-[#191919] pb-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`text-xs text-[#5ea4b8] ${lang === 'en' ? 'font-code' : 'tabular-nums'}`}
                dir={lang === 'en' ? 'ltr' : 'rtl'}
              >
                {lang === 'fa'
                  ? `درس ${String(lesson.number).padStart(2, '0')} از ${TOTAL_LESSONS} · حدود ${lesson.minutes} دقیقه`
                  : `LESSON ${String(lesson.number).padStart(2, '0')} / ${TOTAL_LESSONS} · ~${lesson.minutes} MIN`}
              </span>
              {isAdvancedChapter && (
                <span className="rounded-[2px] border border-[#5ea4b8]/40 bg-[#5ea4b8]/10 px-1.5 py-0.5 text-[10.5px] font-medium text-[#76bdd1]">
                  {UI.learn.advancedTrackBadge[lang]}
                </span>
              )}
            </div>
            <button
              type="button"
              onClick={() => onToggleLessonComplete(lesson.id)}
              className={`ink-btn !py-1 ${
                isCompleted ? '!border-[#5ea4b8] !text-[#5ea4b8]' : ''
              }`}
            >
              <CheckCircle2 className="h-3.5 w-3.5" />
              <span>{isCompleted ? UI.learn.markDone[lang] : UI.learn.markTodo[lang]}</span>
            </button>
          </div>

          <h1 className="text-2xl sm:text-3xl font-bold text-white">{lesson.title[lang]}</h1>
          <p className="text-sm text-[#8a8a8a]">
            <BidiText text={lesson.summary[lang]} />
          </p>
        </header>

        {/* Prose Paragraphs */}
        <section className="space-y-4">
          {lesson.paragraphs.map((p, idx) => (
            <p key={idx} className="text-[14.5px] leading-[1.85] text-[#d4d4d4] max-w-[74ch]">
              <AutoTermText text={p[lang]} lang={lang} />
            </p>
          ))}
        </section>

        {/* Syntax Template */}
        {lesson.syntaxTemplate && (
          <section className="space-y-3 border-t border-[#181818] pt-8">
            <h2 className="text-base font-bold text-white">
              {lang === 'fa' ? 'قالب کلی' : 'Syntax Template'}
            </h2>
            <pre
              dir="ltr"
              className="overflow-x-auto rounded-[2px] border border-[#222] bg-[#0e0e0e] p-3.5 font-code text-xs leading-relaxed text-[#e5e5e5]"
            >
              {lesson.syntaxTemplate.code}
            </pre>
            <div className="divide-y divide-[#171717] border-t border-b border-[#1d1d1d]">
              {lesson.syntaxTemplate.notes.map((n, idx) => (
                <div key={idx} className="grid gap-1.5 py-2 md:grid-cols-12 md:items-baseline">
                  <div className="min-w-0 md:col-span-4 font-code text-xs text-[#5ea4b8] overflow-x-auto" dir="ltr">
                    {n.token}
                  </div>
                  <div className="min-w-0 md:col-span-8 text-xs leading-relaxed text-[#cfcfcf]">
                    <BidiText text={n.explain[lang]} />
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Runnable Mini-Examples */}
        <section className="space-y-5 border-t border-[#181818] pt-8">
          <h2 className="text-base font-bold text-white">
            {lang === 'fa' ? 'مثال‌های قابل اجرا' : 'Runnable Mini-Examples'}
          </h2>
          {lesson.examples.map((ex) => (
            <div key={ex.id} className="space-y-2.5">
              <div className="space-y-1">
                <h3 className="text-sm font-semibold text-[#5ea4b8]">{ex.title[lang]}</h3>
                <p className="text-xs text-[#8a8a8a]">
                  <BidiText text={ex.description[lang]} />
                </p>
              </div>
              <CodeBlock
                code={ex.code}
                lang={lang}
                compact
                running={!!exRunning[ex.id]}
                onRun={() => handleRunExample(ex.id, ex.code)}
                onTryInPlayground={() => onOpenInPlayground(ex.code)}
              />
              {ex.expectedOutput !== undefined && !exResults[ex.id] && (
                <div className="rounded-[2px] border border-[#1f1f1f] bg-[#0b0b0b] px-3 py-2 space-y-1">
                  <div className="text-[11px] text-[#7a7a7a]">
                    {lang === 'fa' ? 'خروجی:' : 'Output:'}
                  </div>
                  <pre
                    dir="ltr"
                    className="overflow-x-auto font-code text-xs leading-relaxed text-[#d4d4d4] whitespace-pre-wrap"
                  >
                    {ex.expectedOutput}
                  </pre>
                </div>
              )}
              {exResults[ex.id] && <RunResultSummary result={exResults[ex.id]} lang={lang} />}
            </div>
          ))}
        </section>

        {/* Borderless Reference Table */}
        {lesson.refTable && (
          <section className="space-y-3 border-t border-[#181818] pt-8">
            <h2 className="text-base font-bold text-white">{lesson.refTable.caption[lang]}</h2>
            <div className="overflow-x-auto border-t border-b border-[#202020]">
              <table className="w-full text-start text-xs">
                <thead>
                  <tr className="border-b border-[#202020] text-[#5ea4b8]">
                    {lesson.refTable.headers.map((h, i) => (
                      <th key={i} className="py-2.5 px-3 font-semibold text-start">
                        {h[lang]}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {lesson.refTable.rows.map((row, rIdx) => (
                    <tr key={rIdx} className="border-b border-[#161616] last:border-0">
                      {row.map((cell, cIdx) => {
                        const val = cell[lang];
                        const isPureCode = cIdx === 0 && !/[\u0600-\u06FF]/.test(val);
                        return (
                          <td
                            key={cIdx}
                            dir={isPureCode ? 'ltr' : undefined}
                            className={`py-2 px-3 ${
                              isPureCode
                                ? 'font-code text-white whitespace-nowrap text-start'
                                : cIdx === 0
                                  ? 'font-medium text-white'
                                  : 'text-[#bdbdbd]'
                            }`}
                          >
                            <BidiText text={val} />
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* Common Mistakes & Gotchas */}
        {lesson.gotchas.length > 0 && (
          <section className="space-y-3 border-t border-[#181818] pt-8">
            <h2 className="text-base font-bold text-white">{UI.learn.gotchasTitle[lang]}</h2>
            <div className="space-y-3">
              {lesson.gotchas.map((g, idx) => (
                <div key={idx} className="border-s-2 border-[#dc1f3a]/70 ps-3.5 py-1 space-y-1">
                  <div className="text-xs font-semibold text-white">
                    <BidiText text={g.title[lang]} />
                  </div>
                  <p className="text-xs leading-relaxed text-[#a8a195]">
                    <AutoTermText text={g.detail[lang]} lang={lang} />
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Language Comparisons */}
        {lesson.comparisons && lesson.comparisons.length > 0 && (
          <section className="space-y-3 border-t border-[#181818] pt-8">
            <h2 className="text-base font-bold text-white">{UI.learn.comparisonsTitle[lang]}</h2>
            <div className="flex flex-wrap gap-2" dir="ltr">
              {lesson.comparisons.map((cmp) => (
                <button
                  key={cmp.lang}
                  type="button"
                  onClick={() => setActiveCompLang(cmp.lang)}
                  className={`rounded-[2px] border px-3 py-1 font-code text-xs cursor-pointer ${
                    activeCompLang === cmp.lang
                      ? 'border-[#5ea4b8] bg-[#141414] text-white'
                      : 'border-[#202020] text-[#8a8a8a] hover:text-white'
                  }`}
                >
                  {cmp.lang}
                </button>
              ))}
            </div>
            {lesson.comparisons
              .filter((c) => c.lang === activeCompLang)
              .map((c) => (
                <div key={c.lang} className="space-y-2">
                  <pre
                    dir="ltr"
                    className="overflow-x-auto rounded-[2px] border border-[#222] bg-[#0e0e0e] p-3 font-code text-xs text-[#d1bc8c]"
                  >
                    {c.code}
                  </pre>
                  <p className="text-xs text-[#8a8a8a]">
                    <BidiText text={c.note[lang]} />
                  </p>
                </div>
              ))}
          </section>
        )}

        {/* Walkthrough */}
        {lesson.walkthrough.length > 0 && (
          <section className="space-y-3 border-t border-[#181818] pt-8">
            <h2 className="text-base font-bold text-white">{UI.learn.walkthroughTitle[lang]}</h2>
            <div className="divide-y divide-[#171717] border-t border-b border-[#1d1d1d]">
              {lesson.walkthrough.map((w, idx) => (
                <div key={idx} className="grid gap-2 py-2.5 md:grid-cols-12 md:items-center">
                  <div className="min-w-0 md:col-span-5 font-code text-xs text-[#d1bc8c] overflow-x-auto" dir="ltr">
                    <span className="text-[#555] me-2">L{w.line}</span>
                    {w.code}
                  </div>
                  <div className="min-w-0 md:col-span-7 text-xs text-[#bdbdbd] break-words">
                    <BidiText text={w.explain[lang]} />
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Quick-Check Quiz (SRS-connected) */}
        {lesson.quiz.length > 0 && (
          <section className="space-y-4 border-t border-[#181818] pt-8">
            <h2 className="text-base font-bold text-white">{UI.learn.quizTitle[lang]}</h2>
            {lesson.quiz.map((q) => {
              const picked = quizAnswers[q.id];
              const answered = picked !== undefined;
              const isCorrect = picked === q.correctIndex;
              return (
                <div key={q.id} className="space-y-2.5 rounded-[3px] border border-[#222] bg-[#0e0e0e] p-4">
                  <p className="text-sm font-medium text-white">
                    <BidiText text={q.prompt[lang]} />
                  </p>
                  <div className="grid gap-2 sm:grid-cols-2">
                    {q.options.map((opt, idx) => {
                      const chosen = picked === idx;
                      const showRight = answered && idx === q.correctIndex;
                      const showWrong = answered && chosen && idx !== q.correctIndex;
                      return (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => {
                            setQuizAnswers((prev) => ({ ...prev, [q.id]: idx }));
                            const ok = idx === q.correctIndex;
                            playFeedbackTone(ok ? 'pass' : 'fail');
                            onRecordReviewAnswer(lesson.id, q.id, ok);
                          }}
                          className={`min-w-0 break-words rounded-[2px] border px-3 py-2 text-start text-xs cursor-pointer transition-colors ${
                            showRight
                              ? 'border-[#5ea4b8] bg-[#5ea4b8]/15 text-white'
                              : showWrong
                                ? 'border-[#dc1f3a] bg-[#dc1f3a]/15 text-white'
                                : chosen
                                  ? 'border-[#5ea4b8] text-white'
                                  : 'border-[#242424] bg-[#141414] text-[#d4d4d4] hover:border-[#3c3c3c]'
                          }`}
                        >
                          <BidiText text={opt[lang]} />
                        </button>
                      );
                    })}
                  </div>
                  {answered && (
                    <p className={`text-xs ${isCorrect ? 'text-[#5ea4b8]' : 'text-[#d1bc8c]'}`}>
                      <BidiText text={q.explanation[lang]} />
                    </p>
                  )}
                </div>
              );
            })}
          </section>
        )}

        {/* Break-It Drill */}
        <section className="space-y-3 border-t border-[#181818] pt-8">
          <h2 className="text-base font-bold text-white">{UI.learn.breakItTitle[lang]}</h2>
          <p className="text-xs text-[#bdbdbd]">
            <BidiText text={lesson.breakIt.prompt[lang]} />
          </p>
          <GoCodeEditor
            value={breakCode}
            onChange={setBreakCode}
            lang={lang}
            minHeight={170}
            onRunShortcut={handleRunBreak}
          />
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={handleRunBreak}
              disabled={breakRunning}
              className="ink-btn !border-[#5ea4b8]/50 !text-[#5ea4b8] disabled:opacity-60"
            >
              <Play className="h-3.5 w-3.5" />
              <span>
                {breakRunning
                  ? lang === 'fa'
                    ? 'در حال اجرا...'
                    : 'Running...'
                  : UI.learn.runExample[lang]}
              </span>
            </button>
            <button type="button" onClick={() => setBreakHintOpen((v) => !v)} className="ink-btn">
              <HelpCircle className="h-3.5 w-3.5" />
              <span>{UI.learn.showHint[lang]}</span>
            </button>
            <button type="button" onClick={() => setBreakFixOpen((v) => !v)} className="ink-btn">
              <span>{UI.learn.showSolution[lang]}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setBreakCode(lesson.breakIt.brokenCode);
                setBreakResult(null);
              }}
              className="ink-btn"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>{UI.learn.resetCode[lang]}</span>
            </button>
          </div>
          {breakHintOpen && (
            <p className="text-xs text-[#d1bc8c]">
              <BidiText text={lesson.breakIt.hint[lang]} />
            </p>
          )}
          <RunResultSummary result={breakResult} lang={lang} />
          {breakFixOpen && <CodeBlock code={lesson.breakIt.fixedCode} lang={lang} compact />}
        </section>

        {/* Hands-on Task verified by go test */}
        <section className="space-y-4 border-t border-[#181818] pt-8">
          <h2 className="text-base font-bold text-white">{UI.learn.taskTitle[lang]}</h2>
          <p className="text-sm leading-relaxed text-[#d4d4d4]">
            <BidiText text={lesson.task.prompt[lang]} />
          </p>

          <GoCodeEditor
            value={taskCode}
            onChange={setTaskCode}
            lang={lang}
            activeLine={activeTraceLine}
            minHeight={230}
            onRunShortcut={handleRunTaskTests}
          />

          <div className="flex flex-wrap items-center gap-2.5">
            <Stamp variant={5} onClick={handleRunTaskTests} disabled={taskRunning}>
              <Play className="h-3.5 w-3.5" />
              <span>
                {taskRunning
                  ? lang === 'fa'
                    ? 'در حال بررسی...'
                    : 'Checking...'
                  : UI.learn.runTests[lang]}
              </span>
            </Stamp>
            <button
              type="button"
              onClick={handleRunTaskOnly}
              disabled={taskRunning}
              className="ink-btn disabled:opacity-60"
            >
              <span>{UI.learn.runExample[lang]}</span>
            </button>
            <button type="button" onClick={() => setTaskHintOpen((v) => !v)} className="ink-btn">
              <span>{UI.learn.showHint[lang]}</span>
            </button>
            <button type="button" onClick={() => setTaskSolutionOpen((v) => !v)} className="ink-btn">
              <span>{UI.learn.showSolution[lang]}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setTaskCode(lesson.task.starterCode);
                setTaskResult(null);
              }}
              className="ink-btn"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>{UI.learn.resetCode[lang]}</span>
            </button>
            <button
              type="button"
              onClick={() => onOpenInPlayground(taskCode, lesson.task.testCode || undefined)}
              className="ink-btn"
            >
              <Terminal className="h-3.5 w-3.5 text-[#5ea4b8]" />
              <span>{UI.learn.tryInEditor[lang]}</span>
            </button>
          </div>

          {taskHintOpen && (
            <p className="text-xs text-[#d1bc8c]">
              <BidiText text={lesson.task.hint[lang]} />
            </p>
          )}
          <RunResultSummary result={taskResult} lang={lang} />
          {taskSolutionOpen && <CodeBlock code={lesson.task.solutionCode} lang={lang} compact />}
        </section>

        {/* Inline Step-Through Tracer */}
        <section className="space-y-3 border-t border-[#181818] pt-8">
          <h2 className="text-base font-bold text-white">{UI.learn.tracerTitle[lang]}</h2>
          <div className="rounded-[3px] border border-[#222] bg-[#0e0e0e] p-3">
            <StepTracer
              trace={tracerResult?.trace ?? []}
              lang={lang}
              onActiveLineChange={setActiveTraceLine}
            />
          </div>
        </section>

        {/* Prev / Next Lesson Footer Nav */}
        <nav className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-[#1b1b1b] pt-6">
          {prevLesson ? (
            <button
              type="button"
              onClick={() => onSelectLesson(prevLesson.id)}
              className="ink-btn min-w-0 max-w-full justify-start text-start"
            >
              {lang === 'fa' ? <ArrowRight className="h-3.5 w-3.5 shrink-0" /> : <ArrowLeft className="h-3.5 w-3.5 shrink-0" />}
              <span className="truncate">
                {UI.learn.prevLesson[lang]}: {prevLesson.title[lang]}
              </span>
            </button>
          ) : (
            <span className="hidden sm:inline" />
          )}

          {nextLesson && (
            <Stamp variant={2} className="min-w-0 max-w-full justify-between sm:justify-center" onClick={() => onSelectLesson(nextLesson.id)}>
              <span className="truncate">
                {UI.learn.nextLesson[lang]}: {nextLesson.title[lang]}
              </span>
              {lang === 'fa' ? <ArrowLeft className="h-3.5 w-3.5 shrink-0" /> : <ArrowRight className="h-3.5 w-3.5 shrink-0" />}
            </Stamp>
          )}
        </nav>
      </div>
    </SectionLayout>
  );
}

/* ==================== 4. DEBUG LAB (10 CHALLENGES) ==================== */
function DebugLabSection({
  lang,
  selectedId,
  onSelectId,
  completedChallenges,
  onCompleteChallenge,
  onOpenInPlayground,
}: {
  lang: Lang;
  selectedId: string;
  onSelectId: (id: string) => void;
  completedChallenges: string[];
  onCompleteChallenge: (id: string) => void;
  onOpenInPlayground: (code: string, testCode?: string) => void;
}) {
  const challenge = DEBUG_CHALLENGES.find((c) => c.id === selectedId) ?? DEBUG_CHALLENGES[0];
  const [code, setCode] = useState(challenge.brokenCode);
  const [result, setResult] = useState<GoRunResult | null>(null);
  const [running, setRunning] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [showSol, setShowSol] = useState(false);
  const reqRef = useRef(0);

  useEffect(() => {
    reqRef.current++;
    setCode(challenge.brokenCode);
    setResult(null);
    setRunning(false);
    setShowHint(false);
    setShowSol(false);
  }, [challenge]);

  const handleTest = async () => {
    const reqId = ++reqRef.current;
    setRunning(true);
    const res = await runGoWithApi(code, { mode: 'test', testCode: challenge.testCode });
    if (reqRef.current !== reqId) return;
    setRunning(false);
    setResult(res);
    const passed = res.ok && res.testResults.length > 0 && res.testResults.every((t) => t.passed);
    playFeedbackTone(passed ? 'pass' : 'fail');
    if (passed) onCompleteChallenge(challenge.id);
  };

  return (
    <SectionLayout
      rail={
        <div className="space-y-1.5">
          <div className="font-code text-xs text-[#5ea4b8] mb-2">
            DEBUG LAB ({completedChallenges.length}/{DEBUG_CHALLENGES.length})
          </div>
          {DEBUG_CHALLENGES.map((c) => {
            const done = completedChallenges.includes(c.id);
            const active = c.id === challenge.id;
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => onSelectId(c.id)}
                className={`flex w-full items-center justify-between gap-2 rounded-[2px] px-2.5 py-1.5 text-start text-xs cursor-pointer ${
                  active
                    ? 'bg-[#141414] text-white border-s-2 border-[#5ea4b8]'
                    : 'text-[#8a8a8a] hover:bg-[#111] hover:text-white'
                }`}
              >
                <span className="truncate">
                  <span className="font-code text-[10px] text-[#686868] me-2">
                    #{c.number}
                  </span>{' '}
                  {c.title[lang]}
                </span>
                {done && <Check className="h-3.5 w-3.5 text-[#5ea4b8] shrink-0" />}
              </button>
            );
          })}
        </div>
      }
    >
      <div className="space-y-5">
        <div className="border-b border-[#181818] pb-4 space-y-1">
          <div className={`text-xs text-[#dc1f3a] ${lang === 'en' ? 'font-code' : 'font-semibold'}`}>
            {lang === 'fa' ? `باگ #${challenge.number}` : `BUG #${challenge.number}`} · {challenge.category[lang]}
          </div>
          <h2 className="text-xl font-bold text-white">{challenge.title[lang]}</h2>
          <p className="text-xs leading-relaxed text-[#bdbdbd]">
            <BidiText text={challenge.symptom[lang]} />
          </p>
        </div>

        <GoCodeEditor
          value={code}
          onChange={setCode}
          lang={lang}
          minHeight={250}
          onRunShortcut={handleTest}
        />

        <div className="flex flex-wrap gap-2.5">
          <Stamp variant={3} onClick={handleTest} disabled={running}>
            <Play className="h-3.5 w-3.5" />
            <span>{running ? (lang === 'fa' ? 'در حال بررسی...' : 'Running...') : UI.learn.runTests[lang]}</span>
          </Stamp>
          <button
            type="button"
            onClick={() => setResult(runGo(code, { mode: 'check' }))}
            className="ink-btn"
          >
            <span>{UI.learn.checkCode[lang]}</span>
          </button>
          <button type="button" onClick={() => setShowHint((v) => !v)} className="ink-btn">
            <span>{UI.learn.showHint[lang]}</span>
          </button>
          <button type="button" onClick={() => setShowSol((v) => !v)} className="ink-btn">
            <span>{UI.learn.showSolution[lang]}</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setCode(challenge.brokenCode);
              setResult(null);
            }}
            className="ink-btn"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>{UI.learn.resetCode[lang]}</span>
          </button>
          <button
            type="button"
            onClick={() => onOpenInPlayground(code, challenge.testCode)}
            className="ink-btn"
          >
            <Terminal className="h-3.5 w-3.5 text-[#5ea4b8]" />
            <span>{UI.learn.tryInEditor[lang]}</span>
          </button>
        </div>

        {showHint && (
          <p className="text-xs text-[#d1bc8c]">
            <BidiText text={challenge.hint[lang]} />
          </p>
        )}

        <RunResultSummary result={result} lang={lang} />

        {showSol && (
          <div className="space-y-3 pt-2">
            <p className="text-xs text-[#5ea4b8]">
              <BidiText text={challenge.explanation[lang]} />
            </p>
            <CodeBlock code={challenge.solutionCode} lang={lang} compact />
          </div>
        )}
      </div>
    </SectionLayout>
  );
}

/* ==================== 5. MINI-PROJECTS (6 CAPSTONES) ==================== */
function ProjectsSection({
  lang,
  selectedId,
  onSelectId,
  completedProjects,
  onCompleteProject,
  onOpenInPlayground,
}: {
  lang: Lang;
  selectedId: string;
  onSelectId: (id: string) => void;
  completedProjects: string[];
  onCompleteProject: (id: string) => void;
  onOpenInPlayground: (code: string, testCode?: string) => void;
}) {
  const proj = MINI_PROJECTS.find((p) => p.id === selectedId) ?? MINI_PROJECTS[0];
  const [code, setCode] = useState(proj.starterCode);
  const [result, setResult] = useState<GoRunResult | null>(null);
  const [running, setRunning] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [showSol, setShowSol] = useState(false);
  const reqRef = useRef(0);

  useEffect(() => {
    reqRef.current++;
    setCode(proj.starterCode);
    setResult(null);
    setRunning(false);
    setShowHint(false);
    setShowSol(false);
  }, [proj]);

  const handleTest = async () => {
    const reqId = ++reqRef.current;
    setRunning(true);
    const res = await runGoWithApi(code, { mode: 'test', testCode: proj.testCode });
    if (reqRef.current !== reqId) return;
    setRunning(false);
    setResult(res);
    const passed = res.ok && res.testResults.length > 0 && res.testResults.every((t) => t.passed);
    playFeedbackTone(passed ? 'pass' : 'fail');
    if (passed) onCompleteProject(proj.id);
  };

  const handleRunOnly = async () => {
    const reqId = ++reqRef.current;
    setRunning(true);
    const res = await runGoWithApi(code, { mode: 'run' });
    if (reqRef.current !== reqId) return;
    setRunning(false);
    setResult(res);
    playFeedbackTone(res.ok ? 'pass' : 'fail');
  };

  return (
    <SectionLayout
      rail={
        <div className="space-y-1.5">
          <div className="font-code text-xs text-[#5ea4b8] mb-2">
            MINI-PROJECTS ({completedProjects.length}/{MINI_PROJECTS.length})
          </div>
          {MINI_PROJECTS.map((p) => {
            const done = completedProjects.includes(p.id);
            const active = p.id === proj.id;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => onSelectId(p.id)}
                className={`flex w-full items-center justify-between gap-2 rounded-[2px] px-2.5 py-2 text-start text-xs cursor-pointer ${
                  active
                    ? 'bg-[#141414] text-white border-s-2 border-[#5ea4b8]'
                    : 'text-[#8a8a8a] hover:bg-[#111] hover:text-white'
                }`}
              >
                <span className="truncate">
                  <span className="font-code text-[10px] text-[#686868] me-2">
                    0{p.number}
                  </span>{' '}
                  {p.title[lang]}
                </span>
                {done && <Check className="h-3.5 w-3.5 text-[#5ea4b8] shrink-0" />}
              </button>
            );
          })}
        </div>
      }
    >
      <div className="space-y-5">
        <div className="border-b border-[#181818] pb-4 space-y-2">
          <div className="font-code text-xs text-[#5ea4b8]">PROJECT 0{proj.number}</div>
          <h2 className="text-xl font-bold text-white">{proj.title[lang]}</h2>
          <p className="text-sm text-[#bdbdbd]">
            <BidiText text={proj.brief[lang]} />
          </p>
          <ul className="space-y-1 pt-1 text-xs text-[#8a8a8a]">
            {proj.requirements.map((r, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="text-[#5ea4b8]">—</span>
                <BidiText text={r[lang]} />
              </li>
            ))}
          </ul>
        </div>

        <GoCodeEditor
          value={code}
          onChange={setCode}
          lang={lang}
          minHeight={290}
          onRunShortcut={handleTest}
        />

        <div className="flex flex-wrap gap-2.5">
          <Stamp variant={4} onClick={handleTest} disabled={running}>
            <Play className="h-3.5 w-3.5" />
            <span>{running ? (lang === 'fa' ? 'در حال بررسی...' : 'Running...') : UI.learn.runTests[lang]}</span>
          </Stamp>
          <button
            type="button"
            onClick={handleRunOnly}
            disabled={running}
            className="ink-btn disabled:opacity-60"
          >
            <span>{UI.learn.runExample[lang]}</span>
          </button>
          <button type="button" onClick={() => setShowHint((v) => !v)} className="ink-btn">
            <span>{UI.learn.showHint[lang]}</span>
          </button>
          <button type="button" onClick={() => setShowSol((v) => !v)} className="ink-btn">
            <span>{UI.learn.showSolution[lang]}</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setCode(proj.starterCode);
              setResult(null);
            }}
            className="ink-btn"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>{UI.learn.resetCode[lang]}</span>
          </button>
          <button
            type="button"
            onClick={() => onOpenInPlayground(code, proj.testCode)}
            className="ink-btn"
          >
            <Terminal className="h-3.5 w-3.5 text-[#5ea4b8]" />
            <span>{UI.learn.tryInEditor[lang]}</span>
          </button>
        </div>

        {showHint && (
          <p className="text-xs text-[#d1bc8c]">
            <BidiText text={proj.hint[lang]} />
          </p>
        )}

        <RunResultSummary result={result} lang={lang} />

        {showSol && <CodeBlock code={proj.solutionCode} lang={lang} compact />}
      </div>
    </SectionLayout>
  );
}

/* ==================== 6. LEITNER SPACED REPETITION REVIEW ==================== */
function ReviewSection({
  lang,
  reviewState,
  onRecordReviewAnswer,
  onOpenLesson,
}: {
  lang: Lang;
  reviewState: Record<string, ReviewItemState>;
  onRecordReviewAnswer: (lessonId: string, questionId: string, correct: boolean) => void;
  onOpenLesson: (id: string) => void;
}) {
  const [pickedOption, setPickedOption] = useState<number | null>(null);
  const [allLessons, setAllLessons] = useState<Lesson[] | null>(null);
  const now = Date.now();

  useEffect(() => {
    let cancelled = false;
    loadAllChapters().then((chapters) => {
      if (!cancelled) {
        setAllLessons(chapters.flatMap((ch) => ch.lessons));
      }
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const allCards = useMemo(() => {
    if (!allLessons) return [];
    return allLessons.flatMap((l) =>
      l.quiz.map((q) => {
        const key = `${l.id}::${q.id}`;
        const st = reviewState[key];
        return {
          key,
          lesson: l,
          question: q,
          state: st,
          due: !st || st.nextDue <= now,
        };
      }),
    );
  }, [allLessons, reviewState, now]);

  const dueCards = allCards.filter((c) => c.due);
  const activeCard = dueCards[0] ?? allCards[0];

  const boxCounts = {
    1: Object.values(reviewState).filter((s) => s.box === 1).length,
    2: Object.values(reviewState).filter((s) => s.box === 2).length,
    3: Object.values(reviewState).filter((s) => s.box === 3).length,
    4: Object.values(reviewState).filter((s) => s.box === 4).length,
  };

  return (
    <SectionLayout className="space-y-8">
      <div className="space-y-2 border-b border-[#181818] pb-5">
        <div className="font-code text-xs text-[#5ea4b8]">SPACED REPETITION · LEITNER BOXES</div>
        <h1 className="text-2xl font-bold text-white">
          {lang === 'fa' ? 'مرور هوشمند با جعبه‌های لایتنر' : 'Offline Spaced-Repetition Review'}
        </h1>
        <p className="text-xs text-[#8a8a8a]">
          {lang === 'fa'
            ? 'فاصله مرورها: جعبه ۱ (۱۰ دقیقه) · جعبه ۲ (۱ روز) · جعبه ۳ (۳ روز) · جعبه ۴ (۷ روز)'
            : 'Box intervals: Box 1 (10m) · Box 2 (1d) · Box 3 (3d) · Box 4 (7d)'}
        </p>
      </div>

      {/* Box summary */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 font-code">
        {([1, 2, 3, 4] as const).map((b) => (
          <div key={b} className="rounded-[2px] border border-[#202020] bg-[#111] p-3">
            <div className="text-[11px] text-[#686868]">
              BOX {b} ({Math.round(BOX_INTERVALS_MS[b] / 60000) >= 1440 ? `${Math.round(BOX_INTERVALS_MS[b] / 86400000)}d` : `${Math.round(BOX_INTERVALS_MS[b] / 60000)}m`})
            </div>
            <div className="mt-1 text-xl font-bold text-white tabular-nums">{boxCounts[b]}</div>
          </div>
        ))}
      </div>

      {/* Active Review Card */}
      {activeCard && (
        <div className="rounded-[3px] border border-[#262626] bg-[#0e0e0e] p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => onOpenLesson(activeCard.lesson.id)}
              className={`text-xs text-[#5ea4b8] hover:underline cursor-pointer ${
                lang === 'en' ? 'font-code' : 'font-medium'
              }`}
            >
              {lang === 'fa' ? 'درس' : 'Lesson'} {activeCard.lesson.number}: {activeCard.lesson.title[lang]}
            </button>
            <span className={`text-xs text-[#686868] tabular-nums ${lang === 'en' ? 'font-code' : ''}`}>
              {dueCards.length} {lang === 'fa' ? 'کارت آماده مرور' : 'cards due'}
            </span>
          </div>

          <p className="text-base font-medium text-white">
            <BidiText text={activeCard.question.prompt[lang]} />
          </p>

          <div className="grid gap-2.5 sm:grid-cols-2">
            {activeCard.question.options.map((opt, idx) => {
              const answered = pickedOption !== null;
              const isRight = answered && idx === activeCard.question.correctIndex;
              const isWrong = answered && pickedOption === idx && idx !== activeCard.question.correctIndex;
              return (
                <button
                  key={idx}
                  type="button"
                  disabled={answered}
                  onClick={() => {
                    setPickedOption(idx);
                    const ok = idx === activeCard.question.correctIndex;
                    playFeedbackTone(ok ? 'pass' : 'fail');
                  }}
                  className={`min-w-0 break-words rounded-[2px] border px-3.5 py-2.5 text-start text-xs cursor-pointer ${
                    isRight
                      ? 'border-[#5ea4b8] bg-[#5ea4b8]/15 text-white'
                      : isWrong
                        ? 'border-[#dc1f3a] bg-[#dc1f3a]/15 text-white'
                        : 'border-[#242424] bg-[#141414] text-[#d4d4d4] hover:border-[#404040]'
                  }`}
                >
                  <BidiText text={opt[lang]} />
                </button>
              );
            })}
          </div>

          {pickedOption !== null && (
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#1c1c1c] pt-3">
              <p className="text-xs text-[#d1bc8c]">
                <BidiText text={activeCard.question.explanation[lang]} />
              </p>
              <Stamp
                variant={1}
                onClick={() => {
                  const ok = pickedOption === activeCard.question.correctIndex;
                  onRecordReviewAnswer(activeCard.lesson.id, activeCard.question.id, ok);
                  setPickedOption(null);
                }}
              >
                <span>{lang === 'fa' ? 'ثبت و کارت بعدی' : 'Advance & Next Card'}</span>
              </Stamp>
            </div>
          )}
        </div>
      )}
    </SectionLayout>
  );
}

/* ==================== 7. MASTERY TRACKER ==================== */
function MasterySection({
  lang,
  guidedSteps,
  completedLessons,
  completedChallenges,
  completedProjects,
  reviewState,
  onOpenLesson,
}: {
  lang: Lang;
  guidedSteps: string[];
  completedLessons: string[];
  completedChallenges: string[];
  completedProjects: string[];
  reviewState: Record<string, ReviewItemState>;
  onOpenLesson: (id: string) => void;
}) {
  const masteredCards = Object.values(reviewState).filter((s) => s.box >= 3).length;

  const stats = [
    { label: lang === 'fa' ? 'شروع سریع' : 'Quick Start', val: `${guidedSteps.length}/9` },
    { label: lang === 'fa' ? 'درس‌های دوره' : 'Curriculum Lessons', val: `${completedLessons.length}/${TOTAL_LESSONS}` },
    { label: lang === 'fa' ? 'چالش‌های دیباگ' : 'Debug Lab', val: `${completedChallenges.length}/10` },
    { label: lang === 'fa' ? 'پروژه‌های عملی' : 'Mini-Projects', val: `${completedProjects.length}/6` },
    { label: lang === 'fa' ? 'کارت‌های مسلط (جعبه ۳+)' : 'Mastered Review Cards', val: String(masteredCards) },
  ];

  return (
    <SectionLayout className="space-y-8">
      <div className="space-y-2 border-b border-[#181818] pb-5">
        <div className="font-code text-xs text-[#5ea4b8]">OFFLINE MASTERY MATRIX</div>
        <h1 className="text-2xl font-bold text-white">
          {lang === 'fa' ? 'کارنامه تسلط بر زبان Go' : 'Your Go Mastery Progress'}
        </h1>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {stats.map((s) => (
          <div key={s.label} className="rounded-[2px] border border-[#202020] bg-[#111] p-4">
            <div className="text-xs text-[#8a8a8a]">{s.label}</div>
            <div className="mt-1 font-code text-2xl font-bold text-[#5ea4b8] tabular-nums">{s.val}</div>
          </div>
        ))}
      </div>

      <div className="space-y-4">
        <h2 className="text-base font-bold text-white">
          {lang === 'fa' ? 'جزئیات پیشرفت به تفکیک فصل' : 'Chapter Breakdown'}
        </h2>
        <div className="grid gap-4 md:grid-cols-2">
          {CHAPTER_META.map((ch) => {
            const done = ch.lessons.filter((l) => completedLessons.includes(l.id)).length;
            const pct = Math.round((done / ch.lessons.length) * 100);
            return (
              <div key={ch.id} className="space-y-2 border-b border-[#181818] pb-4">
                <div className="flex items-center justify-between text-xs">
                  <button
                    type="button"
                    onClick={() => ch.lessons[0] && onOpenLesson(ch.lessons[0].id)}
                    className="font-semibold text-white hover:text-[#5ea4b8] cursor-pointer text-start"
                  >
                    {ch.number}. {ch.title[lang]}
                  </button>
                  <span className="font-code text-[#5ea4b8] tabular-nums">
                    {done}/{ch.lessons.length} ({pct}%)
                  </span>
                </div>
                <div className="h-1.5 w-full bg-[#1a1a1a] rounded-[1px] overflow-hidden">
                  <div className="h-full bg-[#5ea4b8]" style={{ width: `${pct}%` }} />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </SectionLayout>
  );
}
