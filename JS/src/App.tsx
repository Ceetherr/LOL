import React, { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import type {
  AudioPrefs,
  ExamplePreset,
  Lang,
  LearnTab,
  PlaygroundFile,
  ReviewStateMap,
  RightPaneTab,
  TopView,
} from './types';
import { InkSvgDefs } from './components/InkMarks';
import { Header } from './components/Header';
import { HomeView } from './components/HomeView';
import { OfflineIndicator } from './components/PWAInstallButton';
import {
  AudioModal,
  BackupModal,
  CommandPalette,
  GlossaryDrawer,
} from './components/Modals';
import { LESSONS } from './data/curriculum';
import { t } from './data/translations';
import { decodeFilesFromHash } from './utils/playgroundHash';
import { buildHashRoute, parseHashRoute } from './utils/router';
import {
  getAudioPrefs,
  getLang,
  getLastLessonId,
  getReviewState,
  getStringList,
  markCompleted,
  recordReviewAnswer,
  resetLessonsProgress,
  setAudioPrefs,
  setLang,
  setLastLessonId,
  STORAGE_KEYS,
  SYNC_EVENT,
  toggleCompleted,
} from './utils/storage';
import { playPassChime } from './utils/audio';

const LearnView = lazy(() =>
  import('./components/LearnView').then((m) => ({ default: m.LearnView }))
);
const PlaygroundView = lazy(() =>
  import('./components/PlaygroundView').then((m) => ({ default: m.PlaygroundView }))
);
const DocsView = lazy(() =>
  import('./components/DocsView').then((m) => ({ default: m.DocsView }))
);
const ExamplesView = lazy(() =>
  import('./components/ExamplesView').then((m) => ({ default: m.ExamplesView }))
);

const LOL_HUB_URL =
  import.meta.env.VITE_LOL_HUB_URL || 'https://lolelol.vercel.app';

const DEFAULT_PLAYGROUND_FILES: PlaygroundFile[] = [
  {
    name: 'main.js',
    language: 'js',
    content: `// JS — Learn Out Loud Playground (ES2023+)
const notes = [
  { topic: "Variables", done: true },
  { topic: "Arrays", done: true },
  { topic: "DOM", done: false },
  { topic: "Async/Await", done: false }
];

const remaining = notes.filter((n) => !n.done).map((n) => n.topic);
console.log("Remaining:", remaining.join(" · "));
console.table(notes);
`,
  },
];

function ViewFallback({ lang }: { lang: Lang }) {
  return (
    <div className="ink-container py-16 text-[13px] font-mono-code text-[#686868]">
      {lang === 'fa' ? 'در حال بارگذاری...' : 'Loading...'}
    </div>
  );
}

export default function App() {
  const initialRoute = parseHashRoute(
    typeof window !== 'undefined' ? window.location.hash : ''
  );

  const [lang, setLangState] = useState<Lang>(() => getLang());
  const [view, setView] = useState<TopView>(initialRoute.view);
  const [learnTab, setLearnTab] = useState<LearnTab>(
    initialRoute.learnTab ?? 'start-here'
  );
  const [selectedLessonId, setSelectedLessonId] = useState<string>(() => {
    if (
      initialRoute.lessonId &&
      LESSONS.some((l) => l.id === initialRoute.lessonId)
    ) {
      return initialRoute.lessonId;
    }
    const saved = getLastLessonId(LESSONS[0].id);
    return LESSONS.some((l) => l.id === saved) ? saved : LESSONS[0].id;
  });
  const [selectedChallengeId, setSelectedChallengeId] = useState<string | undefined>(
    initialRoute.challengeId
  );
  const [selectedProjectId, setSelectedProjectId] = useState<string | undefined>(
    initialRoute.projectId
  );

  const [completedLessons, setCompletedLessons] = useState<string[]>(() =>
    getStringList(STORAGE_KEYS.lessons)
  );
  const [completedSteps, setCompletedSteps] = useState<string[]>(() =>
    getStringList(STORAGE_KEYS.steps)
  );
  const [completedChallenges, setCompletedChallenges] = useState<string[]>(() =>
    getStringList(STORAGE_KEYS.challenges)
  );
  const [completedProjects, setCompletedProjects] = useState<string[]>(() =>
    getStringList(STORAGE_KEYS.projects)
  );
  const [reviewState, setReviewState] = useState<ReviewStateMap>(() =>
    getReviewState()
  );
  const [audioPrefs, setAudioPrefsState] = useState<AudioPrefs>(() =>
    getAudioPrefs()
  );

  const [pgFiles, setPgFiles] = useState<PlaygroundFile[]>(
    () => decodeFilesFromHash() ?? DEFAULT_PLAYGROUND_FILES
  );
  const [pgInitialTab, setPgInitialTab] = useState<RightPaneTab>('output');

  const [cmdOpen, setCmdOpen] = useState(false);
  const [glossaryOpen, setGlossaryOpen] = useState(false);
  const [backupOpen, setBackupOpen] = useState(false);
  const [audioOpen, setAudioOpen] = useState(false);

  const copy = t(lang);

  const pushHash = useCallback(
    (next: {
      view: TopView;
      learnTab?: LearnTab;
      lessonId?: string;
      challengeId?: string;
      projectId?: string;
    }) => {
      const target = buildHashRoute(next);
      if (window.location.hash !== target) {
        window.history.pushState(null, '', target);
      }
    },
    []
  );

  // Sync HTML lang/dir attributes
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'fa' ? 'rtl' : 'ltr';
  }, [lang]);

  // Listen to browser Back/Forward hash navigation
  useEffect(() => {
    const onHashChange = () => {
      const route = parseHashRoute(window.location.hash);
      setView(route.view);
      if (route.learnTab) setLearnTab(route.learnTab);
      if (route.lessonId && LESSONS.some((l) => l.id === route.lessonId)) {
        setSelectedLessonId(route.lessonId);
        setLastLessonId(route.lessonId);
      }
      if (route.challengeId) setSelectedChallengeId(route.challengeId);
      if (route.projectId) setSelectedProjectId(route.projectId);
      if (route.isPlaygroundShare) {
        const shared = decodeFilesFromHash();
        if (shared) setPgFiles(shared);
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Listen to custom sync event (backup import/reset or multi-action updates)
  useEffect(() => {
    const syncAll = () => {
      setLangState(getLang());
      setCompletedLessons(getStringList(STORAGE_KEYS.lessons));
      setCompletedSteps(getStringList(STORAGE_KEYS.steps));
      setCompletedChallenges(getStringList(STORAGE_KEYS.challenges));
      setCompletedProjects(getStringList(STORAGE_KEYS.projects));
      setReviewState(getReviewState());
      setAudioPrefsState(getAudioPrefs());
      const savedLesson = getLastLessonId(LESSONS[0].id);
      if (LESSONS.some((l) => l.id === savedLesson)) {
        setSelectedLessonId(savedLesson);
      }
    };
    window.addEventListener(SYNC_EVENT, syncAll);
    return () => window.removeEventListener(SYNC_EVENT, syncAll);
  }, []);

  // Global keyboard shortcuts: Cmd/Ctrl+K, ?, Escape
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCmdOpen((v) => !v);
        return;
      }
      if (e.key === 'Escape') {
        setCmdOpen(false);
        setGlossaryOpen(false);
        setBackupOpen(false);
        setAudioOpen(false);
        return;
      }
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (
        e.key === '?' &&
        !e.metaKey &&
        !e.ctrlKey &&
        tag !== 'INPUT' &&
        tag !== 'TEXTAREA' &&
        tag !== 'SELECT'
      ) {
        e.preventDefault();
        setGlossaryOpen((v) => !v);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleSetLang = (next: Lang) => {
    if (next === lang) return;
    setLang(next);
    setLangState(next);
  };

  const toggleLang = () => {
    const next: Lang = lang === 'fa' ? 'en' : 'fa';
    handleSetLang(next);
  };

  const handleSelectLesson = (id: string) => {
    setSelectedLessonId(id);
    setLastLessonId(id);
    if (view === 'learn' && learnTab === 'curriculum') {
      pushHash({ view: 'learn', learnTab: 'curriculum', lessonId: id });
    }
  };

  const handleSelectChallenge = (id: string) => {
    setSelectedChallengeId(id);
    pushHash({ view: 'learn', learnTab: 'debug-lab', challengeId: id });
  };

  const handleSelectProject = (id: string) => {
    setSelectedProjectId(id);
    pushHash({ view: 'learn', learnTab: 'projects', projectId: id });
  };

  const handleLearnTabChange = (tab: LearnTab) => {
    setLearnTab(tab);
    pushHash({
      view: 'learn',
      learnTab: tab,
      lessonId: tab === 'curriculum' ? selectedLessonId : undefined,
      challengeId: tab === 'debug-lab' ? selectedChallengeId : undefined,
      projectId: tab === 'projects' ? selectedProjectId : undefined,
    });
  };

  const handleOpenLesson = (id: string) => {
    setSelectedLessonId(id);
    setLastLessonId(id);
    setLearnTab('curriculum');
    setView('learn');
    pushHash({ view: 'learn', learnTab: 'curriculum', lessonId: id });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleResetLessons = () => {
    resetLessonsProgress();
    setCompletedLessons([]);
    setSelectedLessonId(LESSONS[0].id);
  };

  const handleToggleLesson = (id: string) => {
    const { next, completed } = toggleCompleted(STORAGE_KEYS.lessons, id);
    setCompletedLessons(next);
    if (completed) playPassChime();
  };

  const handleNavigate = (nextView: TopView, tab?: LearnTab) => {
    const targetTab = tab ?? learnTab;
    setView(nextView);
    if (tab) setLearnTab(tab);
    pushHash({
      view: nextView,
      learnTab: nextView === 'learn' ? targetTab : undefined,
      lessonId: nextView === 'learn' && targetTab === 'curriculum' ? selectedLessonId : undefined,
      challengeId: nextView === 'learn' && targetTab === 'debug-lab' ? selectedChallengeId : undefined,
      projectId: nextView === 'learn' && targetTab === 'projects' ? selectedProjectId : undefined,
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenCodeInPlayground = (code: string) => {
    setPgFiles([{ name: 'main.js', language: 'js', content: code }]);
    setPgInitialTab('output');
    setView('playground');
    pushHash({ view: 'playground' });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenPreset = (preset: ExamplePreset) => {
    setPgFiles(preset.files.map((f) => ({ ...f })));
    setPgInitialTab(preset.openDomPreview ? 'dom' : 'output');
    setView('playground');
    pushHash({ view: 'playground' });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleUpdateAudio = (next: AudioPrefs) => {
    setAudioPrefs(next);
    setAudioPrefsState(next);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#0a0a0a] text-white">
      <InkSvgDefs />

      <Header
        lang={lang}
        view={view}
        hubUrl={LOL_HUB_URL}
        onNavigate={(nextView) => handleNavigate(nextView)}
        onSetLang={handleSetLang}
        onOpenCmd={() => setCmdOpen(true)}
      />

      {/* Main view */}
      <main className="flex-1">
        {view === 'home' && (
          <HomeView
            lang={lang}
            completedLessons={completedLessons}
            activeLessonId={selectedLessonId}
            onNavigate={handleNavigate}
            onSelectLesson={handleOpenLesson}
            onToggleLesson={handleToggleLesson}
            onResetLessons={handleResetLessons}
            onOpenInPlayground={handleOpenCodeInPlayground}
          />
        )}

        {view === 'learn' && (
          <Suspense fallback={<ViewFallback lang={lang} />}>
            <LearnView
              lang={lang}
              activeTab={learnTab}
              onTabChange={handleLearnTabChange}
              selectedLessonId={selectedLessonId}
              onSelectLesson={handleSelectLesson}
              selectedChallengeId={selectedChallengeId}
              onSelectChallenge={handleSelectChallenge}
              selectedProjectId={selectedProjectId}
              onSelectProject={handleSelectProject}
              onResetLessons={handleResetLessons}
              onOpenPlayground={() => handleNavigate('playground')}
              completedLessons={completedLessons}
              completedSteps={completedSteps}
              completedChallenges={completedChallenges}
              completedProjects={completedProjects}
              reviewState={reviewState}
              onMarkLesson={(id) =>
                setCompletedLessons(markCompleted(STORAGE_KEYS.lessons, id))
              }
              onToggleLesson={handleToggleLesson}
              onMarkStep={(id) =>
                setCompletedSteps(markCompleted(STORAGE_KEYS.steps, id))
              }
              onMarkChallenge={(id) =>
                setCompletedChallenges(markCompleted(STORAGE_KEYS.challenges, id))
              }
              onMarkProject={(id) =>
                setCompletedProjects(markCompleted(STORAGE_KEYS.projects, id))
              }
              onRecordReview={(lessonId, questionId, correct) =>
                setReviewState(recordReviewAnswer(lessonId, questionId, correct))
              }
            />
          </Suspense>
        )}

        {view === 'playground' && (
          <Suspense fallback={<ViewFallback lang={lang} />}>
            <PlaygroundView
              key={`${pgInitialTab}-${pgFiles.length}-${pgFiles[0]?.name}`}
              lang={lang}
              files={pgFiles}
              onFilesChange={setPgFiles}
              initialRightTab={pgInitialTab}
            />
          </Suspense>
        )}

        {view === 'docs' && (
          <Suspense fallback={<ViewFallback lang={lang} />}>
            <DocsView lang={lang} onOpenInPlayground={handleOpenCodeInPlayground} />
          </Suspense>
        )}

        {view === 'examples' && (
          <Suspense fallback={<ViewFallback lang={lang} />}>
            <ExamplesView lang={lang} onOpenPreset={handleOpenPreset} />
          </Suspense>
        )}
      </main>

      {/* Minimal centered footer */}
      <footer className="border-t border-[#1c1c1c] py-8 mt-14">
        <div className="ink-container flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[12px] text-[#686868]">
          <a
            href={LOL_HUB_URL}
            target="_blank"
            rel="noreferrer"
            className="hover:text-[#d1bc8c] transition-colors"
          >
            {copy.footer.hub}
          </a>
          <button
            type="button"
            onClick={() => setBackupOpen(true)}
            className="hover:text-[#d1bc8c] transition-colors cursor-pointer"
          >
            {copy.footer.backup}
          </button>
          <button
            type="button"
            onClick={() => setGlossaryOpen(true)}
            className="hover:text-[#d1bc8c] transition-colors cursor-pointer"
          >
            {copy.footer.glossary}
          </button>
          <button
            type="button"
            onClick={() => setCmdOpen(true)}
            className="hover:text-[#d1bc8c] transition-colors cursor-pointer"
          >
            {copy.footer.commands}
          </button>
          <button
            type="button"
            onClick={() => setAudioOpen(true)}
            className="hover:text-[#d1bc8c] transition-colors cursor-pointer"
          >
            {copy.footer.audio}
          </button>
          <button
            type="button"
            onClick={() => handleNavigate('docs')}
            className="hover:text-[#d1bc8c] transition-colors cursor-pointer"
          >
            {copy.footer.docs}
          </button>
          <a
            href="https://developer.mozilla.org/en-US/docs/Web/JavaScript"
            target="_blank"
            rel="noreferrer"
            className="hover:text-[#d1bc8c] transition-colors"
          >
            {copy.footer.mdn}
          </a>
          <span className="text-[#525252]">{copy.footer.madeBy}</span>
        </div>
      </footer>

      {/* Global utility modals/drawers */}
      <CommandPalette
        open={cmdOpen}
        lang={lang}
        onClose={() => setCmdOpen(false)}
        onJumpView={handleNavigate}
        onJumpLesson={handleOpenLesson}
        onOpenModal={(m) => {
          if (m === 'glossary') setGlossaryOpen(true);
          if (m === 'backup') setBackupOpen(true);
          if (m === 'audio') setAudioOpen(true);
        }}
        onToggleLang={toggleLang}
      />

      <GlossaryDrawer
        open={glossaryOpen}
        lang={lang}
        onClose={() => setGlossaryOpen(false)}
      />

      <BackupModal
        open={backupOpen}
        lang={lang}
        onClose={() => setBackupOpen(false)}
      />

      <AudioModal
        open={audioOpen}
        lang={lang}
        prefs={audioPrefs}
        onChange={handleUpdateAudio}
        onClose={() => setAudioOpen(false)}
      />
      <OfflineIndicator lang={lang} />
    </div>
  );
}
