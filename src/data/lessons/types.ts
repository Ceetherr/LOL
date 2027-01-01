import type { BloodLesson, ExerciseKind, GlossaryItem } from '../lessons';

export interface BiText {
  en: string;
  fa: string;
}

export interface BloodChapterMeta {
  id: number;
  code: string;
  title: BiText;
  subtitle: BiText;
}

export interface LessonSubtopic {
  heading: BiText;
  body: BiText[];
  code?: {
    file: string;
    code: string;
    note?: BiText;
    expectError?: boolean;
  };
}

export interface LessonSyntaxPart {
  token: string;
  meaning: BiText;
}

export interface LessonExampleItem {
  id: string;
  title: BiText;
  file: string;
  code: string;
  description: BiText;
  expectedOutput?: string[];
  realOnly?: boolean;
  cliCommand?: string;
}

export interface LessonRefRow {
  syntax: string;
  meaning: BiText;
  example: string;
}

export interface LessonMistakeItem {
  title: BiText;
  wrong: string;
  right: string;
  explanation: BiText;
}

export interface LessonComparison {
  label: string;
  other: string;
  blood: string;
  note: BiText;
}

export interface LessonWalkStep {
  line: number;
  note: BiText;
}

export interface LessonQuizItem {
  question: BiText;
  options: BiText[];
  correctIndex: number;
  explanation: BiText;
}

export interface LessonBreakFix {
  prompt: BiText;
  broken: string;
  fixed: string;
  expectedErrorCode: string;
  explanation: BiText;
}

export interface LessonExerciseSpec {
  kind: ExerciseKind;
  prompt: BiText;
  code: string;
  answers?: string[];
  placeholder?: string;
  targetLine?: number;
  options?: string[];
  correctIndex?: number;
  explanation: BiText;
}

export interface FullBloodLesson {
  id: string;
  number: string;
  chapter: number;
  chapterCode: string;
  title: BiText;
  shortTitle: BiText;
  summary: BiText;
  concept: BiText;
  minutes: number;
  /** True when the browser simulator can run this lesson's code; false => Real Blood only */
  simulatorRunnable: boolean;
  /** CLI command shown for real-toolchain execution */
  cliCommand: string;
  /** Whether the snippet matches verified Blood v0.0.30 syntax */
  verification: 'verified' | 'unverified';
  mode: 'run' | 'test';
  opening: BiText[];
  subtopics: LessonSubtopic[];
  syntaxTemplate: {
    code: string;
    parts: LessonSyntaxPart[];
  };
  examples: LessonExampleItem[];
  referenceTable: LessonRefRow[];
  mistakes: LessonMistakeItem[];
  comparison?: LessonComparison;
  walkthrough: {
    exampleIndex: number;
    steps: LessonWalkStep[];
  };
  glossary: Array<{ term: string; en: string; fa: string }>;
  quiz: LessonQuizItem[];
  breakFix: LessonBreakFix;
  exercise?: LessonExerciseSpec;
  task: {
    prompt: BiText;
    starter: string;
    solution: string;
    hints: BiText[];
    expectedOutput?: string[];
    requiredTokens?: string[];
    forbiddenPatterns?: Array<{ pattern: RegExp; reason: BiText }>;
    keyTakeaway: BiText;
  };
}

export interface CompactLessonSpec {
  id: string;
  num: number;
  chapter: number;
  title: BiText;
  short?: BiText;
  summary: BiText;
  concept: BiText;
  minutes?: number;
  simulatorRunnable?: boolean;
  cliCommand?: string;
  verification?: 'verified' | 'unverified';
  mode?: 'run' | 'test';
  opening: BiText[];
  subtopics: Array<{
    heading: BiText;
    body: BiText[];
    code?: string;
    file?: string;
    note?: BiText;
    expectError?: boolean;
  }>;
  syntax: string;
  syntaxParts: Array<{ token: string; en: string; fa: string }>;
  examples: Array<{
    title: BiText;
    code: string;
    desc: BiText;
    file?: string;
    expectedOutput?: string[];
    realOnly?: boolean;
    cliCommand?: string;
  }>;
  ref: Array<{ syntax: string; en: string; fa: string; example: string }>;
  mistake: {
    title: BiText;
    wrong: string;
    right: string;
    en: string;
    fa: string;
  };
  comparison?: LessonComparison;
  walkthrough: Array<{ line: number; en: string; fa: string }>;
  glossary?: Array<{ term: string; en: string; fa: string }>;
  quiz: Array<{
    q: BiText;
    options: BiText[];
    correct: number;
    why: BiText;
  }>;
  breakFix: {
    prompt: BiText;
    broken: string;
    fixed: string;
    code: string;
    why: BiText;
  };
  exercise?: LessonExerciseSpec;
  task: {
    prompt: BiText;
    starter: string;
    solution: string;
    hints: BiText[];
    expectedOutput?: string[];
    requiredTokens?: string[];
    forbiddenPatterns?: Array<{ pattern: RegExp; reason: BiText }>;
    keyTakeaway: BiText;
  };
}

export function makeBloodLesson(spec: CompactLessonSpec): FullBloodLesson {
  const runnable = spec.simulatorRunnable ?? true;
  const numStr = String(spec.num).padStart(2, '0');
  const chCode = `CH.${String(spec.chapter).padStart(2, '0')}`;
  const mode = spec.mode ?? 'run';
  const defaultCli = mode === 'test' ? 'blood test' : 'blood run';

  return {
    id: spec.id,
    number: numStr,
    chapter: spec.chapter,
    chapterCode: chCode,
    title: spec.title,
    shortTitle: spec.short ?? spec.title,
    summary: spec.summary,
    concept: spec.concept,
    minutes: spec.minutes ?? (runnable ? 8 : 10),
    simulatorRunnable: runnable,
    cliCommand: spec.cliCommand ?? defaultCli,
    verification: spec.verification ?? 'unverified',
    mode,
    opening: spec.opening,
    subtopics: spec.subtopics.map((s) => ({
      heading: s.heading,
      body: s.body,
      code: s.code
        ? {
            file: s.file ?? 'main.blood',
            code: s.code,
            note: s.note,
            expectError: s.expectError,
          }
        : undefined,
    })),
    syntaxTemplate: {
      code: spec.syntax,
      parts: spec.syntaxParts.map((p) => ({
        token: p.token,
        meaning: { en: p.en, fa: p.fa },
      })),
    },
    examples: spec.examples.map((ex, i) => ({
      id: `${spec.id}-ex${i + 1}`,
      title: ex.title,
      file: ex.file ?? 'main.blood',
      code: ex.code,
      description: ex.desc,
      expectedOutput: ex.expectedOutput,
      realOnly: ex.realOnly ?? !runnable,
      cliCommand: ex.cliCommand ?? spec.cliCommand ?? defaultCli,
    })),
    referenceTable: spec.ref.map((r) => ({
      syntax: r.syntax,
      meaning: { en: r.en, fa: r.fa },
      example: r.example,
    })),
    mistakes: [
      {
        title: spec.mistake.title,
        wrong: spec.mistake.wrong,
        right: spec.mistake.right,
        explanation: { en: spec.mistake.en, fa: spec.mistake.fa },
      },
    ],
    comparison: spec.comparison,
    walkthrough: {
      exampleIndex: 0,
      steps: spec.walkthrough.map((w) => ({
        line: w.line,
        note: { en: w.en, fa: w.fa },
      })),
    },
    glossary: spec.glossary ?? [],
    quiz: spec.quiz.map((q) => ({
      question: q.q,
      options: q.options,
      correctIndex: q.correct,
      explanation: q.why,
    })),
    breakFix: {
      prompt: spec.breakFix.prompt,
      broken: spec.breakFix.broken,
      fixed: spec.breakFix.fixed,
      expectedErrorCode: spec.breakFix.code,
      explanation: spec.breakFix.why,
    },
    exercise: spec.exercise,
    task: spec.task,
  };
}

/** Build a backward-compatible BloodLesson record for legacy consumers (ReviewQuiz, Mastery, App). */
export function toLegacyLesson(lesson: FullBloodLesson, chapterTitleEn: string): BloodLesson {
  const firstEx = lesson.examples[0];
  const storedOutput = firstEx?.expectedOutput?.join('\n') ?? '';
  const glossary: GlossaryItem[] = lesson.glossary.map((g) => ({
    term: g.term,
    meaning: g.en,
  }));
  const walkthrough = lesson.walkthrough.steps.map((s) => ({
    line: `L${s.line}`,
    meaning: s.note.en,
  }));
  const firstQuiz = lesson.quiz[0];
  const expectedOut = lesson.task.expectedOutput;
  const reqTokens = lesson.task.requiredTokens;

  return {
    id: lesson.id,
    number: lesson.number,
    chapter: lesson.chapter,
    chapterTitle: chapterTitleEn,
    title: lesson.title.en,
    shortTitle: lesson.shortTitle.en,
    duration: `${lesson.minutes} min`,
    concept: lesson.concept.en,
    verification: lesson.verification,
    storedOutput,
    explanation: lesson.opening.map((p) => p.en),
    glossary,
    walkthrough,
    quiz: {
      question: firstQuiz?.question.en ?? lesson.summary.en,
      options: firstQuiz?.options.map((o) => o.en) ?? ['OK'],
      correctIndex: firstQuiz?.correctIndex ?? 0,
      explanation: firstQuiz?.explanation.en ?? '',
    },
    exercise: lesson.exercise
      ? {
          kind: lesson.exercise.kind,
          prompt: lesson.exercise.prompt.en,
          code: lesson.exercise.code,
          answers: lesson.exercise.answers,
          placeholder: lesson.exercise.placeholder,
          targetLine: lesson.exercise.targetLine,
          options: lesson.exercise.options,
          correctIndex: lesson.exercise.correctIndex,
          explanation: lesson.exercise.explanation.en,
        }
      : {
          kind: 'predict_output',
          prompt: lesson.quiz[0]?.question.en ?? lesson.summary.en,
          code: lesson.examples[0]?.code ?? '',
          options: lesson.quiz[0]?.options.map((o) => o.en) ?? ['OK'],
          correctIndex: lesson.quiz[0]?.correctIndex ?? 0,
          explanation: lesson.quiz[0]?.explanation.en ?? '',
        },
    keyTakeaway: lesson.task.keyTakeaway.en,
    task: lesson.task.prompt.en,
    starterCode: lesson.task.starter,
    solutionCode: lesson.task.solution,
    hint: lesson.task.hints[0]?.en ?? '',
    mode: lesson.mode,
    verify: (stdout, ok, code) => {
      if (!ok) {
        return {
          passed: false,
          feedback: 'The code did not pass the simulator check yet. Review the diagnostic and try again.',
        };
      }
      const stripped = code.replace(/\/\/[^\n]*/g, '');
      if (lesson.task.forbiddenPatterns) {
        for (const f of lesson.task.forbiddenPatterns) {
          if (f.pattern.test(stripped)) {
            return { passed: false, feedback: f.reason.en };
          }
        }
      }
      if (reqTokens && reqTokens.length > 0) {
        const missing = reqTokens.find((t) => !stripped.includes(t));
        if (missing) {
          return {
            passed: false,
            feedback: `Your solution is missing required syntax: ${missing}`,
          };
        }
      }
      if (expectedOut && expectedOut.length > 0) {
        const joined = stdout.join('\n');
        const allFound = expectedOut.every((exp) => joined.includes(exp));
        if (!allFound) {
          return {
            passed: false,
            feedback: `Expected output to include: ${expectedOut.join(' | ')}`,
          };
        }
      }
      return {
        passed: true,
        feedback: 'Well done! Every check passed.',
      };
    },
  };
}
