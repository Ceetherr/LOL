import { useState } from 'react';
import { BLOOD_PRESETS } from '../data/presets';
import { runBloodCode, type RunResult } from '../lib/bloodEngine';
import { useI18n } from '../lib/i18n';
import { BLOOD_VERSION } from '../lib/bloodMeta';
import { BloodCodeView } from './BloodCodeView';
import { ZeroToHeroBanner } from './ZeroToHeroBanner';
import { BidiText } from './BidiText';
import { BloodMark, InkTabs, SectionLayout, Stamp } from './InkPrimitives';
import { HalftoneGraph } from './HalftoneCanvas';
import { TermTip } from './TermTip';

const INSTALL_CMD = 'blood run hello.blood';
const CHECK_CMD = 'blood check hello.blood';

const SPOTLIGHT_IDS = ['hello-blood', 'exhaustive-match', 'diagnostics-demo'] as const;

interface HomeViewProps {
  onNavigate: (view: 'home' | 'learn' | 'playground' | 'docs' | 'examples') => void;
  onOpenPreset: (presetId: string) => void;
  onOpenDocs: (docId: string) => void;
  onOpenGlossary: (term?: string) => void;
  onStartPrimer: () => void;
  onStartGuided: () => void;
}

export function HomeView({
  onNavigate,
  onOpenPreset,
  onOpenDocs,
  onOpenGlossary,
  onStartPrimer,
  onStartGuided,
}: HomeViewProps) {
  const { t, lang, isRtl } = useI18n();
  const [heroTab, setHeroTab] = useState<'install' | 'check' | 'playground'>('install');
  const [copiedCmd, setCopiedCmd] = useState<string | null>(null);
  const [graphMode, setGraphMode] = useState<'live' | 'test'>('live');
  const [spotlightId, setSpotlightId] = useState<string>('hello-blood');
  const [spotlightHit, setSpotlightHit] = useState(0);
  const [spotlightResult, setSpotlightResult] = useState<RunResult | null>(() =>
    runBloodCode((BLOOD_PRESETS.find((p) => p.id === 'hello-blood') || BLOOD_PRESETS[0]).code, 'run')
  );

  const activePreset = BLOOD_PRESETS.find((p) => p.id === spotlightId) || BLOOD_PRESETS[0];

  const handleCopy = async (cmd: string) => {
    try {
      await navigator.clipboard.writeText(cmd);
      setCopiedCmd(cmd);
      window.setTimeout(() => setCopiedCmd((cur) => (cur === cmd ? null : cur)), 1600);
    } catch {
      setCopiedCmd(null);
    }
  };

  const handleSwitchSpotlight = (id: string) => {
    setSpotlightId(id);
    setSpotlightHit((n) => n + 1);
    const p = BLOOD_PRESETS.find((x) => x.id === id);
    if (p) setSpotlightResult(runBloodCode(p.code, p.defaultMode));
  };

  const handleRerunSpotlight = () => {
    setSpotlightHit((n) => n + 1);
    setSpotlightResult(runBloodCode(activePreset.code, activePreset.defaultMode));
  };

  const activeStampToken =
    activePreset.id === 'hello-blood'
      ? 'write_out'
      : activePreset.id === 'exhaustive-match'
        ? 'match'
        : 'needs';

  return (
    <div className="animate-panel-in bg-[#0a0a0a]">
      {/* HERO: wordmark + crimson logo, 3-4 short intro lines, one-line notice, tabbed action, secondary links */}
      <section className="ink-container pt-14 sm:pt-20 md:pt-24 pb-16 md:pb-24">
        <div className="max-w-[740px] space-y-7">
          {/* Wordmark + solid crimson logo of equal height with faint crimson glow */}
          <div dir="ltr" className="ink-wordmark-glow relative inline-flex items-center gap-4">
            <BloodMark className="relative z-10 h-[44px] sm:h-[50px] w-auto shrink-0" />
            <h1 className="ink-wordmark relative z-10">BLOOD</h1>
          </div>

          {/* 3 to 4 short intro lines in lowercase style with clickable plain-language terms */}
          <div className="space-y-1 text-[#8a8a8a] max-w-[60ch]">
            {lang === 'fa' ? (
              <>
                <p>
                  زبان برنامه‌نویسی سیستمی با خروجی مستقیم{' '}
                  <TermTip term="llvm" onOpenGlossary={onOpenGlossary} /> و بدون{' '}
                  <TermTip term="gc" onOpenGlossary={onOpenGlossary} />.
                </p>
                <p>
                  هر تابع دسترسی‌های خودش را با <code className="blood-inline-code">needs</code> همان خط اول اعلام می‌کند.
                </p>
                <p>
                  تست‌ها بدون <TermTip term="mock" label="Mock" onOpenGlossary={onOpenGlossary} /> و با{' '}
                  <TermTip term="memfs" onOpenGlossary={onOpenGlossary} /> یا{' '}
                  <TermTip term="loopback" onOpenGlossary={onOpenGlossary} /> داخل حافظه اجرا می‌شوند.
                </p>
              </>
            ) : (
              <>
                <p>
                  a systems language that compiles straight to{' '}
                  <TermTip term="llvm" onOpenGlossary={onOpenGlossary} /> native and{' '}
                  <TermTip term="wasm" onOpenGlossary={onOpenGlossary} /> (no{' '}
                  <TermTip term="gc" onOpenGlossary={onOpenGlossary} />).
                </p>
                <p>every function declares its filesystem, HTTP, and clock access up front.</p>
                <p>
                  swap real I/O for <TermTip term="memfs" onOpenGlossary={onOpenGlossary} /> or{' '}
                  <TermTip term="loopback" onOpenGlossary={onOpenGlossary} /> inside any test with zero{' '}
                  <TermTip term="mock" label="mocks" onOpenGlossary={onOpenGlossary} />.
                </p>
                <p>learn from zero with plain-word tooltips, guided steps, and terminal docs.</p>
              </>
            )}
          </div>

          {/* One-line version & pre-alpha notice */}
          <p className="text-[13.5px]">
            <span className="text-[#dc1f3a] font-medium">
              {lang === 'fa' ? 'نسخه آزمایشی:' : 'pre-alpha:'}
            </span>{' '}
            <span className="text-[#8a8a8a]">
              {lang === 'fa' ? (
                <>
                  زبان <bdi dir="ltr">Blood</bdi> توی مرحله <bdi dir="ltr">pre-alpha</bdi> هست؛ درس‌ها برای نسخه{' '}
                  <bdi dir="ltr">{BLOOD_VERSION}</bdi> نوشته شدن.
                </>
              ) : (
                `Blood is pre-alpha; lessons written for ${BLOOD_VERSION}.`
              )}
            </span>
          </p>

          {/* Tabbed main action */}
          <div className="pt-2 space-y-4 max-w-[640px]">
            <InkTabs
              ariaLabel="Quick start mode"
              activeId={heroTab}
              onChange={setHeroTab}
              tabs={[
                { id: 'install', label: lang === 'fa' ? 'نصب' : 'INSTALL' },
                { id: 'check', label: lang === 'fa' ? 'چک' : 'CHECK' },
                { id: 'playground', label: lang === 'fa' ? 'پلی‌گراند' : 'PLAYGROUND' },
              ]}
              action={
                heroTab === 'check' ? (
                  <button
                    type="button"
                    onClick={() => onOpenPreset('diagnostics-demo')}
                    className="text-[12px] uppercase tracking-[0.05em] text-[#dc1f3a] hover:text-[#f23652] cursor-pointer"
                  >
                    {lang === 'fa' ? 'اجرا' : 'play'}
                  </button>
                ) : undefined
              }
            />

            {heroTab === 'install' && (
              <div
                dir="ltr"
                className="flex items-center justify-between gap-4 bg-[#141414] rounded-[2px] px-4 py-3.5"
              >
                <code className="text-[13px] text-[#ffffff] truncate blood-ltr">
                  <span className="text-[#dc1f3a] mr-2">$</span>
                  {INSTALL_CMD}
                </code>
                <button
                  type="button"
                  onClick={() => handleCopy(INSTALL_CMD)}
                  className="text-[12px] text-[#8a8a8a] hover:text-[#ffffff] transition-colors shrink-0 cursor-pointer"
                >
                  {copiedCmd === INSTALL_CMD
                    ? lang === 'fa'
                      ? 'کپی شد'
                      : 'copied'
                    : lang === 'fa'
                      ? 'کپی'
                      : 'copy'}
                </button>
              </div>
            )}

            {heroTab === 'check' && (
              <div
                dir="ltr"
                className="flex items-center justify-between gap-4 bg-[#141414] rounded-[2px] px-4 py-3.5"
              >
                <code className="text-[13px] text-[#ffffff] truncate blood-ltr">
                  <span className="text-[#dc1f3a] mr-2">$</span>
                  {CHECK_CMD}
                </code>
                <button
                  type="button"
                  onClick={() => handleCopy(CHECK_CMD)}
                  className="text-[12px] text-[#8a8a8a] hover:text-[#ffffff] transition-colors shrink-0 cursor-pointer"
                >
                  {copiedCmd === CHECK_CMD
                    ? lang === 'fa'
                      ? 'کپی شد'
                      : 'copied'
                    : lang === 'fa'
                      ? 'کپی'
                      : 'copy'}
                </button>
              </div>
            )}

            {heroTab === 'playground' && (
              <div className="flex flex-wrap items-center justify-between gap-4 bg-[#141414] rounded-[2px] px-4 py-3.5">
                <span className="text-[#8a8a8a] text-[13px]">
                  {lang === 'fa'
                    ? 'شبیه‌ساز آموزشی، نه کامپایلر واقعی.'
                    : 'educational simulator, not a real compiler.'}
                </span>
                <button
                  type="button"
                  onClick={() => onNavigate('playground')}
                  className="text-[12px] font-semibold uppercase tracking-[0.05em] text-[#dc1f3a] hover:text-[#f23652] shrink-0 cursor-pointer"
                >
                  {lang === 'fa' ? 'باز کردن' : 'open'} {isRtl ? '←' : '→'}
                </button>
              </div>
            )}
          </div>

          {/* Secondary quiet actions */}
          <div className="pt-1 flex flex-wrap items-center gap-x-6 gap-y-2 text-[13px]">
            <button
              type="button"
              onClick={() => onNavigate('playground')}
              className="text-[#dc1f3a] hover:text-[#f23652] transition-colors cursor-pointer"
            >
              {lang === 'fa' ? t.home.ctaPlayground : 'open playground'}
            </button>
            <button
              type="button"
              onClick={() => onNavigate('docs')}
              className="text-[#8a8a8a] hover:text-[#ffffff] transition-colors cursor-pointer"
            >
              {lang === 'fa' ? t.home.ctaDocs : 'terminal docs'}
            </button>
            <button
              type="button"
              onClick={onStartPrimer}
              className="text-[#8a8a8a] hover:text-[#ffffff] transition-colors cursor-pointer"
            >
              {lang === 'fa' ? 'درس صفر (مفاهیم پایه)' : 'before you start'}
            </button>
            <button
              type="button"
              onClick={onStartGuided}
              className="text-[#8a8a8a] hover:text-[#ffffff] transition-colors cursor-pointer"
            >
              {lang === 'fa' ? 'شروع سریع (۹ تمرین)' : '9-step tutorial'}
            </button>
            <button
              type="button"
              onClick={() => onOpenGlossary('')}
              className="text-[#8a8a8a] hover:text-[#ffffff] transition-colors cursor-pointer"
            >
              {lang === 'fa' ? 'واژه‌نامه' : 'glossary'}
            </button>
            <a
              href="https://blood-lang.org"
              target="_blank"
              rel="noreferrer"
              dir="ltr"
              className="text-[#dc1f3a] hover:text-[#f23652] transition-colors"
            >
              blood-lang.org ↗
            </a>
          </div>
        </div>
      </section>

      {/* SECTION 1: INTERACTIVE PHILOSOPHY & HALFTONE GATES */}
      <ZeroToHeroBanner
        onStartGuided={onStartGuided}
        onOpenPlayground={() => onNavigate('playground')}
      />

      {/* SECTION 2: ARCHITECTURE — Interactive halftone dependency graph */}
      <SectionLayout
        id="architecture"
        title={lang === 'fa' ? 'معماری کامپایلر' : 'ARCHITECTURE'}
        description={
          <p>
            <BidiText
              text={
                lang === 'fa'
                  ? t.home.archBody
                  : 'every function forms a verifiable contract linking needs, fails, and swappable provide blocks. the compiler checks every edge before emitting LLVM IR.'
              }
            />
          </p>
        }
        railLink={
          <button
            type="button"
            onClick={() => onNavigate('playground')}
            className="text-[#dc1f3a] hover:text-[#f23652] transition-colors cursor-pointer"
          >
            {lang === 'fa' ? t.home.archCta : 'inspect in playground'} {isRtl ? '←' : '→'}
          </button>
        }
      >
        <div className="space-y-8">
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <p className="text-[#8a8a8a]">
              {lang === 'fa'
                ? 'گراف وابستگی مجوزها بین توابع و سرویس‌های تستی. '
                : 'dependency graph linking functions to real or swapped providers. '}
              <span className="text-[#dc1f3a]">▸</span>{' '}
              <span className="text-[#ffffff]">
                {lang === 'fa'
                  ? 'روی هر گره کلیک کنید تا مسیر مجوز دنبال شه'
                  : 'click or hover any node to trace capability edges'}
              </span>
            </p>
          </div>

          <InkTabs
            ariaLabel="Dependency graph mode"
            activeId={graphMode}
            onChange={setGraphMode}
            tabs={[
              { id: 'live', label: lang === 'fa' ? 'اجرای واقعی' : 'LIVE' },
              { id: 'test', label: lang === 'fa' ? 'تست ایزوله' : 'TEST' },
            ]}
            action={
              <button
                type="button"
                onClick={() => setGraphMode((m) => (m === 'live' ? 'test' : 'live'))}
                className="text-[12px] uppercase tracking-[0.05em] text-[#dc1f3a] hover:text-[#f23652] cursor-pointer"
              >
                {lang === 'fa' ? 'تعویض حالت' : 'switch'}
              </button>
            }
          />

          <HalftoneGraph mode={graphMode} />

          {/* Gridless comparison table: key figures white, comparisons grey, gains crimson */}
          <div className="pt-4 overflow-x-auto">
            <table className="w-full text-start border-collapse">
              <thead>
                <tr className="text-[11px] uppercase tracking-[0.05em] text-[#686868]">
                  <th className="py-2 pr-6 font-medium text-start">
                    {lang === 'fa' ? 'ویژگی' : 'property'}
                  </th>
                  <th className="py-2 pr-6 font-medium text-start">
                    {lang === 'fa' ? 'وضعیت' : 'blood'}
                  </th>
                  <th className="py-2 font-medium text-start">
                    {lang === 'fa' ? 'اثر' : 'outcome'}
                  </th>
                </tr>
              </thead>
              <tbody className="text-[13.5px]">
                <tr>
                  <td className="py-3 pr-6 text-[#8a8a8a]">
                    {lang === 'fa' ? 'خروجی‌ها' : 'targets'}
                  </td>
                  <td className="py-3 pr-6 text-[#ffffff] tabular-nums" dir="ltr">
                    x86_64 · ARM64 · <TermTip term="wasm" onOpenGlossary={onOpenGlossary} />
                  </td>
                  <td className="py-3 text-[#dc1f3a]">
                    {lang === 'fa' ? 'باینری بومی بدون واسطه' : 'native emit'}
                  </td>
                </tr>
                <tr>
                  <td className="py-3 pr-6 text-[#8a8a8a]">
                    {lang === 'fa' ? 'مدیریت حافظه' : 'runtime'}
                  </td>
                  <td className="py-3 pr-6 text-[#ffffff]">
                    <TermTip term="gc" onOpenGlossary={onOpenGlossary}>
                      <Stamp seed={5}>NO GC</Stamp>
                    </TermTip>
                  </td>
                  <td className="py-3 text-[#dc1f3a]">
                    {lang === 'fa' ? 'بدون مکث‌های ناگهانی' : 'zero pause'}
                  </td>
                </tr>
                <tr>
                  <td className="py-3 pr-6 text-[#8a8a8a]">
                    {lang === 'fa' ? 'ایزوله‌سازی تست' : 'test isolation'}
                  </td>
                  <td className="py-3 pr-6 text-[#ffffff]" dir="ltr">
                    <TermTip term="memfs" onOpenGlossary={onOpenGlossary} /> ·{' '}
                    <TermTip term="loopback" onOpenGlossary={onOpenGlossary} /> ·{' '}
                    <TermTip term="fakeclock" onOpenGlossary={onOpenGlossary} />
                  </td>
                  <td className="py-3 text-[#dc1f3a]">
                    {lang === 'fa' ? (
                      <>
                        بدون نیاز به <TermTip term="mock" label="Mock" onOpenGlossary={onOpenGlossary} />
                      </>
                    ) : (
                      <>
                        zero <TermTip term="mock" label="mocks" onOpenGlossary={onOpenGlossary} />
                      </>
                    )}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </SectionLayout>

      {/* SECTION 3: LIVE CODE SPOTLIGHT */}
      <SectionLayout
        id="live-code"
        title={lang === 'fa' ? 'اجرای زنده' : 'LIVE CODE'}
        description={
          <p>
            {lang === 'fa'
              ? t.home.spotlightBody
              : 'switch samples to see capability tracking, exhaustive matching, and diagnostics run right in the browser.'}
          </p>
        }
        railLink={
          <button
            type="button"
            onClick={() => onOpenPreset(activePreset.id)}
            className="text-[#dc1f3a] hover:text-[#f23652] transition-colors cursor-pointer"
          >
            {lang === 'fa' ? t.home.editFixLive : 'edit & fix live'} {isRtl ? '←' : '→'}
          </button>
        }
      >
        <div className="space-y-6">
          <InkTabs
            ariaLabel="Live Blood code presets"
            activeId={spotlightId}
            onChange={handleSwitchSpotlight}
            tabs={SPOTLIGHT_IDS.map((id) => {
              const p = BLOOD_PRESETS.find((x) => x.id === id)!;
              return { id, label: p.title };
            })}
            action={
              <button
                type="button"
                onClick={handleRerunSpotlight}
                className="text-[12px] uppercase tracking-[0.05em] text-[#dc1f3a] hover:text-[#f23652] cursor-pointer"
              >
                {lang === 'fa' ? 'اجرا' : 'replay'}
              </button>
            }
          />

          {/* Embedded interactive demo window (subtle framed window allowed ONLY here) */}
          <div className="ink-demo-window p-5 sm:p-6 space-y-6">
            <BloodCodeView
              code={activePreset.code}
              label={activePreset.filename}
              stampToken={activeStampToken}
              onOpenInPlayground={() => onOpenPreset(activePreset.id)}
            />

            <div dir="ltr" className="pt-4 bg-[#141414] -mx-5 sm:-mx-6 -mb-5 sm:-mb-6 px-5 sm:px-6 py-4 space-y-2.5 blood-ltr">
              <div className="flex flex-wrap items-center justify-between gap-3 text-[12px]">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="text-[#8a8a8a]">$ blood {activePreset.defaultMode} {activePreset.filename}</span>
                  <span
                    className={`font-mono text-[10px] uppercase tracking-[0.14em] ${
                      activePreset.verification === 'verified' ? 'text-[#d1bc8c]' : 'text-[#8a8a8a]'
                    }`}
                  >
                    {activePreset.verification === 'verified'
                      ? `verified · ${BLOOD_VERSION}`
                      : 'unverified'}
                  </span>
                </div>
                {spotlightResult && (
                  <Stamp
                    key={`${spotlightId}-${spotlightHit}`}
                    seed={spotlightResult.ok ? 2 : 3}
                    tone={spotlightResult.ok ? 'white' : 'crimson'}
                    hit
                  >
                    {spotlightResult.ok
                      ? 'SIMULATED PASS'
                      : `${spotlightResult.diagnostics.filter((d) => d.severity === 'error').length} ERRORS`}
                  </Stamp>
                )}
              </div>

              {spotlightResult && (
                <div className="font-mono text-[12.5px] leading-[1.7] space-y-1.5">
                  {spotlightResult.stdout.length > 0 && (
                    <pre className="text-[#ffffff] whitespace-pre-wrap">
                      {spotlightResult.stdout.join('\n')}
                    </pre>
                  )}
                  {spotlightResult.tests.map((testItem) => (
                    <div key={testItem.name} className="text-[#d1bc8c]">
                      pass  {testItem.name}{' '}
                      <span className="text-[#686868]">({testItem.durationMs}ms)</span>
                    </div>
                  ))}
                  {spotlightResult.stderr.length > 0 && (
                    <pre className="text-[#dc1f3a] whitespace-pre-wrap">
                      {spotlightResult.stderr.slice(0, 5).join('\n')}
                    </pre>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </SectionLayout>

      {/* SECTION 4: FOUR PILLARS + THREE LEARNING PATHS (pure open typography, no cards) */}
      <SectionLayout
        id="principles"
        title={lang === 'fa' ? 'اصول و مسیرها' : 'PRINCIPLES'}
        description={
          <p>
            {lang === 'fa'
              ? 'سه مسیر برای یادگیری: درس‌های قدم‌به‌قدم، مستندات ترمینالی و گالری نمونه‌کدها.'
              : 'explicit contracts, testable I/O, and zero lifetime noise across three guided tracks.'}
          </p>
        }
        railLink={
          <button
            type="button"
            onClick={() => onNavigate('learn')}
            className="text-[#dc1f3a] hover:text-[#f23652] transition-colors cursor-pointer"
          >
            {lang === 'fa' ? 'شروع از درس اول' : 'start from step 01'} {isRtl ? '←' : '→'}
          </button>
        }
      >
        <div className="space-y-14">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-10">
            {t.home.pillars.map((pillar, idx) => (
              <div key={pillar.num} className="space-y-2.5">
                <div className="flex items-center gap-3">
                  <Stamp seed={((idx % 5) + 1) as 1 | 2 | 3 | 4 | 5}>
                    {pillar.num}
                  </Stamp>
                  <h3 className="text-[#ffffff] font-medium">
                    {lang === 'fa' ? pillar.title : pillar.title.toLowerCase()}
                  </h3>
                </div>
                <p className="text-[#8a8a8a]">
                  <BidiText text={lang === 'fa' ? pillar.body : pillar.body.toLowerCase()} />
                </p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-x-10 gap-y-8 pt-4">
            {t.home.paths.map((path, idx) => {
              const onClick =
                idx === 0
                  ? () => onNavigate('learn')
                  : idx === 1
                    ? () => onOpenDocs('errors')
                    : () => onNavigate('examples');
              return (
                <div key={path.meta} className="space-y-2.5">
                  <p className="text-[12px] text-[#686868] uppercase tracking-[0.04em]">
                    {path.meta}
                  </p>
                  <h3 className="text-[#ffffff] font-medium">
                    {lang === 'fa' ? path.title : path.title.toLowerCase()}
                  </h3>
                  <p className="text-[#8a8a8a]">
                    <BidiText text={lang === 'fa' ? path.body : path.body.toLowerCase()} />
                  </p>
                  <button
                    type="button"
                    onClick={onClick}
                    className="pt-1 text-[13px] text-[#dc1f3a] hover:text-[#f23652] transition-colors cursor-pointer"
                  >
                    {lang === 'fa' ? path.cta : path.cta.toLowerCase()} {isRtl ? '←' : '→'}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </SectionLayout>
    </div>
  );
}
