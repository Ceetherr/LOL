import { useEffect, useMemo, useState } from 'react';
import { Menu, X } from 'lucide-react';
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
import { InkFilterDefs } from './components/InkPrimitives';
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
      id: 'ws-users',
      name: 'users.blood',
      code: `// Domain model and HTTP capability contract
struct User {
    id: i64,
    name: str,
    role: str
}

fn fetch_profile(url: str) -> str needs { std.http } fails { HttpError } {
    let body = std.http.get(url) ?? "{}"
    return body
}`,
    };
    const f2: WorkspaceFile = {
      id: 'ws-main',
      name: 'main.blood',
      code: `// Entry point consuming users.blood inside a loopback provider
fn main() -> i64 {
    let ada = User { id: 42, name: "Ada", role: "maintainer" }
    println("Loaded user: \${ada.name} (#\${ada.id})")

    provide { http.Call.Loopback } {
        let resp = fetch_profile("http://local/users/42") ?? "{}"
        println(resp)
    }
    return 0
}`,
    };
    const f3: WorkspaceFile = {
      id: 'ws-test',
      name: 'users_test.blood',
      code: `// Isolated test suite running without real network calls
test "fetches profile via loopback without network" {
    provide { http.Call.Loopback } {
        let resp = fetch_profile("http://local/users/42") ?? "{}"
        assert resp.contains("200")
    }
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
  const initialPreset = BLOOD_PRESETS[2]; // Fs & MemFs Test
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
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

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
  const [audioPrefs, setAudioPrefs] = useState<AudioPrefs>(() => loadAudioPrefs());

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
    setMobileMenuOpen(false);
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
        keywords: 'beginner llvm gc llm wasm memory return println primer',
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
        keywords: 'zero hero beginner guided variables functions safety rails',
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
        keywords: 'tutorial curriculum learn lists while ownership enum errors clock http env capstone',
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
        keywords: 'fix errors practice E0101 E0204 E0408 debug memenv rand',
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

      {/* Header: subtle ← LOL hub link on start side, tiny grey links on end side */}
      <header className="w-full pt-5 pb-3">
        <div className="ink-container flex items-center justify-between gap-5">
          <a
            href={LOL_HUB_URL}
            rel="noreferrer"
            title={lang === 'fa' ? 'بازگشت به سایت مرجع LOL' : 'Back to LOL — Learn Out Loud hub'}
            className="text-[12px] text-[#686868] hover:text-[#ffffff] transition-colors whitespace-nowrap shrink-0 flex items-center gap-1.5"
          >
            <span aria-hidden="true" dir="ltr">
              {lang === 'fa' ? '→' : '←'}
            </span>
            <span dir="ltr" className="uppercase tracking-[0.06em]">
              lol
            </span>
          </a>

          <nav
            className="hidden md:flex items-center gap-6 text-[12px] tracking-[0.02em]"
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
            <button
              type="button"
              onClick={toggleLang}
              aria-label="Toggle language between Persian and English"
              dir="ltr"
              className="whitespace-nowrap shrink-0 cursor-pointer py-1 px-1.5 text-[12px] blood-ltr transition-colors border-b border-transparent hover:border-[#dc1f3a]"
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
          </nav>

          {/* Compact mobile header links */}
          <div className="flex md:hidden items-center gap-4 text-[12px]">
            <button
              type="button"
              onClick={toggleLang}
              aria-label="Toggle language between Persian and English"
              dir="ltr"
              className="whitespace-nowrap shrink-0 cursor-pointer py-1 px-1.5 text-[12px] blood-ltr transition-colors border-b border-transparent hover:border-[#dc1f3a]"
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
              aria-label="Toggle navigation menu"
              onClick={() => setMobileMenuOpen((o) => !o)}
              className="inline-flex items-center justify-center w-9 h-9 text-[#8a8a8a] hover:text-[#ffffff] cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile navigation drawer */}
        {mobileMenuOpen && (
          <nav
            className="md:hidden ink-container pt-3 pb-4 flex flex-wrap gap-x-6 gap-y-2 text-[13px] animate-panel-in"
            aria-label="Mobile navigation"
          >
            {navItems.map((item) => {
              const active = view === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigate(item.id)}
                  className={`py-1 cursor-pointer transition-colors ${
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
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                setPaletteOpen(true);
              }}
              className="py-1 text-[#686868] hover:text-[#ffffff] cursor-pointer"
            >
              {t.footer.commands}
            </button>
          </nav>
        )}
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
              <>Blood — {t.footer.tagline}</>
            ) : (
              <>Blood — interactive learning guide &amp; browser compiler playground</>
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
