import { useEffect, useMemo, useState } from 'react';
import { GUIDED_PILLARS, GUIDED_STEPS } from '../data/guidedTutorial';
import { BLOOD_LESSONS, PLAIN_ERROR_TRANSLATOR } from '../data/lessons';
import { PLAIN_ERROR_TRANSLATOR_FA } from '../data/lessonsFa';
import { analyzeBlood, runBloodCode } from '../lib/bloodEngine';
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
import {
  LearningPathTimeline,
  type TimelineNode,
  type TimelineStage,
} from './LearningPathTimeline';
import { BidiText } from './BidiText';
import { Stamp } from './InkPrimitives';

const GUIDED_STORAGE_KEY = 'blood_guided_steps_v1';

interface GuidedTutorialPanelProps {
  onOpenInPlayground: (code: string, label: string) => void;
  onFinishToLessons: () => void;
  audioPrefs: AudioPrefs;
  onAudioPrefsChange: (prefs: AudioPrefs) => void;
  onCompletedCountChange?: (count: number) => void;
}

export function GuidedTutorialPanel({
  onOpenInPlayground,
  onFinishToLessons,
  audioPrefs,
  onAudioPrefsChange,
  onCompletedCountChange,
}: GuidedTutorialPanelProps) {
  const { lang, isRtl } = useI18n();
  const [stepIdx, setStepIdx] = useState(0);
  const [code, setCode] = useState(GUIDED_STEPS[0].starterCode);
  const [showHint, setShowHint] = useState(false);
  const [activeNote, setActiveNote] = useState<string | null>(null);
  const [hitKey, setHitKey] = useState(0);
  const [result, setResult] = useState<{
    passed: boolean;
    message: string;
    stdout: string[];
    stderr: string[];
  } | null>(null);

  const [completed, setCompleted] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(GUIDED_STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    const syncGuided = () => {
      try {
        const raw = localStorage.getItem(GUIDED_STORAGE_KEY);
        setCompleted(raw ? JSON.parse(raw) : []);
      } catch {
        // ignore
      }
    };
    window.addEventListener('blood-backup-imported', syncGuided);
    return () => window.removeEventListener('blood-backup-imported', syncGuided);
  }, []);

  const step = GUIDED_STEPS[stepIdx];
  const analysis = useMemo(() => analyzeBlood(code), [code]);
  const translator = lang === 'fa' ? PLAIN_ERROR_TRANSLATOR_FA : PLAIN_ERROR_TRANSLATOR;

  useEffect(() => {
    setCode(step.starterCode);
    setShowHint(false);
    setActiveNote(null);
    setResult(null);
  }, [step.id, step.starterCode]);

  const runCheck = (overrideCode?: string) => {
    const src = overrideCode ?? code;
    if (audioPrefs.enabled && audioPrefs.executionClick) {
      playExecutionClick(audioPrefs.volume);
    }
    const run = runBloodCode(src, step.mode);
    const ver = step.check(run.stdout, run.ok, src);
    setHitKey((k) => k + 1);
    setResult({
      passed: ver.passed,
      message: lang === 'fa' ? ver.messageFa : ver.messageEn,
      stdout: run.stdout,
      stderr: run.stderr,
    });
    if (audioPrefs.enabled && audioPrefs.buildChimes) {
      window.setTimeout(() => {
        if (ver.passed) playBuildSuccess(audioPrefs.volume);
        else playBuildError(audioPrefs.volume);
      }, 65);
    }
    if (ver.passed && !completed.includes(step.id)) {
      const next = [...completed, step.id];
      setCompleted(next);
      onCompletedCountChange?.(next.length);
      try {
        localStorage.setItem(GUIDED_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore
      }
    }
  };

  const handleQuickTry = (tryCode: string, note: string) => {
    if (audioPrefs.enabled) playQuickFix(audioPrefs.volume);
    setCode(tryCode);
    setActiveNote(note);
    runCheck(tryCode);
  };

  const clearProgress = () => {
    setCompleted([]);
    onCompletedCountChange?.(0);
    try {
      localStorage.removeItem(GUIDED_STORAGE_KEY);
    } catch {
      // Ignore
    }
  };

  const timelineStages: TimelineStage[] = GUIDED_PILLARS.map((pillar) => ({
    id: pillar.id,
    num: pillar.num,
    title: lang === 'fa' ? pillar.titleFa : pillar.titleEn,
    subtitle: lang === 'fa' ? pillar.descFa : pillar.descEn,
    imageSrc: '',
    imageAlt: '',
    fallbackGradient: '',
  }));

  const timelineNodes: TimelineNode[] = GUIDED_STEPS.map((s) => ({
    id: s.id,
    stageId: s.pillar,
    num: s.number,
    shortLabel: lang === 'fa' ? s.shortFa : s.shortEn,
    fullTitle: lang === 'fa' ? s.titleFa : s.titleEn,
    sublabel: lang === 'fa' ? s.taglineFa : s.taglineEn,
  }));

  return (
    <div className="space-y-10 animate-panel-in">
      <LearningPathTimeline
        stages={timelineStages}
        nodes={timelineNodes}
        activeNodeId={step.id}
        completedIds={completed}
        onSelectNode={(nodeId) => {
          const nextIdx = GUIDED_STEPS.findIndex((s) => s.id === nodeId);
          if (nextIdx !== -1) setStepIdx(nextIdx);
        }}
        eyebrowLabel={lang === 'fa' ? 'مسیر شروع از صفر' : 'quick-start track'}
        progressLabel={
          lang === 'fa'
            ? `${completed.length} از ${GUIDED_STEPS.length} تمرین تمام شده`
            : `${completed.length}/${GUIDED_STEPS.length} completed`
        }
        onClearProgress={clearProgress}
        clearLabel={lang === 'fa' ? 'پاک کردن' : 'clear'}
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Left: Unboxed editorial guide prose */}
        <div className="lg:col-span-5 space-y-6">
          <div className="space-y-2.5">
            <div className="flex flex-wrap items-center gap-3 text-[12px]">
              <Stamp seed={1}>{step.number}</Stamp>
              <span className="text-[#686868]">
                {lang === 'fa' ? step.taglineFa : step.taglineEn.toLowerCase()}
              </span>
            </div>
            <h2 className="ink-section-title">
              <BidiText text={lang === 'fa' ? step.titleFa : step.titleEn} />
            </h2>
            <p className="text-[#8a8a8a]">
              <BidiText text={lang === 'fa' ? step.explainFa : step.explainEn.toLowerCase()} />
            </p>
          </div>

          <p className="text-[12.5px] text-[#686868]">
            {lang === 'fa' ? 'خط‌های کلیدی:' : 'focus lines:'}{' '}
            <span dir="ltr" className="text-[#dc1f3a] tabular-nums">
              {step.focusLines.map((l) => `L${l}`).join(', ')}
            </span>
          </p>

          <div className="space-y-2.5">
            <p className="text-[11px] uppercase tracking-[0.05em] text-[#686868]">
              {lang === 'fa' ? 'امتحان سریع' : 'one-click tries'}
            </p>
            <div className="flex flex-wrap gap-2">
              {step.quickTries.map((qt) => (
                <button
                  key={qt.labelEn}
                  type="button"
                  onClick={() => handleQuickTry(qt.code, lang === 'fa' ? qt.noteFa : qt.noteEn)}
                  className="ink-fill-btn px-3 py-1.5 text-[12px] cursor-pointer"
                >
                  <BidiText text={lang === 'fa' ? qt.labelFa : qt.labelEn.toLowerCase()} />
                </button>
              ))}
            </div>
            {activeNote && (
              <p className="text-[12.5px] text-[#d1bc8c]">
                <span className="text-[#dc1f3a]">▸</span>{' '}
                <BidiText text={activeNote} />
              </p>
            )}
          </div>

          <div className="space-y-1.5">
            <p className="text-[12px] uppercase tracking-[0.05em] text-[#dc1f3a]">
              {lang === 'fa' ? 'نوبت شماست' : 'your tiny edit'}
            </p>
            <p className="text-[#ffffff]">
              <BidiText text={lang === 'fa' ? step.taskFa : step.taskEn.toLowerCase()} />
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[12.5px]">
            <button
              type="button"
              onClick={() => setShowHint((h) => !h)}
              className="text-[#8a8a8a] hover:text-[#ffffff] cursor-pointer"
            >
              {showHint
                ? lang === 'fa'
                  ? 'بستن راهنما'
                  : 'hide hint'
                : lang === 'fa'
                  ? 'راهنما'
                  : 'hint'}
            </button>
            <button
              type="button"
              onClick={() => setCode(step.solutionCode)}
              className="text-[#8a8a8a] hover:text-[#ffffff] cursor-pointer"
            >
              {lang === 'fa' ? 'نمایش پاسخ' : 'show answer'}
            </button>
            <button
              type="button"
              onClick={() => onOpenInPlayground(code, `${step.id}.blood`)}
              className="text-[#dc1f3a] hover:text-[#f23652] cursor-pointer"
            >
              {lang === 'fa' ? 'باز کردن توی پلی‌گراند' : 'open in playground'} ↗
            </button>
          </div>

          {showHint && (
            <p className="bg-[#141414] rounded-[2px] px-4 py-3 text-[12.5px] text-[#d1bc8c]">
              <BidiText text={lang === 'fa' ? step.hintFa : step.hintEn} />
            </p>
          )}

          <div className="flex items-center justify-between pt-2 text-[13px]">
            <button
              type="button"
              disabled={stepIdx === 0}
              onClick={() => setStepIdx((i) => Math.max(0, i - 1))}
              className="text-[#8a8a8a] hover:text-[#ffffff] disabled:opacity-30 cursor-pointer"
            >
              {isRtl ? '→ ' : '← '}
              {lang === 'fa' ? 'قبلی' : 'prev'}
            </button>
            <button
              type="button"
              disabled={stepIdx === GUIDED_STEPS.length - 1}
              onClick={() => setStepIdx((i) => Math.min(GUIDED_STEPS.length - 1, i + 1))}
              className="text-[#dc1f3a] hover:text-[#f23652] disabled:opacity-30 cursor-pointer"
            >
              {lang === 'fa' ? 'گام بعدی' : 'next'}
              {isRtl ? ' ←' : ' →'}
            </button>
          </div>
        </div>

        {/* Right: Embedded interactive demo window */}
        <div className="lg:col-span-7 lg:sticky lg:top-8 ink-demo-window">
          <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-2.5 bg-[#141414]">
            <span dir="ltr" className="text-[12px] text-[#8a8a8a] blood-ltr">
              {step.id}.blood
            </span>
            <div className="flex items-center gap-4 text-[12px]">
              <AudioSettingsPopover prefs={audioPrefs} onChange={onAudioPrefsChange} />
              <button
                type="button"
                onClick={() => {
                  setCode(step.starterCode);
                  setActiveNote(null);
                  setResult(null);
                }}
                className="text-[#8a8a8a] hover:text-[#ffffff] cursor-pointer"
              >
                {lang === 'fa' ? 'کد اولیه' : 'reset'}
              </button>
              <button
                type="button"
                onClick={() => runCheck()}
                className="ink-crimson-btn px-3 py-1 text-[12px] uppercase tracking-[0.04em] cursor-pointer"
              >
                {lang === 'fa' ? 'اجرا و چک' : 'run'}
              </button>
            </div>
          </div>

          <div className="h-[340px]">
            <BloodCodeEditor
              value={code}
              onChange={setCode}
              diagnostics={analysis.diagnostics}
              onRunShortcut={() => runCheck()}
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
              minHeight="340px"
            />
          </div>

          <div className="bg-[#141414] px-4 py-4 space-y-3 text-[12.5px]">
            {analysis.diagnostics.length > 0 && (
              <div className="space-y-2">
                {analysis.diagnostics.slice(0, 2).map((d) => (
                  <div key={d.id} className="space-y-1">
                    <p dir="ltr" className="text-[#dc1f3a] blood-ltr">
                      {d.code} · line {d.line}: {d.message}
                    </p>
                    {translator[d.code] && (
                      <p className="text-[#8a8a8a]">
                        <BidiText text={translator[d.code]} />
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
                    <Stamp seed={result.passed ? 2 : 3} tone={result.passed ? 'white' : 'crimson'} hit>
                      {result.passed
                        ? lang === 'fa'
                          ? 'درسته'
                          : 'STEP COMPLETE'
                        : lang === 'fa'
                          ? 'دوباره تلاش کنید'
                          : 'KEEP TRYING'}
                    </Stamp>
                    <p className="text-[#ffffff] pt-1">
                      <BidiText text={result.message} />
                    </p>
                  </div>
                  {result.passed && stepIdx < GUIDED_STEPS.length - 1 && (
                    <button
                      type="button"
                      onClick={() => setStepIdx((i) => i + 1)}
                      className="ink-crimson-btn px-3 py-1.5 text-[12px] whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {lang === 'fa'
                        ? `گام بعدی (${GUIDED_STEPS[stepIdx + 1].number})`
                        : `next ${GUIDED_STEPS[stepIdx + 1].number}`}
                    </button>
                  )}
                  {result.passed && stepIdx === GUIDED_STEPS.length - 1 && (
                    <button
                      type="button"
                      onClick={onFinishToLessons}
                      className="ink-crimson-btn px-3 py-1.5 text-[12px] whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {lang === 'fa'
                        ? `${BLOOD_LESSONS.length} درس کامل`
                        : `${BLOOD_LESSONS.length} lessons`}
                    </button>
                  )}
                </div>
                {result.stdout.length > 0 && (
                  <pre dir="ltr" className="text-[#d1bc8c] whitespace-pre-wrap blood-ltr pt-1">
                    {result.stdout.join('\n')}
                  </pre>
                )}
              </div>
            ) : (
              <p className="text-[#686868]">
                {lang === 'fa'
                  ? 'یکی از دکمه‌های «امتحان سریع» رو بزنید یا خودتون کد رو تغییر بدید و «اجرا و چک» رو بزنید.'
                  : 'pick a one-click try or edit the code, then hit run.'}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
