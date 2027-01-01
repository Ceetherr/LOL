import { useEffect, useMemo, useState } from 'react';
import { MINI_PROJECTS } from '../data/miniProjects';
import { PLAIN_ERROR_TRANSLATOR } from '../data/lessons';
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
import { BidiText } from './BidiText';
import { InkTabs, Stamp } from './InkPrimitives';

const PROJECTS_KEY = 'blood_completed_projects_v1';

interface MiniProjectsPanelProps {
  onOpenInPlayground: (code: string, label: string) => void;
  audioPrefs: AudioPrefs;
  onAudioPrefsChange: (prefs: AudioPrefs) => void;
  onCompletedCountChange?: (count: number) => void;
}

export function MiniProjectsPanel({
  onOpenInPlayground,
  audioPrefs,
  onAudioPrefsChange,
  onCompletedCountChange,
}: MiniProjectsPanelProps) {
  const { lang, isRtl, t } = useI18n();
  const isFa = lang === 'fa';
  const [activeIdx, setActiveIdx] = useState(0);
  const [code, setCode] = useState(MINI_PROJECTS[0].starterCode);
  const [hintLevel, setHintLevel] = useState<0 | 1 | 2>(0);
  const [hitKey, setHitKey] = useState(0);

  const [result, setResult] = useState<{
    passed: boolean;
    feedback: string;
    testsSummary: string;
    stdout: string[];
  } | null>(null);

  const [completed, setCompleted] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(PROJECTS_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const project = MINI_PROJECTS[activeIdx];
  const analysis = useMemo(() => analyzeBlood(code), [code]);
  const errorTranslator = isFa ? PLAIN_ERROR_TRANSLATOR_FA : PLAIN_ERROR_TRANSLATOR;

  useEffect(() => {
    setCode(project.starterCode);
    setHintLevel(0);
    setResult(null);
  }, [project]);

  useEffect(() => {
    onCompletedCountChange?.(completed.length);
  }, [completed.length, onCompletedCountChange]);

  const handleVerify = () => {
    if (audioPrefs.enabled && audioPrefs.executionClick) {
      playExecutionClick(audioPrefs.volume);
    }
    setHitKey((k) => k + 1);

    const run = runBloodCode(code, project.mode);
    const errCount = run.diagnostics.filter((d) => d.severity === 'error').length;
    const passedCount = run.tests.filter((item) => item.passed).length;
    const check = project.verify({
      ok: run.ok,
      errorCount: errCount,
      testsPassed: passedCount,
      testsTotal: run.tests.length,
      stdout: run.stdout,
      code,
    });

    setResult({
      passed: check.passed,
      feedback: isFa ? check.feedbackFa : check.feedbackEn,
      testsSummary: isFa
        ? `${passedCount} از ${run.tests.length} تست پاس شد`
        : `${passedCount}/${run.tests.length} tests passed`,
      stdout: run.stdout,
    });

    if (audioPrefs.enabled && audioPrefs.buildChimes) {
      window.setTimeout(() => {
        if (check.passed) playBuildSuccess(audioPrefs.volume);
        else playBuildError(audioPrefs.volume);
      }, 65);
    }

    if (check.passed && !completed.includes(project.id)) {
      const next = [...completed, project.id];
      setCompleted(next);
      try {
        localStorage.setItem(PROJECTS_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
    }
  };

  return (
    <div className="space-y-8 animate-panel-in">
      <InkTabs
        ariaLabel="Mini projects"
        activeId={project.id}
        onChange={(id) => {
          const idx = MINI_PROJECTS.findIndex((p) => p.id === id);
          if (idx !== -1) setActiveIdx(idx);
        }}
        tabs={MINI_PROJECTS.map((p) => ({
          id: p.id,
          label: `${completed.includes(p.id) ? '✓ ' : ''}${p.number} · ${isFa ? p.titleFa : p.titleEn}`,
        }))}
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Left: Brief, requirements, progressive hints */}
        <div className="lg:col-span-5 space-y-7">
          <div className="space-y-2.5">
            <div className="flex flex-wrap items-center gap-3 text-[12px]">
              <Stamp seed={4} tone={completed.includes(project.id) ? 'white' : 'crimson'}>
                {completed.includes(project.id) ? (isFa ? 'تمام شد' : 'DONE') : project.number}
              </Stamp>
              <span className="text-[#8a8a8a] uppercase tracking-[0.04em]">{project.difficulty}</span>
              <span className="text-[#686868]">
                · {isFa ? 'شروع از صفحه خالی' : 'build from blank'}
              </span>
            </div>
            <h2 className="ink-section-title">
              {isFa ? project.titleFa : project.titleEn}
            </h2>
            <p className="text-[#8a8a8a] leading-[1.75]">
              <BidiText text={isFa ? project.summaryFa : project.summaryEn} />
            </p>
          </div>

          <div className="space-y-2.5">
            <p className="text-[11px] uppercase tracking-[0.05em] text-[#dc1f3a]">
              {isFa ? 'چیزهایی که باید بسازید' : 'requirements'}
            </p>
            <ul className="space-y-2.5 text-[13px] text-white leading-[1.6]">
              {(isFa ? project.requirementsFa : project.requirementsEn).map((req) => (
                <li key={req} className="flex items-start gap-2.5">
                  <span className="text-[#dc1f3a] mt-0.5">▸</span>
                  <BidiText text={req} />
                </li>
              ))}
            </ul>
          </div>

          {/* Progressive hints */}
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[12.5px]">
              <button
                type="button"
                onClick={() => setHintLevel((lvl) => (lvl === 0 ? 1 : lvl === 1 ? 2 : 0))}
                className="text-[#8a8a8a] hover:text-white cursor-pointer"
              >
                {hintLevel === 0
                  ? isFa ? 'راهنمای ۱' : 'hint 1'
                  : hintLevel === 1
                    ? isFa ? 'راهنمای دقیق‌تر' : 'show hint 2'
                    : isFa ? 'مخفی کردن راهنما' : 'hide hints'}
              </button>
              <button
                type="button"
                onClick={() => setCode(project.solutionCode)}
                className="text-[#8a8a8a] hover:text-white cursor-pointer"
              >
                {t.learn.showAnswer}
              </button>
              <button
                type="button"
                onClick={() => onOpenInPlayground(code, `${project.id}.blood`)}
                className="text-[#dc1f3a] hover:text-[#f23652] cursor-pointer"
              >
                {t.learn.openInPlayground} ↗
              </button>
            </div>

            {hintLevel >= 1 && (
              <p className="bg-[#141414] rounded-[2px] px-4 py-3 text-[12.5px] text-[#d1bc8c] leading-[1.6]">
                <span className="text-[#686868] me-1.5">1.</span>
                <BidiText text={isFa ? project.hint1Fa : project.hint1En} />
              </p>
            )}
            {hintLevel >= 2 && (
              <p className="bg-[#141414] rounded-[2px] px-4 py-3 text-[12.5px] text-white leading-[1.6]">
                <span className="text-[#dc1f3a] me-1.5">2.</span>
                <BidiText text={isFa ? project.hint2Fa : project.hint2En} />
              </p>
            )}
          </div>

          <div className="flex items-center justify-between pt-2 text-[13px]">
            <button
              type="button"
              disabled={activeIdx === 0}
              onClick={() => setActiveIdx((i) => Math.max(0, i - 1))}
              className="text-[#8a8a8a] hover:text-white disabled:opacity-30 cursor-pointer"
            >
              {isRtl ? '→ ' : '← '}
              {t.learn.prev}
            </button>
            <button
              type="button"
              disabled={activeIdx === MINI_PROJECTS.length - 1}
              onClick={() => setActiveIdx((i) => Math.min(MINI_PROJECTS.length - 1, i + 1))}
              className="text-[#dc1f3a] hover:text-[#f23652] disabled:opacity-30 cursor-pointer"
            >
              {isFa ? 'پروژه بعدی' : 'next project'}
              {isRtl ? ' ←' : ' →'}
            </button>
          </div>
        </div>

        {/* Right: Sticky blank-canvas editor window */}
        <div className="lg:col-span-7 lg:sticky lg:top-8 ink-demo-window">
          <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-2.5 bg-[#141414]">
            <span dir="ltr" className="text-[12px] text-[#8a8a8a] blood-ltr">
              {project.id}.blood
            </span>
            <div className="flex items-center gap-4 text-[12px]">
              <AudioSettingsPopover prefs={audioPrefs} onChange={onAudioPrefsChange} />
              <button
                type="button"
                onClick={() => {
                  setCode(project.starterCode);
                  setResult(null);
                }}
                className="text-[#8a8a8a] hover:text-white cursor-pointer"
              >
                {isFa ? t.learn.reset : 'clear'}
              </button>
              <button
                type="button"
                onClick={handleVerify}
                className="ink-crimson-btn px-3 py-1 text-[12px] uppercase tracking-[0.04em] cursor-pointer"
              >
                {isFa ? 'بررسی پروژه' : 'run & verify'}
              </button>
            </div>
          </div>

          <div className="h-[380px]">
            <BloodCodeEditor
              value={code}
              onChange={setCode}
              diagnostics={analysis.diagnostics}
              onRunShortcut={handleVerify}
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
              minHeight="380px"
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
              <div key={hitKey} className="space-y-2.5 animate-panel-in">
                <div className="flex flex-wrap items-center gap-3">
                  <Stamp seed={result.passed ? 2 : 3} tone={result.passed ? 'white' : 'crimson'} hit>
                    {result.passed ? (isFa ? 'قبول شد' : 'PASSED') : isFa ? 'هنوز ناقص است' : 'KEEP GOING'}
                  </Stamp>
                  <span className="text-xs text-[#8a8a8a]">{result.testsSummary}</span>
                </div>
                <p className="text-white">
                  <BidiText text={result.feedback} />
                </p>
                {result.stdout.length > 0 && (
                  <pre dir="ltr" className="text-[#d1bc8c] whitespace-pre-wrap blood-ltr pt-1">
                    {result.stdout.join('\n')}
                  </pre>
                )}
              </div>
            ) : (
              <p className="text-[#686868]">
                {isFa
                  ? 'کد خودتان را از بالا بنویسید و روی «بررسی پروژه» بزنید.'
                  : 'write your solution above and press run & verify.'}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
