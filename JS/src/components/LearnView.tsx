import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronDown,
  ChevronRight,
  Eye,
  HelpCircle,
  Menu,
  Play,
  RotateCcw,
} from 'lucide-react';
import type {
  BilingualText,
  ExecutionResult,
  Lang,
  LearnTab,
  Lesson,
  ReviewStateMap,
} from '../types';
import { CHAPTERS, LESSONS, PRIMER_CARDS, QUICK_STEPS } from '../data/curriculum';
import { DEBUG_CHALLENGES } from '../data/debugLab';
import { PROJECTS } from '../data/projects';
import { t } from '../data/translations';
import { HalftoneVisual, InkTabs, Stamp } from './InkMarks';
import { LearningPathTimeline } from './LearningPathTimeline';
import { CourseProgressBar } from './CourseProgressBar';
import { CodeEditor } from './CodeEditor';
import { OutputPanel } from './OutputPanel';
import { AutoTermText, BidiText } from '../utils/bidi';
import { CodeBlock } from '../utils/highlight';
import { runJavaScript } from '../runner/jsRunner';
import { playFailThud, playPassChime, playStampSound } from '../utils/audio';
import { BOX_INTERVAL_MS } from '../utils/storage';
import { getShuffledQuizOptions } from '../utils/quizShuffle';
import { localizeTaskCode } from '../utils/codeComments';

interface LearnViewProps {
  lang: Lang;
  activeTab: LearnTab;
  onTabChange: (tab: LearnTab) => void;
  selectedLessonId: string;
  onSelectLesson: (id: string) => void;
  selectedChallengeId?: string;
  onSelectChallenge?: (id: string) => void;
  selectedProjectId?: string;
  onSelectProject?: (id: string) => void;
  onResetLessons?: () => void;
  onOpenPlayground?: () => void;
  completedLessons: string[];
  completedSteps: string[];
  completedChallenges: string[];
  completedProjects: string[];
  reviewState: ReviewStateMap;
  onMarkLesson: (id: string) => void;
  onToggleLesson: (id: string) => void;
  onMarkStep: (id: string) => void;
  onMarkChallenge: (id: string) => void;
  onMarkProject: (id: string) => void;
  onRecordReview: (lessonId: string, questionId: string, correct: boolean) => void;
}

export function LearnView({
  lang,
  activeTab,
  onTabChange,
  selectedLessonId,
  onSelectLesson,
  selectedChallengeId,
  onSelectChallenge,
  selectedProjectId,
  onSelectProject,
  onResetLessons,
  onOpenPlayground,
  completedLessons,
  completedSteps,
  completedChallenges,
  completedProjects,
  reviewState,
  onMarkLesson,
  onToggleLesson,
  onMarkStep,
  onMarkChallenge,
  onMarkProject,
  onRecordReview,
}: LearnViewProps) {
  const copy = t(lang).learn;
  const isFa = lang === 'fa';
  const readyLessons = useMemo(() => LESSONS.filter((l) => !l.comingSoon), []);
  const readyIds = useMemo(() => new Set(readyLessons.map((l) => l.id)), [readyLessons]);
  const completedReadyCount = useMemo(
    () => completedLessons.filter((id) => readyIds.has(id)).length,
    [completedLessons, readyIds]
  );

  const tabs = [
    { id: 'start-here' as LearnTab, label: copy.tabs.startHere },
    {
      id: 'quick-start' as LearnTab,
      label: copy.tabs.quickStart,
      count: `${completedSteps.length}/${QUICK_STEPS.length}`,
    },
    {
      id: 'curriculum' as LearnTab,
      label: copy.tabs.curriculum,
      count: `${completedReadyCount}/${readyLessons.length}`,
    },
    {
      id: 'debug-lab' as LearnTab,
      label: copy.tabs.debugLab,
      count: `${completedChallenges.length}/${DEBUG_CHALLENGES.length}`,
    },
    {
      id: 'projects' as LearnTab,
      label: copy.tabs.projects,
      count: `${completedProjects.length}/${PROJECTS.length}`,
    },
    { id: 'review' as LearnTab, label: copy.tabs.review },
    { id: 'mastery' as LearnTab, label: copy.tabs.mastery },
  ];

  return (
    <div className="ink-container py-8 sm:py-10 space-y-8 ink-fade-in">
      <InkTabs tabs={tabs} activeId={activeTab} onChange={onTabChange} isFa={isFa} />

      {activeTab === 'start-here' && (
        <StartHereTab
          lang={lang}
          selectedLessonId={selectedLessonId}
          onGoQuick={() => onTabChange('quick-start')}
          onGoCurriculum={() => onTabChange('curriculum')}
        />
      )}

      {activeTab === 'quick-start' && (
        <QuickStartTab
          lang={lang}
          completedSteps={completedSteps}
          onMarkStep={onMarkStep}
        />
      )}

      {activeTab === 'curriculum' && (
        <CurriculumTab
          lang={lang}
          selectedLessonId={selectedLessonId}
          onSelectLesson={onSelectLesson}
          onResetLessons={onResetLessons}
          onOpenPlayground={onOpenPlayground}
          completedLessons={completedLessons}
          onMarkLesson={onMarkLesson}
          onToggleLesson={onToggleLesson}
          onRecordReview={onRecordReview}
        />
      )}

      {activeTab === 'debug-lab' && (
        <DebugLabTab
          lang={lang}
          selectedId={selectedChallengeId}
          onSelectId={onSelectChallenge}
          completedChallenges={completedChallenges}
          onMarkChallenge={onMarkChallenge}
        />
      )}

      {activeTab === 'projects' && (
        <ProjectsTab
          lang={lang}
          selectedId={selectedProjectId}
          onSelectId={onSelectProject}
          completedProjects={completedProjects}
          onMarkProject={onMarkProject}
        />
      )}

      {activeTab === 'review' && (
        <ReviewTab
          lang={lang}
          reviewState={reviewState}
          onRecordReview={onRecordReview}
          onOpenLesson={(lessonId) => {
            onSelectLesson(lessonId);
            onTabChange('curriculum');
          }}
        />
      )}

      {activeTab === 'mastery' && (
        <MasteryTab
          lang={lang}
          activeLessonId={selectedLessonId}
          completedLessons={completedLessons}
          completedSteps={completedSteps}
          completedChallenges={completedChallenges}
          completedProjects={completedProjects}
          reviewState={reviewState}
          onResetLessons={onResetLessons}
          onOpenLesson={(id) => {
            onSelectLesson(id);
            onTabChange('curriculum');
          }}
        />
      )}
    </div>
  );
}

/* ============ 1. START HERE (Lesson 00) ============ */
function StartHereTab({
  lang,
  selectedLessonId,
  onGoQuick,
  onGoCurriculum,
}: {
  lang: Lang;
  selectedLessonId: string;
  onGoQuick: () => void;
  onGoCurriculum: () => void;
}) {
  const copy = t(lang).learn;
  const isFa = lang === 'fa';
  const activeLesson = LESSONS.find((l) => l.id === selectedLessonId) ?? LESSONS[0];
  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-7 space-y-2.5">
          <Stamp seed={1} className="text-[11px]">
            {copy.lesson00}
          </Stamp>
          <h2
            className={`text-[26px] sm:text-[32px] text-white leading-tight m-0 ${
              isFa ? 'font-display-fa' : 'font-display-en uppercase'
            }`}
          >
            {copy.primerTitle}
          </h2>
          <p className="text-[14.5px] text-[#a8a195] max-w-[62ch] m-0">
            {copy.primerIntro}
          </p>
        </div>
        <div className="lg:col-span-5">
          <HalftoneVisual variant="dom-tree" />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
        {PRIMER_CARDS.map((card) => (
          <article key={card.id} className="border-t border-[#262626] pt-4 space-y-2.5">
            <div className="flex items-center gap-2.5">
              <span className="font-mono-code text-[12px] text-[#d1bc8c] font-bold tabular-nums">
                {card.index}
              </span>
              <h3 className="text-[15px] font-bold text-white m-0">
                <BidiText text={card.title[lang]} />
              </h3>
            </div>
            <p className="text-[13px] text-[#e8dec5] leading-relaxed m-0">
              <AutoTermText text={card.summary[lang]} lang={lang} />
            </p>
            <p className="text-[12px] text-[#8a8a8a] leading-relaxed m-0">
              <BidiText text={card.analogy[lang]} />
            </p>
            {card.codeExample && (
              <CodeBlock
                code={card.codeExample}
                borderless
                className="mt-2 !p-3 !text-[11.5px]"
              />
            )}
          </article>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-[#262626]">
        <button
          type="button"
          onClick={onGoQuick}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#d1bc8c] text-[#0a0a0a] font-bold text-[13px] hover:bg-[#e0ce9f] cursor-pointer"
        >
          <span>{copy.tabs.quickStart}</span>
          {isFa ? <ArrowLeft size={15} /> : <ArrowRight size={15} />}
        </button>
        <button
          type="button"
          onClick={onGoCurriculum}
          className="inline-flex items-center gap-2 px-5 py-2.5 border border-[#303030] text-[#e8dec5] hover:border-[#d1bc8c] hover:text-[#d1bc8c] text-[13px] cursor-pointer"
        >
          <span>{copy.continueLesson}:</span>
          <span className="font-mono-code text-[#d1bc8c] text-[12px]">
            {String(activeLesson.order).padStart(2, '0')}
          </span>
          <span>{activeLesson.shortTitle[lang]}</span>
        </button>
      </div>
    </div>
  );
}

/* ============ 2. QUICK START ============ */
function QuickStartTab({
  lang,
  completedSteps,
  onMarkStep,
}: {
  lang: Lang;
  completedSteps: string[];
  onMarkStep: (id: string) => void;
}) {
  const copy = t(lang).learn;
  const [selectedId, setSelectedId] = useState(QUICK_STEPS[0].id);
  const step = QUICK_STEPS.find((s) => s.id === selectedId) ?? QUICK_STEPS[0];
  const [code, setCode] = useState(() => localizeTaskCode(step.starterCode, lang));
  const [result, setResult] = useState<ExecutionResult | null>(null);
  const [running, setRunning] = useState(false);
  const [showHint, setShowHint] = useState(false);

  useEffect(() => {
    setCode(localizeTaskCode(step.starterCode, lang));
    setResult(null);
    setShowHint(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [step.id, step.starterCode]);

  useEffect(() => {
    const otherLang: Lang = lang === 'fa' ? 'en' : 'fa';
    setCode((prev) =>
      prev === localizeTaskCode(step.starterCode, otherLang)
        ? localizeTaskCode(step.starterCode, lang)
        : prev
    );
  }, [lang, step.starterCode]);

  const handleRun = async () => {
    setRunning(true);
    const res = await runJavaScript(code, { testCode: step.testCode, enableTrace: false });
    setResult(res);
    setRunning(false);
    if (res.testsPassed) {
      playPassChime();
      onMarkStep(step.id);
    } else if (!res.ok || res.testsTotal > 0) {
      playFailThud();
    }
  };

  const stages = [1, 2, 3] as const;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-8 items-start">
      <aside className="space-y-6 lg:border-e border-[#262626] lg:pe-5">
        {stages.map((st) => {
          const items = QUICK_STEPS.filter((s) => s.stage === st);
          return (
            <div key={st} className="space-y-2">
              <p className="text-[11px] font-bold text-[#8a8a8a] m-0">
                {items[0].stageTitle[lang]}
              </p>
              <div className="space-y-1">
                {items.map((item) => {
                  const active = item.id === step.id;
                  const done = completedSteps.includes(item.id);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSelectedId(item.id)}
                      className={`w-full flex items-center justify-between gap-2 px-2.5 py-2 text-start text-[12.5px] cursor-pointer transition-colors ${
                        active
                          ? 'bg-[#1b1b1b] text-[#d1bc8c]'
                          : 'text-[#e8dec5] hover:bg-[#141414]'
                      }`}
                    >
                      <span className="truncate"><BidiText text={item.title[lang]} /></span>
                      {done && <Check size={13} className="text-[#d1bc8c] shrink-0" />}
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </aside>

      <div className="space-y-5 min-w-0">
        <div className="space-y-2">
          <p className="text-[11.5px] text-[#8a8a8a] m-0">{step.stageTitle[lang]}</p>
          <h2 className="text-[22px] font-bold text-white m-0"><BidiText text={step.title[lang]} /></h2>
          <p className="text-[14px] text-[#e8dec5] leading-relaxed m-0">
            <AutoTermText text={step.prompt[lang]} lang={lang} />
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={handleRun}
            disabled={running}
            className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#d1bc8c] text-[#0a0a0a] font-bold text-[12.5px] hover:bg-[#e0ce9f] disabled:opacity-50 cursor-pointer"
          >
            <Play size={13} />
            {copy.runCheck}
          </button>
          <button
            type="button"
            onClick={() => setCode(localizeTaskCode(step.starterCode, lang))}
            className="inline-flex items-center gap-1 px-3 py-2 border border-[#262626] text-[#a8a195] hover:text-white text-[12px] cursor-pointer"
          >
            <RotateCcw size={13} />
            {copy.resetCode}
          </button>
          <button
            type="button"
            onClick={() => setShowHint((h) => !h)}
            className="inline-flex items-center gap-1 px-3 py-2 border border-[#262626] text-[#a8a195] hover:text-[#d1bc8c] text-[12px] cursor-pointer"
          >
            <HelpCircle size={13} />
            {copy.showHint}
          </button>
        </div>

        {showHint && (
          <p className="text-[12.5px] text-[#d1bc8c] bg-[#141414] border border-[#262626] px-3.5 py-2.5 m-0">
            <BidiText text={step.hint[lang]} />
          </p>
        )}

        <CodeEditor value={code} onChange={setCode} onRun={handleRun} minHeight={190} />
        <OutputPanel result={result} lang={lang} />
      </div>
    </div>
  );
}

/* ============ 3. CURRICULUM (12-chapter interactive syllabus) ============ */
function CurriculumTab({
  lang,
  selectedLessonId,
  onSelectLesson,
  onResetLessons,
  onOpenPlayground,
  completedLessons,
  onMarkLesson,
  onToggleLesson,
  onRecordReview,
}: {
  lang: Lang;
  selectedLessonId: string;
  onSelectLesson: (id: string) => void;
  onResetLessons?: () => void;
  onOpenPlayground?: () => void;
  completedLessons: string[];
  onMarkLesson: (id: string) => void;
  onToggleLesson: (id: string) => void;
  onRecordReview: (lessonId: string, questionId: string, correct: boolean) => void;
}) {
  const copy = t(lang).learn;
  const isFa = lang === 'fa';
  const lessonIndex = Math.max(
    0,
    LESSONS.findIndex((l) => l.id === selectedLessonId)
  );
  const lesson: Lesson = LESSONS[lessonIndex] ?? LESSONS[0];
  const chapter = CHAPTERS.find((c) => c.id === lesson.chapterId);

  const readyLessons = useMemo(() => LESSONS.filter((l) => !l.comingSoon), []);
  const readyIds = useMemo(() => new Set(readyLessons.map((l) => l.id)), [readyLessons]);
  const completedReadyCount = useMemo(
    () => completedLessons.filter((id) => readyIds.has(id)).length,
    [completedLessons, readyIds]
  );

  const [openChapters, setOpenChapters] = useState<Record<string, boolean>>(() => ({
    [lesson.chapterId]: true,
  }));
  const [sidebarFilter, setSidebarFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'ready' | 'todo'>('all');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [code, setCode] = useState(() => localizeTaskCode(lesson.starterCode, lang));
  const [result, setResult] = useState<ExecutionResult | null>(null);
  const [running, setRunning] = useState(false);
  const [inBreakMode, setInBreakMode] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [compareLang, setCompareLang] = useState<'none' | 'python'>('none');
  const [rightTab, setRightTab] = useState<'output' | 'errors' | 'dom' | 'trace' | 'symbols'>('output');
  const [activeLine, setActiveLine] = useState<number | undefined>();
  const [quizChoices, setQuizChoices] = useState<Record<string, number>>({});
  const [quizFeedbacks, setQuizFeedbacks] = useState<Record<string, 'correct' | 'wrong'>>({});
  const [miniResults, setMiniResults] = useState<Record<number, ExecutionResult>>({});

  const lessonQuizzes = useMemo(
    () => (lesson.quizzes && lesson.quizzes.length > 0 ? lesson.quizzes : [lesson.quiz]),
    [lesson]
  );

  useEffect(() => {
    setCode(localizeTaskCode(lesson.starterCode, lang));
    setResult(null);
    setInBreakMode(false);
    setShowHint(false);
    setCompareLang('none');
    setRightTab('output');
    setActiveLine(undefined);
    setQuizChoices({});
    setQuizFeedbacks({});
    setMiniResults({});
    setOpenChapters((prev) => ({ ...prev, [lesson.chapterId]: true }));
  }, [lesson.id, lesson.chapterId, lesson.starterCode]);

  useEffect(() => {
    const otherLang: Lang = lang === 'fa' ? 'en' : 'fa';
    setCode((prev) => {
      if (prev === localizeTaskCode(lesson.starterCode, otherLang)) {
        return localizeTaskCode(lesson.starterCode, lang);
      }
      if (prev === localizeTaskCode(lesson.solutionCode, otherLang)) {
        return localizeTaskCode(lesson.solutionCode, lang);
      }
      if (prev === localizeTaskCode(lesson.breakItCode, otherLang)) {
        return localizeTaskCode(lesson.breakItCode, lang);
      }
      return prev;
    });
  }, [lang, lesson.starterCode, lesson.solutionCode, lesson.breakItCode]);

  const handleRun = async (runTests = true) => {
    setRunning(true);
    const liveLogs: ExecutionResult['logs'] = [];
    setResult({
      ok: true,
      durationMs: 0,
      logs: [],
      assertions: [],
      trace: [],
      testsPassed: false,
      testsTotal: 0,
      testsSucceeded: 0,
    });
    const res = await runJavaScript(code, {
      testCode: runTests && !inBreakMode ? lesson.testCode : '',
      enableTrace: lesson.traceable !== false && !lesson.hasDomPreview,
      useDom: Boolean(lesson.hasDomPreview),
      html: lesson.htmlTemplate ?? '',
      css: lesson.cssTemplate ?? '',
      onLog: (entry) => {
        liveLogs.push(entry);
        setResult((prev) => (prev ? { ...prev, logs: [...liveLogs] } : prev));
      },
    });
    setResult(res);
    setRunning(false);
    if (res.testsPassed) {
      playPassChime();
      onMarkLesson(lesson.id);
    } else if (!res.ok) {
      playFailThud();
    }
  };

  const handleRunMini = async (idx: number, snippet: string) => {
    const liveLogs: ExecutionResult['logs'] = [];
    setMiniResults((prev) => ({
      ...prev,
      [idx]: {
        ok: true,
        durationMs: 0,
        logs: [],
        assertions: [],
        trace: [],
        testsPassed: false,
        testsTotal: 0,
        testsSucceeded: 0,
      },
    }));
    const res = await runJavaScript(snippet, {
      enableTrace: false,
      useDom: Boolean(lesson.hasDomPreview),
      html: lesson.htmlTemplate ?? '',
      css: lesson.cssTemplate ?? '',
      onLog: (entry) => {
        liveLogs.push(entry);
        setMiniResults((prev) => ({
          ...prev,
          [idx]: prev[idx] ? { ...prev[idx], logs: [...liveLogs] } : prev[idx],
        }));
      },
    });
    setMiniResults((prev) => ({ ...prev, [idx]: res }));
    if (res.ok) playPassChime();
    else playFailThud();
  };

  const handleLoadMini = (snippet: string) => {
    setInBreakMode(false);
    setCode(snippet);
    setResult(null);
    document.getElementById('lesson-live-editor')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  const handleQuizSubmit = (qId: string, correctIndex: number) => {
    const choice = quizChoices[qId];
    if (choice === undefined) return;
    const ok = choice === correctIndex;
    setQuizFeedbacks((prev) => ({ ...prev, [qId]: ok ? 'correct' : 'wrong' }));
    onRecordReview(lesson.id, qId, ok);
    if (ok) playPassChime();
    else playFailThud();
  };

  const toggleChapter = (chId: string) => {
    setOpenChapters((prev) => ({ ...prev, [chId]: !prev[chId] }));
  };

  const allExpanded = CHAPTERS.every((c) => openChapters[c.id]);
  const handleToggleAllChapters = () => {
    if (allExpanded) {
      setOpenChapters({ [lesson.chapterId]: true });
    } else {
      const next: Record<string, boolean> = {};
      CHAPTERS.forEach((c) => {
        next[c.id] = true;
      });
      setOpenChapters(next);
    }
  };

  const goLesson = (idx: number) => {
    const target = LESSONS[idx];
    if (!target) return;
    onSelectLesson(target.id);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const jumpToNearestReady = () => {
    const forward = LESSONS.slice(lessonIndex + 1).find((l) => !l.comingSoon);
    const backward = [...LESSONS.slice(0, lessonIndex)].reverse().find((l) => !l.comingSoon);
    const target = forward ?? backward ?? readyLessons[0];
    if (target) {
      onSelectLesson(target.id);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const progressPct = readyLessons.length
    ? Math.round((completedReadyCount / readyLessons.length) * 100)
    : 0;
  const filterQ = sidebarFilter.trim().toLowerCase();
  const hasFilter = Boolean(filterQ) || statusFilter !== 'all';

  const renderCell = (cell: string | BilingualText) => {
    if (typeof cell === 'string') {
      return (
        <code dir="ltr" className="font-mono-code text-[12px] text-[#e8dec5]">
          {cell}
        </code>
      );
    }
    return <BidiText text={cell[lang]} />;
  };

  const PrevNextBar = () => (
    <div className="flex items-center justify-between gap-4 py-2.5 border-y border-[#222]">
      <button
        type="button"
        disabled={lessonIndex === 0}
        onClick={() => goLesson(lessonIndex - 1)}
        className="inline-flex items-center gap-1.5 text-[12.5px] text-[#a8a195] hover:text-[#d1bc8c] disabled:opacity-30 cursor-pointer whitespace-nowrap"
      >
        {isFa ? <ArrowRight size={14} /> : <ArrowLeft size={14} />}
        <span>{copy.prevLesson}</span>
      </button>
      <span className="font-mono-code text-[11px] text-[#686868] tabular-nums">
        {String(lessonIndex + 1).padStart(2, '0')} / {LESSONS.length}
      </span>
      <button
        type="button"
        disabled={lessonIndex >= LESSONS.length - 1}
        onClick={() => goLesson(lessonIndex + 1)}
        className="inline-flex items-center gap-1.5 text-[12.5px] text-[#d1bc8c] hover:text-[#e0ce9f] disabled:opacity-30 cursor-pointer whitespace-nowrap"
      >
        <span>{copy.nextLesson}</span>
        {isFa ? <ArrowLeft size={14} /> : <ArrowRight size={14} />}
      </button>
    </div>
  );

  const quickJumpTargets: Array<{ id: string; label: string; show: boolean }> = [
    { id: 'sec-explain', label: isFa ? 'توضیح' : 'Guide', show: !lesson.comingSoon },
    {
      id: 'sec-table',
      label: isFa ? 'جدول' : 'Ref',
      show: Boolean(!lesson.comingSoon && lesson.referenceTable?.rows.length),
    },
    {
      id: 'sec-examples',
      label: isFa ? 'مثال‌ها' : 'Examples',
      show: Boolean(!lesson.comingSoon && lesson.miniExamples?.length),
    },
    {
      id: 'sec-gotchas',
      label: isFa ? 'اشتباهات' : 'Gotchas',
      show: Boolean(!lesson.comingSoon && lesson.gotchas?.length),
    },
    { id: 'lesson-live-editor', label: isFa ? 'تمرین' : 'Practice', show: !lesson.comingSoon },
    { id: 'sec-quiz', label: isFa ? 'آزمون' : 'Quiz', show: !lesson.comingSoon },
  ];

  return (
    <div className="space-y-6">
      {/* Signature 12-chapter segmented printed-ink progress meter */}
      <CourseProgressBar
        lang={lang}
        chapters={CHAPTERS}
        lessons={LESSONS}
        completedLessons={completedLessons}
        activeLessonId={lesson.id}
        onSelectLesson={onSelectLesson}
        onResetProgress={onResetLessons}
      />

      <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-8 items-start">
      {/* Mobile drawer toggle so chapters don't push the lesson below the fold */}
      <div className="lg:hidden border border-[#262626] bg-[#141414]">
        <button
          type="button"
          onClick={() => setMobileMenuOpen((v) => !v)}
          className="w-full flex items-center justify-between gap-3 px-3.5 py-2.5 text-start cursor-pointer"
        >
          <span className="flex items-center gap-2 min-w-0 text-[12.5px]">
            <Menu size={15} className="text-[#d1bc8c] shrink-0" />
            <span className="font-mono-code text-[#d1bc8c] shrink-0">
              {chapter?.number} · {String(lesson.order).padStart(2, '0')}
            </span>
            <span className="truncate text-[#e8dec5] font-medium">
              <BidiText text={lesson.shortTitle[lang]} />
            </span>
          </span>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-mono-code text-[#8a8a8a] shrink-0">
            <span>{copy.lessonMenuBtn}</span>
            <ChevronDown
              size={14}
              className={`transition-transform ${mobileMenuOpen ? 'rotate-180 text-[#d1bc8c]' : ''}`}
            />
          </span>
        </button>
      </div>

      {/* Scrollable chapter accordion sidebar */}
      <aside
        className={`${
          mobileMenuOpen ? 'block' : 'hidden'
        } lg:block space-y-3 lg:border-e border-[#262626] lg:pe-4 max-h-[76vh] lg:sticky lg:top-20 overflow-y-auto`}
      >
        <div className="space-y-2 pb-2.5 border-b border-[#262626]">
          <input
            type="search"
            value={sidebarFilter}
            onChange={(e) => setSidebarFilter(e.target.value)}
            placeholder={
              isFa
                ? `جستجو توی ${LESSONS.length.toLocaleString('fa-IR')} سرفصل...`
                : `Search ${LESSONS.length} topics...`
            }
            className="w-full mt-1 bg-[#141414] border border-[#262626] px-2.5 py-1.5 text-[12px] text-white outline-none focus:border-[#d1bc8c]"
          />

          <div className="flex items-center justify-between gap-2 pt-0.5">
            <div className="flex items-center gap-1">
              {(
                [
                  { id: 'all', label: copy.filterAll },
                  { id: 'ready', label: copy.filterReady },
                  { id: 'todo', label: copy.filterTodo },
                ] as const
              ).map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setStatusFilter(f.id)}
                  className={`px-2 py-1 text-[11px] cursor-pointer transition-colors ${
                    statusFilter === f.id
                      ? 'bg-[#1b1b1b] text-[#d1bc8c] font-bold border-b border-[#d1bc8c]'
                      : 'text-[#8a8a8a] hover:text-white'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={handleToggleAllChapters}
              className="text-[10.5px] font-mono-code text-[#8a8a8a] hover:text-[#d1bc8c] cursor-pointer whitespace-nowrap"
            >
              {allExpanded ? copy.collapseAll : copy.expandAll}
            </button>
          </div>
        </div>

        <div className="space-y-1">
          {CHAPTERS.map((ch) => {
            const chLessons = LESSONS.filter((l) => l.chapterId === ch.id);
            const matching = chLessons.filter((l) => {
              if (statusFilter === 'ready' && l.comingSoon) return false;
              if (statusFilter === 'todo' && (l.comingSoon || completedLessons.includes(l.id))) {
                return false;
              }
              if (!filterQ) return true;
              return (
                l.title.en.toLowerCase().includes(filterQ) ||
                l.title.fa.toLowerCase().includes(filterQ) ||
                l.shortTitle.en.toLowerCase().includes(filterQ) ||
                l.shortTitle.fa.toLowerCase().includes(filterQ) ||
                String(l.order).includes(filterQ)
              );
            });

            if (hasFilter && matching.length === 0) return null;
            const chReady = chLessons.filter((l) => !l.comingSoon);
            const doneCount = chReady.filter((l) => completedLessons.includes(l.id)).length;
            const isOpen = hasFilter ? true : Boolean(openChapters[ch.id]);

            return (
              <div key={ch.id} className="border-b border-[#191919] pb-1">
                <button
                  type="button"
                  onClick={() => toggleChapter(ch.id)}
                  className="w-full flex items-center justify-between gap-2 py-2 px-1 text-start cursor-pointer hover:bg-[#141414] transition-colors"
                >
                  <span className="flex items-center gap-1.5 min-w-0 text-[12px] font-bold text-[#e8dec5]">
                    {isOpen ? (
                      <ChevronDown size={13} className="text-[#d1bc8c] shrink-0" />
                    ) : (
                      <ChevronRight size={13} className="text-[#686868] shrink-0" />
                    )}
                    <span className="font-mono-code text-[#d1bc8c] shrink-0">{ch.number}</span>
                    <span className="truncate"><BidiText text={ch.title[lang]} /></span>
                  </span>
                  <span className="font-mono-code text-[10px] text-[#686868] shrink-0 tabular-nums">
                    {chReady.length > 0 ? `${doneCount}/${chReady.length}` : chLessons.length}
                  </span>
                </button>

                {isOpen && (
                  <div className="space-y-0.5 ps-4 pb-1.5">
                    {matching.map((l) => {
                      const active = l.id === lesson.id;
                      const done = !l.comingSoon && completedLessons.includes(l.id);
                      return (
                        <div
                          key={l.id}
                          className={`group w-full flex items-center gap-1.5 px-1.5 py-1 rounded-[2px] transition-colors ${
                            active
                              ? 'bg-[#1b1b1b] text-[#d1bc8c]'
                              : l.comingSoon
                                ? 'text-[#686868] hover:text-[#a8a195] hover:bg-[#141414]'
                                : 'text-[#8a8a8a] hover:text-white hover:bg-[#141414]'
                          }`}
                        >
                          {!l.comingSoon && (
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                onToggleLesson(l.id);
                              }}
                              aria-pressed={done}
                              aria-label={
                                isFa
                                  ? done
                                    ? `برداشتن تیک ${l.title.fa}`
                                    : `تیک زدن ${l.title.fa}`
                                  : done
                                    ? `Unmark ${l.title.en}`
                                    : `Mark ${l.title.en} complete`
                              }
                              className={`shrink-0 inline-flex items-center justify-center w-4 h-4 rounded-[2px] border cursor-pointer transition-colors ${
                                done
                                  ? 'bg-[#d1bc8c] border-[#d1bc8c] text-[#0a0a0a] ink-check-pop'
                                  : 'border-[#3a3a3a] bg-[#0d0d0d] hover:border-[#d1bc8c]'
                              }`}
                            >
                              {done && <Check size={10} strokeWidth={3} />}
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() => {
                              onSelectLesson(l.id);
                              setMobileMenuOpen(false);
                            }}
                            className="flex-1 min-w-0 flex items-center justify-between gap-2 py-0.5 text-start text-[12px] cursor-pointer"
                          >
                            <span className={`truncate ${done && !active ? 'text-[#a8a195]' : ''}`}>
                              <span className="font-mono-code text-[10px] text-[#686868] me-1.5 tabular-nums">
                                {String(l.order).padStart(2, '0')}
                              </span>
                              <BidiText text={l.shortTitle[lang]} />
                            </span>
                            {l.comingSoon && (
                              <span className="font-mono-code text-[9.5px] text-[#686868] shrink-0">
                                {copy.comingSoonBadge}
                              </span>
                            )}
                          </button>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </aside>

      {/* Main lesson view */}
      <div className="space-y-8 min-w-0">
        <PrevNextBar />

        {/* Header */}
        <header className="space-y-3">
          <div className="flex flex-wrap items-center gap-3 text-[12px] text-[#8a8a8a]">
            <span className="font-mono-code text-[#d1bc8c]">
              {chapter?.number} · {String(lesson.order).padStart(2, '0')}
            </span>
            <span aria-hidden="true">/</span>
            <span>{chapter ? <BidiText text={chapter.title[lang]} /> : null}</span>
            {lesson.minutes && (
              <span className="text-[11px] text-[#686868] tabular-nums">
                · {isFa ? `${lesson.minutes.toLocaleString('fa-IR')} دقیقه` : `${lesson.minutes} min`}
              </span>
            )}
            {!lesson.comingSoon && (() => {
              const isDone = completedLessons.includes(lesson.id);
              return (
                <button
                  type="button"
                  onClick={() => onToggleLesson(lesson.id)}
                  aria-pressed={isDone}
                  className={`ms-auto inline-flex items-center gap-2 px-3 py-1 rounded-[2px] border text-[12px] cursor-pointer transition-colors whitespace-nowrap ${
                    isDone
                      ? 'border-[#d1bc8c] bg-[#1b1812] text-[#d1bc8c] hover:bg-[#242018]'
                      : 'border-[#303030] bg-[#121212] text-[#e8dec5] hover:border-[#d1bc8c] hover:text-[#d1bc8c]'
                  }`}
                >
                  <span
                    className={`inline-flex items-center justify-center w-4 h-4 rounded-[2px] border transition-colors ${
                      isDone
                        ? 'bg-[#d1bc8c] border-[#d1bc8c] text-[#0a0a0a] ink-check-pop'
                        : 'border-[#525252] bg-[#0a0a0a]'
                    }`}
                  >
                    {isDone && <Check size={11} strokeWidth={3} />}
                  </span>
                  <span>
                    {isDone
                      ? isFa
                        ? 'انجام شده'
                        : 'Completed'
                      : isFa
                        ? 'تیک انجام درس'
                        : 'Mark complete'}
                  </span>
                </button>
              );
            })()}
            {lesson.comingSoon && (
              <Stamp seed={3} className="text-[10.5px]">
                {copy.comingSoonBadge}
              </Stamp>
            )}
          </div>
          <h2
            className={`text-[28px] sm:text-[34px] text-white leading-tight m-0 ${
              isFa ? 'font-display-fa' : 'font-display-en uppercase'
            }`}
          >
            <BidiText text={lesson.title[lang]} />
          </h2>
          <p className="text-[15px] text-[#d1bc8c]/90 m-0 leading-relaxed">
            <AutoTermText text={lesson.objective[lang]} lang={lang} />
          </p>

          {/* Compact quick-jump bar on active full lessons */}
          {!lesson.comingSoon && (
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 pt-2 border-t border-[#1e1e1e] text-[11.5px]">
              {quickJumpTargets
                .filter((tItem) => tItem.show)
                .map((tItem) => (
                  <button
                    key={tItem.id}
                    type="button"
                    onClick={() =>
                      document.getElementById(tItem.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                    }
                    className="text-[#8a8a8a] hover:text-[#d1bc8c] cursor-pointer transition-colors"
                  >
                    {tItem.label}
                  </button>
                ))}
            </div>
          )}
        </header>

        {lesson.comingSoon ? (
          <section className="space-y-6">
            <div className="bg-[#141414] border border-[#262626] p-5 space-y-2.5">
              <h3 className="text-[15px] font-bold text-[#d1bc8c] m-0">
                {copy.comingSoonHeading}
              </h3>
              <p className="text-[13.5px] text-[#e8dec5] leading-relaxed m-0">
                {copy.comingSoonDesc}
              </p>
            </div>

            {lesson.keyTakeaways.length > 0 && (
              <div className="space-y-2.5">
                <h3 className="text-[14px] font-bold text-white m-0">{copy.syllabusOutline}</h3>
                <ul className="space-y-1.5 text-[13.5px] text-[#a8a195] list-disc ps-5 m-0">
                  {lesson.keyTakeaways.map((item, idx) => (
                    <li key={idx}>
                      <BidiText text={item[lang]} />
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={jumpToNearestReady}
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#d1bc8c] text-[#0a0a0a] font-bold text-[12.5px] hover:bg-[#e0ce9f] cursor-pointer"
              >
                <span>{copy.openNextReady}</span>
                {isFa ? <ArrowLeft size={14} /> : <ArrowRight size={14} />}
              </button>
              {onOpenPlayground && (
                <button
                  type="button"
                  onClick={onOpenPlayground}
                  className="px-4 py-2.5 border border-[#303030] text-[#e8dec5] hover:border-[#d1bc8c] hover:text-[#d1bc8c] text-[12.5px] cursor-pointer"
                >
                  {copy.openPlaygroundBtn}
                </button>
              )}
              {lesson.mdnPath && (
                <a
                  href={`https://developer.mozilla.org/en-US${lesson.mdnPath}`}
                  target="_blank"
                  rel="noreferrer"
                  className="px-3 py-2.5 font-mono-code text-[12px] text-[#8a8a8a] hover:text-[#d1bc8c]"
                >
                  {copy.mdnReference}
                </a>
              )}
            </div>
          </section>
        ) : (
          <>
            {/* Rich prose explanation */}
            <section id="sec-explain" className="space-y-4 max-w-[74ch] scroll-mt-20">
              {lesson.explanation.map((p, idx) => (
                <p key={idx} className="text-[14.5px] text-[#e8dec5] leading-[1.85] m-0">
                  <AutoTermText text={p[lang]} lang={lang} />
                </p>
              ))}
              <ul className="space-y-1.5 pt-2 text-[13.5px] text-[#a8a195] list-disc ps-5 m-0">
                {lesson.keyTakeaways.map((item, idx) => (
                  <li key={idx}>
                    <BidiText text={item[lang]} />
                  </li>
                ))}
              </ul>
              {lesson.syntax && (
                <div className="pt-2">
                  <span className="block text-[11px] text-[#8a8a8a] mb-1.5">
                    {isFa ? 'الگوی نوشتار (Syntax)' : 'Syntax Template'}
                  </span>
                  <CodeBlock code={lesson.syntax} className="!p-3 !text-[12px] rounded-[2px]" />
                </div>
              )}
            </section>

            {/* Reference / Syntax Table (clean hairlines, no heavy grid) */}
            {lesson.referenceTable && lesson.referenceTable.rows.length > 0 && (
              <section id="sec-table" className="space-y-2.5 scroll-mt-20">
            <h3 className="text-[14px] font-bold text-white m-0">
              {lesson.referenceTable.caption ? (
                <BidiText text={lesson.referenceTable.caption[lang]} />
              ) : isFa ? (
                'جدول مرجع سریع'
              ) : (
                'Quick Reference'
              )}
            </h3>
            <div className="overflow-x-auto bg-[#111111]">
              <table className="w-full text-start border-collapse text-[12.5px]">
                <thead>
                  <tr className="border-b border-[#303030]">
                    {lesson.referenceTable.headers.map((h, i) => (
                      <th
                        key={i}
                        className="py-2.5 px-3 text-start text-[11px] text-[#d1bc8c] font-bold whitespace-nowrap"
                      >
                        <BidiText text={h[lang]} />
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {lesson.referenceTable.rows.map((row, ri) => (
                    <tr key={ri} className="border-b border-[#1f1f1f] last:border-b-0">
                      {row.map((cell, ci) => (
                        <td
                          key={ci}
                          className="py-2.5 px-3 text-[#e8dec5] align-top leading-relaxed"
                        >
                          {renderCell(cell)}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* Multiple distinct runnable mini-examples */}
        {lesson.miniExamples && lesson.miniExamples.length > 0 && (
          <section id="sec-examples" className="space-y-4 scroll-mt-20">
            <h3 className="text-[14px] font-bold text-white m-0">
              {isFa ? 'مثال‌های عملی (اجرای فوری)' : 'Examples — Try it Yourself'}
            </h3>
            <div className="space-y-4">
              {lesson.miniExamples.map((ex, idx) => (
                <div key={idx} className="bg-[#141414] overflow-hidden">
                  <div className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2 bg-[#101010] border-b border-[#222]">
                    <span className="text-[12.5px] font-bold text-[#e8dec5]">
                      <BidiText text={ex.title[lang]} />
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleRunMini(idx, ex.code)}
                        className="inline-flex items-center gap-1 px-2.5 py-1 bg-[#d1bc8c] text-[#0a0a0a] font-bold text-[11px] hover:bg-[#e0ce9f] cursor-pointer"
                      >
                        <Play size={11} />
                        {isFa ? 'اجرا' : 'Run'}
                      </button>
                      <button
                        type="button"
                        onClick={() => handleLoadMini(ex.code)}
                        className="px-2.5 py-1 border border-[#303030] text-[#a8a195] hover:text-[#d1bc8c] hover:border-[#d1bc8c] text-[11px] cursor-pointer"
                      >
                        {isFa ? 'بذارش توی ادیتور' : 'Try it Yourself'}
                      </button>
                    </div>
                  </div>
                  <CodeBlock code={ex.code} borderless className="!p-3.5 !text-[12px]" />
                  {ex.note && (
                    <p className="px-3.5 pb-2.5 pt-0 text-[12px] text-[#8a8a8a] m-0">
                      <BidiText text={ex.note[lang]} />
                    </p>
                  )}
                  {miniResults[idx] && (
                    <div className="border-t border-[#222] bg-[#0e0e0e]">
                      <OutputPanel result={miniResults[idx]} lang={lang} />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Common Mistakes & Gotchas */}
        {lesson.gotchas && lesson.gotchas.length > 0 && (
          <section id="sec-gotchas" className="space-y-3 border-t border-[#262626] pt-6 scroll-mt-20">
            <h3 className="text-[14px] font-bold text-[#dc1f3a] m-0">
              {isFa ? 'اشتباهات رایج و تله‌ها' : 'Common Mistakes & Gotchas'}
            </h3>
            <div className="space-y-4">
              {lesson.gotchas.map((g, idx) => (
                <div key={idx} className="bg-[#141414] p-4 space-y-2.5">
                  <p className="text-[13.5px] font-bold text-white m-0">
                    <BidiText text={g.title[lang]} />
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3" dir="ltr">
                    <div>
                      <span className={`block text-[10.5px] font-bold text-[#dc1f3a] mb-1 ${isFa ? '' : 'font-mono-code uppercase'}`}>
                        {isFa ? '× اشتباه' : '× avoid'}
                      </span>
                      <CodeBlock code={g.bad} borderless className="!bg-[#1a0e10] !p-2.5 !text-[11.5px] rounded-[2px]" />
                    </div>
                    <div>
                      <span className={`block text-[10.5px] font-bold text-[#d1bc8c] mb-1 ${isFa ? '' : 'font-mono-code uppercase'}`}>
                        {isFa ? '✓ بهتر' : '✓ prefer'}
                      </span>
                      <CodeBlock code={g.good} borderless className="!bg-[#16150f] !p-2.5 !text-[11.5px] rounded-[2px]" />
                    </div>
                  </div>
                  <p className="text-[12.5px] text-[#a8a195] m-0 leading-relaxed">
                    <BidiText text={g.why[lang]} />
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Optional comparison tabs */}
        {lesson.comparisons && (
          <div className="space-y-2">
            <div className="flex items-center gap-3 border-b border-[#262626] pb-2">
              <span className="text-[11.5px] text-[#686868]">{copy.compare}:</span>
              {lesson.comparisons.python && (
                <button
                  type="button"
                  onClick={() => setCompareLang(compareLang === 'python' ? 'none' : 'python')}
                  className={`text-[12px] font-mono-code cursor-pointer ${
                    compareLang === 'python' ? 'text-[#d1bc8c] font-bold' : 'text-[#8a8a8a] hover:text-white'
                  }`}
                >
                  Python
                </button>
              )}
            </div>
            {compareLang !== 'none' && lesson.comparisons[compareLang] && (
              <CodeBlock
                code={lesson.comparisons[compareLang]!}
                language={compareLang}
                borderless
                className="!p-3 !text-[12px]"
              />
            )}
          </div>
        )}

        {/* Line-by-line walkthrough */}
        {lesson.walkthrough.length > 0 && (
          <div className="space-y-2">
            <h3 className="text-[13px] font-bold text-[#a8a195] m-0">{copy.walkthrough}</h3>
            <div className="space-y-1.5 bg-[#141414] p-3.5">
              {lesson.walkthrough.map((w, idx) => (
                <div key={idx} className="flex items-baseline gap-3 text-[12.5px]">
                  <span className="font-mono-code text-[#d1bc8c] shrink-0 tabular-nums">
                    L{w.line}
                  </span>
                  <span className="text-[#e8dec5]">
                    <BidiText text={w.note[lang]} />
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Hands-on editor task */}
        <section id="lesson-live-editor" className="space-y-3 border-t border-[#262626] pt-6 scroll-mt-20">
          <h3 className="text-[14px] font-bold text-[#d1bc8c] m-0">
            {isFa ? 'تمرین عملی (با بررسی خودکار)' : 'Hands-on Exercise'}
          </h3>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => handleRun(true)}
              disabled={running}
              className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#d1bc8c] text-[#0a0a0a] font-bold text-[12.5px] hover:bg-[#e0ce9f] disabled:opacity-50 cursor-pointer"
            >
              <Play size={13} />
              {inBreakMode ? copy.runOnly : copy.runCheck}
            </button>

            <button
              type="button"
              onClick={() => {
                if (inBreakMode) {
                  setInBreakMode(false);
                  setCode(localizeTaskCode(lesson.starterCode, lang));
                  setResult(null);
                } else {
                  setInBreakMode(true);
                  setCode(localizeTaskCode(lesson.breakItCode, lang));
                  setResult(null);
                }
              }}
              className={`inline-flex items-center gap-1 px-3 py-2 border text-[12px] cursor-pointer ${
                inBreakMode
                  ? 'border-[#dc1f3a] text-[#dc1f3a] bg-[#1a0b0e]'
                  : 'border-[#262626] text-[#a8a195] hover:border-[#dc1f3a] hover:text-[#dc1f3a]'
              }`}
            >
              <AlertTriangle size={13} />
              {inBreakMode ? copy.restoreStarter : copy.breakIt}
            </button>

            <button
              type="button"
              onClick={() => {
                setInBreakMode(false);
                setCode(localizeTaskCode(lesson.solutionCode, lang));
              }}
              className="inline-flex items-center gap-1 px-3 py-2 border border-[#262626] text-[#a8a195] hover:text-white text-[12px] cursor-pointer"
            >
              <Eye size={13} />
              {copy.showSolution}
            </button>

            <button
              type="button"
              onClick={() => setShowHint((h) => !h)}
              className="inline-flex items-center gap-1 px-3 py-2 border border-[#262626] text-[#a8a195] hover:text-[#d1bc8c] text-[12px] cursor-pointer"
            >
              <HelpCircle size={13} />
              {copy.showHint}
            </button>

            <button
              type="button"
              onClick={() => setRightTab(rightTab === 'trace' ? 'output' : 'trace')}
              className={`px-3 py-2 border text-[12px] cursor-pointer ms-auto ${
                rightTab === 'trace'
                  ? 'border-[#d1bc8c] text-[#d1bc8c] bg-[#1b1b1b]'
                  : 'border-[#262626] text-[#8a8a8a] hover:text-white'
              }`}
            >
              {copy.traceToggle}
            </button>
          </div>

          {inBreakMode && (
            <p className="text-[12.5px] text-[#e8dec5] bg-[#1a0b0e] border border-[#dc1f3a]/50 px-3.5 py-2.5 m-0">
              <BidiText text={lesson.breakItPrompt[lang]} />
            </p>
          )}

          {showHint && (
            <p className="text-[12.5px] text-[#d1bc8c] bg-[#141414] border border-[#262626] px-3.5 py-2.5 m-0">
              <BidiText text={lesson.hint[lang]} />
            </p>
          )}

          <CodeEditor
            value={code}
            onChange={setCode}
            onRun={() => handleRun(true)}
            activeLine={activeLine}
            errorLine={result?.error?.line}
            minHeight={220}
          />

          <OutputPanel
            result={result}
            lang={lang}
            showTabs
            activeTab={rightTab}
            onTabChange={setRightTab}
            onActiveLineChange={setActiveLine}
            html={lesson.htmlTemplate}
            css={lesson.cssTemplate}
            js={code}
          />
        </section>

        {/* Quick-check multi-question quiz */}
        <section id="sec-quiz" className="border-t border-[#262626] pt-6 space-y-6 scroll-mt-20">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-[14px] font-bold text-[#d1bc8c] m-0">{copy.quizTitle}</h3>
            <span className="text-[11px] font-mono-code text-[#686868] tabular-nums">
              {Object.values(quizFeedbacks).filter((f) => f === 'correct').length}/{lessonQuizzes.length}
            </span>
          </div>
          {lessonQuizzes.map((q, qIdx) => {
            const selectedIdx = quizChoices[q.id];
            const fb = quizFeedbacks[q.id];
            return (
              <div key={q.id} className="space-y-3 pb-5 border-b border-[#1c1c1c] last:border-b-0 last:pb-0">
                <p className="text-[14px] text-white m-0 leading-relaxed">
                  <span className="font-mono-code text-[#d1bc8c] me-2 text-[12px]">
                    {String(qIdx + 1).padStart(2, '0')}
                  </span>
                  <BidiText text={q.question[lang]} />
                </p>
                <div className="space-y-2">
                  {getShuffledQuizOptions(q).map(({ text: opt, originalIndex }) => {
                    const selected = selectedIdx === originalIndex;
                    return (
                      <button
                        key={originalIndex}
                        type="button"
                        onClick={() => {
                          setQuizChoices((prev) => ({ ...prev, [q.id]: originalIndex }));
                          setQuizFeedbacks((prev) => {
                            const next = { ...prev };
                            delete next[q.id];
                            return next;
                          });
                        }}
                        className={`w-full text-start px-3.5 py-2.5 border rounded-[2px] text-[13px] cursor-pointer transition-colors ${
                          selected
                            ? 'border-[#d1bc8c] bg-[#1b1b1b] text-white'
                            : 'border-[#262626] bg-[#141414] text-[#a8a195] hover:border-[#444]'
                        }`}
                      >
                        <BidiText text={opt[lang]} />
                      </button>
                    );
                  })}
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => handleQuizSubmit(q.id, q.correctIndex)}
                    disabled={selectedIdx === undefined}
                    className="px-4 py-2 rounded-[2px] bg-[#d1bc8c] text-[#0a0a0a] font-bold text-[12.5px] disabled:opacity-40 cursor-pointer"
                  >
                    {copy.checkAnswer}
                  </button>
                  {fb && (
                    <Stamp
                      seed={((qIdx % 5) + 1) as 1 | 2 | 3 | 4 | 5}
                      variant={fb === 'correct' ? 'accent' : 'error'}
                    >
                      {fb === 'correct' ? copy.passStamp : copy.failStamp}
                    </Stamp>
                  )}
                </div>
                {fb && (
                  <p className="text-[12.5px] text-[#e8dec5] m-0 leading-relaxed">
                    {fb === 'correct' ? copy.quizCorrect : copy.quizWrong}{' '}
                    <BidiText text={q.explanation[lang]} />
                  </p>
                )}
              </div>
            );
          })}
        </section>
          </>
        )}

        {/* End-of-lesson check-off & progress advance strip */}
        {!lesson.comingSoon && (() => {
          const isDone = completedLessons.includes(lesson.id);
          const nextTodo =
            LESSONS.slice(lessonIndex + 1).find((l) => !l.comingSoon && !completedLessons.includes(l.id)) ??
            LESSONS[lessonIndex + 1];
          return (
            <div
              className={`border rounded-[2px] px-4 py-4 sm:px-5 flex flex-wrap items-center justify-between gap-4 transition-colors ${
                isDone
                  ? 'border-[#d1bc8c]/60 bg-[#15130e]'
                  : 'border-[#262626] bg-[#111111]'
              }`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <button
                  type="button"
                  onClick={() => onToggleLesson(lesson.id)}
                  aria-pressed={isDone}
                  className={`shrink-0 inline-flex items-center justify-center w-7 h-7 rounded-[2px] border cursor-pointer transition-colors ${
                    isDone
                      ? 'bg-[#d1bc8c] border-[#d1bc8c] text-[#0a0a0a] ink-check-pop'
                      : 'border-[#4a4a4a] bg-[#0a0a0a] hover:border-[#d1bc8c]'
                  }`}
                >
                  {isDone && <Check size={16} strokeWidth={3} />}
                </button>
                <div className="min-w-0">
                  <div className="text-[13.5px] font-bold text-white">
                    {isDone
                      ? isFa
                        ? 'ایول! این درس رو تموم کردی'
                        : 'Lesson checked off!'
                      : isFa
                        ? 'این درس رو یاد گرفتی؟ تیکش رو بزن'
                        : 'Finished this lesson? Check it off'}
                  </div>
                  <div className="text-[12px] text-[#8a8a8a] mt-0.5 tabular-nums">
                    {isFa
                      ? `پیشرفت کل: ${completedReadyCount.toLocaleString('fa-IR')} از ${readyLessons.length.toLocaleString('fa-IR')} درس (${progressPct.toLocaleString('fa-IR')}٪)`
                      : `Overall progress: ${completedReadyCount} / ${readyLessons.length} lessons (${progressPct}%)`}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => onToggleLesson(lesson.id)}
                  className={`px-3.5 py-2 rounded-[2px] border text-[12px] font-medium cursor-pointer transition-colors whitespace-nowrap ${
                    isDone
                      ? 'border-[#3a3428] text-[#a8a195] hover:border-[#8a8a8a] hover:text-white'
                      : 'border-[#d1bc8c] bg-[#d1bc8c] text-[#0a0a0a] font-bold hover:bg-[#e0ce9f]'
                  }`}
                >
                  {isDone
                    ? isFa
                      ? 'برداشتن تیک'
                      : 'Unmark'
                    : isFa
                      ? 'ثبت به‌عنوان انجام‌شده'
                      : 'Mark as done'}
                </button>

                {isDone && nextTodo && (
                  <button
                    type="button"
                    onClick={() => {
                      onSelectLesson(nextTodo.id);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[2px] bg-[#d1bc8c] text-[#0a0a0a] font-bold text-[12px] hover:bg-[#e0ce9f] cursor-pointer whitespace-nowrap"
                  >
                    <span>{isFa ? 'درس بعدی' : 'Next lesson'}</span>
                    {isFa ? <ArrowLeft size={14} /> : <ArrowRight size={14} />}
                  </button>
                )}
              </div>
            </div>
          );
        })()}

        <PrevNextBar />
      </div>
      </div>
    </div>
  );
}

/* ============ 4. DEBUG LAB ============ */
function DebugLabTab({
  lang,
  selectedId: controlledId,
  onSelectId,
  completedChallenges,
  onMarkChallenge,
}: {
  lang: Lang;
  selectedId?: string;
  onSelectId?: (id: string) => void;
  completedChallenges: string[];
  onMarkChallenge: (id: string) => void;
}) {
  const copy = t(lang).learn;
  const [localId, setLocalId] = useState(DEBUG_CHALLENGES[0].id);
  const selectedId = controlledId ?? localId;
  const setSelectedId = (id: string) => {
    setLocalId(id);
    onSelectId?.(id);
  };
  const item = DEBUG_CHALLENGES.find((c) => c.id === selectedId) ?? DEBUG_CHALLENGES[0];
  const [code, setCode] = useState(() => localizeTaskCode(item.brokenCode, lang));
  const [result, setResult] = useState<ExecutionResult | null>(null);
  const [showHint, setShowHint] = useState(false);

  useEffect(() => {
    setCode(localizeTaskCode(item.brokenCode, lang));
    setResult(null);
    setShowHint(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [item.id, item.brokenCode]);

  useEffect(() => {
    const otherLang: Lang = lang === 'fa' ? 'en' : 'fa';
    setCode((prev) => {
      if (prev === localizeTaskCode(item.brokenCode, otherLang)) {
        return localizeTaskCode(item.brokenCode, lang);
      }
      if (prev === localizeTaskCode(item.solutionCode, otherLang)) {
        return localizeTaskCode(item.solutionCode, lang);
      }
      return prev;
    });
  }, [lang, item.brokenCode, item.solutionCode]);

  const handleRun = async () => {
    const liveLogs: ExecutionResult['logs'] = [];
    setResult({
      ok: true,
      durationMs: 0,
      logs: [],
      assertions: [],
      trace: [],
      testsPassed: false,
      testsTotal: 0,
      testsSucceeded: 0,
    });
    const res = await runJavaScript(code, {
      testCode: item.testCode,
      enableTrace: false,
      onLog: (entry) => {
        liveLogs.push(entry);
        setResult((prev) => (prev ? { ...prev, logs: [...liveLogs] } : prev));
      },
    });
    setResult(res);
    if (res.testsPassed) {
      playPassChime();
      onMarkChallenge(item.id);
    } else {
      playFailThud();
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-8 items-start">
      <aside className="space-y-1 lg:border-e border-[#262626] lg:pe-5">
        {DEBUG_CHALLENGES.map((c) => {
          const active = c.id === item.id;
          const done = completedChallenges.includes(c.id);
          return (
            <button
              key={c.id}
              type="button"
              onClick={() => setSelectedId(c.id)}
              className={`w-full flex items-center justify-between gap-2 px-2.5 py-2 text-start text-[12.5px] cursor-pointer ${
                active ? 'bg-[#1b1b1b] text-[#d1bc8c]' : 'text-[#8a8a8a] hover:text-white hover:bg-[#141414]'
              }`}
            >
              <span className="truncate"><BidiText text={c.title[lang]} /></span>
              {done && <Check size={13} className="text-[#d1bc8c] shrink-0" />}
            </button>
          );
        })}
      </aside>

      <div className="space-y-5 min-w-0">
        <div className="space-y-2">
          <div className="flex items-center gap-3 text-[12px] text-[#8a8a8a]">
            <span className="font-mono-code text-[#d1bc8c]">{item.bugType[lang]}</span>
            {completedChallenges.includes(item.id) && (
              <Stamp seed={3} className="text-[10px]">{copy.passStamp}</Stamp>
            )}
          </div>
          <h2 className="text-[22px] font-bold text-white m-0"><BidiText text={item.title[lang]} /></h2>
          <p className="text-[14px] text-[#e8dec5] m-0">
            <BidiText text={item.symptom[lang]} />
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleRun}
            className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#d1bc8c] text-[#0a0a0a] font-bold text-[12.5px] hover:bg-[#e0ce9f] cursor-pointer"
          >
            <Play size={13} />
            {copy.runCheck}
          </button>
          <button
            type="button"
            onClick={() => setCode(localizeTaskCode(item.brokenCode, lang))}
            className="px-3 py-2 border border-[#262626] text-[#a8a195] hover:text-white text-[12px] cursor-pointer"
          >
            {copy.resetCode}
          </button>
          <button
            type="button"
            onClick={() => setCode(localizeTaskCode(item.solutionCode, lang))}
            className="px-3 py-2 border border-[#262626] text-[#a8a195] hover:text-white text-[12px] cursor-pointer"
          >
            {copy.showSolution}
          </button>
          <button
            type="button"
            onClick={() => setShowHint((h) => !h)}
            className="px-3 py-2 border border-[#262626] text-[#a8a195] hover:text-[#d1bc8c] text-[12px] cursor-pointer"
          >
            {copy.showHint}
          </button>
        </div>

        {showHint && (
          <p className="text-[12.5px] text-[#d1bc8c] bg-[#141414] border border-[#262626] px-3.5 py-2.5 m-0">
            <BidiText text={item.hint[lang]} />
          </p>
        )}

        <CodeEditor
          value={code}
          onChange={setCode}
          onRun={handleRun}
          errorLine={result?.error?.line}
          minHeight={220}
        />
        <OutputPanel result={result} lang={lang} />

        {result?.testsPassed && (
          <p className="text-[13px] text-[#e8dec5] border-t border-[#262626] pt-3 m-0">
            <BidiText text={item.explanation[lang]} />
          </p>
        )}
      </div>
    </div>
  );
}

/* ============ 5. PROJECTS ============ */
function ProjectsTab({
  lang,
  selectedId: controlledId,
  onSelectId,
  completedProjects,
  onMarkProject,
}: {
  lang: Lang;
  selectedId?: string;
  onSelectId?: (id: string) => void;
  completedProjects: string[];
  onMarkProject: (id: string) => void;
}) {
  const copy = t(lang).learn;
  const [localId, setLocalId] = useState(PROJECTS[0].id);
  const selectedId = controlledId ?? localId;
  const setSelectedId = (id: string) => {
    setLocalId(id);
    onSelectId?.(id);
  };
  const project = PROJECTS.find((p) => p.id === selectedId) ?? PROJECTS[0];
  const [code, setCode] = useState(() => localizeTaskCode(project.starterCode, lang));
  const [result, setResult] = useState<ExecutionResult | null>(null);
  const [showHint, setShowHint] = useState(false);

  useEffect(() => {
    setCode(localizeTaskCode(project.starterCode, lang));
    setResult(null);
    setShowHint(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [project.id, project.starterCode]);

  useEffect(() => {
    const otherLang: Lang = lang === 'fa' ? 'en' : 'fa';
    setCode((prev) => {
      if (prev === localizeTaskCode(project.starterCode, otherLang)) {
        return localizeTaskCode(project.starterCode, lang);
      }
      if (prev === localizeTaskCode(project.solutionCode, otherLang)) {
        return localizeTaskCode(project.solutionCode, lang);
      }
      return prev;
    });
  }, [lang, project.starterCode, project.solutionCode]);

  const handleRun = async () => {
    const liveLogs: ExecutionResult['logs'] = [];
    setResult({
      ok: true,
      durationMs: 0,
      logs: [],
      assertions: [],
      trace: [],
      testsPassed: false,
      testsTotal: 0,
      testsSucceeded: 0,
    });
    const res = await runJavaScript(code, {
      testCode: project.testCode,
      enableTrace: false,
      onLog: (entry) => {
        liveLogs.push(entry);
        setResult((prev) => (prev ? { ...prev, logs: [...liveLogs] } : prev));
      },
    });
    setResult(res);
    if (res.testsPassed) {
      playPassChime();
      onMarkProject(project.id);
    } else {
      playFailThud();
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-8 items-start">
      <aside className="space-y-1 lg:border-e border-[#262626] lg:pe-5">
        {PROJECTS.map((p) => {
          const active = p.id === project.id;
          const done = completedProjects.includes(p.id);
          return (
            <button
              key={p.id}
              type="button"
              onClick={() => setSelectedId(p.id)}
              className={`w-full flex items-center justify-between gap-2 px-2.5 py-2 text-start text-[12.5px] cursor-pointer ${
                active ? 'bg-[#1b1b1b] text-[#d1bc8c]' : 'text-[#8a8a8a] hover:text-white hover:bg-[#141414]'
              }`}
            >
              <span className="truncate"><BidiText text={p.title[lang]} /></span>
              {done && <Check size={13} className="text-[#d1bc8c] shrink-0" />}
            </button>
          );
        })}
      </aside>

      <div className="space-y-5 min-w-0">
        <div className="space-y-2">
          <div className="flex items-center gap-3 text-[12px] text-[#8a8a8a]">
            <span>{project.difficulty[lang]}</span>
            {completedProjects.includes(project.id) && (
              <Stamp seed={4} className="text-[10px]">{copy.passStamp}</Stamp>
            )}
          </div>
          <h2 className="text-[22px] font-bold text-white m-0"><BidiText text={project.title[lang]} /></h2>
          <p className="text-[14px] text-[#e8dec5] m-0">
            <BidiText text={project.description[lang]} />
          </p>
          <ul className="list-disc ps-5 space-y-1 text-[13px] text-[#a8a195] m-0">
            {project.requirements.map((r, i) => (
              <li key={i}>
                <BidiText text={r[lang]} />
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleRun}
            className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#d1bc8c] text-[#0a0a0a] font-bold text-[12.5px] hover:bg-[#e0ce9f] cursor-pointer"
          >
            <Play size={13} />
            {copy.runCheck}
          </button>
          <button
            type="button"
            onClick={() => setCode(localizeTaskCode(project.starterCode, lang))}
            className="px-3 py-2 border border-[#262626] text-[#a8a195] hover:text-white text-[12px] cursor-pointer"
          >
            {copy.resetCode}
          </button>
          <button
            type="button"
            onClick={() => setCode(localizeTaskCode(project.solutionCode, lang))}
            className="px-3 py-2 border border-[#262626] text-[#a8a195] hover:text-white text-[12px] cursor-pointer"
          >
            {copy.showSolution}
          </button>
          <button
            type="button"
            onClick={() => setShowHint((h) => !h)}
            className="px-3 py-2 border border-[#262626] text-[#a8a195] hover:text-[#d1bc8c] text-[12px] cursor-pointer"
          >
            {copy.showHint}
          </button>
        </div>

        {showHint && (
          <p className="text-[12.5px] text-[#d1bc8c] bg-[#141414] border border-[#262626] px-3.5 py-2.5 m-0">
            <BidiText text={project.hint[lang]} />
          </p>
        )}

        <CodeEditor value={code} onChange={setCode} onRun={handleRun} minHeight={270} />
        <OutputPanel result={result} lang={lang} />
      </div>
    </div>
  );
}

/* ============ 6. REVIEW (LEITNER / SM-2) ============ */
function ReviewTab({
  lang,
  reviewState,
  onRecordReview,
  onOpenLesson,
}: {
  lang: Lang;
  reviewState: ReviewStateMap;
  onRecordReview: (lessonId: string, questionId: string, correct: boolean) => void;
  onOpenLesson: (lessonId: string) => void;
}) {
  const copy = t(lang).learn;
  const now = Date.now();
  const readyLessons = useMemo(() => LESSONS.filter((l) => !l.comingSoon), []);

  const allCards = useMemo(() => {
    return readyLessons.flatMap((lesson) => {
      const questions = lesson.quizzes && lesson.quizzes.length > 0 ? lesson.quizzes : [lesson.quiz];
      return questions.map((quiz) => ({ lesson, quiz }));
    });
  }, [readyLessons]);

  const dueCards = useMemo(() => {
    return allCards.filter(({ quiz }) => {
      const st = reviewState[quiz.id];
      return !st || st.nextDue <= now;
    });
  }, [allCards, reviewState, now]);

  const [sessionActive, setSessionActive] = useState(false);
  const [choice, setChoice] = useState<number | null>(null);
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);

  const currentCard = dueCards[0];

  const handleSubmit = () => {
    if (!currentCard || choice === null) return;
    const ok = choice === currentCard.quiz.correctIndex;
    setFeedback(ok ? 'correct' : 'wrong');
    if (ok) playPassChime();
    else playFailThud();
  };

  const handleAdvance = () => {
    if (!currentCard || feedback === null) return;
    onRecordReview(currentCard.lesson.id, currentCard.quiz.id, feedback === 'correct');
    playStampSound();
    setChoice(null);
    setFeedback(null);
  };

  const intervalLabel = (box: 1 | 2 | 3 | 4) => {
    const mins = BOX_INTERVAL_MS[box] / 60000;
    if (mins < 60) return `${mins}m`;
    return `${Math.round(mins / 1440)}d`;
  };

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {([1, 2, 3, 4] as const).map((box) => {
          const count = Object.values(reviewState).filter((s) => s.box === box).length;
          return (
            <div key={box} className="border-t border-[#262626] pt-3">
              <div className="flex items-baseline justify-between">
                <span className="text-[12px] text-[#8a8a8a]">
                  {copy.boxLabel} {box}
                </span>
                <span className="font-mono-code text-[11px] text-[#686868]">
                  {intervalLabel(box)}
                </span>
              </div>
              <p className="font-mono-code text-[28px] font-bold text-[#d1bc8c] m-0 mt-1 tabular-nums">
                {count}
              </p>
            </div>
          );
        })}
      </div>

      <section className="border-t border-[#262626] pt-6 space-y-4">
        {!sessionActive ? (
          <div className="space-y-3">
            <p className="text-[15px] text-white m-0 tabular-nums">
              {copy.dueNow}: <strong className="text-[#d1bc8c]">{dueCards.length}</strong> / {allCards.length}
            </p>
            {dueCards.length > 0 ? (
              <button
                type="button"
                onClick={() => setSessionActive(true)}
                className="px-5 py-2.5 bg-[#d1bc8c] text-[#0a0a0a] font-bold text-[13px] cursor-pointer hover:bg-[#e0ce9f]"
              >
                {copy.startReview}
              </button>
            ) : (
              <p className="text-[13px] text-[#8a8a8a] m-0">{copy.allCaughtUp}</p>
            )}
          </div>
        ) : currentCard ? (
          <div className="space-y-4 max-w-[680px]">
            <div className="flex items-center justify-between text-[12px] text-[#8a8a8a]">
              <button
                type="button"
                onClick={() => onOpenLesson(currentCard.lesson.id)}
                className="text-[#d1bc8c] hover:underline cursor-pointer"
              >
                <BidiText text={currentCard.lesson.title[lang]} /> ↗
              </button>
              <span className="font-mono-code tabular-nums">
                {dueCards.length} {copy.cardsLeft}
              </span>
            </div>
            <p className="text-[16px] text-white m-0">
              <BidiText text={currentCard.quiz.question[lang]} />
            </p>
            <div className="space-y-2">
              {getShuffledQuizOptions(currentCard.quiz, 'review').map(({ text: opt, originalIndex }) => (
                <button
                  key={originalIndex}
                  type="button"
                  onClick={() => {
                    if (feedback) return;
                    setChoice(originalIndex);
                  }}
                  className={`w-full text-start px-3.5 py-2.5 border text-[13px] cursor-pointer ${
                    choice === originalIndex
                      ? 'border-[#d1bc8c] bg-[#1b1b1b] text-white'
                      : 'border-[#262626] bg-[#141414] text-[#a8a195] hover:border-[#444]'
                  }`}
                >
                  <BidiText text={opt[lang]} />
                </button>
              ))}
            </div>
            {feedback === null ? (
              <button
                type="button"
                onClick={handleSubmit}
                disabled={choice === null}
                className="px-4 py-2 bg-[#d1bc8c] text-[#0a0a0a] font-bold text-[12.5px] disabled:opacity-40 cursor-pointer"
              >
                {copy.checkAnswer}
              </button>
            ) : (
              <div className="space-y-3">
                <Stamp seed={feedback === 'correct' ? 2 : 5} variant={feedback === 'correct' ? 'accent' : 'error'}>
                  {feedback === 'correct' ? copy.passStamp : copy.failStamp}
                </Stamp>
                <p className="text-[13px] text-[#e8dec5] m-0">
                  <BidiText text={currentCard.quiz.explanation[lang]} />
                </p>
                <button
                  type="button"
                  onClick={handleAdvance}
                  className="px-4 py-2 border border-[#d1bc8c] text-[#d1bc8c] text-[12.5px] hover:bg-[#d1bc8c] hover:text-[#0a0a0a] cursor-pointer"
                >
                  {copy.nextQuestion}
                </button>
              </div>
            )}
          </div>
        ) : (
          <p className="text-[13.5px] text-[#d1bc8c] m-0">{copy.allCaughtUp}</p>
        )}
      </section>

      <section className="border-t border-[#262626] pt-6 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {CHAPTERS.map((ch) => {
            const items = allCards.filter((c) => c.lesson.chapterId === ch.id);
            const mastered = items.filter((c) => (reviewState[c.quiz.id]?.box ?? 0) >= 2).length;
            const pct = items.length > 0 ? Math.round((mastered / items.length) * 100) : 0;
            return (
              <div key={ch.id} className="space-y-1.5">
                <div className="flex items-center justify-between text-[12.5px]">
                  <span className="text-[#e8dec5]">
                    <span className="font-mono-code text-[#d1bc8c] me-1.5">{ch.number}</span>
                    <BidiText text={ch.title[lang]} />
                  </span>
                  <span className="font-mono-code text-[11px] text-[#8a8a8a] tabular-nums">
                    {items.length > 0 ? `${pct}%` : '—'}
                  </span>
                </div>
                <div className="h-[3px] bg-[#262626]">
                  <div className="h-full bg-[#d1bc8c]" style={{ width: `${pct}%` }} />
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}

/* ============ 7. MASTERY ============ */
function MasteryTab({
  lang,
  activeLessonId,
  completedLessons,
  completedSteps,
  completedChallenges,
  completedProjects,
  reviewState,
  onResetLessons,
  onOpenLesson,
}: {
  lang: Lang;
  activeLessonId: string;
  completedLessons: string[];
  completedSteps: string[];
  completedChallenges: string[];
  completedProjects: string[];
  reviewState: ReviewStateMap;
  onResetLessons?: () => void;
  onOpenLesson: (id: string) => void;
}) {
  const copy = t(lang).learn;
  const readyLessons = useMemo(() => LESSONS.filter((l) => !l.comingSoon), []);
  const readyIds = useMemo(() => new Set(readyLessons.map((l) => l.id)), [readyLessons]);
  const completedReadyCount = completedLessons.filter((id) => readyIds.has(id)).length;

  const stats = [
    { label: copy.lessonsDone, val: `${completedReadyCount}/${readyLessons.length}` },
    { label: copy.stepsDone, val: `${completedSteps.length}/${QUICK_STEPS.length}` },
    { label: copy.challengesDone, val: `${completedChallenges.length}/${DEBUG_CHALLENGES.length}` },
    { label: copy.projectsDone, val: `${completedProjects.length}/${PROJECTS.length}` },
    { label: copy.reviewCount, val: String(Object.keys(reviewState).length) },
  ];

  return (
    <div className="space-y-10">
      <div className="space-y-4">
        <h2 className="text-[24px] font-bold text-white m-0">{copy.masteryTitle}</h2>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-6">
          {stats.map((st, idx) => (
            <div key={idx} className="border-t border-[#262626] pt-3">
              <p className="text-[11.5px] text-[#8a8a8a] m-0">{st.label}</p>
              <p className="font-mono-code text-[28px] font-bold text-[#d1bc8c] m-0 mt-1 tabular-nums">
                {st.val}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="border-t border-[#262626] pt-8">
        <LearningPathTimeline
          lang={lang}
          chapters={CHAPTERS}
          lessons={LESSONS}
          completedLessons={completedLessons}
          activeLessonId={activeLessonId}
          onSelectLesson={onOpenLesson}
          onResetProgress={onResetLessons}
        />
      </div>
    </div>
  );
}
