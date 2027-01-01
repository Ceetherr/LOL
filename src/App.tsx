import { useEffect, useMemo, useState } from 'react';
import { Check, Download, WifiOff } from 'lucide-react';
import { BLOOD_PRESETS } from './data/presets';
import { BLOOD_DOCS } from './data/docs';
import { BLOOD_LESSONS } from './data/lessons';
import { DEBUGGING_CHALLENGES } from './data/challenges';
import { MINI_PROJECTS } from './data/miniProjects';
import { BLOOD_GLOSSARY } from './data/glossary';
import { HomeView } from './components/HomeView';
import { LearnView } from './components/LearnView';
import { PlaygroundView } from './components/PlaygroundView';
import { TerminalDocsView } from './components/TerminalDocsView';
import { ExamplesView } from './components/ExamplesView';
import { SyntaxCheatSheetDrawer } from './components/SyntaxCheatSheetDrawer';
import { CommandPalette, type PaletteCommand } from './components/CommandPalette';
import { BackupModal } from './components/BackupModal';
import { InstallAppModal } from './components/InstallAppModal';
import { InkFilterDefs } from './components/InkPrimitives';
import { BloodLogo } from './components/BloodLogo';
import { BLOOD_VERSION } from './lib/bloodMeta';
import { usePwaInstall } from './lib/usePwaInstall';
import { loadAudioPrefs, playQuickFix, saveAudioPrefs, type AudioPrefs } from './lib/audioFeedback';
import { decodeWorkspaceFromHash, type WorkspaceFile } from './lib/workspaceShare';
import { LanguageProvider, useI18n } from './lib/i18n';

type View = 'home' | 'learn' | 'playground' | 'docs' | 'examples';

const LOL_HUB_URL = import.meta.env.VITE_LOL_HUB_URL || 'https://lolelol.vercel.app';
const GITHUB_URL = import.meta.env.VITE_GITHUB_URL || 'https://github.com/Ceetherr';

function buildWorkspaceForPreset(presetId: string): { files: WorkspaceFile[]; activeFileId: string } {
  const preset = BLOOD_PRESETS.find((p) => p.id === presetId) || BLOOD_PRESETS[0];

  if (preset.id === 'service-layer') {
    const f1: WorkspaceFile = {
      id: 'ws-door',
      name: 'door.blood',
      code: `namespace t

// Domain state modeled without dots in enum declaration (Blood v0.0.30)
enum Door {
    Open
    Closed
}

fn label(d: Door) -> str {
    match d {
        .Open => "open",
        .Closed => "closed",
    }
}`,
    };
    const f2: WorkspaceFile = {
      id: 'ws-main',
      name: 'main.blood',
      code: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("\${label(.Open)}\\n")?
}`,
    };
    const f3: WorkspaceFile = {
      id: 'ws-test',
      name: 'door_test.blood',
      code: `namespace t

test "labels door states" {
    assert label(.Open) == "open"
    assert label(.Closed) == "closed"
}`,
    };
    return { files: [f1, f2, f3], activeFileId: f2.id };
  }

  const single: WorkspaceFile = {
    id: `ws-${preset.id}`,
    name: preset.filename,
    code: preset.code,
  };
  return { files: [single], activeFileId: single.id };
}

function AppShell() {
  const { lang, toggleLang, t } = useI18n();
  const restored = useMemo(() => decodeWorkspaceFromHash(window.location.hash), []);
  const initialPreset = BLOOD_PRESETS[0]; // Hello Blood (verified v0.0.30)
  const initialWs = useMemo(
    () =>
      restored
        ? { files: restored.files, activeFileId: restored.activeFileId, presetId: restored.presetId || initialPreset.id }
        : { ...buildWorkspaceForPreset(initialPreset.id), presetId: initialPreset.id },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );

  const [view, setView] = useState<View>(restored ? 'playground' : 'home');
  const [learnMode, setLearnMode] = useState<
    'primer' | 'guided' | 'lessons' | 'challenges' | 'projects' | 'review' | 'mastery'
  >('lessons');

  const [activePresetId, setActivePresetId] = useState(initialWs.presetId);
  const [workspaceFiles, setWorkspaceFiles] = useState<WorkspaceFile[]>(initialWs.files);
  const [activeFileId, setActiveFileId] = useState(initialWs.activeFileId);
  const [runSignal, setRunSignal] = useState<{ mode: 'run' | 'check' | 'test'; nonce: number } | null>(null);

  const [activeDocId, setActiveDocId] = useState('overview');
  const [cheatSheetOpen, setCheatSheetOpen] = useState(false);
  const [drawerTab, setDrawerTab] = useState<'snippets' | 'glossary'>('snippets');
  const [drawerQuery, setDrawerQuery] = useState('');
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [backupOpen, setBackupOpen] = useState(false);
  const [installModalOpen, setInstallModalOpen] = useState(false);
  const [audioPrefs, setAudioPrefs] = useState<AudioPrefs>(() => loadAudioPrefs());
  const { canPromptNative, isInstalled, offlineReady, isOnline, promptNativeInstall } =
    usePwaInstall();

  const handleInstallClick = () => {
    if (canPromptNative) {
      promptNativeInstall().catch(() => setInstallModalOpen(true));
    } else {
      setInstallModalOpen(true);
    }
  };

  useEffect(() => {
    const syncAudio = () => setAudioPrefs(loadAudioPrefs());
    window.addEventListener('blood-backup-imported', syncAudio);
    return () => window.removeEventListener('blood-backup-imported', syncAudio);
  }, []);

  const navItems: Array<{ id: View; label: string }> = [
    { id: 'home', label: t.nav.home },
    { id: 'learn', label: t.nav.learn },
    { id: 'playground', label: t.nav.playground },
    { id: 'docs', label: t.nav.docs },
    { id: 'examples', label: t.nav.examples },
  ];

  const handleAudioPrefsChange = (next: AudioPrefs) => {
    setAudioPrefs(next);
    saveAudioPrefs(next);
  };

  // Global keyboard shortcuts: Cmd/Ctrl+K (command palette) & '?' (cheat sheet)
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCheatSheetOpen(false);
        setPaletteOpen((open) => !open);
        return;
      }
      if (e.key !== '?' || e.metaKey || e.ctrlKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      const tag = target?.tagName?.toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select' || target?.isContentEditable) {
        return;
      }
      e.preventDefault();
      setPaletteOpen(false);
      setDrawerTab('snippets');
      setDrawerQuery('');
      setCheatSheetOpen((open) => !open);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  const navigate = (next: View) => {
    setView(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openPresetInPlayground = (presetId: string) => {
    const nextWs = buildWorkspaceForPreset(presetId);
    setActivePresetId(presetId);
    setWorkspaceFiles(nextWs.files);
    setActiveFileId(nextWs.activeFileId);
    navigate('playground');
  };

  const openCustomInPlayground = (code: string, label: string) => {
    const id = `custom-${Date.now()}`;
    setWorkspaceFiles([{ id, name: label, code }]);
    setActiveFileId(id);
    navigate('playground');
  };

  const insertIntoPlayground = (snippet: string) => {
    if (audioPrefs.enabled) playQuickFix(audioPrefs.volume);
    setWorkspaceFiles((prev) =>
      prev.map((f) =>
        f.id === activeFileId ? { ...f, code: `${f.code.trimEnd()}\n\n${snippet}\n` } : f
      )
    );
  };

  const openDocSection = (docId: string) => {
    setActiveDocId(docId);
    navigate('docs');
  };

  const openGlossary = (term = '') => {
    setDrawerTab('glossary');
    setDrawerQuery(term);
    setCheatSheetOpen(true);
  };

  const triggerPlaygroundRun = (mode: 'run' | 'check' | 'test') => {
    navigate('playground');
    setRunSignal({ mode, nonce: Date.now() });
  };

  const paletteCommands = useMemo<PaletteCommand[]>(() => {
    const list: PaletteCommand[] = [
      {
        id: 'act-run',
        group: 'Actions',
        label: t.palette.actions.runPlayground,
        hint: '⌘Enter',
        keywords: 'execute build main run',
        icon: 'action',
        run: () => triggerPlaygroundRun('run'),
      },
      {
        id: 'act-test',
        group: 'Actions',
        label: t.palette.actions.runTests,
        hint: 'blood test',
        keywords: 'memfs fake clock assertions test',
        icon: 'action',
        run: () => triggerPlaygroundRun('test'),
      },
      {
        id: 'act-cheat',
        group: 'Actions',
        label: t.palette.actions.openCheatSheet,
        hint: '?',
        keywords: 'reference keywords quick cheat',
        icon: 'nav',
        run: () => {
          setDrawerTab('snippets');
          setDrawerQuery('');
          setCheatSheetOpen(true);
        },
      },
      {
        id: 'act-glossary',
        group: 'Actions',
        label: lang === 'fa' ? 'واژه‌نامه ساده (LLVM، GC، MemFs...)' : 'Plain-Language Glossary (LLVM, GC, MemFs...)',
        hint: String(BLOOD_GLOSSARY.length),
        keywords: 'llvm llm gc wasm lifetime mock memfs loopback glossary terms فارسی',
        icon: 'doc',
        run: () => openGlossary(''),
      },
      {
        id: 'act-lang',
        group: 'Actions',
        label: t.palette.actions.toggleLang,
        hint: lang === 'en' ? 'فا' : 'EN',
        keywords: 'persian farsi english language rtl ltr فارسی',
        icon: 'nav',
        run: () => toggleLang(),
      },
      {
        id: 'act-backup',
        group: 'Actions',
        label: lang === 'fa' ? 'نسخه پشتیبان و بازیابی (JSON)' : 'Backup Progress (Export / Import)',
        hint: 'JSON',
        keywords: 'export import save restore json backup snippets progress',
        icon: 'action',
        run: () => setBackupOpen(true),
      },
      ...(!isInstalled
        ? [
            {
              id: 'act-install-app',
              group: 'Actions' as const,
              label: lang === 'fa' ? 'نصب اپ و حالت آفلاین' : 'Install app & offline mode',
              hint: 'PWA',
              keywords: 'install app offline pwa home screen نصب اپ آفلاین',
              icon: 'action' as const,
              run: () => handleInstallClick(),
            },
          ]
        : []),
      {
        id: 'act-audio',
        group: 'Actions',
        label: audioPrefs.enabled ? t.palette.actions.muteAudio : t.palette.actions.enableAudio,
        hint: audioPrefs.enabled ? 'On' : 'Off',
        keywords: 'sound chime mechanical click',
        icon: 'audio',
        run: () => handleAudioPrefsChange({ ...audioPrefs, enabled: !audioPrefs.enabled }),
      },
      {
        id: 'nav-home',
        group: 'Navigation',
        label: t.palette.actions.overview,
        keywords: 'home landing',
        icon: 'nav',
        run: () => navigate('home'),
      },
      {
        id: 'nav-primer',
        group: 'Navigation',
        label: lang === 'fa' ? 'درس صفر: مفاهیم پایه (قبل از شروع)' : 'Before You Start (Lesson 00)',
        hint: '00',
        keywords: 'beginner gc wasm memory return write_out primer',
        icon: 'nav',
        run: () => {
          setLearnMode('primer');
          navigate('learn');
        },
      },
      {
        id: 'nav-guided',
        group: 'Navigation',
        label: lang === 'fa' ? 'شروع سریع (۹ تمرین)' : 'Guided Beginner Track',
        hint: '9',
        keywords: 'zero hero beginner guided variables functions match tests',
        icon: 'nav',
        run: () => {
          setLearnMode('guided');
          navigate('learn');
        },
      },
      {
        id: 'nav-learn',
        group: 'Navigation',
        label: t.palette.actions.learnLessons,
        hint: String(BLOOD_LESSONS.length),
        keywords: 'tutorial curriculum learn struct enum option vec map needs provide fails',
        icon: 'nav',
        run: () => {
          setLearnMode('lessons');
          navigate('learn');
        },
      },
      {
        id: 'nav-debug',
        group: 'Navigation',
        label: t.palette.actions.debugging,
        hint: String(DEBUGGING_CHALLENGES.length),
        keywords: 'fix errors practice unbound_name service_wiring old_syntax match debug',
        icon: 'debug',
        run: () => {
          setLearnMode('challenges');
          navigate('learn');
        },
      },
      {
        id: 'nav-projects',
        group: 'Navigation',
        label: lang === 'fa' ? 'مینی‌پروژه‌های آزاد (از صفحه خالی)' : 'Free-form Mini Projects',
        hint: String(MINI_PROJECTS.length),
        keywords: 'projects scratch practice scoreboard config memfs rate limiter health monitor',
        icon: 'preset',
        run: () => {
          setLearnMode('projects');
          navigate('learn');
        },
      },
      {
        id: 'nav-review',
        group: 'Navigation',
        label: lang === 'fa' ? 'مرور فاصله‌دار (کوییز هوشمند)' : 'Spaced-Repetition Review Quiz',
        hint: String(BLOOD_LESSONS.length),
        keywords: 'review quiz spaced repetition recall practice flashcards مرور کوییز',
        icon: 'action',
        run: () => {
          setLearnMode('review');
          navigate('learn');
        },
      },
      {
        id: 'nav-playground',
        group: 'Navigation',
        label: t.palette.actions.playgroundWs,
        keywords: 'compiler editor multi-file visualizer playground',
        icon: 'preset',
        run: () => navigate('playground'),
      },
      {
        id: 'nav-docs',
        group: 'Navigation',
        label: t.palette.actions.terminalDocs,
        keywords: 'manuals cli reference docs',
        icon: 'doc',
        run: () => navigate('docs'),
      },
      {
        id: 'nav-examples',
        group: 'Navigation',
        label: t.palette.actions.examplesGallery,
        keywords: 'snippets library examples',
        icon: 'preset',
        run: () => navigate('examples'),
      },
    ];

    for (const p of BLOOD_PRESETS) {
      list.push({
        id: `preset-${p.id}`,
        group: 'Presets',
        label: `${t.palette.actions.openPresetPrefix} ${p.title}`,
        hint: p.category,
        keywords: `${p.summary} ${p.filename}`,
        icon: 'preset',
        run: () => openPresetInPlayground(p.id),
      });
    }

    for (const d of BLOOD_DOCS) {
      list.push({
        id: `doc-${d.id}`,
        group: 'Documentation',
        label: d.title,
        hint: d.path,
        keywords: d.summary,
        icon: 'doc',
        run: () => openDocSection(d.id),
      });
    }

    return list;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [audioPrefs, lang, t]);

  return (
    <div className="min-h-screen flex flex-col bg-[#0a0a0a] text-[#ffffff]">
      <InkFilterDefs />
      <div aria-hidden="true" className="ink-grain-overlay" />

      {/* Sticky two-tier minimal editorial header */}
      <header className="sticky top-0 z-40 w-full bg-[#0a0a0a]/95 backdrop-blur-sm border-b border-[#191919]">
        {/* Tier 1: Primary utility row matching LOL / TypeScript header style */}
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 h-12 flex items-center justify-between gap-4">
          <div dir="ltr" className="flex items-center gap-2 whitespace-nowrap shrink-0 blood-ltr">
            <a
              href={LOL_HUB_URL}
              rel="noreferrer"
              title={lang === 'fa' ? 'بازگشت به سایت مرجع LOL' : 'Back to LOL — Learn Out Loud hub'}
              className="font-mono text-[12.5px] uppercase tracking-[0.06em] text-[#686868] hover:text-[#ffffff] transition-colors"
            >
              lol
            </a>
            <span aria-hidden="true" className="font-mono text-[12px] text-[#383838]">
              /
            </span>
            <button
              type="button"
              onClick={() => navigate('home')}
              className="inline-flex items-center gap-2 font-mono text-[13.5px] font-semibold tracking-tight text-[#ffffff] hover:text-[#dc1f3a] transition-colors cursor-pointer bg-transparent border-0 p-0"
            >
              <BloodLogo size={18} className="shrink-0" />
              <span>Blood</span>
            </button>
          </div>

          <div className="flex items-center gap-5 text-[12px] tracking-[0.02em]">
            <nav
              className="hidden md:flex items-center gap-6"
              aria-label="Primary navigation"
            >
              {navItems.map((item) => {
                const active = view === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => navigate(item.id)}
                    className={`whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                      lang === 'en' ? 'lowercase' : ''
                    } ${
                      active
                        ? 'text-[#ffffff]'
                        : 'text-[#8a8a8a] hover:text-[#ffffff]'
                    }`}
                  >
                    {active ? (
                      <span className="border-b border-[#dc1f3a] pb-0.5">{item.label}</span>
                    ) : (
                      item.label
                    )}
                  </button>
                );
              })}
            </nav>

            <button
              type="button"
              onClick={toggleLang}
              aria-label="Toggle language between Persian and English"
              dir="ltr"
              className="whitespace-nowrap shrink-0 cursor-pointer py-0.5 px-1 text-[12px] blood-ltr transition-colors border-b border-transparent hover:border-[#dc1f3a]"
            >
              <span className={lang === 'fa' ? 'text-[#ffffff] font-bold' : 'text-[#686868]'}>
                FA
              </span>
              <span className="mx-1 text-[#686868]">/</span>
              <span className={lang === 'en' ? 'text-[#ffffff] font-bold' : 'text-[#686868]'}>
                EN
              </span>
            </button>

            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              aria-label="Open command palette"
              dir="ltr"
              className="text-[#686868] hover:text-[#ffffff] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              ⌘k
            </button>

            {!isInstalled && (
              <button
                type="button"
                onClick={handleInstallClick}
                aria-label={lang === 'fa' ? 'نصب اپ' : 'Install app'}
                title={
                  lang === 'fa'
                    ? 'نصب اپ Blood برای استفادهٔ آفلاین'
                    : 'Install Blood app for offline reading'
                }
                className="inline-flex items-center gap-1.5 text-[12px] text-[#8a8a8a] hover:text-[#ffffff] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5 shrink-0" />
                <span className="hidden sm:inline">
                  {lang === 'fa' ? 'نصب اپ' : 'Install app'}
                </span>
              </button>
            )}
          </div>
        </div>

        {/* Tier 2: Secondary mobile navigation row */}
        <nav
          className="flex md:hidden flex-wrap justify-center gap-x-4 gap-y-1.5 border-t border-[#141414] px-4 py-2 text-[12px]"
          aria-label="Mobile navigation"
        >
          {navItems.map((item) => {
            const active = view === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => navigate(item.id)}
                className={`whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                  lang === 'en' ? 'lowercase' : ''
                } ${
                  active
                    ? 'text-[#dc1f3a] font-medium'
                    : 'text-[#8a8a8a] hover:text-[#ffffff]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
      </header>

      {/* Main viewport */}
      <main className="flex-1">
        {view === 'home' && (
          <HomeView
            onNavigate={navigate}
            onOpenPreset={openPresetInPlayground}
            onOpenDocs={openDocSection}
            onOpenGlossary={openGlossary}
            onStartPrimer={() => {
              setLearnMode('primer');
              navigate('learn');
            }}
            onStartGuided={() => {
              setLearnMode('guided');
              navigate('learn');
            }}
          />
        )}
        {view === 'learn' && (
          <LearnView
            initialMode={learnMode}
            onOpenInPlayground={openCustomInPlayground}
            onOpenGlossary={openGlossary}
            audioPrefs={audioPrefs}
            onAudioPrefsChange={handleAudioPrefsChange}
          />
        )}
        {view === 'playground' && (
          <PlaygroundView
            files={workspaceFiles}
            activeFileId={activeFileId}
            activePresetId={activePresetId}
            onFilesChange={setWorkspaceFiles}
            onActiveFileChange={setActiveFileId}
            onSelectPreset={openPresetInPlayground}
            onOpenDocs={openDocSection}
            onOpenCheatSheet={() => setCheatSheetOpen(true)}
            onOpenCommandPalette={() => setPaletteOpen(true)}
            onOpenBackup={() => setBackupOpen(true)}
            audioPrefs={audioPrefs}
            onAudioPrefsChange={handleAudioPrefsChange}
            runSignal={runSignal}
          />
        )}
        {view === 'docs' && (
          <TerminalDocsView
            activeDocId={activeDocId}
            onSelectDoc={setActiveDocId}
            onOpenPreset={openPresetInPlayground}
            onOpenCustomCode={openCustomInPlayground}
            onOpenCheatSheet={() => setCheatSheetOpen(true)}
          />
        )}
        {view === 'examples' && <ExamplesView onOpenPreset={openPresetInPlayground} />}
      </main>

      <SyntaxCheatSheetDrawer
        open={cheatSheetOpen}
        onClose={() => setCheatSheetOpen(false)}
        onInsert={view === 'playground' ? insertIntoPlayground : undefined}
        initialTab={drawerTab}
        initialQuery={drawerQuery}
      />

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        commands={paletteCommands}
      />

      <BackupModal open={backupOpen} onClose={() => setBackupOpen(false)} />

      <InstallAppModal
        open={installModalOpen}
        onClose={() => setInstallModalOpen(false)}
        canPromptNative={canPromptNative}
        onNativeInstall={() => {
          promptNativeInstall()
            .then((accepted) => {
              if (accepted) setInstallModalOpen(false);
            })
            .catch(() => undefined);
        }}
        offlineReady={offlineReady}
        isOnline={isOnline}
      />

      {!isOnline && (
        <div
          role="status"
          className="fixed bottom-4 start-4 z-50 inline-flex items-center gap-2 rounded-[2px] border border-[#3a1f24] bg-[#140d0e] px-3 py-1.5 text-[12px] text-[#d1bc8c] shadow-lg"
        >
          <WifiOff className="w-3.5 h-3.5 text-[#dc1f3a]" />
          <span>
            {lang === 'fa'
              ? 'حالت آفلاین — محتوای ذخیره‌شده در حال استفاده‌ست'
              : 'Offline mode — using cached copy'}
          </span>
        </div>
      )}

      {/* Footer: tiny centered grey text */}
      <footer className="mt-20 py-10">
        <div className="ink-container flex flex-col items-center text-center gap-3 text-[12px] text-[#686868]">
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              className="hover:text-[#ffffff] transition-colors cursor-pointer"
            >
              {t.footer.commands}
            </button>
            <button
              type="button"
              onClick={() => setBackupOpen(true)}
              className="hover:text-[#ffffff] transition-colors cursor-pointer"
            >
              {lang === 'fa' ? 'نسخه پشتیبان' : 'backup'}
            </button>
            <button
              type="button"
              onClick={() => {
                setLearnMode('challenges');
                navigate('learn');
              }}
              className="hover:text-[#ffffff] transition-colors cursor-pointer"
            >
              {lang === 'fa' ? t.footer.debugging : t.footer.debugging.toLowerCase()}
            </button>
            <button
              type="button"
              onClick={() => openGlossary('')}
              className="hover:text-[#ffffff] transition-colors cursor-pointer"
            >
              {lang === 'fa' ? 'واژه‌نامه' : 'glossary'}
            </button>
            <button
              type="button"
              onClick={() => navigate('docs')}
              className="hover:text-[#ffffff] transition-colors cursor-pointer"
            >
              {lang === 'fa' ? t.footer.documentation : t.footer.documentation.toLowerCase()}
            </button>
            <a
              href={LOL_HUB_URL}
              target="_blank"
              rel="noreferrer"
              dir="ltr"
              className="hover:text-[#ffffff] transition-colors"
            >
              {lang === 'fa' ? 'مرجع lol ↗' : 'lol hub ↗'}
            </a>
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noreferrer"
              dir="ltr"
              className="hover:text-[#ffffff] transition-colors"
            >
              github ↗
            </a>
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
          <p className="text-[#686868]">
            {lang === 'fa' ? (
              <>
                <bdi dir="ltr">Blood</bdi> — {t.footer.tagline}
              </>
            ) : (
              <>Blood — interactive learning guide &amp; browser simulator</>
            )}
          </p>
          <p className="text-[11.5px] text-[#686868] flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
            <span>
              {lang === 'fa' ? (
                <>
                  <bdi dir="ltr">Blood</bdi> توی مرحله <bdi dir="ltr">pre-alpha</bdi> هست؛ درس‌ها برای نسخه{' '}
                  <bdi dir="ltr">{BLOOD_VERSION}</bdi> نوشته شدن.
                </>
              ) : (
                `Blood is pre-alpha; lessons written for ${BLOOD_VERSION}.`
              )}
            </span>
            {offlineReady && (
              <span className="inline-flex items-center gap-1 text-[#d1bc8c]/90">
                <Check className="w-3 h-3" strokeWidth={2.5} />
                <span>
                  {lang === 'fa' ? 'آماده برای استفادهٔ آفلاین' : 'Ready offline'}
                </span>
              </span>
            )}
          </p>
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <AppShell />
    </LanguageProvider>
  );
}
