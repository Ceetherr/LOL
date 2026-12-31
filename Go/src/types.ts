export type Lang = 'fa' | 'en';

export interface BiText {
  fa: string;
  en: string;
}

export type MainView = 'home' | 'learn' | 'playground' | 'docs' | 'examples';

export type LearnTab =
  | 'start'
  | 'quickstart'
  | 'curriculum'
  | 'debug'
  | 'projects'
  | 'review'
  | 'mastery';

export interface Diagnostic {
  line: number;
  col: number;
  severity: 'error' | 'warning';
  code: string;
  messageEn: string;
  messageFa: string;
  quickFix?: {
    labelEn: string;
    labelFa: string;
    apply: (source: string) => string;
  };
}

export interface TraceVar {
  name: string;
  type: string;
  value: string;
}

export interface ConcurrencyEvent {
  step: number;
  timeMs: number;
  goroutineId: string;
  kind:
    | 'spawn'
    | 'send'
    | 'recv'
    | 'close'
    | 'wg_add'
    | 'wg_done'
    | 'wg_wait'
    | 'sleep'
    | 'deadlock'
    | 'done';
  detail: string;
}

export interface TraceFrame {
  step: number;
  line: number;
  funcName: string;
  goroutineId: string;
  timeMs: number;
  locals: TraceVar[];
  outputSoFar: string;
  goroutineStates: { id: string; label: string; status: string }[];
  channels: { name: string; cap: number; buffered: string[]; closed: boolean }[];
}

export interface TestResult {
  name: string;
  passed: boolean;
  logs: string[];
  errors: string[];
  durationMs: number;
}

export interface SymbolInfo {
  kind: 'func' | 'method' | 'struct' | 'interface' | 'const' | 'var';
  name: string;
  signature: string;
  line: number;
}

export interface GoRunResult {
  ok: boolean;
  stdout: string;
  stderr: string;
  diagnostics: Diagnostic[];
  trace: TraceFrame[];
  concurrencyEvents: ConcurrencyEvent[];
  testResults: TestResult[];
  symbols: SymbolInfo[];
  virtualTimeMs: number;
  isSimulated?: boolean;
}

export interface LessonExample {
  id: string;
  title: BiText;
  description: BiText;
  code: string;
  expectedOutput?: string;
  outputVerified?: boolean;
}

export interface SyntaxTemplate {
  code: string;
  notes: { token: string; explain: BiText }[];
}

export interface RefTable {
  caption: BiText;
  headers: BiText[];
  rows: BiText[][];
}

export interface WalkthroughLine {
  line: number;
  code: string;
  explain: BiText;
}

export interface QuizQuestion {
  id: string;
  prompt: BiText;
  options: BiText[];
  correctIndex: number;
  explanation: BiText;
}

export interface ComparisonSnippet {
  lang: 'Python' | 'JavaScript' | 'C / C++';
  code: string;
  note: BiText;
}

export interface Lesson {
  id: string;
  number: number;
  chapterId: string;
  title: BiText;
  summary: BiText;
  minutes: number;
  paragraphs: BiText[];
  syntaxTemplate?: SyntaxTemplate;
  examples: LessonExample[];
  refTable?: RefTable;
  gotchas: { title: BiText; detail: BiText }[];
  comparisons?: ComparisonSnippet[];
  walkthrough: WalkthroughLine[];
  quiz: QuizQuestion[];
  breakIt: {
    prompt: BiText;
    brokenCode: string;
    hint: BiText;
    fixedCode: string;
  };
  task: {
    prompt: BiText;
    starterCode: string;
    testCode: string;
    solutionCode: string;
    hint: BiText;
    expectedStdout?: string;
  };
}

export interface Chapter {
  id: string;
  number: number;
  title: BiText;
  subtitle: BiText;
  isAdvanced?: boolean;
  lessons: Lesson[];
}

export interface DebugChallenge {
  id: string;
  number: number;
  category: BiText;
  title: BiText;
  symptom: BiText;
  brokenCode: string;
  testCode: string;
  solutionCode: string;
  hint: BiText;
  explanation: BiText;
}

export interface MiniProject {
  id: string;
  number: number;
  title: BiText;
  brief: BiText;
  requirements: BiText[];
  starterCode: string;
  testCode: string;
  solutionCode: string;
  hint: BiText;
}

export interface ReviewItemState {
  lessonId: string;
  questionId: string;
  box: 1 | 2 | 3 | 4;
  nextDue: number;
  lastAnswered: number;
  correctCount: number;
  wrongCount: number;
}

export interface PlaygroundFile {
  name: string;
  content: string;
}

export interface SavedSnippet {
  id: string;
  title: string;
  files: PlaygroundFile[];
  savedAt: number;
}

export interface GlossaryTerm {
  id: string;
  term: string;
  aliases: string[];
  short: BiText;
  detail: BiText;
  example?: string;
}
