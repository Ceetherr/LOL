import { useEffect, useState } from 'react';
import { useI18n } from '../lib/i18n';
import { BLOOD_VERSION } from '../lib/bloodMeta';
import { BidiText } from './BidiText';
import { SectionLayout, Stamp } from './InkPrimitives';
import { HalftoneCompilerGates } from './HalftoneCanvas';

const TOUR_KEY = 'blood_zero_tour_done_v1';

interface TourStep {
  id: string;
  target: 'fn' | 'needs' | 'match' | 'provide';
  num: string;
  seed: 1 | 2 | 3 | 4;
  stampWord: string;
  titleEn: string;
  titleFa: string;
  bodyEn: string;
  bodyFa: string;
  takeawayEn: string;
  takeawayFa: string;
}

const TOUR_STEPS: TourStep[] = [
  {
    id: 'variables-fn',
    target: 'fn',
    num: '01',
    seed: 1,
    stampWord: 'fn',
    titleEn: 'clear variables & typed functions',
    titleFa: 'متغیر ثابت و تابع شفاف',
    bodyEn:
      `create local values with \`let\` (mutable by default in ${BLOOD_VERSION}), and every function puts its inputs and return type right on the first line.`,
    bodyFa:
      `با \`let\` متغیر می‌سازید (توی \`${BLOOD_VERSION}\` پیش‌فرض قابل تغییره) و هر تابع همون خط اول می‌گه چه ورودی‌ای می‌گیره و چی برمی‌گردونه.`,
    takeawayEn: 'read one line, know the shape.',
    takeawayFa: 'با خوندن یه خط همه‌چیز مشخصه.',
  },
  {
    id: 'explicit-needs',
    target: 'needs',
    num: '02',
    seed: 2,
    stampWord: 'needs',
    titleEn: 'explicit permissions (needs)',
    titleFa: 'مجوز دسترسی با needs',
    bodyEn:
      'functions cannot secretly touch stdout or files. if code prints or reads disk, `needs { std.sys.Stdio }` or `needs { std.sys.Fs }` appears in the header — otherwise Blood reports `service_wiring`.',
    bodyFa:
      'هیچ تابعی نمی‌تونه بی‌اجازه بره سراغ خروجی یا فایل‌ها؛ باید توی خط تابع `needs { std.sys.Stdio }` یا `needs { std.sys.Fs }` بنویسید، وگرنه `service_wiring` می‌گیرید.',
    takeawayEn: 'zero hidden side effects.',
    takeawayFa: 'هیچ دسترسی پنهانی وجود نداره.',
  },
  {
    id: 'safety-rails',
    target: 'match',
    num: '03',
    seed: 3,
    stampWord: '??',
    titleEn: 'safety rails (?? & exhaustive match)',
    titleFa: 'کنترل‌های ایمنی (?? و match)',
    bodyEn:
      'possible failures use calm inline backups like `?? "dev"`, and `match` requires handling every enum variant explicitly.',
    bodyFa:
      'با `?? "dev"` یه مقدار پیش‌فرض برای حالت خطا می‌ذارید؛ `match` هم می‌خواد همه حالت‌های `enum` رو روشن و کامل بنویسید.',
    takeawayEn: 'bugs caught before runtime.',
    takeawayFa: 'خطاها قبل از اجرا مشخص می‌شن.',
  },
  {
    id: 'mock-free-provide',
    target: 'provide',
    num: '04',
    seed: 4,
    stampWord: 'provide',
    titleEn: 'mock-free tests (provide)',
    titleFa: 'تست ساده با provide',
    bodyEn:
      'swap real files or networks for an isolated in-memory drive (`std.sys.MemFs`) inside any `test` block—no brittle mocking frameworks required.',
    bodyFa:
      'توی هر تست می‌تونید جای دیسک و شبکه واقعی یه حافظه مجازی (`std.sys.MemFs`) بذارید، بدون نیاز به ابزارهای پیچیده Mock.',
    takeawayEn: 'fast, clean, isolated tests.',
    takeawayFa: 'سریع، مرتب و مستقل.',
  },
];

interface ZeroToHeroBannerProps {
  onStartGuided: () => void;
  onOpenPlayground: () => void;
}

export function ZeroToHeroBanner({ onStartGuided, onOpenPlayground }: ZeroToHeroBannerProps) {
  const { lang, isRtl } = useI18n();
  const [activeIdx, setActiveIdx] = useState(1);
  const [hitKey, setHitKey] = useState(0);
  const [completed, setCompleted] = useState<boolean>(() => {
    try {
      return localStorage.getItem(TOUR_KEY) === '1';
    } catch {
      return false;
    }
  });

  const activeStep = TOUR_STEPS[activeIdx];

  const selectStep = (idx: number) => {
    setActiveIdx(idx);
    setHitKey((k) => k + 1);
    if (idx === TOUR_STEPS.length - 1) {
      setCompleted(true);
      try {
        localStorage.setItem(TOUR_KEY, '1');
      } catch {
        // ignore
      }
    }
  };

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.key === ']') {
        selectStep((activeIdx + 1) % TOUR_STEPS.length);
      } else if (e.key === '[') {
        selectStep((activeIdx - 1 + TOUR_STEPS.length) % TOUR_STEPS.length);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeIdx]);

  const isHi = (key: TourStep['target']) => activeStep.target === key;

  return (
    <SectionLayout
      id="philosophy"
      title={lang === 'fa' ? 'آشنایی سریع' : 'PHILOSOPHY'}
      description={
        <p>
          {lang === 'fa'
            ? 'چهار اصل Blood در یک نمونه کوتاه: متغیرهای ثابت، مجوزهای شفاف، کنترل خطا و تست مستقل.'
            : 'four small ideas make up Blood: typed signatures, explicit capabilities, inline fallbacks, and isolated tests.'}
        </p>
      }
      railLink={
        <button
          type="button"
          onClick={onStartGuided}
          className="text-[#dc1f3a] hover:text-[#f23652] transition-colors cursor-pointer"
        >
          {lang === 'fa' ? 'شروع ۹ تمرین عملی' : 'start 9-step tutorial'} {isRtl ? '←' : '→'}
        </button>
      }
    >
      <div className="space-y-8">
        {/* Halftone interactive instruction cue */}
        <p className="text-[#8a8a8a]">
          {lang === 'fa'
            ? 'هر درخواست از چهار دروازه کامپایلر عبور می‌کنه. '
            : 'every call passes through four compiler gates. '}
          <span className="text-[#dc1f3a]">▸</span>{' '}
          <span className="text-[#ffffff]">
            {lang === 'fa'
              ? 'روی هر دروازه بزنید تا بخش مربوطه در کد مشخص شه'
              : 'click any gate to stamp it in the sample below'}
          </span>
        </p>

        {/* Signature 2: Interactive halftone gate schematic */}
        <HalftoneCompilerGates
          activeGate={activeStep.target}
          onSelectGate={(gate) => {
            const idx = TOUR_STEPS.findIndex((s) => s.target === gate);
            if (idx !== -1) selectStep(idx);
          }}
        />

        {/* Boxless Blood code specimen with one stamped focal token */}
        <div dir="ltr" className="font-mono text-[13.5px] leading-[1.9] overflow-x-auto blood-ltr space-y-0.5">
          <div>
            <span className={isHi('fn') ? 'tok-stamp' : 'tok-keyword'}>fn</span>{' '}
            <span className="tok-fn">read_mode</span>
            <span className="tok-operator">() -&gt; </span>
            <span className="tok-type">str</span>{' '}
            <span className={isHi('needs') ? 'tok-stamp' : 'tok-keyword'}>needs</span>
            <span className="tok-operator"> {'{ '}</span>
            <span className="tok-type">std.sys.Fs</span>
            <span className="tok-operator">{' } {'}</span>
          </div>
          <div className="pl-6">
            <span className="tok-keyword">let</span>{' '}
            <span className="tok-plain">mode</span>{' '}
            <span className="tok-operator">=</span>{' '}
            <span className="tok-plain">std.sys.Fs.read_text</span>
            <span className="tok-operator">(</span>
            <span className="tok-string">&quot;mode.txt&quot;</span>
            <span className="tok-operator">)</span>{' '}
            <span className={isHi('match') ? 'tok-stamp' : 'tok-keyword'}>??</span>{' '}
            <span className="tok-string">&quot;dev&quot;</span>
          </div>
          <div className="pl-6">
            <span className="tok-keyword">return</span> <span className="tok-plain">mode</span>
          </div>
          <div>
            <span className="tok-operator">{'}'}</span>
          </div>
          <div className="h-3" />
          <div>
            <span className="tok-keyword">test</span>{' '}
            <span className="tok-string">&quot;isolated in memory&quot;</span>{' '}
            <span className="tok-operator">{'{'}</span>
          </div>
          <div className="pl-6">
            <span className={isHi('provide') ? 'tok-stamp' : 'tok-keyword'}>provide</span>
            <span className="tok-operator"> {'{ '}</span>
            <span className="tok-type">std.sys.MemFs</span>
            <span className="tok-operator">{' } {'}</span>
          </div>
          <div className="pl-12">
            <span className="tok-plain">std.sys.write_text</span>
            <span className="tok-operator">(</span>
            <span className="tok-string">&quot;mode.txt&quot;</span>
            <span className="tok-operator">, </span>
            <span className="tok-string">&quot;prod&quot;</span>
            <span className="tok-operator">)?</span>
          </div>
          <div className="pl-12">
            <span className="tok-keyword">assert</span>{' '}
            <span className="tok-fn">read_mode</span>
            <span className="tok-operator">() == </span>
            <span className="tok-string">&quot;prod&quot;</span>
          </div>
          <div className="pl-6 tok-operator">{'}'}</div>
          <div className="tok-operator">{'}'}</div>
        </div>

        {/* Active step explanation (unboxed, clean ink hierarchy) */}
        <div key={`${activeStep.id}-${hitKey}`} className="space-y-2.5 animate-panel-in max-w-[66ch]">
          <div className="flex flex-wrap items-center gap-3">
            <Stamp seed={activeStep.seed} hit>
              {activeStep.num} / 0{TOUR_STEPS.length}
            </Stamp>
            <span className="text-[#ffffff] font-medium">
              <BidiText text={lang === 'fa' ? activeStep.titleFa : activeStep.titleEn} />
            </span>
            <span className="text-[#686868]">
              — <BidiText text={lang === 'fa' ? activeStep.takeawayFa : activeStep.takeawayEn} />
            </span>
          </div>

          <p className="text-[#8a8a8a]">
            <BidiText text={lang === 'fa' ? activeStep.bodyFa : activeStep.bodyEn} />
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-6 text-[13px]">
            <button
              type="button"
              onClick={() => selectStep((activeIdx - 1 + TOUR_STEPS.length) % TOUR_STEPS.length)}
              className="text-[#8a8a8a] hover:text-[#ffffff] transition-colors cursor-pointer"
            >
              {lang === 'fa' ? 'قبلی' : 'prev'}
            </button>
            <button
              type="button"
              onClick={() => selectStep((activeIdx + 1) % TOUR_STEPS.length)}
              className="text-[#dc1f3a] hover:text-[#f23652] transition-colors cursor-pointer"
            >
              {activeIdx === TOUR_STEPS.length - 1
                ? completed
                  ? lang === 'fa'
                    ? 'مرور دوباره'
                    : 'replay'
                  : lang === 'fa'
                    ? 'شروع دوباره'
                    : 'replay'
                : lang === 'fa'
                  ? 'بعدی'
                  : 'next'}
            </button>
            <button
              type="button"
              onClick={onOpenPlayground}
              className="text-[#8a8a8a] hover:text-[#ffffff] transition-colors cursor-pointer"
            >
              {lang === 'fa' ? 'تست توی پلی‌گراند' : 'try live'} ↗
            </button>
          </div>
        </div>
      </div>
    </SectionLayout>
  );
}
