import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { InkFilterDefs } from './components/InkFilterDefs';
import { ALL_LESSON_META, getLessonMetaById } from './data/curriculumMeta';
import { SPOTLIGHT_PRESETS } from './data/examples';
import { buildHashRoute, parseHashRoute } from './lib/router';
import {
  BOX_INTERVALS_MS,
  loadLang,
  readStorage,
  saveLang,
  STORAGE_KEYS,
  writeStorage,
} from './lib/storage';
import type { Lang, LearnTab, MainView, PlaygroundFile, ReviewItemState } from './types';
import { HomeView } from './views/HomeView';

const LearnView = lazy(() => import('./views/LearnView').then((m) => ({ default: m.LearnView })));
const PlaygroundView = lazy(() => import('./views/PlaygroundView').then((m) => ({ default: m.PlaygroundView })));
const DocsView = lazy(() => import('./views/DocsView').then((m) => ({ default: m.DocsView })));
const ExamplesView = lazy(() => import('./views/ExamplesView').then((m) => ({ default: m.ExamplesView })));
const BackupModal = lazy(() => import('./components/modals/BackupModal').then((m) => ({ default: m.BackupModal })));
const CommandPaletteModal = lazy(() =>
  import('./components/modals/CommandPaletteModal').then((m) => ({ default: m.CommandPaletteModal })),
);
const GlossaryCheatSheetModal = lazy(() =>
  import('./components/modals/GlossaryCheatSheetModal').then((m) => ({ default: m.GlossaryCheatSheetModal })),
);

const DEFAULT_LESSON_ID = ALL_LESSON_META[0]?.id ?? 'ch01-01';
const DEFAULT_DEBUG_ID = 'dbg-01';
const DEFAULT_PROJECT_ID = 'proj-01';
const VALID_DEBUG_IDS = new Set(Array.from({ length: 10 }, (_, i) => `dbg-${String(i + 1).padStart(2, '0')}`));
const VALID_PROJECT_IDS = new Set(Array.from({ length: 6 }, (_, i) => `proj-${String(i + 1).padStart(2, '0')}`));

function resolveValidLessonId(id?: string): string {
  return id && getLessonMetaById(id) ? id : DEFAULT_LESSON_ID;
}

function resolveValidDebugId(id?: string): string {
  return id && VALID_DEBUG_IDS.has(id) ? id : DEFAULT_DEBUG_ID;
}

function resolveValidProjectId(id?: string): string {
  return id && VALID_PROJECT_IDS.has(id) ? id : DEFAULT_PROJECT_ID;
}

export default function App() {
  const initialRoute = parseHashRoute(typeof window !== 'undefined' ? window.location.hash : '');

  const [lang, setLang] = useState<Lang>(() => loadLang());
  const [activeView, setActiveView] = useState<MainView>(initialRoute.view);
  const [learnTab, setLearnTab] = useState<LearnTab>(initialRoute.learnTab ?? 'curriculum');
  const [selectedLessonId, setSelectedLessonId] = useState<string>(() =>
    resolveValidLessonId(initialRoute.lessonId),
  );
  const [selectedDebugId, setSelectedDebugId] = useState<string>(() =>
    resolveValidDebugId(initialRoute.debugId),
  );
  const [selectedProjectId, setSelectedProjectId] = useState<string>(() =>
    resolveValidProjectId(initialRoute.projectId),
  );

  const [playgroundFiles, setPlaygroundFiles] = useState<PlaygroundFile[]>(
    () =>
      initialRoute.sharedFiles ?? [
        {
          name: 'main.go',
          content: SPOTLIGHT_PRESETS[2].code,
        },
      ],
  );

  const [guidedSteps, setGuidedSteps] = useState<string[]>(() =>
    readStorage<string[]>(STORAGE_KEYS.guidedSteps, []),
  );
  const [completedLessons, setCompletedLessons] = useState<string[]>(() =>
    readStorage<string[]>(STORAGE_KEYS.completedLessons, []),
  );
  const [completedChallenges, setCompletedChallenges] = useState<string[]>(() =>
    readStorage<string[]>(STORAGE_KEYS.completedChallenges, []),
  );
  const [completedProjects, setCompletedProjects] = useState<string[]>(() =>
    readStorage<string[]>(STORAGE_KEYS.completedProjects, []),
  );
  const [reviewState, setReviewState] = useState<Record<string, ReviewItemState>>(() =>
    readStorage<Record<string, ReviewItemState>>(STORAGE_KEYS.reviewState, {}),
  );

  const [cmdOpen, setCmdOpen] = useState(false);
  const [glossaryOpen, setGlossaryOpen] = useState(false);
  const [backupOpen, setBackupOpen] = useState(false);
  const [playgroundSessionKey, setPlaygroundSessionKey] = useState(0);

  const pushHash = useCallback((nextHash: string) => {
    if (typeof window === 'undefined') return;
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    }
  }, []);

  // Listen to browser Back / Forward and pasted #play= links
  useEffect(() => {
    const onHashChange = () => {
      const route = parseHashRoute(window.location.hash);
      setActiveView(route.view);
      if (route.learnTab) {
        setLearnTab(route.learnTab);
      }
      if (route.lessonId) {
        setSelectedLessonId(resolveValidLessonId(route.lessonId));
      }
      if (route.debugId) {
        setSelectedDebugId(resolveValidDebugId(route.debugId));
      }
      if (route.projectId) {
        setSelectedProjectId(resolveValidProjectId(route.projectId));
      }
      if (route.sharedFiles) {
        setPlaygroundFiles(route.sharedFiles);
        setPlaygroundSessionKey((k) => k + 1);
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Sync <html lang="..." dir="...">
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'fa' ? 'rtl' : 'ltr';
    saveLang(lang);
  }, [lang]);

  // Global keyboard shortcuts (Cmd/Ctrl+K and ?)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCmdOpen((v) => !v);
        return;
      }
      const tag = (e.target as HTMLElement | null)?.tagName;
      const editing = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT';
      if (!editing && e.key === '?') {
        e.preventDefault();
        setGlossaryOpen((v) => !v);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const navigate = (view: MainView, subTab?: LearnTab) => {
    const nextTab = view === 'learn' ? subTab ?? learnTab : learnTab;
    setActiveView(view);
    if (view === 'learn' && subTab) {
      setLearnTab(subTab);
    }
    pushHash(
      buildHashRoute({
        view,
        learnTab: nextTab,
        lessonId: selectedLessonId,
        debugId: selectedDebugId,
        projectId: selectedProjectId,
      }),
    );
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLearnTabChange = (tab: LearnTab) => {
    setLearnTab(tab);
    pushHash(
      buildHashRoute({
        view: 'learn',
        learnTab: tab,
        lessonId: selectedLessonId,
        debugId: selectedDebugId,
        projectId: selectedProjectId,
      }),
    );
  };

  const handleSelectLesson = (lessonId: string) => {
    const valid = resolveValidLessonId(lessonId);
    setSelectedLessonId(valid);
    setActiveView('learn');
    setLearnTab('curriculum');
    pushHash(buildHashRoute({ view: 'learn', learnTab: 'curriculum', lessonId: valid }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectDebug = (debugId: string) => {
    const valid = resolveValidDebugId(debugId);
    setSelectedDebugId(valid);
    setActiveView('learn');
    setLearnTab('debug');
    pushHash(buildHashRoute({ view: 'learn', learnTab: 'debug', debugId: valid }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectProject = (projectId: string) => {
    const valid = resolveValidProjectId(projectId);
    setSelectedProjectId(valid);
    setActiveView('learn');
    setLearnTab('projects');
    pushHash(buildHashRoute({ view: 'learn', learnTab: 'projects', projectId: valid }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openInPlayground = (code: string, testCode?: string) => {
    const files: PlaygroundFile[] = [{ name: 'main.go', content: code }];
    if (testCode) {
      files.push({ name: 'main_test.go', content: testCode });
    }
    setPlaygroundFiles(files);
    setPlaygroundSessionKey((k) => k + 1);
    setActiveView('playground');
    pushHash(buildHashRoute({ view: 'playground' }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const completeGuidedStep = (id: string) => {
    setGuidedSteps((prev) => {
      if (prev.includes(id)) return prev;
      const next = [...prev, id];
      writeStorage(STORAGE_KEYS.guidedSteps, next);
      return next;
    });
  };

  const toggleLessonComplete = (id: string, forceComplete?: boolean) => {
    setCompletedLessons((prev) => {
      const exists = prev.includes(id);
      let next: string[];
      if (forceComplete === true) {
        if (exists) return prev;
        next = [...prev, id];
      } else {
        next = exists ? prev.filter((x) => x !== id) : [...prev, id];
      }
      writeStorage(STORAGE_KEYS.completedLessons, next);
      return next;
    });
  };

  const completeChallenge = (id: string) => {
    setCompletedChallenges((prev) => {
      if (prev.includes(id)) return prev;
      const next = [...prev, id];
      writeStorage(STORAGE_KEYS.completedChallenges, next);
      return next;
    });
  };

  const completeProject = (id: string) => {
    setCompletedProjects((prev) => {
      if (prev.includes(id)) return prev;
      const next = [...prev, id];
      writeStorage(STORAGE_KEYS.completedProjects, next);
      return next;
    });
  };

  const recordReviewAnswer = (lessonId: string, questionId: string, correct: boolean) => {
    const key = `${lessonId}::${questionId}`;
    const now = Date.now();
    setReviewState((prev) => {
      const curr = prev[key];
      const nextBox: 1 | 2 | 3 | 4 = correct
        ? ((Math.min(4, (curr?.box ?? 0) + 1) as 1 | 2 | 3 | 4))
        : 1;
      const nextItem: ReviewItemState = {
        lessonId,
        questionId,
        box: nextBox,
        nextDue: now + BOX_INTERVALS_MS[nextBox],
        lastAnswered: now,
        correctCount: (curr?.correctCount ?? 0) + (correct ? 1 : 0),
        wrongCount: (curr?.wrongCount ?? 0) + (correct ? 0 : 1),
      };
      const next = { ...prev, [key]: nextItem };
      writeStorage(STORAGE_KEYS.reviewState, next);
      return next;
    });
  };

  const refreshFromStorage = () => {
    setLang(loadLang());
    setGuidedSteps(readStorage<string[]>(STORAGE_KEYS.guidedSteps, []));
    setCompletedLessons(readStorage<string[]>(STORAGE_KEYS.completedLessons, []));
    setCompletedChallenges(readStorage<string[]>(STORAGE_KEYS.completedChallenges, []));
    setCompletedProjects(readStorage<string[]>(STORAGE_KEYS.completedProjects, []));
    setReviewState(readStorage<Record<string, ReviewItemState>>(STORAGE_KEYS.reviewState, {}));
  };

  const viewFallback = (
    <div className="mx-auto max-w-[1200px] px-[clamp(16px,4vw,48px)] py-16 text-xs text-[#686868]">
      {lang === 'fa' ? 'در حال بارگذاری...' : 'Loading...'}
    </div>
  );

  return (
    <div className="min-h-screen w-full max-w-full overflow-x-clip flex flex-col bg-[#0a0a0a] text-white">
      <InkFilterDefs />
      <div className="ink-grain-overlay" aria-hidden="true" />

      <Header
        lang={lang}
        onToggleLang={setLang}
        activeView={activeView}
        onNavigate={(v) => navigate(v)}
        onOpenCmd={() => setCmdOpen(true)}
      />

      <div className="flex-1 min-w-0 w-full">
        {activeView === 'home' && (
          <HomeView
            lang={lang}
            completedLessons={completedLessons}
            onNavigate={navigate}
            onOpenLesson={handleSelectLesson}
            onOpenInPlayground={(code) => openInPlayground(code)}
          />
        )}

        <Suspense fallback={viewFallback}>
          {activeView === 'learn' && (
            <LearnView
              lang={lang}
              activeTab={learnTab}
              onTabChange={handleLearnTabChange}
              selectedLessonId={selectedLessonId}
              onSelectLesson={handleSelectLesson}
              selectedDebugId={selectedDebugId}
              onSelectDebug={handleSelectDebug}
              selectedProjectId={selectedProjectId}
              onSelectProject={handleSelectProject}
              guidedSteps={guidedSteps}
              onCompleteGuidedStep={completeGuidedStep}
              completedLessons={completedLessons}
              onToggleLessonComplete={toggleLessonComplete}
              completedChallenges={completedChallenges}
              onCompleteChallenge={completeChallenge}
              completedProjects={completedProjects}
              onCompleteProject={completeProject}
              reviewState={reviewState}
              onRecordReviewAnswer={recordReviewAnswer}
              onOpenInPlayground={openInPlayground}
            />
          )}

          {activeView === 'playground' && (
            <PlaygroundView
              key={playgroundSessionKey}
              lang={lang}
              files={playgroundFiles}
              onFilesChange={setPlaygroundFiles}
            />
          )}

          {activeView === 'docs' && (
            <DocsView lang={lang} onOpenInPlayground={(code) => openInPlayground(code)} />
          )}

          {activeView === 'examples' && (
            <ExamplesView lang={lang} onOpenInPlayground={(code) => openInPlayground(code)} />
          )}
        </Suspense>
      </div>

      <Footer
        lang={lang}
        onNavigate={navigate}
        onOpenCmd={() => setCmdOpen(true)}
        onOpenBackup={() => setBackupOpen(true)}
        onOpenGlossary={() => setGlossaryOpen(true)}
      />

      <Suspense fallback={null}>
        {cmdOpen && (
          <CommandPaletteModal
            open={cmdOpen}
            onClose={() => setCmdOpen(false)}
            lang={lang}
            onSelectLesson={handleSelectLesson}
            onSelectDebug={handleSelectDebug}
            onSelectProject={handleSelectProject}
            onSelectPlaygroundCode={(code) => openInPlayground(code)}
            onNavigate={navigate}
            onOpenGlossary={() => setGlossaryOpen(true)}
            onOpenBackup={() => setBackupOpen(true)}
          />
        )}

        {glossaryOpen && (
          <GlossaryCheatSheetModal
            open={glossaryOpen}
            onClose={() => setGlossaryOpen(false)}
            lang={lang}
          />
        )}

        {backupOpen && (
          <BackupModal
            open={backupOpen}
            onClose={() => setBackupOpen(false)}
            lang={lang}
            onProgressRestored={refreshFromStorage}
          />
        )}
      </Suspense>
    </div>
  );
}
