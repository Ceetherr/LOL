import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

export type Lang = 'en' | 'fa';

const LANG_KEY = 'blood_lang_v1';

interface Translations {
  nav: {
    home: string;
    learn: string;
    playground: string;
    docs: string;
    examples: string;
    openPlayground: string;
  };
  footer: {
    tagline: string;
    commands: string;
    debugging: string;
    documentation: string;
  };
  home: {
    eyebrow: string;
    heroTitle: string;
    heroBody: string;
    copy: string;
    copied: string;
    ctaPlayground: string;
    ctaDocs: string;
    heroMetaLeft: string;
    heroMetaRight: string;
    pillars: Array<{ num: string; title: string; body: string }>;
    archEyebrow: string;
    archTitle: string;
    archBody: string;
    archStats: Array<{ label: string; value: string }>;
    archCta: string;
    spotlightTitle: string;
    spotlightBody: string;
    rerun: string;
    editFixLive: string;
    paths: Array<{ meta: string; title: string; body: string; cta: string }>;
  };
  learn: {
    eyebrowLessons: string;
    eyebrowChallenges: string;
    titleLessons: string;
    titleChallenges: string;
    stepsSuffix: string;
    fixedSuffix: string;
    clear: string;
    modeLessons: string;
    modeChallenges: string;
    stepOf: string;
    challengeLabel: string;
    newWords: string;
    walkthrough: string;
    hide: string;
    show: string;
    prevLine: string;
    nextLine: string;
    quickCheck: string;
    correct: string;
    notQuite: string;
    yourTurn: string;
    remember: string;
    repairChecklist: string;
    liveCompilerStatus: string;
    errorWord: string;
    errorsWord: string;
    hideHint: string;
    needHint: string;
    showAnswer: string;
    openInPlayground: string;
    prevStep: string;
    nextStep: string;
    prev: string;
    nextChallenge: string;
    reset: string;
    runAndCheck: string;
    verifyFix: string;
    inPlainWords: string;
    stepComplete: string;
    almostThere: string;
    continueToStep: string;
    tryDebugging: string;
    programOutput: string;
    promptLessons: string;
    promptChallenges: string;
    difficulty: Record<'Starter' | 'Intermediate' | 'Advanced', string>;
  };
  playground: {
    eyebrow: string;
    title: string;
    fileSingular: string;
    filePlural: string;
    errorSingular: string;
    errorPlural: string;
    warningSingular: string;
    warningPlural: string;
    saved: string;
    format: string;
    reset: string;
    cheatSheet: string;
    share: string;
    linkCopied: string;
    save: string;
    savedNotice: string;
    check: string;
    test: string;
    run: string;
    snippetPlaceholder: string;
    saveCurrentFile: string;
    noSnippets: string;
    runShortcut: string;
    tabOutput: string;
    tabDiagnostics: string;
    tabVisualizer: string;
    tabEffects: string;
    emptyRunHint: string;
    zeroDiagnostics: string;
    zeroDiagnosticsBody: string;
    quickFix: string;
    viewDocs: string;
    inspectCalls: string;
    noStdout: string;
    testResults: string;
    passedWord: string;
    functionsHeading: string;
    noFunctions: string;
    enumsHeading: string;
    structsHeading: string;
    testsHeading: string;
    noProviders: string;
    footerHint: string;
    loadErrorDemo: string;
  };
  visualizer: {
    title: string;
    subtitle: string;
    rerun: string;
    traceHeading: string;
    traceEmpty: string;
    memfsHeading: string;
    memfsEmpty: string;
    seeded: string;
    written: string;
    httpHeading: string;
    httpEmpty: string;
  };
  docs: {
    eyebrow: string;
    title: string;
    manualsSuffix: string;
    keyboardSearchable: string;
    cheatSheet: string;
    filterPlaceholder: string;
    noMatches: string;
    commandRef: string;
    copy: string;
    copied: string;
    terminalHintPrefix: string;
    terminalHintOr: string;
    terminalPlaceholder: string;
  };
  examples: {
    eyebrow: string;
    title: string;
    all: string;
    runPrefix: string;
    editInPlayground: string;
    errorsSuffix: string;
  };
  cheatSheet: {
    eyebrow: string;
    title: string;
    searchPlaceholder: string;
    noMatches: string;
    resetFilters: string;
    insert: string;
    added: string;
    copy: string;
    copied: string;
    entriesOf: string;
    footerHint: string;
  };
  palette: {
    placeholder: string;
    noMatches: string;
    footerNav: string;
    groups: Record<'Actions' | 'Navigation' | 'Presets' | 'Documentation', string>;
    actions: {
      runPlayground: string;
      runTests: string;
      openCheatSheet: string;
      muteAudio: string;
      enableAudio: string;
      toggleLang: string;
      overview: string;
      learnLessons: string;
      debugging: string;
      playgroundWs: string;
      terminalDocs: string;
      examplesGallery: string;
      openPresetPrefix: string;
    };
  };
  codeView: {
    copy: string;
    copied: string;
    openInPlayground: string;
  };
}

const EN: Translations = {
  nav: {
    home: 'Overview',
    learn: 'Learn',
    playground: 'Playground',
    docs: 'Docs',
    examples: 'Examples',
    openPlayground: 'Open Playground',
  },
  footer: {
    tagline: 'Interactive learning guide & browser compiler playground',
    commands: 'Commands (⌘K)',
    debugging: 'Debugging',
    documentation: 'Documentation',
  },
  home: {
    eyebrow: 'Systems language · Explicit effects · LLVM native',
    heroTitle: 'Read the signature. Know every effect.',
    heroBody:
      'Learn Blood through step-by-step lessons, a live syntax-highlighted compiler playground with real-time diagnostics, and a terminal-style documentation viewer.',
    copy: 'Copy',
    copied: 'Copied',
    ctaPlayground: 'Open Playground',
    ctaDocs: 'Terminal Docs',
    heroMetaLeft: 'LLVM native · WebAssembly · No GC',
    heroMetaRight: 'blood check',
    pillars: [
      {
        num: '01',
        title: 'Explicit capabilities',
        body: 'Functions declare filesystem, HTTP, and clock access right in their signature with needs.',
      },
      {
        num: '02',
        title: 'Mock-free testing',
        body: 'Swap real disk or network backends for MemFs and Loopback providers inside any test block.',
      },
      {
        num: '03',
        title: 'Exhaustive match',
        body: 'The checker catches missing enum branches immediately with clear error codes and quick fixes.',
      },
      {
        num: '04',
        title: 'No lifetime clutter',
        body: 'Compile-time ownership safety without lifetime annotation boilerplate or garbage collector pauses.',
      },
    ],
    archEyebrow: 'Compiler architecture',
    archTitle: 'One dependency graph. Zero hidden I/O.',
    archBody:
      'Every function forms a verifiable contract connecting capabilities (needs), error unions (fails), and swappable providers (provide). The compiler enforces every edge statically before emitting native code.',
    archStats: [
      { label: 'Targets', value: 'x86_64 · ARM64 · WASM' },
      { label: 'Runtime', value: 'Zero GC pauses' },
      { label: 'Test isolation', value: 'MemFs · Loopback · Fake Clock' },
    ],
    archCta: 'Inspect capabilities in Playground',
    spotlightTitle: 'Inspect live Blood code',
    spotlightBody:
      'Switch examples to see capability tracking, exhaustive matching, and real-time diagnostics execute in your browser.',
    rerun: 'Re-run',
    editFixLive: 'Edit & fix live',
    paths: [
      {
        meta: '01 · Start from Zero',
        title: 'Ten step-by-step lessons',
        body: 'Designed for total beginners: plain-language glossary, line-by-line walkthroughs, quick checks, and friendly error explanations.',
        cta: 'Start from Step 01',
      },
      {
        meta: '02 · Reference',
        title: 'Terminal doc browser',
        body: 'Navigate manuals, CLI commands, and compiler error codes with an interactive shell prompt right inside the docs.',
        cta: 'Browse error codes',
      },
      {
        meta: '03 · Gallery',
        title: 'Runnable examples',
        body: 'Filter real Blood snippets for services, clocks, error parsing, and intentional diagnostics you can fix in one click.',
        cta: 'Explore examples',
      },
    ],
  },
  learn: {
    eyebrowLessons: 'Start from zero · 3 guided chapters',
    eyebrowChallenges: 'Hands-on compiler repair',
    titleLessons: 'Learn Blood Step by Step',
    titleChallenges: 'Debugging Challenges',
    stepsSuffix: 'steps',
    fixedSuffix: 'fixed',
    clear: 'Clear',
    modeLessons: 'From Zero (10)',
    modeChallenges: 'Debugging',
    stepOf: 'Step',
    challengeLabel: 'Challenge',
    newWords: 'New words in this step',
    walkthrough: 'Line-by-line walkthrough',
    hide: 'Hide',
    show: 'Show',
    prevLine: 'Prev line',
    nextLine: 'Next line',
    quickCheck: 'Quick check (optional)',
    correct: 'Correct.',
    notQuite: 'Not quite.',
    yourTurn: 'Your turn',
    remember: 'Remember:',
    repairChecklist: 'Repair checklist',
    liveCompilerStatus: 'Live compiler status:',
    errorWord: 'error',
    errorsWord: 'errors',
    hideHint: 'Hide hint',
    needHint: 'Need a hint?',
    showAnswer: 'Show answer',
    openInPlayground: 'Open in Playground',
    prevStep: 'Previous step',
    nextStep: 'Next step',
    prev: 'Previous',
    nextChallenge: 'Next challenge',
    reset: 'Reset',
    runAndCheck: 'Run & Check',
    verifyFix: 'Verify Fix',
    inPlainWords: 'In plain words:',
    stepComplete: 'STEP COMPLETE',
    almostThere: 'ALMOST THERE',
    continueToStep: 'Continue to Step',
    tryDebugging: 'Try Debugging Challenges',
    programOutput: 'Program output',
    promptLessons: 'Make the small edit described under "Your turn", then click Run & Check.',
    promptChallenges: 'Fix every compiler error and test failure, then click Verify Fix.',
    difficulty: {
      Starter: 'Starter',
      Intermediate: 'Intermediate',
      Advanced: 'Advanced',
    },
  },
  playground: {
    eyebrow: 'Interactive compiler workspace',
    title: 'Playground',
    fileSingular: 'file',
    filePlural: 'files',
    errorSingular: 'error',
    errorPlural: 'errors',
    warningSingular: 'warning',
    warningPlural: 'warnings',
    saved: 'Saved',
    format: 'Format',
    reset: 'Reset',
    cheatSheet: 'Cheat Sheet',
    share: 'Share',
    linkCopied: 'Link Copied',
    save: 'Save',
    savedNotice: 'Saved',
    check: 'Check',
    test: 'Test',
    run: 'Run',
    snippetPlaceholder: 'Name this snippet...',
    saveCurrentFile: 'Save Current File',
    noSnippets: 'No snippets saved yet. Click Save to store code in your browser.',
    runShortcut: '⌘Enter run',
    tabOutput: 'Output',
    tabDiagnostics: 'Diagnostics',
    tabVisualizer: 'Visualizer',
    tabEffects: 'Effects',
    emptyRunHint: 'Click Run, Check, or Test to execute this workspace.',
    zeroDiagnostics: 'Zero diagnostics',
    zeroDiagnosticsBody: 'All files, capabilities, exhaustive matches, and test providers check out cleanly.',
    quickFix: 'Quick Fix:',
    viewDocs: 'View docs',
    inspectCalls: 'Inspect calls in Visualizer',
    noStdout: 'Program exited cleanly with no stdout output.',
    testResults: 'Test results',
    passedWord: 'passed',
    functionsHeading: 'Functions & Capability Contracts',
    noFunctions: 'No functions declared.',
    enumsHeading: 'Enums',
    structsHeading: 'Structs',
    testsHeading: 'Tests',
    noProviders: 'no providers',
    footerHint: 'Drag the center divider to resize · Double-click any tab to rename · Press ⌘K for commands.',
    loadErrorDemo: 'Load real-time error demo',
  },
  visualizer: {
    title: 'Service Visualizer',
    subtitle: 'Seed MemFs & Loopback HTTP, then re-run',
    rerun: 'Re-run',
    traceHeading: 'Capability Trace',
    traceEmpty: 'No MemFs, HTTP, or Clock calls recorded in the last run. Try "Fs & MemFs Test" or "Service Layer".',
    memfsHeading: 'MemFs Virtual Files',
    memfsEmpty: 'Empty filesystem. Seed a file below to test read paths.',
    seeded: 'seeded',
    written: 'written',
    httpHeading: 'HTTP Loopback Routes',
    httpEmpty: 'Default loopback returns 200 JSON. Add a custom route override below.',
  },
  docs: {
    eyebrow: 'Terminal documentation viewer',
    title: 'Documentation',
    manualsSuffix: 'manuals',
    keyboardSearchable: 'Keyboard searchable',
    cheatSheet: 'Syntax Cheat Sheet',
    filterPlaceholder: 'Filter manuals...',
    noMatches: 'No manuals matched',
    commandRef: 'Command Reference',
    copy: 'Copy',
    copied: 'Copied',
    terminalHintPrefix: 'Interactive command line — try',
    terminalHintOr: 'or',
    terminalPlaceholder: 'Type a command and press Enter...',
  },
  examples: {
    eyebrow: 'Runnable reference library',
    title: 'Examples',
    all: 'All',
    runPrefix: 'Run',
    editInPlayground: 'Edit in Playground',
    errorsSuffix: 'errors',
  },
  cheatSheet: {
    eyebrow: 'Quick reference',
    title: 'Blood Syntax Cheat Sheet',
    searchPlaceholder: 'Search keywords, needs, E0204, match...',
    noMatches: 'No syntax entries matched',
    resetFilters: 'Reset filters',
    insert: 'Insert',
    added: 'Added',
    copy: 'Copy',
    copied: 'Copied',
    entriesOf: 'of',
    footerHint: 'Press Esc to close · ? to toggle',
  },
  palette: {
    placeholder: 'Jump to view, preset, doc, error code, or action...',
    noMatches: 'No matching commands for',
    footerNav: '↑↓ navigate · Enter select',
    groups: {
      Actions: 'Actions',
      Navigation: 'Navigation',
      Presets: 'Presets',
      Documentation: 'Documentation',
    },
    actions: {
      runPlayground: 'Run Playground',
      runTests: 'Run Blood Tests',
      openCheatSheet: 'Open Syntax Cheat Sheet',
      muteAudio: 'Mute Audio Feedback',
      enableAudio: 'Enable Audio Feedback',
      toggleLang: 'Switch to Persian (فارسی)',
      overview: 'Overview',
      learnLessons: 'Learn — Guided Lessons',
      debugging: 'Debugging Challenges',
      playgroundWs: 'Playground Workspace',
      terminalDocs: 'Terminal Documentation',
      examplesGallery: 'Examples Gallery',
      openPresetPrefix: 'Open preset:',
    },
  },
  codeView: {
    copy: 'Copy',
    copied: 'Copied',
    openInPlayground: 'Open in Playground',
  },
};

const FA: Translations = {
  nav: {
    home: 'معرفی',
    learn: 'آموزش',
    playground: 'پلی‌گراند',
    docs: 'مستندات',
    examples: 'نمونه‌کدها',
    openPlayground: 'باز کردن پلی‌گراند',
  },
  footer: {
    tagline: 'راهنمای تعاملی و پلی‌گراند تحت وب Blood',
    commands: 'دستورها (⌘K)',
    debugging: 'چالش دیباگ',
    documentation: 'مستندات',
  },
  home: {
    eyebrow: 'زبان سیستمی · دسترسی‌های شفاف · خروجی LLVM',
    heroTitle: 'امضای تابع رو بخونید؛ همه‌چیز رو همونجا متوجه می‌شید.',
    heroBody:
      'اینجا Blood رو قدم‌به‌قدم یاد می‌گیرید، همون لحظه توی مرورگر کد می‌زنید و اجرا می‌کنید، خطاها رو ساده متوجه می‌شید و توی مستندات ترمینالی می‌گردید.',
    copy: 'کپی',
    copied: 'کپی شد',
    ctaPlayground: 'باز کردن پلی‌گراند',
    ctaDocs: 'مستندات ترمینالی',
    heroMetaLeft: 'خروجی مستقیم LLVM · وب‌اسمبلی · بدون GC',
    heroMetaRight: 'blood check',
    pillars: [
      {
        num: '01',
        title: 'دسترسی‌های شفاف',
        body: 'اگه تابعی قراره سراغ فایل، اینترنت یا ساعت سیستم بره، باید همون خط اول با `needs` اعلامش کنه.',
      },
      {
        num: '02',
        title: 'تست، بدون دردسر Mock',
        body: 'برای تست نوشتن دیگه لازم نیست کتابخونه‌های Mock پیچیده بیارید؛ با `MemFs` یا `Loopback` جای دیسک و شبکه رو عوض می‌کنید.',
      },
      {
        num: '03',
        title: 'هیچ حالتی جا نمی‌مونه',
        body: 'اگه توی `match` یه حالت `enum` یادتون بره، کامپایلر همون لحظه پیداش می‌کنه و راه‌حلش رو هم نشون می‌ده.',
      },
      {
        num: '04',
        title: 'امنیت حافظه، بدون پیچیدگی',
        body: 'بدون درگیری با `lifetime` های شلوغ و بدون مکث‌های ناگهانی GC؛ کدتون هم امن می‌مونه هم سریع اجرا می‌شه.',
      },
    ],
    archEyebrow: 'معماری کامپایلر',
    archTitle: 'یه نقشه واضح؛ همه وابستگی‌ها مشخصه.',
    archBody:
      'توی Blood هر تابع مثل یه قرارداد واضحه: با `needs` می‌گه به چی نیاز داره، با `fails` می‌گه کجا ممکنه خطا بده، و با `provide` معلوم می‌شه این امکانات از کجا بیان. کامپایلر هم همه‌چیز رو قبل از اجرا چک می‌کنه.',
    archStats: [
      { label: 'خروجی‌ها', value: 'x86_64 · ARM64 · WASM' },
      { label: 'مدیریت حافظه', value: 'بدون GC و مکث‌های ناگهانی' },
      { label: 'ابزارهای تست آماده', value: 'MemFs · Loopback · Fake Clock' },
    ],
    archCta: 'مشاهده در پلی‌گراند',
    spotlightTitle: 'Blood رو زنده ببینید',
    spotlightBody:
      'بین نمونه‌ها جابه‌جا شید تا ببینید کامپایلر چطور دسترسی‌ها رو چک می‌کنه، حالت‌های جاافتاده رو پیدا می‌کنه و کد رو اجرا می‌کنه.',
    rerun: 'اجرای دوباره',
    editFixLive: 'ویرایش و تست زنده',
    paths: [
      {
        meta: '01 · شروع از صفر',
        title: 'ده درس کوتاه و ساده',
        body: 'حتی اگه تا حالا کد ننوشتید راحته: توضیح ساده، بررسی خط‌به‌خط، یه سؤال کوتاه و معنی واضح خطاها.',
        cta: 'شروع از درس اول',
      },
      {
        meta: '02 · مرجع سریع',
        title: 'مستندات ترمینالی',
        body: 'راهنماها، دستورها و کدهای خطا رو ببینید و اگه خواستید با دستورهایی مثل `ls` و `search` بینشون بگردید.',
        cta: 'دیدن کدهای خطا',
      },
      {
        meta: '03 · گالری مثال‌ها',
        title: 'کدهای آماده قابل اجرا',
        body: 'مثال‌هایی از فایل، شبکه، زمان و کدهای خطادار که می‌تونید با یه کلیک اصلاحشون کنید.',
        cta: 'دیدن نمونه‌کدها',
      },
    ],
  },
  learn: {
    eyebrowLessons: 'شروع از صفر · ۳ فصل کوتاه',
    eyebrowChallenges: 'تمرین عملی رفع خطا',
    titleLessons: 'Blood رو قدم‌به‌قدم یاد بگیرید',
    titleChallenges: 'چالش‌های دیباگ',
    stepsSuffix: 'درس',
    fixedSuffix: 'حل‌شده',
    clear: 'شروع مجدد',
    modeLessons: 'درس‌ها (۱۰)',
    modeChallenges: 'چالش‌های دیباگ',
    stepOf: 'درس',
    challengeLabel: 'چالش',
    newWords: 'کلمه‌های جدید این درس',
    walkthrough: 'بررسی خط‌به‌خط کد',
    hide: 'بستن',
    show: 'باز کردن',
    prevLine: 'خط قبل',
    nextLine: 'خط بعد',
    quickCheck: 'سؤال کوتاه (اختیاری)',
    correct: 'درسته.',
    notQuite: 'نه دقیقاً:',
    yourTurn: 'نوبت شماست',
    remember: 'یادتون باشه:',
    repairChecklist: 'چک‌لیست اصلاح',
    liveCompilerStatus: 'وضعیت فعلی کامپایلر:',
    errorWord: 'خطا',
    errorsWord: 'خطا',
    hideHint: 'بستن راهنما',
    needHint: 'راهنما',
    showAnswer: 'نمایش پاسخ',
    openInPlayground: 'باز کردن توی پلی‌گراند',
    prevStep: 'درس قبلی',
    nextStep: 'درس بعدی',
    prev: 'قبلی',
    nextChallenge: 'چالش بعدی',
    reset: 'کد اولیه',
    runAndCheck: 'اجرا و چک',
    verifyFix: 'بررسی راه‌حل',
    inPlainWords: 'به زبان ساده:',
    stepComplete: 'این درس تموم شد',
    almostThere: 'یه مقدار دیگه مونده',
    continueToStep: 'رفتن به درس بعدی',
    tryDebugging: 'رفتن به چالش‌های دیباگ',
    programOutput: 'خروجی برنامه',
    promptLessons: 'تغییری که توی «نوبت شماست» گفته انجام بدید و «اجرا و چک» رو بزنید.',
    promptChallenges: 'خطاهای کامپایلر و تست رو یکی‌یکی رفع کنید و در آخر «بررسی راه‌حل» رو بزنید.',
    difficulty: {
      Starter: 'مقدماتی',
      Intermediate: 'متوسط',
      Advanced: 'پیشرفته',
    },
  },
  playground: {
    eyebrow: 'محیط کدنویسی و تست زنده',
    title: 'پلی‌گراند',
    fileSingular: 'فایل',
    filePlural: 'فایل',
    errorSingular: 'خطا',
    errorPlural: 'خطا',
    warningSingular: 'هشدار',
    warningPlural: 'هشدار',
    saved: 'ذخیره‌ها',
    format: 'مرتب کردن',
    reset: 'کد اولیه',
    cheatSheet: 'مرجع سریع',
    share: 'لینک اشتراک',
    linkCopied: 'لینک کپی شد',
    save: 'ذخیره',
    savedNotice: 'ذخیره شد',
    check: 'چک کردن',
    test: 'اجرای تست',
    run: 'اجرا',
    snippetPlaceholder: 'یه اسم برای این کد بذارید...',
    saveCurrentFile: 'ذخیره همین فایل',
    noSnippets: 'هنوز چیزی ذخیره نکردید. دکمه ذخیره رو بزنید تا توی مرورگرتون بمونه.',
    runShortcut: '⌘Enter اجرا',
    tabOutput: 'خروجی',
    tabDiagnostics: 'خطاها',
    tabVisualizer: 'ردیابی سرویس',
    tabEffects: 'ساختار و مجوزها',
    emptyRunHint: 'برای دیدن نتیجه، یکی از دکمه‌های اجرا، چک کردن یا اجرای تست رو بزنید.',
    zeroDiagnostics: 'هیچ خطایی پیدا نشد',
    zeroDiagnosticsBody: 'کد، مجوزها، `match` ها و تست‌ها بدون مشکل چک شدن.',
    quickFix: 'اصلاح سریع:',
    viewDocs: 'رفتن به مستندات',
    inspectCalls: 'دیدن جزئیات توی ردیابی سرویس',
    noStdout: 'برنامه بدون خطا اجرا شد، ولی خروجی چاپی نداشت.',
    testResults: 'نتیجه تست‌ها',
    passedWord: 'پاس شد',
    functionsHeading: 'توابع و مجوزهاشون',
    noFunctions: 'هنوز تابعی تعریف نشده.',
    enumsHeading: 'انواع enum',
    structsHeading: 'ساختارها (struct)',
    testsHeading: 'تست‌ها',
    noProviders: 'بدون سرویس تستی',
    footerHint: 'خط وسط رو بکشید تا اندازه پنل‌ها عوض شه · روی تب دابل‌کلیک کنید تا اسمش عوض شه · ⌘K برای دستورهای سریع.',
    loadErrorDemo: 'بارگذاری مثال خطادار',
  },
  visualizer: {
    title: 'شبیه‌ساز فایل و شبکه',
    subtitle: 'فایل مجازی یا جواب HTTP دلخواه اضافه کنید و دوباره اجرا بگیرید',
    rerun: 'اجرای دوباره',
    traceHeading: 'ردیابی درخواست‌ها',
    traceEmpty: 'توی اجرای قبلی هیچ تماسی با فایل، HTTP یا ساعت ثبت نشد. مثال «Fs & MemFs Test» یا «Service Layer» رو امتحان کنید.',
    memfsHeading: 'فایل‌های مجازی (MemFs)',
    memfsEmpty: 'اینجا فعلاً خالیه. یه فایل بسازید تا خواندنش رو امتحان کنید.',
    seeded: 'از قبل آماده',
    written: 'نوشته‌شده توسط کد',
    httpHeading: 'پاسخ‌های آماده HTTP',
    httpEmpty: 'پیش‌فرض یه JSON با کد ۲۰۰ برمی‌گرده. اگه جواب خاصی می‌خواید پایین اضافه کنید.',
  },
  docs: {
    eyebrow: 'مستندات ترمینالی',
    title: 'مستندات',
    manualsSuffix: 'موضوع',
    keyboardSearchable: 'جست‌وجوی سریع با کیبورد',
    cheatSheet: 'مرجع سریع',
    filterPlaceholder: 'چی دنبالش می‌گردید؟',
    noMatches: 'نتیجه‌ای پیدا نشد برای',
    commandRef: 'دستورهای خط فرمان',
    copy: 'کپی',
    copied: 'کپی شد',
    terminalHintPrefix: 'خط فرمان تعاملی — مثلاً این دستورها رو امتحان کنید:',
    terminalHintOr: 'یا',
    terminalPlaceholder: 'یه دستور بنویسید و Enter بزنید...',
  },
  examples: {
    eyebrow: 'مجموعه کدهای آماده',
    title: 'نمونه‌کدها',
    all: 'همه',
    runPrefix: 'اجرا:',
    editInPlayground: 'باز کردن توی پلی‌گراند',
    errorsSuffix: 'خطا',
  },
  cheatSheet: {
    eyebrow: 'مرجع سریع',
    title: 'راهنمای سریع Blood',
    searchPlaceholder: 'جست‌وجو: needs، E0204، match...',
    noMatches: 'نتیجه‌ای پیدا نشد برای',
    resetFilters: 'پاک کردن فیلترها',
    insert: 'اضافه کردن به کد',
    added: 'اضافه شد',
    copy: 'کپی',
    copied: 'کپی شد',
    entriesOf: 'از',
    footerHint: 'Esc برای بستن · کلید ? برای باز و بسته کردن',
  },
  palette: {
    placeholder: 'اسم صفحه، مثال، کد خطا یا دستور رو بنویسید...',
    noMatches: 'نتیجه‌ای پیدا نشد برای',
    footerNav: '↑↓ جابه‌جایی · Enter انتخاب',
    groups: {
      Actions: 'کارها',
      Navigation: 'صفحات',
      Presets: 'مثال‌ها',
      Documentation: 'مستندات',
    },
    actions: {
      runPlayground: 'اجرای کد توی پلی‌گراند',
      runTests: 'اجرای تست‌های Blood',
      openCheatSheet: 'باز کردن مرجع سریع',
      muteAudio: 'بی‌صدا کردن افکت‌ها',
      enableAudio: 'روشن کردن افکت‌های صوتی',
      toggleLang: 'Switch to English',
      overview: 'صفحه اصلی',
      learnLessons: 'درس‌های قدم‌به‌قدم',
      debugging: 'چالش‌های دیباگ',
      playgroundWs: 'پلی‌گراند',
      terminalDocs: 'مستندات ترمینالی',
      examplesGallery: 'نمونه‌کدها',
      openPresetPrefix: 'باز کردن مثال:',
    },
  },
  codeView: {
    copy: 'کپی',
    copied: 'کپی شد',
    openInPlayground: 'باز کردن توی پلی‌گراند',
  },
};

interface I18nContextValue {
  lang: Lang;
  setLang: (next: Lang) => void;
  toggleLang: () => void;
  isRtl: boolean;
  t: Translations;
}

const I18nContext = createContext<I18nContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => {
    try {
      const saved = localStorage.getItem(LANG_KEY);
      return saved === 'fa' ? 'fa' : 'en';
    } catch {
      return 'en';
    }
  });

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'fa' ? 'rtl' : 'ltr';
    try {
      localStorage.setItem(LANG_KEY, lang);
    } catch {
      // ignore storage errors
    }
  }, [lang]);

  const setLang = (next: Lang) => setLangState(next);
  const toggleLang = () => setLangState((cur) => (cur === 'en' ? 'fa' : 'en'));

  return (
    <I18nContext.Provider
      value={{
        lang,
        setLang,
        toggleLang,
        isRtl: lang === 'fa',
        t: lang === 'fa' ? FA : EN,
      }}
    >
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n(): I18nContextValue {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error('useI18n must be used within LanguageProvider');
  return ctx;
}
