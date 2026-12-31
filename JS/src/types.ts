export type Lang = 'fa' | 'en';

export type BilingualText = {
  fa: string;
  en: string;
};

export type TopView = 'home' | 'learn' | 'playground' | 'docs' | 'examples';

export type LearnTab =
  | 'start-here'
  | 'quick-start'
  | 'curriculum'
  | 'debug-lab'
  | 'projects'
  | 'review'
  | 'mastery';

export type RightPaneTab = 'output' | 'errors' | 'dom' | 'trace' | 'symbols';

export interface PrimerCard {
  id: string;
  index: string;
  title: BilingualText;
  summary: BilingualText;
  analogy: BilingualText;
  codeExample?: string;
  note?: BilingualText;
}

export interface QuickStep {
  id: string;
  stage: 1 | 2 | 3;
  stageTitle: BilingualText;
  title: BilingualText;
  prompt: BilingualText;
  starterCode: string;
  testCode: string;
  hint: BilingualText;
}

export interface WalkthroughLine {
  line: number;
  note: BilingualText;
}

export interface QuizQuestion {
  id: string;
  question: BilingualText;
  options: BilingualText[];
  correctIndex: number;
  explanation: BilingualText;
}

export interface ComparisonSnippets {
  python?: string;
}

export interface MiniExample {
  title: BilingualText;
  code: string;
  note?: BilingualText;
  expectedOutput?: string;
}

export interface ReferenceTable {
  caption?: BilingualText;
  headers: BilingualText[];
  rows: Array<Array<string | BilingualText>>;
}

export interface GotchaItem {
  title: BilingualText;
  bad: string;
  good: string;
  why: BilingualText;
}

export interface Lesson {
  id: string;
  chapterId: string;
  order: number;
  minutes?: number;
  title: BilingualText;
  shortTitle: BilingualText;
  objective: BilingualText;
  explanation: BilingualText[];
  keyTakeaways: BilingualText[];
  syntax?: string;
  miniExamples?: MiniExample[];
  referenceTable?: ReferenceTable;
  gotchas?: GotchaItem[];
  walkthrough: WalkthroughLine[];
  starterCode: string;
  solutionCode: string;
  breakItCode: string;
  breakItPrompt: BilingualText;
  testCode: string;
  hint: BilingualText;
  quiz: QuizQuestion;
  quizzes?: QuizQuestion[];
  comparisons?: ComparisonSnippets;
  hasDomPreview?: boolean;
  htmlTemplate?: string;
  cssTemplate?: string;
  traceable?: boolean;
  comingSoon?: boolean;
  mdnPath?: string;
}

export interface Chapter {
  id: string;
  number: string;
  title: BilingualText;
  description: BilingualText;
}

export interface DebugChallenge {
  id: string;
  title: BilingualText;
  bugType: BilingualText;
  symptom: BilingualText;
  brokenCode: string;
  solutionCode: string;
  testCode: string;
  hint: BilingualText;
  explanation: BilingualText;
}

export interface ProjectSpec {
  id: string;
  title: BilingualText;
  difficulty: BilingualText;
  description: BilingualText;
  requirements: BilingualText[];
  starterCode: string;
  solutionCode: string;
  testCode: string;
  hint: BilingualText;
}

export interface ReviewItemState {
  lessonId: string;
  questionId: string;
  box: 1 | 2 | 3 | 4;
  nextDue: number; // epoch ms
  streak: number;
  lapses: number;
  lastReviewed: number;
}

export type ReviewStateMap = Record<string, ReviewItemState>;

export interface PlaygroundFile {
  name: string;
  language: 'js' | 'html' | 'css';
  content: string;
}

export interface PlaygroundSnippet {
  id: string;
  title: string;
  updatedAt: number;
  files: PlaygroundFile[];
}

export interface ConsoleEntry {
  id: string;
  level: 'log' | 'warn' | 'error' | 'table' | 'info';
  args: string[];
  tableData?: Record<string, unknown>[];
  line?: number;
}

export interface AssertionResult {
  passed: boolean;
  message: string;
}

export interface TranslatedError {
  name: string;
  rawMessage: string;
  message: BilingualText;
  tip: BilingualText;
  line?: number;
  column?: number;
}

export interface TraceFrame {
  step: number;
  line: number;
  vars: Record<string, string>;
}

export interface ExecutionResult {
  ok: boolean;
  durationMs: number;
  logs: ConsoleEntry[];
  assertions: AssertionResult[];
  error?: TranslatedError;
  trace: TraceFrame[];
  timedOut?: boolean;
  testsPassed: boolean;
  testsTotal: number;
  testsSucceeded: number;
}

export interface GlossaryTerm {
  id: string;
  term: string;
  aliases: string[];
  title: BilingualText;
  definition: BilingualText;
  example?: string;
}

export interface DocEntry {
  id: string;
  category: 'syntax' | 'types' | 'strings' | 'arrays' | 'objects' | 'functions' | 'dom' | 'async' | 'errors';
  title: string;
  signature: string;
  summary: BilingualText;
  example: string;
  mdnPath: string;
}

export interface ExamplePreset {
  id: string;
  title: BilingualText;
  category: BilingualText;
  description: BilingualText;
  files: PlaygroundFile[];
  openDomPreview?: boolean;
}

export interface AudioPrefs {
  enabled: boolean;
  volume: number; // 0..1
  keyClicks: boolean;
  chimes: boolean;
}

export interface ExtractedSymbol {
  name: string;
  kind: 'function' | 'arrow' | 'const' | 'let' | 'class';
  line: number;
}

export interface BackupPayload {
  app: 'js-learn-out-loud';
  version: 1;
  exportedAt: string;
  data: {
    js_lang_v1: Lang;
    js_completed_lessons_v1: string[];
    js_completed_steps_v1: string[];
    js_completed_challenges_v1: string[];
    js_completed_projects_v1: string[];
    js_review_state_v1: ReviewStateMap;
    js_playground_snippets_v1: PlaygroundSnippet[];
    js_audio_prefs_v1: AudioPrefs;
    js_last_lesson_v1?: string;
  };
}
