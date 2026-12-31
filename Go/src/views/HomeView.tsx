import { ArrowLeft, ArrowRight, Play, Terminal } from 'lucide-react';
import { useRef, useState } from 'react';
import { AutoTermText } from '../components/AutoTermText';
import { BidiText } from '../components/BidiText';
import { CodeBlock } from '../components/CodeBlock';
import { GoMark } from '../components/GoMark';
import { HalftoneGraphic } from '../components/HalftoneGraphic';
import { RunResultSummary } from '../components/RunOutputPanel';
import { SectionLayout } from '../components/SectionLayout';
import { Stamp } from '../components/Stamp';
import { CHAPTER_META, TOTAL_LESSONS } from '../data/curriculumMeta';
import { SPOTLIGHT_PRESETS } from '../data/examples';
import { runGo } from '../lib/goEngine';
import { UI } from '../lib/i18n';
import { runGoWithApi } from '../lib/remoteRunner';
import { playFeedbackTone } from '../lib/sound';
import type { GoRunResult, Lang, LearnTab, MainView } from '../types';

interface HomeViewProps {
  lang: Lang;
  completedLessons: string[];
  onNavigate: (view: MainView, learnTab?: LearnTab) => void;
  onOpenLesson: (lessonId: string) => void;
  onOpenInPlayground: (code: string) => void;
}

const HERO_SNIPPETS: Record<'run' | 'test' | 'conc', { labelKey: 'quickTabRun' | 'quickTabTest' | 'quickTabConc'; code: string; testCode?: string }> = {
  run: {
    labelKey: 'quickTabRun',
    code: `package main

import "fmt"

func main() {
\tlangs := []string{"Go", "Simplicity", "Concurrency"}
\tfor i, item := range langs {
\t\tfmt.Printf("%d. %s\\n", i+1, item)
\t}
}`,
  },
  test: {
    labelKey: 'quickTabTest',
    code: `package main

import "fmt"

func Double(n int) int {
\treturn n * 2
}

func main() {
\tfmt.Println(Double(21))
}`,
    testCode: `package main

import "testing"

func TestDouble(t *testing.T) {
\tif got := Double(21); got != 42 {
\t\tt.Errorf("Double(21) = %d, want 42", got)
\t}
}`,
  },
  conc: {
    labelKey: 'quickTabConc',
    code: `package main

import "fmt"

func main() {
\tch := make(chan string, 2)
\tgo func() { ch <- "ping" }()
\tgo func() { ch <- "pong" }()
\tfmt.Println(<-ch, "->", <-ch)
}`,
  },
};

const PILLARS = [
  {
    num: '01',
    title: { fa: 'سرعت کامپایل و باینری مستقل', en: 'Instant Compile & Single Binary' },
    desc: {
      fa: 'یک دستور go build کد شما را بدون نیاز به VM یا وابستگی خارجی به فایل اجرایی ماشین تبدیل می‌کند.',
      en: 'One `go build` compiles your codebase in milliseconds into a self-contained binary with zero runtime dependencies.',
    },
  },
  {
    num: '02',
    title: { fa: 'ایمنی تایپ و مقادیر صفر قطعی', en: 'Static Types & Zero Values' },
    desc: {
      fa: 'خبری از undefined نیست؛ هر متغیر با مقدار صفر قطعی (0، false، ""، nil) شروع می‌شود و خطاهای تایپ در زمان کامپایل شکار می‌شوند.',
      en: 'Every variable starts in a predictable zero value (`0`, `false`, `""`, `nil`) and type mismatches fail before your code ever runs.',
    },
  },
  {
    num: '03',
    title: { fa: 'ترکیب و Interface ضمنی', en: 'Composition & Implicit Interfaces' },
    desc: {
      fa: 'بدون سلسله‌مراتب سنگین کلاس و وراثت؛ اگر تایپی متدهای یک interface را داشته باشد، خودکار قرارداد را برآورده می‌کند.',
      en: 'Skip rigid class trees: any struct implementing the required methods satisfies an interface automatically—no `implements` needed.',
    },
  },
  {
    num: '04',
    title: { fa: 'هم‌زمانی ذاتی با Goroutine و Channel', en: 'Native Concurrency' },
    desc: {
      fa: 'هزاران گوروتین سبک را با کلیدواژه go بسازید و داده‌ها را ایمن از طریق کانال‌ها و select جابه‌جا کنید.',
      en: 'Launch lightweight goroutines with `go` and coordinate safely via typed channels, `select`, and `sync.WaitGroup`.',
    },
  },
];

export function HomeView({
  lang,
  completedLessons,
  onNavigate,
  onOpenLesson,
  onOpenInPlayground,
}: HomeViewProps) {
  const [heroTab, setHeroTab] = useState<'run' | 'test' | 'conc'>('run');
  const [heroResult, setHeroResult] = useState<GoRunResult | null>(() =>
    runGo(HERO_SNIPPETS.run.code, { mode: 'run' }),
  );
  const [heroRunning, setHeroRunning] = useState(false);
  const heroReqRef = useRef(0);

  const [spotlightId, setSpotlightId] = useState(SPOTLIGHT_PRESETS[0].id);
  const activePreset = SPOTLIGHT_PRESETS.find((p) => p.id === spotlightId) ?? SPOTLIGHT_PRESETS[0];
  const [spotlightResult, setSpotlightResult] = useState<GoRunResult | null>(() =>
    runGo(SPOTLIGHT_PRESETS[0].code, { mode: 'run' }),
  );
  const [spotlightRunning, setSpotlightRunning] = useState(false);
  const spotlightReqRef = useRef(0);

  const runHeroTab = async (tab: 'run' | 'test' | 'conc') => {
    setHeroTab(tab);
    const reqId = ++heroReqRef.current;
    setHeroRunning(true);
    const spec = HERO_SNIPPETS[tab];
    const res = await runGoWithApi(spec.code, {
      mode: spec.testCode ? 'test' : 'run',
      testCode: spec.testCode,
    });
    if (heroReqRef.current !== reqId) return;
    setHeroRunning(false);
    setHeroResult(res);
    playFeedbackTone(res.ok ? 'pass' : 'fail');
  };

  const runSpotlightCode = async (code: string) => {
    const reqId = ++spotlightReqRef.current;
    setSpotlightRunning(true);
    const res = await runGoWithApi(code, { mode: 'run' });
    if (spotlightReqRef.current !== reqId) return;
    setSpotlightRunning(false);
    setSpotlightResult(res);
    playFeedbackTone(res.ok ? 'pass' : 'fail');
  };

  const handleSelectSpotlight = (id: string) => {
    const found = SPOTLIGHT_PRESETS.find((p) => p.id === id) ?? SPOTLIGHT_PRESETS[0];
    setSpotlightId(found.id);
    spotlightReqRef.current++;
    setSpotlightRunning(false);
    const res = runGo(found.code, { mode: 'run' });
    setSpotlightResult(res);
    playFeedbackTone('tick');
  };

  return (
    <SectionLayout className="py-10 sm:py-14 space-y-20">
      {/* HERO */}
      <section className="grid gap-10 lg:grid-cols-12 lg:items-center">
        <div className="min-w-0 lg:col-span-6 space-y-5">
          <div className="hero-ink-wash inline-block">
            <div dir="ltr" className="relative z-10 inline-flex items-center gap-3.5">
              <GoMark size={52} />
              <h1 className="hero-wordmark">GO</h1>
            </div>
          </div>

          <p className="text-base sm:text-lg leading-relaxed text-[#d4d4d4] max-w-[52ch]">
            <BidiText text={UI.home.subtitle[lang]} />
          </p>

          <p className={`text-xs text-[#8a8a8a] ${lang === 'en' ? 'font-code' : ''}`}>
            <span className="text-[#5ea4b8] font-semibold">{UI.home.metaLeft[lang]}</span>
            <span className="mx-2 text-[#444]">·</span>
            <span>{UI.home.metaRest[lang]}</span>
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Stamp variant={1} onClick={() => onNavigate('learn', 'curriculum')}>
              <span>{UI.home.ctaLearn[lang]}</span>
              {lang === 'fa' ? <ArrowLeft className="h-3.5 w-3.5" /> : <ArrowRight className="h-3.5 w-3.5" />}
            </Stamp>

            <button
              type="button"
              onClick={() => onNavigate('playground')}
              className="ink-btn"
            >
              <Terminal className="h-3.5 w-3.5 text-[#5ea4b8]" />
              <span>{UI.home.ctaPlay[lang]}</span>
            </button>
          </div>
        </div>

        {/* Hero Interactive Tabbed Demo */}
        <div className="min-w-0 lg:col-span-6 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#1c1c1c] pb-2">
            <div className="flex flex-wrap items-center gap-3 sm:gap-4 min-w-0">
              {(['run', 'test', 'conc'] as const).map((k) => {
                const isActive = heroTab === k;
                return (
                  <button
                    key={k}
                    type="button"
                    onClick={() => runHeroTab(k)}
                    className={`text-[11px] pb-1 border-b-2 transition-colors cursor-pointer ${
                      lang === 'en' ? 'font-code uppercase tracking-wider' : ''
                    } ${
                      isActive
                        ? 'border-[#5ea4b8] text-white font-semibold'
                        : 'border-transparent text-[#686868] hover:text-[#a8a195]'
                    }`}
                  >
                    {UI.home[HERO_SNIPPETS[k].labelKey][lang]}
                  </button>
                );
              })}
            </div>
            <button
              type="button"
              onClick={() => runHeroTab(heroTab)}
              disabled={heroRunning}
              className={`inline-flex items-center gap-1 text-[11px] text-[#5ea4b8] hover:text-[#76bdd1] disabled:opacity-60 cursor-pointer ${
                lang === 'en' ? 'font-code' : ''
              }`}
            >
              <Play className="h-3 w-3" />
              <span>
                {heroRunning
                  ? lang === 'fa'
                    ? 'در حال اجرا...'
                    : 'Running...'
                  : UI.home.runSnippet[lang]}
              </span>
            </button>
          </div>

          <CodeBlock
            code={HERO_SNIPPETS[heroTab].code}
            lang={lang}
            compact
            title={heroTab === 'test' ? 'math_test.go' : 'main.go'}
            onTryInPlayground={() => onOpenInPlayground(HERO_SNIPPETS[heroTab].code)}
          />

          <RunResultSummary result={heroResult} lang={lang} />
        </div>
      </section>

      {/* COMPACT HALFTONE ARCHITECTURE STRIP */}
      <section className="grid gap-8 lg:grid-cols-12 lg:items-center border-t border-[#161616] pt-12">
        <div className="min-w-0 lg:col-span-6 space-y-3">
          <div className="font-code text-[11px] uppercase tracking-widest text-[#5ea4b8]">
            {lang === 'fa' ? 'معماری ساده هم‌زمانی' : 'CSP CONCURRENCY MODEL'}
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-white">
            {lang === 'fa'
              ? 'به‌جای حافظه‌ی مشترک، بین گوروتین‌ها پیام بفرستید'
              : 'Share Memory by Communicating'}
          </h2>
          <p className="text-sm leading-relaxed text-[#8a8a8a]">
            <AutoTermText
              lang={lang}
              text={
                lang === 'fa'
                  ? 'در Go به جای درگیر شدن با قفل‌های پیچیده رشته‌ها، هر کار مستقل را در یک goroutine اجرا می‌کنید و نتایج را از یک channel عبور می‌دهید.'
                  : 'Instead of wrestling with complex thread locks, launch independent tasks as goroutines and pass typed values cleanly across a channel.'
              }
            />
          </p>
        </div>
        <div className="min-w-0 lg:col-span-6 flex justify-center lg:justify-end">
          <HalftoneGraphic lang={lang} />
        </div>
      </section>

      {/* 4 PILLARS */}
      <section className="space-y-6 border-t border-[#161616] pt-12">
        <h2 className="text-lg sm:text-xl font-bold text-white">{UI.home.pillarsTitle[lang]}</h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((p) => (
            <div key={p.num} className="space-y-2 border-t border-[#202020] pt-4">
              <div className="font-code text-xs text-[#5ea4b8]">{p.num}</div>
              <h3 className="text-sm font-semibold text-white">{p.title[lang]}</h3>
              <p className="text-xs leading-relaxed text-[#8a8a8a]">
                <BidiText text={p.desc[lang]} />
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 10-CHAPTER ROADMAP */}
      <section className="space-y-6 border-t border-[#161616] pt-12">
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <h2 className="text-lg sm:text-xl font-bold text-white">{UI.home.roadmapTitle[lang]}</h2>
          <span className={`text-xs text-[#686868] tabular-nums ${lang === 'en' ? 'font-code' : ''}`}>
            {completedLessons.length}/{TOTAL_LESSONS} {lang === 'fa' ? 'درس تکمیل‌شده' : 'lessons completed'}
          </span>
        </div>

        <div className="grid gap-x-8 gap-y-4 md:grid-cols-2">
          {CHAPTER_META.map((ch) => {
            const doneCount = ch.lessons.filter((l) => completedLessons.includes(l.id)).length;
            const firstLesson = ch.lessons[0];
            return (
              <button
                key={ch.id}
                type="button"
                onClick={() => firstLesson && onOpenLesson(firstLesson.id)}
                className="group min-w-0 w-full flex items-start justify-between gap-4 border-b border-[#181818] py-3.5 text-start hover:border-[#5ea4b8]/60 transition-colors cursor-pointer"
              >
                <div className="min-w-0 space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-code text-xs text-[#5ea4b8]">
                      CH.{String(ch.number).padStart(2, '0')}
                    </span>
                    <span className="text-sm font-semibold text-white group-hover:text-[#76bdd1] transition-colors">
                      {ch.title[lang]}
                    </span>
                    {ch.isAdvanced && (
                      <span className="rounded-[2px] border border-[#5ea4b8]/40 bg-[#5ea4b8]/10 px-1.5 py-0.5 text-[10px] font-medium text-[#76bdd1]">
                        {UI.learn.advancedBadge[lang]}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-[#8a8a8a] line-clamp-1">
                    {ch.subtitle[lang]}
                  </p>
                </div>
                <div className={`shrink-0 text-end text-[11px] text-[#686868] tabular-nums ${lang === 'en' ? 'font-code' : ''}`}>
                  <div>{ch.lessons.length} {lang === 'fa' ? 'درس' : 'lessons'}</div>
                  {doneCount > 0 && (
                    <div className="text-[#5ea4b8] font-code">{doneCount}/{ch.lessons.length}</div>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* LIVE SPOTLIGHT */}
      <section className="space-y-5 border-t border-[#161616] pt-12">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-lg sm:text-xl font-bold text-white">{UI.home.spotlightTitle[lang]}</h2>
          <div className="flex flex-wrap gap-2">
            {SPOTLIGHT_PRESETS.map((preset) => {
              const active = preset.id === activePreset.id;
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => handleSelectSpotlight(preset.id)}
                  className={`rounded-[2px] border px-3 py-1 text-xs cursor-pointer transition-colors ${
                    active
                      ? 'border-[#5ea4b8] bg-[#141414] text-white'
                      : 'border-[#202020] bg-transparent text-[#8a8a8a] hover:text-white'
                  }`}
                >
                  {preset.title[lang]}
                </button>
              );
            })}
          </div>
        </div>

        <p className="text-xs text-[#8a8a8a]">
          <BidiText text={activePreset.description[lang]} />
        </p>

        <div className="grid gap-4 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-7">
            <CodeBlock
              code={activePreset.code}
              lang={lang}
              running={spotlightRunning}
              onRun={() => runSpotlightCode(activePreset.code)}
              onTryInPlayground={() => onOpenInPlayground(activePreset.code)}
            />
          </div>
          <div className="min-w-0 lg:col-span-5">
            <RunResultSummary result={spotlightResult} lang={lang} />
          </div>
        </div>
      </section>
    </SectionLayout>
  );
}
