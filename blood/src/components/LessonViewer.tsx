import { useMemo, useState } from 'react';
import { analyzeBlood, runBloodCode, type TraceFrame } from '../lib/bloodEngine';
import { BLOOD_VERSION } from '../lib/bloodMeta';
import { useI18n } from '../lib/i18n';
import {
  playBuildError,
  playBuildSuccess,
  playExecutionClick,
  playKeyClick,
  playQuickFix,
  type AudioPrefs,
} from '../lib/audioFeedback';
import type { FullBloodLesson, LessonExampleItem } from '../data/lessons/types';
import { PLAIN_ERROR_TRANSLATOR } from '../data/lessons';
import { PLAIN_ERROR_TRANSLATOR_FA } from '../data/lessonsFa';
import { BloodCodeEditor } from './BloodCodeEditor';
import { SimulatorNotice } from './SimulatorNotice';
import { BidiText } from './BidiText';
import { AutoTermText } from './AutoTermText';
import { StepTracerPanel } from './StepTracerPanel';
import { InteractiveExercise } from './InteractiveExercise';
import { HeartbeatProgressRail, type ProgressRailChapter } from './HeartbeatProgressRail';

interface LessonViewerProps {
  lesson: FullBloodLesson;
  lessonIndex: number;
  totalLessons: number;
  completedIds: string[];
  chapterLessonIds: string[];
  railChapters: ProgressRailChapter[];
  onSelectChapter: (chapterId: number) => void;
  isCompleted: boolean;
  onToggleComplete: () => void;
  onPrev: () => void;
  onNext: () => void;
  hasPrev: boolean;
  hasNext: boolean;
  onQuizAnswer: (lessonId: string, correct: boolean) => void;
  onMarkComplete: (lessonId: string) => void;
  onOpenInPlayground: (code: string, label: string) => void;
  onOpenGlossary?: (term?: string) => void;
  audioPrefs: AudioPrefs;
}

interface InlineRunResult {
  ok: boolean;
  stdout: string[];
  stderr: string[];
  errorMsg?: string;
  testsSummary?: string;
  open: boolean;
}

function deterministicShuffle(indices: number[], seedStr: string): number[] {
  let seed = 0;
  for (let i = 0; i < seedStr.length; i += 1) {
    seed = (seed * 31 + seedStr.charCodeAt(i)) >>> 0;
  }
  const arr = [...indices];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    const j = seed % (i + 1);
    const tmp = arr[i];
    arr[i] = arr[j];
    arr[j] = tmp;
  }
  return arr;
}

function InlineCodeBlock({
  file,
  code,
  expectError,
  onCopy,
  onOpenPlayground,
  runLabel,
  copyLabel,
  openLabel,
  canRun,
  mode,
  realOnly,
  cliCommand,
}: {
  file: string;
  code: string;
  expectError?: boolean;
  onCopy: (text: string, id: string) => void;
  onOpenPlayground?: () => void;
  runLabel: string;
  copyLabel: string;
  openLabel: string;
  canRun: boolean;
  mode: 'run' | 'test';
  realOnly?: boolean;
  cliCommand?: string;
}) {
  const { lang } = useI18n();
  const [copied, setCopied] = useState(false);
  const [runResult, setRunResult] = useState<InlineRunResult | null>(null);

  const handleRun = () => {
    const res = runBloodCode(code, mode);
    const firstErr = res.diagnostics.find((d) => d.severity === 'error');
    const passedTests = res.tests.filter((t) => t.passed).length;
    setRunResult({
      ok: res.ok,
      stdout: res.stdout,
      stderr: res.stderr,
      errorMsg: firstErr ? `${firstErr.code} (L${firstErr.line}): ${firstErr.message}` : undefined,
      testsSummary:
        res.tests.length > 0
          ? lang === 'fa'
            ? `${passedTests} از ${res.tests.length} تست قبول شد`
            : `${passedTests}/${res.tests.length} tests passed`
          : undefined,
      open: true,
    });
  };

  const handleCopy = () => {
    onCopy(code, file);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1400);
  };

  return (
    <div className="rounded-[2px] border border-[#262626] bg-[#0d0d0d] overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2 border-b border-[#1f1f1f] bg-[#141414]">
        <div className="flex items-center gap-2.5 min-w-0">
          <span dir="ltr" className="font-mono text-[11.5px] text-[#8a8a8a] truncate blood-ltr">
            {file}
          </span>
          {expectError && (
            <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#dc1f3a]">
              {lang === 'fa' ? 'نمونه خطا' : 'expect error'}
            </span>
          )}
          {realOnly && (
            <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#d1bc8c]">
              {lang === 'fa' ? `فقط Blood واقعی` : `real Blood only`}
            </span>
          )}
        </div>
        <div className="flex items-center gap-3 text-[11.5px]">
          {canRun && !realOnly && (
            <button
              type="button"
              onClick={handleRun}
              className="text-[#dc1f3a] hover:text-[#f23652] font-medium cursor-pointer"
            >
              ▸ {runLabel}
            </button>
          )}
          <button
            type="button"
            onClick={handleCopy}
            className="text-[#8a8a8a] hover:text-white cursor-pointer"
          >
            {copied ? (lang === 'fa' ? 'کپی شد' : 'copied') : copyLabel}
          </button>
          {onOpenPlayground && !realOnly && (
            <button
              type="button"
              onClick={onOpenPlayground}
              className="text-[#8a8a8a] hover:text-white cursor-pointer"
            >
              {openLabel} ↗
            </button>
          )}
        </div>
      </div>

      <pre
        dir="ltr"
        className="px-4 py-3.5 text-[12.5px] leading-[1.68] font-mono text-[#e5e5e5] overflow-x-auto blood-ltr"
      >
        <code>{code}</code>
      </pre>

      {realOnly && cliCommand && (
        <div
          dir="ltr"
          className="px-4 py-2 border-t border-[#1f1f1f] bg-[#121212] text-[11.5px] font-mono text-[#a8a195] flex flex-wrap items-center justify-between gap-2 blood-ltr"
        >
          <span>CLI ({BLOOD_VERSION}): {cliCommand}</span>
        </div>
      )}

      {runResult && (
        <div className="border-t border-[#1f1f1f] bg-[#111111]">
          <button
            type="button"
            onClick={() => setRunResult((prev) => (prev ? { ...prev, open: !prev.open } : null))}
            className="w-full flex items-center justify-between px-4 py-2 text-[11.5px] text-[#8a8a8a] hover:text-white cursor-pointer"
          >
            <span className={runResult.ok ? 'text-[#d1bc8c]' : 'text-[#dc1f3a]'}>
              {runResult.ok
                ? lang === 'fa'
                  ? 'خروجی شبیه‌ساز'
                  : 'Simulator output'
                : lang === 'fa'
                  ? 'خطای شبیه‌ساز'
                  : 'Simulator diagnostic'}
              {runResult.testsSummary ? ` · ${runResult.testsSummary}` : ''}
            </span>
            <span className="font-mono text-[10.5px]">
              {runResult.open
                ? lang === 'fa'
                  ? 'بستن ▴'
                  : 'hide ▴'
                : lang === 'fa'
                  ? 'نمایش ▾'
                  : 'show ▾'}
            </span>
          </button>
          {runResult.open && (
            <div dir="ltr" className="px-4 pb-3.5 space-y-1.5 font-mono text-[12px] blood-ltr">
              {runResult.stdout.length > 0 && (
                <pre className="text-[#f5f5f5] whitespace-pre-wrap">
                  {runResult.stdout.join('\n')}
                </pre>
              )}
              {runResult.stderr.length > 0 && (
                <pre className="text-[#d1bc8c] whitespace-pre-wrap">
                  {runResult.stderr.join('\n')}
                </pre>
              )}
              {runResult.errorMsg && (
                <p className="text-[#dc1f3a] whitespace-pre-wrap">{runResult.errorMsg}</p>
              )}
              {runResult.stdout.length === 0 &&
                runResult.stderr.length === 0 &&
                !runResult.errorMsg && (
                  <p className="text-[#686868]">
                    {runResult.testsSummary ?? (lang === 'fa' ? '(بدون خروجی متنی)' : '(no stdout)')}
                  </p>
                )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export function LessonViewer({
  lesson,
  lessonIndex,
  totalLessons,
  completedIds,
  chapterLessonIds: _chapterLessonIds,
  railChapters,
  onSelectChapter,
  isCompleted,
  onToggleComplete,
  onPrev,
  onNext,
  hasPrev,
  hasNext,
  onQuizAnswer,
  onMarkComplete,
  onOpenInPlayground,
  onOpenGlossary,
  audioPrefs,
}: LessonViewerProps) {
  const { lang, isRtl, t } = useI18n();
  const pick = (b: { en: string; fa: string }) => (lang === 'fa' ? b.fa : b.en);
  const errorTranslator = lang === 'fa' ? PLAIN_ERROR_TRANSLATOR_FA : PLAIN_ERROR_TRANSLATOR;

  const [showCompare, setShowCompare] = useState(false);
  const [walkStep, setWalkStep] = useState(0);

  // Multi-question quiz state
  const [quizChoices, setQuizChoices] = useState<Record<number, number>>({});

  // Break-it & fix-it inline editor
  const [bfCode, setBfCode] = useState(lesson.breakFix.broken);
  const [bfResult, setBfResult] = useState<{ passed: boolean; message: string } | null>(null);
  const [bfExpanded, setBfExpanded] = useState(false);

  // Coding task inline editor
  const [taskCode, setTaskCode] = useState(lesson.task.starter);
  const [hintStep, setHintStep] = useState(0);
  const [showSolution, setShowSolution] = useState(false);
  const [showTracer, setShowTracer] = useState(false);
  const [activeTraceLine, setActiveTraceLine] = useState<number | null>(null);
  const [taskResult, setTaskResult] = useState<{
    passed: boolean;
    feedback: string;
    stdout: string[];
    stderr: string[];
    testsSummary?: string;
    trace: TraceFrame[];
  } | null>(null);

  const taskAnalysis = useMemo(() => analyzeBlood(taskCode), [taskCode]);

  const shuffledQuizOrders = useMemo(
    () =>
      lesson.quiz.map((q, qIdx) =>
        deterministicShuffle(
          q.options.map((_, i) => i),
          `${lesson.id}-q${qIdx}`
        )
      ),
    [lesson.id, lesson.quiz]
  );

  const handleCopy = (text: string) => {
    navigator.clipboard?.writeText(text).catch(() => {});
  };

  const normalizeSnippet = (src: string) => src.replace(/\/\/[^\n]*/g, '').replace(/\s+/g, ' ').trim();

  const handleCheckBreakFix = () => {
    if (audioPrefs.enabled && audioPrefs.executionClick) {
      playExecutionClick(audioPrefs.volume);
    }
    const userNormalized = normalizeSnippet(bfCode);
    const brokenNormalized = normalizeSnippet(lesson.breakFix.broken);
    const fixedNormalized = normalizeSnippet(lesson.breakFix.fixed);

    if (userNormalized === brokenNormalized) {
      setBfResult({
        passed: false,
        message:
          lang === 'fa'
            ? 'هنوز کد خراب رو ویرایش نکردی — اول خطا یا باگ رو اصلاح کن و بعد دوباره بررسی بزن.'
            : 'Nothing changed yet — fix the issue in the snippet before checking.',
      });
      if (audioPrefs.enabled && audioPrefs.buildChimes) {
        window.setTimeout(() => playBuildError(audioPrefs.volume), 50);
      }
      return;
    }

    if (!lesson.simulatorRunnable) {
      const ok = userNormalized === fixedNormalized;
      setBfResult({
        passed: ok,
        message: ok
          ? lang === 'fa'
            ? 'دقیقاً درسته! شکل صحیح Blood واقعی همینه.'
            : 'Exact match with real Blood syntax.'
          : lang === 'fa'
            ? 'هنوز دقیقاً با نسخهٔ درست یکی نیست — توضیح یا دکمه نمایش پاسخ رو ببین.'
            : 'Not quite matching the fixed form yet — check the explanation or show the fix.',
      });
      return;
    }

    const run = runBloodCode(bfCode, lesson.mode);
    const fixedRun = runBloodCode(lesson.breakFix.fixed, lesson.mode);
    const exactMatch = userNormalized === fixedNormalized;
    const outputMatchesFixed =
      fixedRun.ok &&
      run.ok &&
      fixedRun.stdout.length > 0 &&
      run.stdout.join('\n').trim() === fixedRun.stdout.join('\n').trim();
    const brokenRun = runBloodCode(lesson.breakFix.broken, lesson.mode);
    const brokenWasFailing = !brokenRun.ok;

    // Require an exact match, or a real error→ok transition, or matching fixed stdout when broken differed
    const passed =
      exactMatch ||
      (brokenWasFailing && run.ok) ||
      (outputMatchesFixed && run.stdout.join('\n') !== brokenRun.stdout.join('\n'));

    setBfResult({
      passed,
      message: passed
        ? lang === 'fa'
          ? 'خطا برطرف شد و کد سالمه.'
          : 'Bug fixed — code now passes the verification check.'
        : !run.ok && run.diagnostics[0]
          ? `${run.diagnostics[0].code}: ${run.diagnostics[0].message}`
          : lang === 'fa'
            ? 'تغییر دادی ولی هنوز دقیقاً به رفتار درست نرسید — دکمه نمایش پاسخ یا توضیح رو ببین.'
            : 'You changed the code, but it still does not match the expected fix yet.',
    });
    if (audioPrefs.enabled && audioPrefs.buildChimes) {
      window.setTimeout(() => {
        if (passed) playBuildSuccess(audioPrefs.volume);
        else playBuildError(audioPrefs.volume);
      }, 50);
    }
  };

  const handleRunTask = () => {
    if (audioPrefs.enabled && audioPrefs.executionClick) {
      playExecutionClick(audioPrefs.volume);
    }
    const run = runBloodCode(taskCode, lesson.mode);
    const passedTests = run.tests.filter((item) => item.passed).length;
    const stripped = taskCode.replace(/\/\/[^\n]*/g, '');

    let passed = run.ok;
    let feedback = lang === 'fa' ? 'عالیه! همهٔ بررسی‌ها قبول شد.' : 'Nice work — every check passed.';

    if (!run.ok) {
      passed = false;
      const firstErr = run.diagnostics.find((d) => d.severity === 'error');
      feedback = firstErr
        ? `${firstErr.code}: ${firstErr.message}`
        : lang === 'fa'
          ? 'کد هنوز از بررسی شبیه‌ساز عبور نکرد.'
          : 'The code did not pass the simulator check yet.';
    } else if (lesson.task.forbiddenPatterns) {
      for (const f of lesson.task.forbiddenPatterns) {
        if (f.pattern.test(stripped)) {
          passed = false;
          feedback = pick(f.reason);
          break;
        }
      }
    }

    if (passed && lesson.task.requiredTokens?.length) {
      const missing = lesson.task.requiredTokens.find((tok) => !stripped.includes(tok));
      if (missing) {
        passed = false;
        feedback =
          lang === 'fa'
            ? `توی کدت باید این عبارت باشه: ${missing}`
            : `Missing required syntax in your solution: ${missing}`;
      }
    }

    if (passed && lesson.task.expectedOutput?.length) {
      const joined = run.stdout.join('\n');
      const allFound = lesson.task.expectedOutput.every((exp) => joined.includes(exp));
      if (!allFound) {
        passed = false;
        feedback =
          lang === 'fa'
            ? `انتظار می‌ره خروجی شامل این باشه: ${lesson.task.expectedOutput.join(' | ')}`
            : `Expected output to include: ${lesson.task.expectedOutput.join(' | ')}`;
      }
    }

    setTaskResult({
      passed,
      feedback,
      stdout: run.stdout,
      stderr: run.stderr,
      testsSummary:
        run.tests.length > 0
          ? lang === 'fa'
            ? `${passedTests} از ${run.tests.length} تست قبول شد`
            : `${passedTests}/${run.tests.length} tests passed`
          : undefined,
      trace: run.trace || [],
    });

    if (audioPrefs.enabled && audioPrefs.buildChimes) {
      window.setTimeout(() => {
        if (passed) playBuildSuccess(audioPrefs.volume);
        else playBuildError(audioPrefs.volume);
      }, 60);
    }

    if (passed) {
      onMarkComplete(lesson.id);
    }
  };

  const walkthroughExample: LessonExampleItem | undefined =
    lesson.examples[lesson.walkthrough.exampleIndex] ?? lesson.examples[0];
  const walkthroughLines = walkthroughExample ? walkthroughExample.code.split('\n') : [];

  return (
    <article className="max-w-[74ch] space-y-10 pb-12">
      {/* Restored slim crimson heartbeat progress rail across 10 chapters */}
      <HeartbeatProgressRail
        chapters={railChapters}
        completedCount={completedIds.length}
        totalCount={totalLessons}
        onSelectChapter={onSelectChapter}
      />

      {/* Header metadata + Mark as done */}
      <header className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[12px] text-[#8a8a8a]">
            <span className="font-mono text-[#dc1f3a]">{lesson.chapterCode}</span>
            <span>·</span>
            <span>
              {lang === 'fa'
                ? `درس ${lessonIndex + 1} از ${totalLessons}`
                : `Lesson ${lessonIndex + 1} of ${totalLessons}`}
            </span>
            <span>·</span>
            <span>
              {lang === 'fa' ? `~${lesson.minutes} دقیقه` : `~${lesson.minutes} min`}
            </span>
            <span>·</span>
            <span className={lesson.simulatorRunnable ? 'text-[#d1bc8c]' : 'text-[#a8a195]'}>
              {lesson.simulatorRunnable
                ? lang === 'fa'
                  ? 'قابل اجرا در مرورگر'
                  : 'Runnable in browser'
                : lang === 'fa'
                  ? `فقط Blood واقعی (${BLOOD_VERSION})`
                  : `Real Blood only (${BLOOD_VERSION})`}
            </span>
          </div>

          <button
            type="button"
            onClick={onToggleComplete}
            className={`px-3 py-1 rounded-[2px] border text-[12px] transition-colors cursor-pointer ${
              isCompleted
                ? 'border-[#d1bc8c]/50 bg-[#d1bc8c]/10 text-[#d1bc8c]'
                : 'border-[#2d2d2d] text-[#a3a3a3] hover:text-white hover:border-[#404040]'
            }`}
          >
            {isCompleted
              ? lang === 'fa'
                ? '✓ انجام شد'
                : '✓ Completed'
              : lang === 'fa'
                ? 'علامت به عنوان انجام‌شده'
                : 'Mark as done'}
          </button>
        </div>

        <h2 className="text-[28px] md:text-[34px] font-bold tracking-[-0.02em] leading-[1.2] text-white">
          <BidiText text={pick(lesson.title)} />
        </h2>

        <p className="text-[16px] leading-[1.7] text-[#a3a3a3]">
          <BidiText text={pick(lesson.summary)} />
        </p>

        {lesson.simulatorRunnable ? (
          <SimulatorNotice compact />
        ) : (
          <SimulatorNotice
            realOnly
            cliCommand={lesson.cliCommand}
          />
        )}
      </header>

      {/* Opening explanation prose */}
      <section className="space-y-4">
        {lesson.opening.map((p, idx) => (
          <p key={idx} className="text-[15.5px] leading-[1.85] text-[#c7c7c7]">
            <AutoTermText text={pick(p)} onOpenGlossary={onOpenGlossary} />
          </p>
        ))}
      </section>

      {/* Glossary (unboxed) */}
      {lesson.glossary.length > 0 && (
        <section className="space-y-2.5 pt-2">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-[11px] uppercase tracking-[0.1em] text-[#686868]">
              {t.learn.newWords}
            </h3>
            {onOpenGlossary && (
              <button
                type="button"
                onClick={() => onOpenGlossary('')}
                className="text-[11.5px] text-[#dc1f3a] hover:text-[#f23652] cursor-pointer"
              >
                {lang === 'fa' ? 'واژه‌نامه کامل ↗' : 'all terms ↗'}
              </button>
            )}
          </div>
          <dl className="space-y-2">
            {lesson.glossary.map((g) => (
              <div key={g.term} className="text-[14px] leading-relaxed">
                <dt dir="ltr" className="inline-block font-mono text-[#d1bc8c] me-2 blood-ltr">
                  {g.term}
                </dt>
                <dd className="inline text-[#9a9a9a]">
                  <BidiText text={lang === 'fa' ? g.fa : g.en} />
                </dd>
              </div>
            ))}
          </dl>
        </section>
      )}

      {/* Subtopics */}
      {lesson.subtopics.map((sub, idx) => (
        <section key={idx} className="space-y-4">
          <h3 className="text-[20px] font-semibold tracking-[-0.01em] text-white">
            <BidiText text={pick(sub.heading)} />
          </h3>
          {sub.body.map((p, pIdx) => (
            <p key={pIdx} className="text-[15.5px] leading-[1.82] text-[#b8b8b8]">
              <AutoTermText text={pick(p)} onOpenGlossary={onOpenGlossary} />
            </p>
          ))}
          {sub.code && (
            <div className="space-y-2 pt-1">
              <InlineCodeBlock
                file={sub.code.file}
                code={sub.code.code}
                expectError={sub.code.expectError}
                canRun={lesson.simulatorRunnable && !sub.code.expectError}
                mode={lesson.mode}
                realOnly={!lesson.simulatorRunnable}
                cliCommand={lesson.cliCommand}
                onCopy={handleCopy}
                onOpenPlayground={() => onOpenInPlayground(sub.code!.code, sub.code!.file)}
                runLabel={lang === 'fa' ? 'اجرا' : 'run'}
                copyLabel={lang === 'fa' ? 'کپی' : 'copy'}
                openLabel={lang === 'fa' ? 'زمین بازی' : 'playground'}
              />
              {sub.code.note && (
                <p className="text-[13.5px] text-[#8a8a8a] leading-[1.65]">
                  <BidiText text={pick(sub.code.note)} />
                </p>
              )}
            </div>
          )}
        </section>
      ))}

      {/* Syntax template + parts */}
      <section className="space-y-4 border-t border-[#1f1f1f] pt-8">
        <h3 className="text-[11px] uppercase tracking-[0.1em] text-[#686868]">
          {lang === 'fa' ? 'ساختار و الگو' : 'Syntax template'}
        </h3>
        <pre
          dir="ltr"
          className="rounded-[2px] border border-[#242424] bg-[#0d0d0d] px-4 py-3 text-[13px] leading-[1.65] font-mono text-[#d1bc8c] overflow-x-auto blood-ltr"
        >
          <code>{lesson.syntaxTemplate.code}</code>
        </pre>
        {lesson.syntaxTemplate.parts.length > 0 && (
          <div className="divide-y divide-[#1c1c1c] border-t border-b border-[#1c1c1c]">
            {lesson.syntaxTemplate.parts.map((part) => (
              <div
                key={part.token}
                className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-5 py-2.5 text-[13.5px]"
              >
                <code dir="ltr" className="font-mono text-[#a8a195] shrink-0 sm:w-[210px] blood-ltr">
                  {part.token}
                </code>
                <span className="text-[#9e9e9e]">
                  <BidiText text={pick(part.meaning)} />
                </span>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Inline runnable examples */}
      {lesson.examples.length > 0 && (
        <section className="space-y-5 border-t border-[#1f1f1f] pt-8">
          <h3 className="text-[18px] font-semibold text-white">
            {lang === 'fa' ? 'مثال‌های عملی' : 'Examples'}
          </h3>
          {lesson.examples.map((ex) => (
            <div key={ex.id} className="space-y-2.5">
              <h4 className="text-[15px] font-medium text-[#e5e5e5]">
                <BidiText text={pick(ex.title)} />
              </h4>
              <p className="text-[14px] text-[#9a9a9a] leading-[1.7]">
                <BidiText text={pick(ex.description)} />
              </p>
              <InlineCodeBlock
                file={ex.file}
                code={ex.code}
                canRun={lesson.simulatorRunnable && !ex.realOnly}
                mode={lesson.mode}
                realOnly={ex.realOnly}
                cliCommand={ex.cliCommand}
                onCopy={handleCopy}
                onOpenPlayground={() => onOpenInPlayground(ex.code, ex.file)}
                runLabel={lang === 'fa' ? 'اجرای مثال' : 'run example'}
                copyLabel={lang === 'fa' ? 'کپی' : 'copy'}
                openLabel={lang === 'fa' ? 'باز کردن در زمین بازی' : 'open in playground'}
              />
              {ex.expectedOutput && ex.expectedOutput.length > 0 && (
                <div
                  dir="ltr"
                  className="text-[12px] font-mono text-[#8a8a8a] px-3 py-1.5 bg-[#121212] rounded-[2px] blood-ltr"
                >
                  <span className="text-[#686868] me-2">expected:</span>
                  <span className="text-[#d4d4d4]">{ex.expectedOutput.join(' | ')}</span>
                </div>
              )}
            </div>
          ))}
        </section>
      )}

      {/* Line-by-line walkthrough */}
      {lesson.walkthrough.steps.length > 0 && walkthroughLines.length > 0 && (
        <section className="space-y-3 border-t border-[#1f1f1f] pt-8">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-[11px] uppercase tracking-[0.1em] text-[#686868]">
              {t.learn.walkthrough}
            </h3>
            <span className="text-[12px] text-[#686868]">
              {walkStep + 1}/{lesson.walkthrough.steps.length}
            </span>
          </div>
          <div className="space-y-1.5">
            {lesson.walkthrough.steps.map((step, idx) => {
              const active = idx === walkStep;
              const lineText = walkthroughLines[step.line - 1] ?? `L${step.line}`;
              return (
                <button
                  key={`${step.line}-${idx}`}
                  type="button"
                  onClick={() => setWalkStep(idx)}
                  className={`w-full text-start px-3.5 py-2.5 rounded-[2px] border transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#141414] border-[#2e2e2e]'
                      : 'bg-transparent border-transparent hover:bg-[#121212]'
                  }`}
                >
                  <div className="flex items-baseline gap-3">
                    <span dir="ltr" className="font-mono text-[11px] text-[#686868] shrink-0">
                      L{step.line}
                    </span>
                    <code
                      dir="ltr"
                      className={`text-[12.5px] font-mono truncate blood-ltr ${
                        active ? 'text-[#dc1f3a]' : 'text-[#a8a195]'
                      }`}
                    >
                      {lineText.trim()}
                    </code>
                  </div>
                  {active && (
                    <p className="mt-1.5 text-[13.5px] text-[#e5e5e5] leading-[1.65]">
                      <BidiText text={pick(step.note)} />
                    </p>
                  )}
                </button>
              );
            })}
          </div>
        </section>
      )}

      {/* Quick reference table */}
      {lesson.referenceTable.length > 0 && (
        <section className="space-y-3 border-t border-[#1f1f1f] pt-8">
          <h3 className="text-[11px] uppercase tracking-[0.1em] text-[#686868]">
            {lang === 'fa' ? 'مرجع سریع' : 'Quick reference'}
          </h3>
          <div className="overflow-x-auto border border-[#222222] rounded-[2px]">
            <table className="w-full text-[13px] border-collapse">
              <thead>
                <tr className="bg-[#141414] text-[#8a8a8a] text-start border-b border-[#222222]">
                  <th className="py-2 px-3 font-medium text-start">{lang === 'fa' ? 'نحو' : 'Syntax'}</th>
                  <th className="py-2 px-3 font-medium text-start">{lang === 'fa' ? 'کاربرد' : 'Meaning'}</th>
                  <th className="py-2 px-3 font-medium text-start">{lang === 'fa' ? 'مثال' : 'Example'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1c1c1c]">
                {lesson.referenceTable.map((row) => (
                  <tr key={row.syntax} className="bg-[#0d0d0d]">
                    <td dir="ltr" className="py-2 px-3 font-mono text-[#d1bc8c] whitespace-nowrap blood-ltr">
                      {row.syntax}
                    </td>
                    <td className="py-2 px-3 text-[#a3a3a3]">
                      <BidiText text={pick(row.meaning)} />
                    </td>
                    <td dir="ltr" className="py-2 px-3 font-mono text-[#8a8a8a] whitespace-nowrap blood-ltr">
                      {row.example}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* Common mistake (wrong vs right) */}
      {lesson.mistakes.length > 0 && (
        <section className="space-y-4 border-t border-[#1f1f1f] pt-8">
          <h3 className="text-[11px] uppercase tracking-[0.1em] text-[#686868]">
            {lang === 'fa' ? 'اشتباه رایج' : 'Common mistake'}
          </h3>
          {lesson.mistakes.map((m, idx) => (
            <div key={idx} className="space-y-3">
              <p className="text-[15px] font-medium text-white">
                <BidiText text={pick(m.title)} />
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="rounded-[2px] border border-[#3a1f24] bg-[#140d0e] p-3 space-y-1.5">
                  <div className="text-[10.5px] font-mono uppercase tracking-[0.12em] text-[#dc1f3a]">
                    {lang === 'fa' ? '× اشتباه' : '× wrong'}
                  </div>
                  <pre dir="ltr" className="text-[12px] font-mono text-[#e5c5ca] overflow-x-auto blood-ltr">
                    {m.wrong}
                  </pre>
                </div>
                <div className="rounded-[2px] border border-[#2d2b22] bg-[#12110d] p-3 space-y-1.5">
                  <div className="text-[10.5px] font-mono uppercase tracking-[0.12em] text-[#d1bc8c]">
                    {lang === 'fa' ? '✓ درست' : '✓ right'}
                  </div>
                  <pre dir="ltr" className="text-[12px] font-mono text-[#ebe5d3] overflow-x-auto blood-ltr">
                    {m.right}
                  </pre>
                </div>
              </div>
              <p className="text-[14px] text-[#9a9a9a] leading-[1.7]">
                <BidiText text={pick(m.explanation)} />
              </p>
            </div>
          ))}
        </section>
      )}

      {/* Optional language comparison */}
      {lesson.comparison && (
        <section className="space-y-2.5 border-t border-[#1f1f1f] pt-6">
          <button
            type="button"
            onClick={() => setShowCompare((s) => !s)}
            className="flex items-center gap-2 text-[12px] uppercase tracking-[0.06em] text-[#8a8a8a] hover:text-white cursor-pointer"
          >
            <span className="text-[#dc1f3a]">{showCompare ? '▾' : '▸'}</span>
            <span>
              {lang === 'fa'
                ? `مقایسه با ${lesson.comparison.label}`
                : `Compare with ${lesson.comparison.label}`}
            </span>
          </button>
          {showCompare && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
              <div className="rounded-[2px] border border-[#242424] bg-[#101010] p-3 space-y-1.5">
                <div className="text-[10.5px] font-mono uppercase text-[#686868]">
                  {lesson.comparison.label}
                </div>
                <pre dir="ltr" className="text-[12px] font-mono text-[#a3a3a3] overflow-x-auto blood-ltr">
                  {lesson.comparison.other}
                </pre>
              </div>
              <div className="rounded-[2px] border border-[#242424] bg-[#101010] p-3 space-y-1.5">
                <div className="text-[10.5px] font-mono uppercase text-[#d1bc8c]">Blood</div>
                <pre dir="ltr" className="text-[12px] font-mono text-[#e5e5e5] overflow-x-auto blood-ltr">
                  {lesson.comparison.blood}
                </pre>
              </div>
              <p className="md:col-span-2 text-[13.5px] text-[#9a9a9a] leading-[1.65]">
                <BidiText text={pick(lesson.comparison.note)} />
              </p>
            </div>
          )}
        </section>
      )}

      {/* Multi-question quiz */}
      {lesson.quiz.length > 0 && (
        <section className="space-y-5 border-t border-[#1f1f1f] pt-8">
          <h3 className="text-[18px] font-semibold text-white">
            {lang === 'fa' ? 'مرور سریع' : 'Quick check'}
          </h3>
          {lesson.quiz.map((q, qIdx) => {
            const order = shuffledQuizOrders[qIdx] ?? q.options.map((_, i) => i);
            const picked = quizChoices[qIdx];
            return (
              <div key={qIdx} className="space-y-2.5">
                <p className="text-[15px] text-[#f0f0f0] leading-[1.6]">
                  <span className="font-mono text-[12px] text-[#686868] me-2">{qIdx + 1}.</span>
                  <BidiText text={pick(q.question)} />
                </p>
                <div className="space-y-1.5">
                  {order.map((origIdx) => {
                    const opt = q.options[origIdx];
                    const selected = picked === origIdx;
                    const isRight = origIdx === q.correctIndex;
                    const text = pick(opt);
                    return (
                      <button
                        key={origIdx}
                        type="button"
                        onClick={() => {
                          setQuizChoices((prev) => ({ ...prev, [qIdx]: origIdx }));
                          onQuizAnswer(lesson.id, isRight);
                          if (audioPrefs.enabled && isRight) {
                            playQuickFix(audioPrefs.volume);
                          }
                        }}
                        className={`w-full text-start px-3.5 py-2.5 rounded-[2px] border text-[13.5px] transition-colors cursor-pointer ${
                          selected
                            ? isRight
                              ? 'border-[#d1bc8c]/50 bg-[#18160f] text-[#d1bc8c]'
                              : 'border-[#dc1f3a]/60 bg-[#1a0f11] text-[#dc1f3a]'
                            : 'border-[#222222] bg-[#111111] text-[#b3b3b3] hover:text-white hover:border-[#333333]'
                        }`}
                      >
                        <span className="me-2 font-mono">{selected ? (isRight ? '✓' : '×') : '▸'}</span>
                        <BidiText text={text} />
                      </button>
                    );
                  })}
                </div>
                {picked !== undefined && (
                  <p className="text-[13.5px] text-[#9a9a9a] leading-[1.65]">
                    <span
                      className={`font-medium me-1.5 ${
                        picked === q.correctIndex ? 'text-[#d1bc8c]' : 'text-[#dc1f3a]'
                      }`}
                    >
                      {picked === q.correctIndex ? t.learn.correct : t.learn.notQuite}
                    </span>
                    <BidiText text={pick(q.explanation)} />
                  </p>
                )}
              </div>
            );
          })}
        </section>
      )}

      {/* Optional stored-answer exercise */}
      {lesson.exercise && (
        <section className="border-t border-[#1f1f1f] pt-8">
          <InteractiveExercise
            lessonId={lesson.id}
            exercise={{
              kind: lesson.exercise.kind,
              prompt: pick(lesson.exercise.prompt),
              code: lesson.exercise.code,
              answers: lesson.exercise.answers,
              placeholder: lesson.exercise.placeholder,
              targetLine: lesson.exercise.targetLine,
              options: lesson.exercise.options,
              correctIndex: lesson.exercise.correctIndex,
              explanation: pick(lesson.exercise.explanation),
            }}
          />
        </section>
      )}

      {/* Inline Break it & fix it */}
      <section className="space-y-3 border-t border-[#1f1f1f] pt-8">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-[18px] font-semibold text-white">
            {lang === 'fa' ? 'خرابش کن و درستش کن' : 'Break it & fix it'}
          </h3>
          <button
            type="button"
            onClick={() => setBfExpanded((e) => !e)}
            className="text-[12.5px] text-[#d1bc8c] hover:text-white cursor-pointer"
          >
            {bfExpanded
              ? lang === 'fa'
                ? 'بستن تمرین ▴'
                : 'collapse ▴'
              : lang === 'fa'
                ? 'باز کردن تمرین ▾'
                : 'try it inline ▾'}
          </button>
        </div>
        <p className="text-[14px] text-[#9a9a9a] leading-[1.7]">
          <BidiText text={pick(lesson.breakFix.prompt)} />
        </p>

        {bfExpanded && (
          <div className="rounded-[2px] border border-[#262626] bg-[#0d0d0d] overflow-hidden">
            <div className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2 border-b border-[#1f1f1f] bg-[#141414] text-[12px]">
              <span dir="ltr" className="font-mono text-[#8a8a8a] blood-ltr">
                {lesson.breakFix.expectedErrorCode}
              </span>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setBfCode(lesson.breakFix.broken);
                    setBfResult(null);
                  }}
                  className="text-[#8a8a8a] hover:text-white cursor-pointer"
                >
                  {lang === 'fa' ? 'بازنشانی' : 'reset'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setBfCode(lesson.breakFix.fixed);
                    setBfResult(null);
                  }}
                  className="text-[#8a8a8a] hover:text-white cursor-pointer"
                >
                  {lang === 'fa' ? 'نمایش پاسخ' : 'show fix'}
                </button>
                <button
                  type="button"
                  onClick={handleCheckBreakFix}
                  className="ink-crimson-btn px-3 py-1 text-[11.5px] uppercase tracking-[0.04em] cursor-pointer"
                >
                  {lang === 'fa' ? 'بررسی اصلاح' : 'check fix'}
                </button>
              </div>
            </div>
            <div className="h-[190px]">
              <BloodCodeEditor
                value={bfCode}
                onChange={setBfCode}
                diagnostics={[]}
                onRunShortcut={handleCheckBreakFix}
                minHeight="190px"
              />
            </div>
            {bfResult && (
              <div
                className={`px-4 py-2.5 border-t border-[#1f1f1f] text-[13px] ${
                  bfResult.passed ? 'text-[#d1bc8c]' : 'text-[#dc1f3a]'
                }`}
              >
                <BidiText text={bfResult.message} />
                <p className="text-[12.5px] text-[#8a8a8a] mt-1">
                  <BidiText text={pick(lesson.breakFix.explanation)} />
                </p>
              </div>
            )}
          </div>
        )}
      </section>

      {/* Inline Coding task */}
      <section className="space-y-4 border-t border-[#1f1f1f] pt-8">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-[18px] font-semibold text-white">
            {lang === 'fa' ? 'تمرین عملی' : 'Your turn'}
          </h3>
          <button
            type="button"
            onClick={() => onOpenInPlayground(taskCode, `${lesson.id}.blood`)}
            className="text-[12.5px] text-[#dc1f3a] hover:text-[#f23652] cursor-pointer"
          >
            {lang === 'fa' ? 'باز کردن زمین بازی ↗' : 'Open playground ↗'}
          </button>
        </div>

        <p className="text-[15px] text-[#e5e5e5] leading-[1.75]">
          <BidiText text={pick(lesson.task.prompt)} />
        </p>

        {lesson.simulatorRunnable ? (
          <div className="rounded-[2px] border border-[#262626] bg-[#0d0d0d] overflow-hidden">
            <div className="flex flex-wrap items-center justify-between gap-3 px-3.5 py-2 border-b border-[#1f1f1f] bg-[#141414] text-[12px]">
              <span dir="ltr" className="font-mono text-[#8a8a8a] blood-ltr">
                {lesson.id}.blood
              </span>
              <div className="flex items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => {
                    setTaskCode(lesson.task.starter);
                    setTaskResult(null);
                    setShowTracer(false);
                    setActiveTraceLine(null);
                  }}
                  className="text-[#8a8a8a] hover:text-white cursor-pointer"
                >
                  {lang === 'fa' ? 'بازنشانی' : 'reset'}
                </button>
                <button
                  type="button"
                  onClick={handleRunTask}
                  className="ink-crimson-btn px-3.5 py-1 text-[11.5px] uppercase tracking-[0.04em] cursor-pointer"
                >
                  {t.learn.runAndCheck}
                </button>
              </div>
            </div>

            <div className="h-[260px]">
              <BloodCodeEditor
                value={taskCode}
                onChange={setTaskCode}
                diagnostics={taskAnalysis.diagnostics}
                onRunShortcut={handleRunTask}
                onApplyQuickFix={(diag) => {
                  if (!diag.quickFix) return;
                  if (audioPrefs.enabled) playQuickFix(audioPrefs.volume);
                  setTaskCode(diag.quickFix.apply(taskCode));
                }}
                workspaceSymbols={{
                  functions: taskAnalysis.functions,
                  enums: taskAnalysis.enums,
                  structs: taskAnalysis.structs,
                }}
                onKeyClick={
                  audioPrefs.enabled && audioPrefs.keyClicks
                    ? () => playKeyClick(audioPrefs.volume)
                    : undefined
                }
                activeTraceLine={showTracer ? activeTraceLine : null}
                minHeight="260px"
              />
            </div>

            {/* Live diagnostics + result */}
            {(taskAnalysis.diagnostics.length > 0 || taskResult) && (
              <div className="border-t border-[#1f1f1f] bg-[#121212] px-4 py-3.5 space-y-2.5 text-[12.5px]">
                {taskAnalysis.diagnostics.slice(0, 3).map((d) => (
                  <div key={d.id} className="space-y-0.5">
                    <p dir="ltr" className="font-mono text-[#dc1f3a] blood-ltr">
                      {d.code} · L{d.line}: {d.message}
                    </p>
                    {errorTranslator[d.code] && (
                      <p className="text-[#8a8a8a]">
                        <BidiText text={errorTranslator[d.code]} />
                      </p>
                    )}
                  </div>
                ))}

                {taskResult && (
                  <div className="space-y-2">
                    <p className={`font-medium ${taskResult.passed ? 'text-[#d1bc8c]' : 'text-[#dc1f3a]'}`}>
                      {taskResult.passed ? '✓ ' : '× '}
                      <BidiText text={taskResult.feedback} />
                      {taskResult.testsSummary ? ` · ${taskResult.testsSummary}` : ''}
                    </p>
                    {taskResult.stdout.length > 0 && (
                      <pre
                        dir="ltr"
                        className="font-mono text-[12px] text-[#f5f5f5] bg-[#0a0a0a] px-3 py-2 rounded-[2px] overflow-x-auto blood-ltr"
                      >
                        {taskResult.stdout.join('\n')}
                      </pre>
                    )}
                    {taskResult.stderr.length > 0 && (
                      <pre
                        dir="ltr"
                        className="font-mono text-[12px] text-[#d1bc8c] bg-[#0a0a0a] px-3 py-2 rounded-[2px] overflow-x-auto blood-ltr"
                      >
                        {taskResult.stderr.join('\n')}
                      </pre>
                    )}
                    {taskResult.trace.length > 0 && (
                      <div className="pt-1">
                        <button
                          type="button"
                          onClick={() => setShowTracer((s) => !s)}
                          className="text-[11.5px] text-[#8a8a8a] hover:text-white cursor-pointer"
                        >
                          {showTracer
                            ? lang === 'fa'
                              ? 'بستن ردیاب اجرا ▴'
                              : 'hide step trace ▴'
                            : lang === 'fa'
                              ? 'دیدن اجرای گام‌به‌گام ▾'
                              : 'inspect step trace ▾'}
                        </button>
                        {showTracer && (
                          <div className="mt-2">
                            <StepTracerPanel
                              trace={taskResult.trace}
                              stdout={taskResult.stdout}
                              onJumpToLine={setActiveTraceLine}
                              onActiveLineChange={setActiveTraceLine}
                              onRunProgram={handleRunTask}
                            />
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
        ) : (
          <div className="rounded-[2px] border border-[#2a2a2a] bg-[#121212] p-4 space-y-2.5 text-[13.5px]">
            <div className="text-[11px] font-mono uppercase tracking-[0.12em] text-[#d1bc8c]">
              {lang === 'fa'
                ? `تمرین با ابزار واقعی Blood ${BLOOD_VERSION}`
                : `Local Blood ${BLOOD_VERSION} exercise`}
            </div>
            <pre
              dir="ltr"
              className="font-mono text-[12.5px] text-[#e5e5e5] bg-[#0a0a0a] px-3 py-2 rounded-[2px] overflow-x-auto blood-ltr"
            >
              {lesson.cliCommand}
            </pre>
            <p className="text-[#9a9a9a]">
              <BidiText text={pick(lesson.task.keyTakeaway)} />
            </p>
          </div>
        )}

        {/* Staged hints & solution toggle */}
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[12.5px]">
          {lesson.task.hints.length > 0 && hintStep < lesson.task.hints.length && (
            <button
              type="button"
              onClick={() => setHintStep((s) => Math.min(lesson.task.hints.length, s + 1))}
              className="text-[#8a8a8a] hover:text-white cursor-pointer"
            >
              {hintStep === 0
                ? lang === 'fa'
                  ? 'راهنما'
                  : 'Show hint'
                : lang === 'fa'
                  ? `راهنمای بعدی (${hintStep}/${lesson.task.hints.length})`
                  : `Next hint (${hintStep}/${lesson.task.hints.length})`}
            </button>
          )}
          <button
            type="button"
            onClick={() => setShowSolution((s) => !s)}
            className="text-[#8a8a8a] hover:text-white cursor-pointer"
          >
            {showSolution
              ? lang === 'fa'
                ? 'مخفی کردن پاسخ'
                : 'Hide solution'
              : lang === 'fa'
                ? 'نمایش پاسخ'
                : 'Show solution'}
          </button>
        </div>

        {hintStep > 0 && (
          <div className="space-y-2">
            {lesson.task.hints.slice(0, hintStep).map((h, i) => (
              <p
                key={i}
                className="text-[13.5px] text-[#d1bc8c] bg-[#141414] rounded-[2px] px-3.5 py-2.5"
              >
                <span className="font-mono text-[11px] me-2 opacity-70">#{i + 1}</span>
                <BidiText text={pick(h)} />
              </p>
            ))}
          </div>
        )}

        {showSolution && (
          <div className="rounded-[2px] border border-[#242424] bg-[#0d0d0d] overflow-hidden">
            <div className="flex items-center justify-between px-3.5 py-1.5 bg-[#141414] border-b border-[#1f1f1f] text-[11.5px] text-[#8a8a8a]">
              <span>{lang === 'fa' ? 'پاسخ نمونه' : 'Reference solution'}</span>
              {lesson.simulatorRunnable && (
                <button
                  type="button"
                  onClick={() => setTaskCode(lesson.task.solution)}
                  className="text-[#dc1f3a] hover:text-[#f23652] cursor-pointer"
                >
                  {lang === 'fa' ? 'گذاشتن در ادیتور' : 'load into editor'}
                </button>
              )}
            </div>
            <pre
              dir="ltr"
              className="px-4 py-3 text-[12.5px] font-mono text-[#e5e5e5] overflow-x-auto blood-ltr"
            >
              {lesson.task.solution}
            </pre>
          </div>
        )}

        <p className="text-[13.5px] text-[#8a8a8a] pt-1">
          <span className="text-[#d1bc8c] font-medium me-1.5">{t.learn.remember}</span>
          <BidiText text={pick(lesson.task.keyTakeaway)} />
        </p>
      </section>

      {/* Bottom Prev / Next lesson bar */}
      <nav className="flex items-center justify-between gap-4 border-t border-[#1f1f1f] pt-6 text-[13.5px]">
        <button
          type="button"
          disabled={!hasPrev}
          onClick={onPrev}
          className="text-[#9a9a9a] hover:text-white disabled:opacity-30 cursor-pointer"
        >
          {isRtl ? '→ ' : '← '}
          {t.learn.prevStep}
        </button>
        <button
          type="button"
          disabled={!hasNext}
          onClick={onNext}
          className="text-[#dc1f3a] hover:text-[#f23652] font-medium disabled:opacity-30 cursor-pointer"
        >
          {t.learn.nextStep}
          {isRtl ? ' ←' : ' →'}
        </button>
      </nav>
    </article>
  );
}
