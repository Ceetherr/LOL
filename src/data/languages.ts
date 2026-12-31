export type Locale = 'fa' | 'en';

export type LanguageCategory = 'WEB' | 'CORE' | 'SYSTEMS' | 'DATA';

export type GuideStatus = 'LIVE' | 'BUILDING' | 'PLANNED';

export type PathGoalId =
  | 'websites'
  | 'apps-scripts'
  | 'systems-safety'
  | 'data-sql'
  | 'from-zero';

export interface BilingualText {
  fa: string;
  en: string;
}

export interface LanguageEntry {
  id: string;
  /** Single-edit matte signature color used only for the tiny dot and row hover accent */
  accentColor: string;
  /** Ink color used inside the LIVE stamp when hovered over the accent color */
  stampInkColor: string;
  status: GuideStatus;
  /** Optional custom status label (e.g. BETA / نسخه آزمایشی) shown instead of the default status text */
  statusBadge?: BilingualText;
  category: LanguageCategory;
  /** Standalone guide URL (used when status === 'LIVE') */
  url?: string;
  /** Optional GitHub Pages / Cloudflare Pages mirror URL */
  mirrorUrl?: string;
  /** Seed (1-5) for the rough SVG rubber-stamp displacement filter */
  stampSeed: 1 | 2 | 3 | 4 | 5;
  /** Short monospaced index code shown quietly in lists */
  indexCode: string;
  name: BilingualText;
  /** Compact English label preserved for bidi clarity inside Persian rows */
  latinName: string;
  description: BilingualText;
  difficulty: BilingualText;
  browserRunnable: BilingualText;
  /** Used in the minimal Compare Languages view */
  compare?: {
    featured: boolean;
    firstResult: BilingualText;
    mainUse: BilingualText;
    learningCurve: BilingualText;
    runsWhere: BilingualText;
    mentalModel: BilingualText;
  };
}

export interface PathStep {
  languageId: string;
  note: BilingualText;
}

export interface LearningPath {
  id: PathGoalId;
  tabLabel: BilingualText;
  summary: BilingualText;
  accentHint: string;
  steps: PathStep[];
}

/**
 * Single source of truth for all LOL standalone language guides.
 * To add a new language later, append one object here.
 */
export const LANGUAGES: LanguageEntry[] = [
  {
    id: 'blood',
    accentColor: '#dc1f3a',
    stampInkColor: '#f4f4f2',
    status: 'LIVE',
    statusBadge: {
      fa: 'نسخه آزمایشی',
      en: 'BETA',
    },
    category: 'SYSTEMS',
    url: 'https://blood-lol.vercel.app',
    mirrorUrl: 'https://github.com/learn-out-loud/blood',
    stampSeed: 1,
    indexCode: '01',
    latinName: 'Blood',
    name: {
      fa: 'Blood',
      en: 'Blood',
    },
    description: {
      fa: 'راهنمای برنامه‌نویسی سیستمی و ایمنی حافظه با مدل‌های ذهنی شفاف و سرراست.',
      en: 'systems & explicit capability safety guide built on clear mental models.',
    },
    difficulty: {
      fa: 'متوسط تا پیشرفته',
      en: 'intermediate–deep',
    },
    browserRunnable: {
      fa: 'اجرا تو مرورگر + راهنمای آفلاین',
      en: 'runs in browser + offline',
    },
    compare: {
      featured: true,
      firstResult: {
        fa: 'یه ابزار خط فرمان ایمن با رفتار قابل کنترل',
        en: 'safe CLI tool with explicit effects',
      },
      mainUse: {
        fa: 'کارهای سیستمی، ایمنی صریح، فهمیدن کار کامپایلر',
        en: 'systems, explicit safety, compiler mental models',
      },
      learningCurve: {
        fa: 'تند، ولی شفاف و بدون ابهام',
        en: 'steep, clear, zero magic',
      },
      runsWhere: {
        fa: 'بومی (LLVM) و تمرین‌گاه مرورگر',
        en: 'native (LLVM) + browser lab',
      },
      mentalModel: {
        fa: 'هر دسترسی و خطا رو واضح تو نوع‌ها مشخص می‌کنی',
        en: 'every effect & capability is explicit',
      },
    },
  },
  {
    id: 'html-css',
    accentColor: '#c97a5b',
    stampInkColor: '#0a0a0a',
    status: 'PLANNED',
    category: 'WEB',
    stampSeed: 2,
    indexCode: '02',
    latinName: 'HTML & CSS',
    name: {
      fa: 'HTML & CSS',
      en: 'HTML & CSS',
    },
    description: {
      fa: 'ساختار و چیدمان وب برای ساختن صفحه‌های خوانا، واکنش‌گرا و راست‌به‌چپ.',
      en: 'document structure and layout for readable, responsive, RTL-native web pages.',
    },
    difficulty: {
      fa: 'شروع از صفر',
      en: 'zero prerequisite',
    },
    browserRunnable: {
      fa: 'اجرا مستقیم تو مرورگر',
      en: 'runs in browser',
    },
    compare: {
      featured: true,
      firstResult: {
        fa: 'اولین صفحه شخصی راست‌به‌چپت تو یه نشست',
        en: 'a working personal page in one session',
      },
      mainUse: {
        fa: 'ساختار صفحه، فونت و چیدمان واکنش‌گرا',
        en: 'structure, typography, layout, responsive UI',
      },
      learningCurve: {
        fa: 'نرم و راحت؛ نتیجه‌ش رو همون لحظه می‌بینی',
        en: 'gentle, instant visual feedback',
      },
      runsWhere: {
        fa: 'مستقیم تو هر مرورگری',
        en: 'every browser natively',
      },
      mentalModel: {
        fa: 'توصیف ساختار محتوا و چیدن جعبه‌ها کنار هم',
        en: 'declarative tree & box layout',
      },
    },
  },
  {
    id: 'js-ts',
    accentColor: '#d1bc8c',
    stampInkColor: '#0a0a0a',
    status: 'PLANNED',
    category: 'WEB',
    stampSeed: 3,
    indexCode: '03',
    latinName: 'JavaScript & TypeScript',
    name: {
      fa: 'JavaScript & TypeScript',
      en: 'JavaScript & TypeScript',
    },
    description: {
      fa: 'جون دادن به صفحه وب و ساخت برنامه‌های تایپ‌دار؛ از اولین کلیک تا اپ کامل.',
      en: 'browser interactivity and typed apps, from first click event to full frontend.',
    },
    difficulty: {
      fa: 'مقدماتی تا متوسط',
      en: 'beginner–mid',
    },
    browserRunnable: {
      fa: 'اجرا مستقیم تو مرورگر',
      en: 'runs in browser',
    },
    compare: {
      featured: true,
      firstResult: {
        fa: 'یه ابزار تعاملی تو مرورگر بدون نصب هیچ‌چیزی',
        en: 'interactive browser tool with zero install',
      },
      mainUse: {
        fa: 'وب‌اپ‌ها، ابزارهای مرورگر و سرورهای سبک',
        en: 'web apps, browser tools, lightweight APIs',
      },
      learningCurve: {
        fa: 'شروعش راحته؛ جلوتر که بری عمیق‌تر میشه',
        en: 'easy start, deeper async & types',
      },
      runsWhere: {
        fa: 'مرورگر و محیط‌هایی مثل Node',
        en: 'browser + server runtimes',
      },
      mentalModel: {
        fa: 'واکنش به کلیک و اتفاقات و کار با داده غیرهم‌زمان',
        en: 'events, functions & async flow',
      },
    },
  },
  {
    id: 'python',
    accentColor: '#7d96a8',
    stampInkColor: '#0a0a0a',
    status: 'PLANNED',
    category: 'CORE',
    stampSeed: 4,
    indexCode: '04',
    latinName: 'Python',
    name: {
      fa: 'Python',
      en: 'Python',
    },
    description: {
      fa: 'یه زبان خوانا و همه‌کاره برای یادگیری منطق برنامه‌نویسی، اسکریپت‌نویسی و کار با داده.',
      en: 'readable general-purpose language for core logic, automation scripts, and data.',
    },
    difficulty: {
      fa: 'شروع از صفر',
      en: 'zero prerequisite',
    },
    browserRunnable: {
      fa: 'تمرین‌گاه مرورگر (Wasm)',
      en: 'runs in browser (Wasm)',
    },
    compare: {
      featured: true,
      firstResult: {
        fa: 'اسکریپت خودکار کردن فایل یا یه تحلیل داده ساده',
        en: 'file automation or simple data script',
      },
      mainUse: {
        fa: 'اصول برنامه‌نویسی، اسکریپت، داده، بک‌اند و ابزارهای علمی',
        en: 'fundamentals, scripts, data, backend, science',
      },
      learningCurve: {
        fa: 'آروم و خیلی خوانا برای شروع',
        en: 'calm and very readable',
      },
      runsWhere: {
        fa: 'همه سیستم‌عامل‌ها + مرورگر (Wasm)',
        en: 'desktop, server + browser (Wasm)',
      },
      mentalModel: {
        fa: 'دستورهای ساده و نزدیک به حرف زدن معمولی',
        en: 'plain instructions close to prose',
      },
    },
  },
  {
    id: 'sql',
    accentColor: '#8e9e86',
    stampInkColor: '#0a0a0a',
    status: 'PLANNED',
    category: 'DATA',
    stampSeed: 5,
    indexCode: '05',
    latinName: 'SQL',
    name: {
      fa: 'SQL',
      en: 'SQL',
    },
    description: {
      fa: 'زبان پرس‌وجو برای اینکه تو جدول‌های داده بگردی، فیلتر کنی و جواب دقیق دربیاری.',
      en: 'structured query language for filtering, joining, and reasoning over tabular data.',
    },
    difficulty: {
      fa: 'شروع از صفر',
      en: 'zero prerequisite',
    },
    browserRunnable: {
      fa: 'اجرا تو مرورگر (SQLite Wasm)',
      en: 'runs in browser (SQLite)',
    },
    compare: {
      featured: true,
      firstResult: {
        fa: 'گرفتن جواب‌های واقعی از یه دیتاست کوچیک',
        en: 'real answers from a small table dataset',
      },
      mainUse: {
        fa: 'دیتابیس، گزارش‌گیری، تحلیل داده و ذخیره اطلاعات اپ',
        en: 'databases, reporting, analytics, app storage',
      },
      learningCurve: {
        fa: 'کوتاه و منطقی؛ با ۱۰ تا دستور راه می‌افتی',
        en: 'short & logical; useful in 10 keywords',
      },
      runsWhere: {
        fa: 'دیتابیس‌ها + SQLite داخل مرورگر',
        en: 'databases + in-browser SQLite',
      },
      mentalModel: {
        fa: 'میگی چه ردیف‌هایی رو می‌خوای، نه اینکه چطور بگردی',
        en: 'describe the set you want, not the loop',
      },
    },
  },
  {
    id: 'go',
    accentColor: '#6e9094',
    stampInkColor: '#0a0a0a',
    status: 'LIVE',
    category: 'CORE',
    url: 'https://go-lol.vercel.app',
    stampSeed: 2,
    indexCode: '06',
    latinName: 'Go',
    name: {
      fa: 'Go',
      en: 'Go',
    },
    description: {
      fa: 'یه زبان ساده و سرراست برای سرویس‌های شبکه، ابزارهای خط فرمان و کار همزمان.',
      en: 'small, explicit language for network services, CLI tooling, and simple concurrency.',
    },
    difficulty: {
      fa: 'مقدماتی تا متوسط',
      en: 'beginner–mid',
    },
    browserRunnable: {
      fa: 'اجرا تو مرورگر + راهنمای آفلاین',
      en: 'runs in browser + offline',
    },
    compare: {
      featured: true,
      firstResult: {
        fa: 'یه ابزار خط فرمان یا سرویس وب سریع تو یک فایل اجرایی',
        en: 'a fast CLI tool or small web service in one binary',
      },
      mainUse: {
        fa: 'سرویس‌های شبکه، ابزارهای CLI، کار همزمان و بک‌اند',
        en: 'network services, CLI tools, concurrency, backends',
      },
      learningCurve: {
        fa: 'ساده و سرراست؛ دستورهای کم و خوانا',
        en: 'clean & direct; small keyword set',
      },
      runsWhere: {
        fa: 'فایل اجرایی بومی + تمرین‌گاه مرورگر',
        en: 'native binary + browser lab',
      },
      mentalModel: {
        fa: 'کد صریح، خطاهای واضح و همزمانی با گوروتین و کانال',
        en: 'explicit errors & goroutines over channels',
      },
    },
  },
  {
    id: 'rust',
    accentColor: '#a47963',
    stampInkColor: '#0a0a0a',
    status: 'PLANNED',
    category: 'SYSTEMS',
    stampSeed: 3,
    indexCode: '07',
    latinName: 'Rust',
    name: {
      fa: 'Rust',
      en: 'Rust',
    },
    description: {
      fa: 'ایمنی حافظه موقع کامپایل و بدون زباله‌روب، برای برنامه‌های سیستمی و پرسرعت.',
      en: 'compile-time memory safety without a garbage collector for fast systems software.',
    },
    difficulty: {
      fa: 'متوسط تا پیشرفته',
      en: 'intermediate–deep',
    },
    browserRunnable: {
      fa: 'قراره با تمرین‌گاه حافظه بیاد',
      en: 'planned borrow tracer',
    },
  },
  {
    id: 'cpp',
    accentColor: '#81859b',
    stampInkColor: '#0a0a0a',
    status: 'PLANNED',
    category: 'SYSTEMS',
    stampSeed: 4,
    indexCode: '08',
    latinName: 'C++',
    name: {
      fa: 'C++',
      en: 'C++',
    },
    description: {
      fa: 'کنترل نزدیک به سخت‌افزار برای موتورهای بازی، کتابخانه‌های سنگین و سیستم‌های قدیمی.',
      en: 'close-to-hardware control behind game engines, core libraries, and legacy systems.',
    },
    difficulty: {
      fa: 'متوسط تا پیشرفته',
      en: 'intermediate–deep',
    },
    browserRunnable: {
      fa: 'قراره با ردیاب خط‌به‌خط بیاد',
      en: 'planned step tracer',
    },
  },
];

export const LEARNING_PATHS: LearningPath[] = [
  {
    id: 'websites',
    tabLabel: {
      fa: 'وب‌سایت',
      en: 'websites',
    },
    summary: {
      fa: 'مسیر سرراست از نوشتن اولین صفحه ساده تا ساختن یه رابط تعاملی و تمیز تو مرورگر.',
      en: 'straight route from a plain static page to an interactive, typed browser interface.',
    },
    accentHint: '#c97a5b',
    steps: [
      {
        languageId: 'html-css',
        note: {
          fa: 'اول پایه متن، تیترها، فرم‌ها و چیدمان راست‌به‌چپ صفحه رو یاد می‌گیری.',
          en: 'structure headings, layouts, and clean responsive typography first.',
        },
      },
      {
        languageId: 'js-ts',
        note: {
          fa: 'بعدش کلیک، تعامل، گرفتن داده و تایپ‌گذاری مطمئن رو اضافه می‌کنی.',
          en: 'wire clicks, state, data fetching, and static types for reliability.',
        },
      },
      {
        languageId: 'sql',
        note: {
          fa: 'وقتی سایتت نیاز داشت اطلاعات رو مرتب ذخیره کنی و توشون بگردی.',
          en: 'add when your site needs structured storage and queryable records.',
        },
      },
    ],
  },
  {
    id: 'apps-scripts',
    tabLabel: {
      fa: 'اپ و اسکریپت',
      en: 'apps & scripts',
    },
    summary: {
      fa: 'ساختن ابزارهای روزمره، خودکار کردن کارهای تکراری و سرویس‌های کوچیک و تمیز.',
      en: 'build everyday utilities, automate repetitive tasks, and ship small services.',
    },
    accentHint: '#7d96a8',
    steps: [
      {
        languageId: 'python',
        note: {
          fa: 'سریع‌ترین راه برای یاد گرفتن متغیر، حلقه، فایل و نوشتن اسکریپت واقعی.',
          en: 'fastest start for loops, files, parsing, and practical automation.',
        },
      },
      {
        languageId: 'sql',
        note: {
          fa: 'نگه داشتن مرتب داده‌های اپ و اسکریپت‌هات بدون کلنجار رفتن با فایل‌های به‌هم‌ریخته.',
          en: 'keep app records tidy without juggling messy flat files.',
        },
      },
      {
        languageId: 'go',
        note: {
          fa: 'وقتی خواستی ابزارت رو به‌صورت یه فایل اجرایی سریع و مستقل پخش کنی.',
          en: 'move here when you want fast single-binary tools and small APIs.',
        },
      },
    ],
  },
  {
    id: 'systems-safety',
    tabLabel: {
      fa: 'سیستم و ایمنی',
      en: 'systems & safety',
    },
    summary: {
      fa: 'فهمیدن عمیق حافظه، اثرهای جانبی، کامپایلر و اینکه کدت دقیقاً روی ماشین چی کار می‌کنه.',
      en: 'understand memory, side effects, compilers, and what your code really executes.',
    },
    accentHint: '#dc1f3a',
    steps: [
      {
        languageId: 'blood',
        note: {
          fa: 'همین الان می‌تونی با ایمنی صریح حافظه و قابلیت‌ها شروع کنی؛ نسخه آزمایشی‌ش فعلاً در دسترسه.',
          en: 'start now with explicit capability safety — an early beta guide is live.',
        },
      },
      {
        languageId: 'rust',
        note: {
          fa: 'همون ایده‌های مالکیت و بررسی موقع کامپایل رو توی یه اکوسیستم بزرگ‌تر می‌بینی.',
          en: 'apply ownership and compile-time checks inside a major systems ecosystem.',
        },
      },
      {
        languageId: 'cpp',
        note: {
          fa: 'آشنایی با ریشه کدهای سیستمی، موتورهای بازی و کتابخانه‌های قدیمی.',
          en: 'read and maintain foundational codebases, engines, and native libraries.',
        },
      },
    ],
  },
  {
    id: 'data-sql',
    tabLabel: {
      fa: 'داده و SQL',
      en: 'data & sql',
    },
    summary: {
      fa: 'پرسیدن سوال‌های دقیق، تمیز کردن جدول‌ها و درآوردن جواب‌های درست از داده خام.',
      en: 'ask precise questions, clean messy tables, and pull trustworthy answers from data.',
    },
    accentHint: '#8e9e86',
    steps: [
      {
        languageId: 'sql',
        note: {
          fa: 'فیلتر کردن، دسته‌بندی و ترکیب جدول‌ها با زبانی که تقریباً همه‌جا همینه.',
          en: 'filter, group, and join tables with a language used everywhere.',
        },
      },
      {
        languageId: 'python',
        note: {
          fa: 'تمیز کردن خودکار، حساب‌کتاب آماری و رسم خروجی‌هایی که با SQL تنها سخته.',
          en: 'automate cleaning, calculations, and charts beyond plain queries.',
        },
      },
    ],
  },
  {
    id: 'from-zero',
    tabLabel: {
      fa: 'مردد / از صفر',
      en: 'undecided / zero',
    },
    summary: {
      fa: 'اگه هنوز نمی‌دونی چی می‌خوای بسازی، از اینجا شروع کن تا دستت بیاد قضیه از چه قراره.',
      en: 'not sure what to build yet? start with low friction and build real intuition.',
    },
    accentHint: '#eae6df',
    steps: [
      {
        languageId: 'python',
        note: {
          fa: 'اول یاد می‌گیری چطور مثل برنامه‌نویس فکر کنی بدون اینکه درگیر سخت‌افزار بشی.',
          en: 'learn core thinking without fighting noisy syntax or setup.',
        },
      },
      {
        languageId: 'html-css',
        note: {
          fa: 'می‌بینی چطور چند خط متن خیلی سریع تبدیل میشه به یه صفحه واقعی.',
          en: 'experience immediate visual results right inside your browser.',
        },
      },
      {
        languageId: 'blood',
        note: {
          fa: 'اگه کنجکاوی بدونی پشت صحنه چه خبره، راهنمای آماده Blood منتظرته.',
          en: 'curious how things work under the hood? Blood is live to explore today.',
        },
      },
    ],
  },
];

export const LANGUAGE_BY_ID: Record<string, LanguageEntry> = Object.fromEntries(
  LANGUAGES.map((lang) => [lang.id, lang]),
);

export const COMPARED_LANGUAGES: LanguageEntry[] = [
  'python',
  'js-ts',
  'html-css',
  'sql',
  'go',
  'blood',
]
  .map((id) => LANGUAGE_BY_ID[id])
  .filter((item): item is LanguageEntry => Boolean(item && item.compare));
