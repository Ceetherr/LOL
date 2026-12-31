import React, { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Play } from 'lucide-react';
import type { ExecutionResult, Lang, TopView } from '../types';
import { JsMonogram } from './InkMarks';
import { LearningPathTimeline } from './LearningPathTimeline';
import { CodeEditor } from './CodeEditor';
import { OutputPanel } from './OutputPanel';
import { CHAPTERS, LESSONS } from '../data/curriculum';
import { runJavaScript } from '../runner/jsRunner';
import { t } from '../data/translations';
import { BidiText } from '../utils/bidi';
import { playPassChime, playFailThud } from '../utils/audio';

interface HomeViewProps {
  lang: Lang;
  completedLessons: string[];
  activeLessonId: string;
  onNavigate: (view: TopView, learnTab?: 'curriculum' | 'start-here' | 'quick-start') => void;
  onSelectLesson: (lessonId: string) => void;
  onToggleLesson?: (lessonId: string) => void;
  onResetLessons: () => void;
  onOpenInPlayground: (code: string) => void;
}

export function HomeView({
  lang,
  completedLessons,
  activeLessonId,
  onNavigate,
  onSelectLesson,
  onToggleLesson,
  onResetLessons,
  onOpenInPlayground,
}: HomeViewProps) {
  const copy = t(lang).hero;
  const isFa = lang === 'fa';
  const [spotCode, setSpotCode] = useState(
    `const topics = ["Variables", "Functions", "DOM", "Async"];
const ready = topics.map((name, i) => \`\${i + 1}. \${name}\`);
console.log(ready.join(" · "));`
  );
  const [running, setRunning] = useState(false);
  const [spotResult, setSpotResult] = useState<ExecutionResult | null>(null);

  const executeSpotlight = async (codeToRun: string, withAudio: boolean) => {
    setRunning(true);
    const liveLogs: ExecutionResult['logs'] = [];
    setSpotResult({
      ok: true,
      durationMs: 0,
      logs: [],
      assertions: [],
      trace: [],
      testsPassed: false,
      testsTotal: 0,
      testsSucceeded: 0,
    });
    const res = await runJavaScript(codeToRun, {
      enableTrace: true,
      onLog: (entry) => {
        liveLogs.push(entry);
        setSpotResult((prev) => (prev ? { ...prev, logs: [...liveLogs] } : prev));
      },
    });
    setSpotResult(res);
    setRunning(false);
    if (withAudio) {
      if (res.ok) playPassChime();
      else playFailThud();
    }
  };

  const handleRunSpotlight = () => executeSpotlight(spotCode, true);

  useEffect(() => {
    void executeSpotlight(spotCode, false);
    // Run once on initial mount so the output box is never empty on load
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="ink-container py-10 sm:py-16 space-y-16 ink-fade-in">
      {/* Hero section: wordmark, one line, two buttons, runnable code box with live output */}
      <section className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center ink-hero-wash py-4">
        <div className="lg:col-span-6 space-y-6">
          <div className="flex items-center gap-4">
            <JsMonogram size={56} />
            <div>
              <h1
                className={`m-0 leading-[1.05] text-[#d1bc8c] ${
                  isFa ? 'font-display-fa text-[46px] sm:text-[60px]' : 'font-display-en text-[48px] sm:text-[62px] uppercase'
                }`}
              >
                {copy.title}
              </h1>
              <p className="text-[13px] text-[#8a8a8a] mt-1 m-0">
                {copy.subtitle} <span aria-hidden="true">·</span>{' '}
                <bdi dir="ltr" className="font-mono-code text-[#a8a195]">ES2023+</bdi>
              </p>
            </div>
          </div>

          <p className="text-[16px] text-[#e8dec5] leading-relaxed m-0 max-w-[48ch]">
            <BidiText text={copy.lines[0]} />
          </p>

          <p className="text-[12.5px] text-[#686868] m-0">
            {(() => {
              const parts = copy.notice.split(' · ');
              return (
                <>
                  <span className="text-[#d1bc8c] font-medium">{parts[0]}</span>
                  {parts.slice(1).map((p, i) => (
                    <React.Fragment key={i}>
                      <span aria-hidden="true"> · </span>
                      <span>{p}</span>
                    </React.Fragment>
                  ))}
                </>
              );
            })()}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => onNavigate('learn', 'start-here')}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-[2px] bg-[#d1bc8c] text-[#0a0a0a] font-bold text-[13.5px] hover:bg-[#e0ce9f] transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>{copy.startBtn}</span>
              {isFa ? <ArrowLeft size={16} /> : <ArrowRight size={16} />}
            </button>

            <button
              type="button"
              onClick={() => onNavigate('playground')}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-[2px] border border-[#303030] text-[#e8dec5] hover:border-[#d1bc8c] hover:text-[#d1bc8c] text-[13.5px] transition-colors cursor-pointer whitespace-nowrap"
            >
              {copy.playBtn}
            </button>
          </div>
        </div>

        {/* Live runnable hero code box with output */}
        <div className="lg:col-span-6 space-y-2.5 min-w-0">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono-code text-[11px] text-[#8a8a8a]">
              try-it.js
            </span>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => onOpenInPlayground(spotCode)}
                className="text-[11.5px] text-[#8a8a8a] hover:text-[#d1bc8c] transition-colors cursor-pointer"
              >
                {copy.openInPlayground}
              </button>
              <button
                type="button"
                onClick={handleRunSpotlight}
                disabled={running}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-[2px] bg-[#d1bc8c] text-[#0a0a0a] font-bold text-[12px] hover:bg-[#e0ce9f] disabled:opacity-50 cursor-pointer whitespace-nowrap"
              >
                <Play size={12} />
                {running ? copy.running : copy.runBtn}
              </button>
            </div>
          </div>
          <CodeEditor value={spotCode} onChange={setSpotCode} onRun={handleRunSpotlight} minHeight={145} />
          <OutputPanel result={spotResult} lang={lang} />
        </div>
      </section>

      {/* Curriculum roadmap timeline */}
      <section className="border-t border-[#262626] pt-10">
        <LearningPathTimeline
          lang={lang}
          chapters={CHAPTERS}
          lessons={LESSONS}
          completedLessons={completedLessons}
          activeLessonId={activeLessonId}
          onSelectLesson={onSelectLesson}
          onToggleLesson={onToggleLesson}
          onResetProgress={onResetLessons}
        />
      </section>
    </div>
  );
}
