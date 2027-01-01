import { useState } from 'react';
import { BLOOD_GLOSSARY, type GlossaryCategory } from '../data/glossary';
import { useI18n } from '../lib/i18n';
import { BidiText } from './BidiText';
import { InkTabs, Stamp } from './InkPrimitives';
import { TermTip } from './TermTip';

interface LessonZeroPanelProps {
  onStartGuided: () => void;
  onStartLessons: () => void;
  onOpenGlossary?: (term: string) => void;
}

const PRIMER_TERMS = ['llvm', 'llm', 'gc', 'wasm', 'lifetime', 'ownership', 'i64', 'str', 'bool', 'memfs', 'loopback', 'mock'];

export function LessonZeroPanel({
  onStartGuided,
  onStartLessons,
  onOpenGlossary,
}: LessonZeroPanelProps) {
  const { lang, isRtl } = useI18n();
  const isFa = lang === 'fa';

  const [compileStage, setCompileStage] = useState<'write' | 'check' | 'emit'>('write');
  const [memMode, setMemMode] = useState<'gc' | 'blood'>('blood');
  const [fnView, setFnView] = useState<'print' | 'return'>('return');
  const [expandedTerm, setExpandedTerm] = useState<string>('llvm');
  const [gcTick, setGcTick] = useState(0);

  const stages: Array<{
    id: 'write' | 'check' | 'emit';
    num: string;
    labelEn: string;
    labelFa: string;
    titleEn: string;
    titleFa: string;
    descEn: string;
    descFa: string;
    sample: string;
  }> = [
    {
      id: 'write',
      num: '01',
      labelEn: 'WRITE',
      labelFa: 'نوشتن',
      titleEn: 'plain text instructions',
      titleFa: 'دستورهای ساده به شکل متن',
      descEn: 'you write human-readable `.blood` files describing what the app should do.',
      descFa: 'شما کد را مثل دستورالعمل ساده درون یک فایل `.blood` می‌نویسید.',
      sample: 'fn add(a: i64, b: i64) -> i64 { return a + b }',
    },
    {
      id: 'check',
      num: '02',
      labelEn: 'CHECK',
      labelFa: 'بررسی',
      titleEn: 'compiler catches mistakes early',
      titleFa: 'کامپایلر قبل از اجرا خطا را می‌گیرد',
      descEn:
        'before running anything, the Blood compiler checks types, missing enum cases (match_exhaustive), and undeclared service access (service_wiring).',
      descFa:
        'قبل از اینکه برنامه اصلاً اجرا شه، کامپایلر نوع داده‌ها، حالت‌های جاافتاده توی `match` و سرویس‌های اعلام‌نشده (`service_wiring`) رو پیدا می‌کنه.',
      sample: 'blood check -> 0 errors (types, needs, match ok)',
    },
    {
      id: 'emit',
      num: '03',
      labelEn: 'BUILD',
      labelFa: 'ساخت خروجی',
      titleEn: 'LLVM or WASM builds the fast file',
      titleFa: 'LLVM یا WASM فایل اجرایی سریع می‌سازد',
      descEn:
        'LLVM (a classic compiler engine — not an LLM AI model) turns your checked code into a fast native binary, or WASM for browsers.',
      descFa:
        'موتور LLVM (یک ابزار کامپایلر کلاسیک است و هیچ ربطی به هوش مصنوعی LLM ندارد) کد تأییدشده را به فایل سریع روی سیستم یا WASM برای مرورگر تبدیل می‌کند.',
      sample: 'LLVM -> app (native binary)  |  WASM -> browser',
    },
  ];

  const activeStage = stages.find((s) => s.id === compileStage)!;

  const primerEntries = PRIMER_TERMS.map((id) =>
    BLOOD_GLOSSARY.find((entry) => entry.id === id)
  ).filter((item): item is NonNullable<typeof item> => Boolean(item));

  const categoryColor = (cat: GlossaryCategory): 'crimson' | 'white' | 'muted' => {
    if (cat === 'memory') return 'crimson';
    if (cat === 'testing') return 'white';
    return 'muted';
  };

  return (
    <div className="space-y-16 animate-panel-in">
      {/* Intro lead */}
      <div className="max-w-[68ch] space-y-3">
        <div className="flex flex-wrap items-center gap-3">
          <Stamp seed={1}>{isFa ? 'درس صفر' : 'LESSON 00'}</Stamp>
          <span className="text-xs text-[#8a8a8a]">
            {isFa ? 'بدون نیاز به هیچ پیش‌نیاز برنامه‌نویسی · ۳ دقیقه' : 'zero prior experience needed · 3 min read'}
          </span>
        </div>
        <h2 className="ink-section-title">
          {isFa ? 'مفاهیم پایه قبل از اولین خط کد' : 'Plain Words Before Your First Line'}
        </h2>
        <p className="text-[#8a8a8a] leading-[1.75]">
          {isFa ? (
            <>
              در مستندات زبان‌های برنامه‌نویسی پر از کلمات مخفف مثل{' '}
              <TermTip term="llvm" onOpenGlossary={onOpenGlossary} />،{' '}
              <TermTip term="gc" onOpenGlossary={onOpenGlossary} /> و{' '}
              <TermTip term="wasm" onOpenGlossary={onOpenGlossary} /> است. این صفحه همان مفاهیم را بدون اصطلاحات سخت توضیح می‌دهد تا با خیال راحت وارد کدنویسی شوید.
            </>
          ) : (
            <>
              programming pages throw around acronyms like{' '}
              <TermTip term="llvm" onOpenGlossary={onOpenGlossary} />,{' '}
              <TermTip term="gc" onOpenGlossary={onOpenGlossary} />, and{' '}
              <TermTip term="wasm" onOpenGlossary={onOpenGlossary} />. hover or click any dotted term, or step through the three quick explainers below.
            </>
          )}
        </p>
      </div>

      {/* Explainer 1: Compiler, LLVM vs LLM */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start pt-6 border-t border-[#1c1c1c]">
        <div className="lg:col-span-4 space-y-2.5">
          <p className="text-[11px] uppercase tracking-[0.05em] text-[#dc1f3a]">
            {isFa ? '۰۱ · کامپایلر و LLVM' : '01 · compiler & LLVM'}
          </p>
          <h3 className="text-white font-medium">
            {isFa ? 'کد دقیقاً چطور به برنامه تبدیل می‌شود؟' : 'how code becomes a running app'}
          </h3>
          <p className="text-sm text-[#8a8a8a] leading-[1.7]">
            {isFa
              ? 'کامپایلر مثل یک ویراستار سخت‌گیر است که قبل از اجرای برنامه، اشتباه‌ها را پیدا می‌کند و بعد با کمک LLVM فایل نهایی را می‌سازد.'
              : 'a compiler checks your code before users run it, then LLVM builds a fast file your computer executes directly.'}
          </p>
        </div>

        <div className="lg:col-span-8 space-y-5">
          <InkTabs
            ariaLabel="Compilation stages"
            activeId={compileStage}
            onChange={setCompileStage}
            tabs={stages.map((s) => ({
              id: s.id,
              label: isFa ? `${s.num} ${s.labelFa}` : `${s.num} ${s.labelEn}`,
            }))}
          />

          <div className="bg-[#141414] rounded-[2px] p-5 space-y-3">
            <div className="flex flex-wrap items-center gap-3">
              <Stamp seed={compileStage === 'emit' ? 4 : 2} tone={compileStage === 'emit' ? 'crimson' : 'white'} hit>
                {activeStage.num}
              </Stamp>
              <span className="text-white font-medium">
                {isFa ? activeStage.titleFa : activeStage.titleEn}
              </span>
            </div>
            <p className="text-sm text-[#8a8a8a] leading-[1.7]">
              <BidiText text={isFa ? activeStage.descFa : activeStage.descEn} />
            </p>
            <code dir="ltr" className="block bg-[#0a0a0a] rounded-[2px] px-3.5 py-2.5 text-[12.5px] text-[#d1bc8c] blood-ltr">
              {activeStage.sample}
            </code>
          </div>

          <p className="text-xs text-[#686868] leading-[1.7]">
            <span className="text-[#dc1f3a] font-medium">
              {isFa ? 'نکته مهم درباره LLVM و LLM: ' : 'LLVM vs LLM: '}
            </span>
            {isFa
              ? 'LLM یعنی مدل هوش مصنوعی متنی (مثل Gemini). LLVM یک ابزار کامپایلر قدیمی و دقیق است و هیچ هوش مصنوعی داخلش نیست.'
              : 'LLM is an AI language model (like Gemini). LLVM is a classic compiler toolkit with zero AI inside.'}
          </p>
        </div>
      </section>

      {/* Explainer 2: Memory, GC vs Ownership */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start pt-6 border-t border-[#1c1c1c]">
        <div className="lg:col-span-4 space-y-2.5">
          <p className="text-[11px] uppercase tracking-[0.05em] text-[#dc1f3a]">
            {isFa ? '۰۲ · حافظه و GC' : '02 · memory & GC'}
          </p>
          <h3 className="text-white font-medium">
            {isFa ? '«بدون GC» دقیقاً چه مزیتی دارد؟' : 'what "no GC" actually means'}
          </h3>
          <p className="text-sm text-[#8a8a8a] leading-[1.7]">
            {isFa
              ? 'هر برنامه موقع کار کردن بخشی از حافظه (RAM) را می‌گیرد. تفاوت زبان‌ها این است که چه زمانی آن فضا را آزاد می‌کنند.'
              : 'every running program borrows temporary space in RAM. languages differ in how and when they give that space back.'}
          </p>
        </div>

        <div className="lg:col-span-8 space-y-5">
          <InkTabs
            ariaLabel="Memory cleanup comparison"
            activeId={memMode}
            onChange={(next) => {
              setMemMode(next);
              setGcTick((n) => n + 1);
            }}
            tabs={[
              { id: 'blood', label: isFa ? 'BLOOD (بدون GC)' : 'BLOOD (NO GC)' },
              { id: 'gc', label: isFa ? 'زبان‌های با GC' : 'WITH GC' },
            ]}
          />

          <div key={`${memMode}-${gcTick}`} className="bg-[#141414] rounded-[2px] p-5 space-y-4 animate-panel-in">
            {/* Simple visual timeline bars */}
            <div dir="ltr" className="space-y-2 blood-ltr">
              <div className="flex items-center justify-between text-[11px] text-[#686868]">
                <span>0ms</span>
                <span>{memMode === 'gc' ? 'background scan pause' : 'steady execution'}</span>
                <span>100ms</span>
              </div>
              <div className="grid grid-cols-10 gap-1">
                {Array.from({ length: 10 }).map((_, idx) => {
                  const isPause = memMode === 'gc' && (idx === 4 || idx === 8);
                  return (
                    <div
                      key={idx}
                      className={`h-7 rounded-[2px] flex items-center justify-center text-[10px] font-mono ${
                        isPause
                          ? 'bg-[#dc1f3a] text-[#0a0a0a] font-bold'
                          : 'bg-[#0a0a0a] text-[#a8a195]'
                      }`}
                    >
                      {isPause ? 'GC' : 'RUN'}
                    </div>
                  );
                })}
              </div>
            </div>

            <p className="text-sm text-[#8a8a8a] leading-[1.7]">
              {memMode === 'blood'
                ? isFa
                  ? 'در Blood هر متغیر یک مالک مشخص دارد (ownership). وقتی کار یک بخش تمام می‌شود، همان لحظه حافظه‌اش آزاد می‌شود — پس وسط کار مکث ناگهانی نداریم و مثل Rust هم مجبور به نوشتن `lifetime` های شلوغ نیستیم.'
                  : 'in Blood, each value has one clear owner. when that block ends, memory frees immediately — zero surprise GC pauses and no manual lifetime syntax.'
                : isFa
                  ? 'در زبان‌هایی که GC دارند، یک سیستم پس‌زمینه گاهی وسط اجرای برنامه دنبال داده‌های بی‌مصرف می‌گردد تا پاکشان کند؛ برای خیلی از برنامه‌ها مشکلی نیست ولی در بازی‌ها و سرویس‌های حساس ممکن است مکث لحظه‌ای بسازد.'
                  : 'in garbage-collected languages, a background cleaner occasionally pauses work to hunt down unused objects. easy to write, though it can add unpredictable micro-pauses.'}
            </p>
          </div>
        </div>
      </section>

      {/* Explainer 3: write_out vs return */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start pt-6 border-t border-[#1c1c1c]">
        <div className="lg:col-span-4 space-y-2.5">
          <p className="text-[11px] uppercase tracking-[0.05em] text-[#dc1f3a]">
            {isFa ? '۰۳ · چاپ کردن یا برگرداندن' : '03 · write_out vs return'}
          </p>
          <h3 className="text-white font-medium">
            {isFa ? 'مهم‌ترین تفاوتی که مبتدی‌ها قاطی می‌کنن' : 'showing text vs handing back a value'}
          </h3>
          <p className="text-sm text-[#8a8a8a] leading-[1.7]">
            {isFa
              ? '`write_out` فقط متن رو روی صفحه نشون می‌ده. `return` (یا عبارت خط آخر) جواب رو برمی‌گردونه تا کدتون بتونه باهاش محاسبه یا تست انجام بده.'
              : '`write_out` only displays text to a human. Returning a value hands data back so another function or test can use it.'}
          </p>
        </div>

        <div className="lg:col-span-8 space-y-5">
          <InkTabs
            ariaLabel="write_out vs return"
            activeId={fnView}
            onChange={setFnView}
            tabs={[
              { id: 'return', label: 'RETURN' },
              { id: 'print', label: 'WRITE_OUT' },
            ]}
          />

          <div className="bg-[#141414] rounded-[2px] p-5 grid grid-cols-1 sm:grid-cols-2 gap-5 items-center">
            <pre dir="ltr" className="font-mono text-[12.5px] leading-[1.8] bg-[#0a0a0a] rounded-[2px] p-3.5 overflow-x-auto blood-ltr">
              {fnView === 'return' ? (
                <>
                  <span className="tok-keyword">pub fn</span> <span className="tok-fn">double</span>
                  <span className="tok-operator">(n: </span>
                  <span className="tok-type">u64</span>
                  <span className="tok-operator">) -&gt; </span>
                  <span className="tok-type">u64</span>
                  <span className="tok-operator"> {'{'}</span>
                  {'\n    '}
                  <span className="tok-plain">n * </span>
                  <span className="tok-number">2</span>
                  {'\n'}
                  <span className="tok-operator">{'}'}</span>
                  {'\n'}
                  <span className="tok-keyword">let</span> <span className="tok-plain">x</span>
                  <span className="tok-operator"> = </span>
                  <span className="tok-fn">double</span>
                  <span className="tok-operator">(</span>
                  <span className="tok-number">21</span>
                  <span className="tok-operator">)</span>
                  <span className="tok-comment"> // x == 42</span>
                </>
              ) : (
                <>
                  <span className="tok-keyword">pub fn</span> <span className="tok-fn">show</span>
                  <span className="tok-operator">(n: </span>
                  <span className="tok-type">u64</span>
                  <span className="tok-operator">) </span>
                  <span className="tok-effect">needs</span>
                  <span className="tok-operator"> {'{ '}</span>
                  <span className="tok-type">std.sys.Stdio</span>
                  <span className="tok-operator"> {'}'} </span>
                  <span className="tok-effect">fails</span>
                  <span className="tok-operator"> {'{ '}</span>
                  <span className="tok-type">std.sys.IoError</span>
                  <span className="tok-operator"> {'} {'}</span>
                  {'\n    '}
                  <span className="tok-plain">std.sys.Stdio.</span>
                  <span className="tok-stamp">write_out</span>
                  <span className="tok-operator">(</span>
                  <span className="tok-string">&quot;$n\n&quot;</span>
                  <span className="tok-operator">)?</span>
                  {'\n'}
                  <span className="tok-operator">{'}'}</span>
                  <span className="tok-comment"> // only prints</span>
                </>
              )}
            </pre>

            <div className="space-y-2 text-sm">
              <Stamp seed={fnView === 'return' ? 2 : 3} tone={fnView === 'return' ? 'white' : 'crimson'}>
                {fnView === 'return'
                  ? isFa ? 'قابل استفاده دوباره' : 'REUSABLE VALUE'
                  : isFa ? 'فقط نمایش' : 'DISPLAY ONLY'}
              </Stamp>
              <p className="text-[#8a8a8a] leading-[1.7] pt-1">
                {fnView === 'return'
                  ? isFa
                    ? 'می‌تونید نتیجه `double(21)` رو توی متغیر `x` ذخیره کنید، با عدد دیگه جمع بزنید یا توی `assert` تستش کنید.'
                    : 'you can store `double(21)` inside `x`, pass it into another function, or assert it in a test.'
                  : isFa
                    ? 'متن `42` فقط توی خروجی چاپ می‌شه؛ برای خط بعدی چیزی برنگردونده.'
                    : 'the screen shows `42`, but nothing is handed back for your program to compute with next.'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Explainer 4: Pocket glossary cards */}
      <section className="space-y-6 pt-6 border-t border-[#1c1c1c]">
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <div className="space-y-1">
            <p className="text-[11px] uppercase tracking-[0.05em] text-[#dc1f3a]">
              {isFa ? '۰۴ · فرهنگ اصطلاحات جیبی' : '04 · pocket dictionary'}
            </p>
            <h3 className="text-white font-medium">
              {isFa ? '۱۲ کلمه‌ای که همه جای این سایت می‌بینید' : '12 terms you will see everywhere here'}
            </h3>
          </div>
          {onOpenGlossary && (
            <button
              type="button"
              onClick={() => onOpenGlossary('')}
              className="text-xs text-[#dc1f3a] hover:text-[#f23652] cursor-pointer"
            >
              {isFa ? 'باز کردن واژه‌نامه کامل' : 'open full glossary'} ↗
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
          {primerEntries.map((entry, idx) => {
            const open = expandedTerm === entry.id;
            return (
              <button
                key={entry.id}
                type="button"
                onClick={() => setExpandedTerm(open ? '' : entry.id)}
                className={`text-start rounded-[2px] p-4 transition-colors cursor-pointer space-y-2 ${
                  open ? 'bg-[#141414]' : 'bg-[#141414]/50 hover:bg-[#141414]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span dir="ltr" className="font-mono text-sm font-semibold text-white blood-ltr">
                    {entry.term}
                  </span>
                  <Stamp seed={((idx % 5) + 1) as 1 | 2 | 3 | 4 | 5} tone={categoryColor(entry.category)}>
                    {entry.category}
                  </Stamp>
                </div>
                <p className="text-xs text-[#8a8a8a] leading-[1.6]">
                  <BidiText text={isFa ? entry.shortFa : entry.shortEn} />
                </p>
                {open && (
                  <p className="text-xs text-[#d1bc8c] leading-[1.65] pt-1">
                    {isFa ? 'مثال ساده: ' : 'analogy: '}
                    <BidiText text={isFa ? entry.analogyFa : entry.analogyEn} />
                  </p>
                )}
              </button>
            );
          })}
        </div>
      </section>

      {/* Next step CTA */}
      <div className="flex flex-wrap items-center gap-6 pt-4 border-t border-[#1c1c1c]">
        <button
          type="button"
          onClick={onStartGuided}
          className="ink-crimson-btn px-5 py-2.5 text-xs uppercase tracking-[0.05em] cursor-pointer"
        >
          {isFa ? 'شروع ۹ تمرین سریع' : 'start 9-step quick start'} {isRtl ? '←' : '→'}
        </button>
        <button
          type="button"
          onClick={onStartLessons}
          className="text-sm text-[#8a8a8a] hover:text-white transition-colors cursor-pointer"
        >
          {isFa ? 'رفتن مستقیم به درس‌های کامل' : 'jump to full curriculum'} {isRtl ? '←' : '→'}
        </button>
      </div>
    </div>
  );
}
