import type {GuideStatus, LanguageCategory, Locale} from './languages';

export interface GlossaryItem {
  term: string;
  shortFa: string;
  shortEn: string;
  detailFa: string;
  detailEn: string;
}

export interface StandardItem {
  index: string;
  titleFa: string;
  titleEn: string;
  descFa: string;
  descEn: string;
  hasGlossary?: boolean;
}

export const GLOSSARY_ITEMS: GlossaryItem[] = [
  {
    term: 'compiler',
    shortFa: 'برنامه‌ای که کل کد رو قبل از اجرا ترجمه می‌کنه',
    shortEn: 'translates code before it runs',
    detailFa:
      'یه برنامه‌ست که قبل از اجرا، کل کدت رو می‌خونه، خطاهاش رو درمیاره و تبدیلش می‌کنه به دستورهایی که پردازنده مستقیم بفهمه.',
    detailEn:
      'reads your entire program before execution, catches type or syntax errors early, and outputs fast machine instructions.',
  },
  {
    term: 'GC',
    shortFa: 'زباله‌روب خودکار حافظه',
    shortEn: 'automatic memory cleanup',
    detailFa:
      'مخفف Garbage Collector هست؛ بخشی از زمان اجرا که حافظه‌ای رو که دیگه لازم نداری خودش آزاد می‌کنه تا مجبور نباشی دستی مدیریتش کنی.',
    detailEn:
      'Garbage Collector: a runtime process that automatically frees memory your program no longer uses, trading slight pauses for convenience.',
  },
  {
    term: 'LLVM',
    shortFa: 'ابزار مشترک برای ساخت کامپایلر',
    shortEn: 'shared compiler backend',
    detailFa:
      'یه مجموعه ابزاره که زبان‌های جدیدتر مثل Rust و Blood ازش استفاده می‌کنن تا بدون از نو ساختن همه‌چیز، برای پردازنده‌های مختلف خروجی سریع بگیرن.',
    detailEn:
      'a modular toolchain used by languages like Rust and Blood to optimize code and target CPUs without rebuilding code generation from scratch.',
  },
  {
    term: 'API',
    shortFa: 'راه ارتباط بین دو تا برنامه',
    shortEn: 'contract between programs',
    detailFa:
      'یه قرارداد مشخصه که میگه یک برنامه چه درخواستی می‌تونه به یه برنامه دیگه بفرسته و چه جوابی می‌گیره؛ چه داخل یه کتابخانه و چه روی وب.',
    detailEn:
      'a documented boundary defining what requests one piece of software can send to another and what responses come back.',
  },
];

export const STANDARDS: StandardItem[] = [
  {
    index: '01',
    titleFa: 'واژه‌نامه به زبون ساده',
    titleEn: 'plain-language glossary',
    descFa:
      'هیچ اصطلاحی بدون توضیح نمی‌مونه؛ هرجا کلمه‌ای مثل compiler، GC، LLVM یا API اومد، همون‌جا یه توضیح راحت و سرراست داره.',
    descEn:
      'no jargon left unexplained — terms like compiler, GC, LLVM, and API carry plain definitions inline.',
    hasGlossary: true,
  },
  {
    index: '02',
    titleFa: 'زمین بازی داخل مرورگر',
    titleEn: 'browser playground',
    descFa:
      'کد رو دستکاری کن، اجراش کن و همون لحظه خروجی رو ببین؛ بدون دردسر نصب و بدون اینکه حساب بسازی.',
    descEn:
      'edit, run, and inspect output immediately with zero local setup and zero login.',
  },
  {
    index: '03',
    titleFa: 'آزمایشگاه دیباگ',
    titleEn: 'debugging lab',
    descFa:
      'تمرین‌های عمداً خراب‌شده تا به‌جای حفظ کردن دستورها، یاد بگیری پیام خطا رو بخونی و اصل مشکل رو پیدا کنی.',
    descEn:
      'intentionally broken snippets that train you to read error messages and diagnose root causes.',
  },
  {
    index: '04',
    titleFa: 'ردیاب خط‌به‌خط اجرا',
    titleEn: 'step-through tracer',
    descFa:
      'قدم‌به‌قدم توی کد جلو برو و ببین مقدار متغیرها و حافظه تو هر مرحله دقیقاً چطور عوض میشه.',
    descEn:
      'walk line by line through execution and watch variables, calls, and memory state change.',
  },
  {
    index: '05',
    titleFa: 'مرور با فاصله زمانی',
    titleEn: 'spaced-repetition review',
    descFa:
      'کارت‌های کوتاه مفهومی که با یه الگوی ساده تو حافظه مرورگر خودت نگه داشته میشن و سر وقت میان بالا.',
    descEn:
      'short concept cards scheduled locally in your browser so core ideas actually stick.',
  },
  {
    index: '06',
    titleFa: 'مینی‌پروژه‌های واقعی',
    titleEn: 'mini-projects',
    descFa:
      'آخر هر فصل یه چیز کوچیک و کارراه‌انداز می‌سازی تا فقط مثال تئوری نخونده باشی.',
    descEn:
      'each section ends with a small working program so learning turns into something tangible.',
  },
  {
    index: '07',
    titleFa: 'بکاپ آفلاین JSON',
    titleEn: 'offline JSON backup',
    descFa:
      'کل پیشرفت، یادداشت‌ها و کارت‌هات رو با یه کلیک به شکل فایل JSON روی سیستم خودت ذخیره یا برگردون.',
    descEn:
      'export or restore your entire progress, notes, and review queue as a plain JSON file anytime.',
  },
];

export const STATUS_LABELS: Record<GuideStatus, {fa: string; en: string}> = {
  LIVE: {fa: 'منتشر شده', en: 'LIVE'},
  BUILDING: {fa: 'در حال ساخت', en: 'BUILDING'},
  PLANNED: {fa: 'در برنامه', en: 'PLANNED'},
};

export const CATEGORY_LABELS: Record<
  'ALL' | LanguageCategory,
  {fa: string; en: string}
> = {
  ALL: {fa: 'همه', en: 'ALL'},
  WEB: {fa: 'وب', en: 'WEB'},
  CORE: {fa: 'پایه و سرور', en: 'CORE'},
  SYSTEMS: {fa: 'سیستم', en: 'SYSTEMS'},
  DATA: {fa: 'داده', en: 'DATA'},
};

export const STATUS_FILTER_LABELS: Record<
  'ALL' | GuideStatus,
  {fa: string; en: string}
> = {
  ALL: {fa: 'همه وضعیت‌ها', en: 'ALL'},
  LIVE: {fa: 'منتشر شده', en: 'LIVE'},
  BUILDING: {fa: 'در حال ساخت', en: 'BUILDING'},
  PLANNED: {fa: 'در برنامه', en: 'PLANNED'},
};

export const UI_COPY = {
  fa: {
    siteTitle: 'LOL — Learn Out Loud | مسیر ساده یادگیری زبان‌های برنامه‌نویسی',
    siteDescription:
      'یه فهرست و نقشه راه رایگان، بی‌تبلیغ و دوزبانه (فارسی و انگلیسی) تا زبان‌های برنامه‌نویسی رو یکی‌یکی و بی‌دردسر یاد بگیری.',
    nav: {
      startHere: 'شروع از صفر',
      languages: 'زبان‌ها',
      paths: 'مسیرها',
      about: 'روش کار',
      compare: 'مقایسه',
    },
    langToggleAria: 'عوض کردن زبان به انگلیسی',
    hero: {
      wordmarkSub: 'Learn Out Loud',
      editionStamp: 'رایگان',
      lines: [
        'یه فهرست ساده و بی‌تبلیغ برای فارسی‌زبونایی که می‌خوان برنامه‌نویسی یاد بگیرن.',
        'هر زبان سایت و راهنمای جدا، خلوت و رایگان خودش رو داره.',
        'نه حساب می‌خواد، نه شلوغی اضافه، تازه برای استفاده آفلاین هم آماده‌ست.',
        'بگو چی می‌خوای بسازی تا مستقیم بریم سراغ راهنمای درستش.',
      ],
      noticeLead: '۱۰۰٪ رایگان',
      noticeRest: 'بدون تبلیغ، بدون ثبت‌نام، با راهنماهای آماده برای استفاده آفلاین.',
      primaryCta: 'انتخاب مسیر',
      secondaryCta: 'دیدن همه راهنماها',
    },
    pathfinder: {
      kicker: 'پیدا کردن مسیر',
      heading: 'می‌خوام بسازم...',
      openGuide: 'برو به راهنما',
      soonNote: 'تو نوبت انتشار',
      stepPrefix: 'قدم',
    },
    directory: {
      kicker: 'فهرست راهنماها',
      heading: 'همه زبان‌ها',
      categoryLabel: 'دسته',
      statusLabel: 'وضعیت',
      showingLabel: 'مورد نشون داده شد',
      resetFilters: 'پاک کردن فیلترها',
      emptyState: 'با این فیلترها چیزی پیدا نشد.',
      openGuide: 'باز کردن راهنما',
      mirrorLabel: 'مخزن',
      statusStampFree: 'رایگان',
      plannedHint: 'به‌زودی میاد',
      buildingHint: 'داره ساخته میشه',
      railNote:
        'هر راهنما روی یه سایت جداگانه میزبانی میشه تا سبک، سریع و بی‌وابستگی بمونه.',
      liveCountPrefix: 'منتشر شده:',
      totalCountPrefix: 'کل فهرست:',
    },
    standards: {
      kicker: 'روال مشترک',
      heading: 'هر راهنما چطور کار می‌کنه',
      intro:
        'فرقی نمی‌کنه از Python شروع کنی یا بری سراغ Blood؛ همه سایت‌های LOL با یه قالب واحد، راحت و رایگان ساخته میشن.',
      glossaryLabel: 'نمونه واژه‌نامه (روی هر کلمه بزن):',
      freeStamp: 'همیشه رایگان',
    },
    compare: {
      kicker: 'یه نگاه سریع',
      heading: 'مقایسه زبان‌ها',
      intro:
        'اگه تازه می‌خوای شروع کنی، این جدول ساده کمک می‌کنه ببینی هر زبان دقیقاً به چه دردی می‌خوره.',
      columns: {
        language: 'زبان',
        firstResult: 'اولین خروجی',
        mainUse: 'کاربرد اصلی',
        curve: 'سختی یادگیری',
        runs: 'کجا اجرا میشه',
        model: 'مدل ذهنی',
      },
    },
    footer: {
      title: 'LOL — Learn Out Loud',
      note: 'آموزش باز، رایگان و بی‌تبلیغ برای فارسی‌زبون‌ها. بدون ردیابی، بدون فروش داده، بدون پول گرفتن.',
      github: 'گیت‌هاب (نمونه)',
      mirror: 'آینه ابری (نمونه)',
      offlineNote: 'فقط انتخاب زبانت تو حافظه مرورگر خودت ذخیره میشه.',
    },
  },
  en: {
    siteTitle: 'LOL — Learn Out Loud | Open Programming Language Index',
    siteDescription:
      'A free, ad-free, bilingual (Persian & English) directory and learning roadmap for programming languages.',
    nav: {
      startHere: 'start here',
      languages: 'languages',
      paths: 'paths',
      about: 'about',
      compare: 'compare',
    },
    langToggleAria: 'Switch language to Persian',
    hero: {
      wordmarkSub: 'Learn Out Loud',
      editionStamp: 'FREE',
      lines: [
        'a stark, distraction-free directory for learning programming languages one by one.',
        'each language lives in its own standalone, zero-ad guide built for Persian speakers.',
        'no accounts, no trackers, no glossy noise — ready for offline backup.',
        'pick what you want to build and jump straight to the right index.',
      ],
      noticeLead: '100% free',
      noticeRest: 'no ads, no accounts, offline-ready guides.',
      primaryCta: 'pick your path',
      secondaryCta: 'browse all guides',
    },
    pathfinder: {
      kicker: 'pathfinder',
      heading: 'i want to build...',
      openGuide: 'open guide',
      soonNote: 'planned',
      stepPrefix: 'step',
    },
    directory: {
      kicker: 'language directory',
      heading: 'all guides',
      categoryLabel: 'category',
      statusLabel: 'status',
      showingLabel: 'entries shown',
      resetFilters: 'reset filters',
      emptyState: 'no guides match the selected filters.',
      openGuide: 'open guide',
      mirrorLabel: 'repo',
      statusStampFree: 'FREE',
      plannedHint: 'not yet published',
      buildingHint: 'in progress',
      railNote:
        'each guide is hosted as its own standalone static site so it stays fast, minimal, and easy to mirror.',
      liveCountPrefix: 'live:',
      totalCountPrefix: 'indexed:',
    },
    standards: {
      kicker: 'shared standard',
      heading: 'how every guide works',
      intro:
        'whether you begin with Python or dive into Blood, every LOL site follows the same quiet, open teaching toolkit.',
      glossaryLabel: 'inline glossary sample (select a term):',
      freeStamp: 'FREE',
    },
    compare: {
      kicker: 'quick comparison',
      heading: 'compare languages',
      intro:
        'starting from zero? scan the core tradeoffs side by side before committing your first week.',
      columns: {
        language: 'language',
        firstResult: 'first win',
        mainUse: 'main use',
        curve: 'learning curve',
        runs: 'where it runs',
        model: 'mental model',
      },
    },
    footer: {
      title: 'LOL — Learn Out Loud',
      note: 'free, open education for Persian speakers. no ads, no accounts, no paywalls.',
      github: 'github (placeholder)',
      mirror: 'mirror (placeholder)',
      offlineNote: 'only your language choice is saved locally in your browser.',
    },
  },
} as const;

export function getUiCopy(locale: Locale) {
  return UI_COPY[locale];
}
