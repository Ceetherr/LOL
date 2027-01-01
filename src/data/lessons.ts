import { BLOOD_VERSION } from '../lib/bloodMeta';
import { ALL_BLOOD_LESSONS, BLOOD_CHAPTERS } from './lessons/index';
import { toLegacyLesson } from './lessons/types';

export interface GlossaryItem {
  term: string;
  meaning: string;
}

export interface LineWalkthrough {
  line: string;
  meaning: string;
}

export interface QuickQuiz {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export type ExerciseKind = 'fill_blank' | 'choose_line' | 'predict_output';

export interface InteractiveExerciseData {
  kind: ExerciseKind;
  prompt: string;
  code: string;
  /** For fill_blank: accepted trimmed answers */
  answers?: string[];
  placeholder?: string;
  /** For choose_line: 1-based line number of the buggy line */
  targetLine?: number;
  /** For predict_output: multiple-choice options and winning index */
  options?: string[];
  correctIndex?: number;
  explanation: string;
}

export interface BloodLesson {
  id: string;
  number: string;
  chapter: number;
  chapterTitle: string;
  title: string;
  shortTitle: string;
  duration: string;
  concept: string;
  verification: 'verified' | 'unverified';
  storedOutput: string;
  explanation: string[];
  glossary: GlossaryItem[];
  walkthrough: LineWalkthrough[];
  quiz: QuickQuiz;
  exercise: InteractiveExerciseData;
  keyTakeaway: string;
  task: string;
  starterCode: string;
  solutionCode: string;
  variationCode?: string;
  variationOutput?: string;
  commonMistakeCode?: string;
  commonMistakeOutput?: string;
  hint: string;
  mode: 'run' | 'test';
  verify: (stdout: string[], ok: boolean, code: string) => { passed: boolean; feedback: string };
}

export const CHAPTERS = BLOOD_CHAPTERS.map((ch) => ({
  id: ch.id,
  title: `${ch.code} · ${ch.title.en}`,
  subtitle: ch.subtitle.en,
}));

export const PLAIN_ERROR_TRANSLATOR: Record<string, string> = {
  unbound_name:
    'Blood could not find this name. For example, `println` does not exist — use `std.sys.Stdio.write_out("...\\n")?`. Use `Option.Some`/`Option.None` or `.Some`/`.None` in expressions.',
  service_wiring:
    'You called an external capability without declaring it in `needs { ... }` or supplying it in `provide { ... }`. Example: `service_wiring: this call needs `std.sys.Stdio``.',
  old_syntax:
    'Blood removed older syntax like `let mut`. Local `let` bindings are already mutable; `mut` and `move` belong at call sites.',
  legacy_let_mut:
    'Real Blood has no `let mut`. Write `let x = ...` instead, and pass `f(mut x)` at the call site when needed.',
  legacy_error_type:
    'This error type does not exist in real Blood. Use real errors such as `std.sys.IoError`, `Malformed`, `std.Overflow`, `NotFound`, or `std.sys.Nonzero`.',
  legacy_api:
    'This API name does not exist in real Blood. Use real providers such as `std.sys.Stdio`, `std.sys.MemFs`, `std.r#test.TempDir`, `std.sys.Clock.Fixed`, `std.tasks.SimClock`, `std.Log.Sim`, and `pkg/http`.',
  type_mismatch:
    'The value type does not match what this slot or function expects (for example, passing `"21"` where `u64` is expected).',
  syntax_error:
    'A syntax rule was broken — such as a missing quote, missing `}`, block comment `/* */`, wrong signature order (`-> R` before `needs`/`fails`), or leading `.` in an `enum` declaration.',
  invalid_error_type:
    'Error types listed in `fails { ... }` must be real discardable error types like `std.sys.IoError` or your own error struct.',
  bounds_check:
    'Index access went outside the valid bounds of a `Vec`. Use `.get_cloned(i)` or `.get_view(i)` when an index might be absent.',
  SilentCatch:
    'This `catch` swallows every error silently. Handle expected errors explicitly and re-propagate the rest with `_ => ?`.',
  use_after_move:
    'This value was moved to another owner. Call `.clone()` before moving if you still need the original.',
  unsupported:
    `This is an educational browser simulator, not the real Blood ${BLOOD_VERSION} compiler. Run unsupported code locally with \`blood check\` / \`blood run\` / \`blood test\`.`,
};

const chapterTitleById = new Map(CHAPTERS.map((c) => [c.id, c.title]));

export const BLOOD_LESSONS: BloodLesson[] = ALL_BLOOD_LESSONS.map((lesson) =>
  toLegacyLesson(lesson, chapterTitleById.get(lesson.chapter) ?? `Chapter ${lesson.chapter}`)
);
