import { BLOOD_VERSION } from '../lib/bloodMeta';
import type { GlossaryItem, InteractiveExerciseData, LineWalkthrough, QuickQuiz } from './lessons';
import { ALL_BLOOD_LESSONS, BLOOD_CHAPTERS } from './lessons/index';

export interface LessonFaTranslation {
  chapterTitle: string;
  title: string;
  shortTitle: string;
  duration: string;
  concept: string;
  explanation: string[];
  glossary: GlossaryItem[];
  walkthrough: LineWalkthrough[];
  quiz: QuickQuiz;
  exercise: InteractiveExerciseData;
  keyTakeaway: string;
  task: string;
  hint: string;
}

export const CHAPTERS_FA = BLOOD_CHAPTERS.map((ch) => ({
  id: ch.id,
  title: `${ch.code} · ${ch.title.fa}`,
  subtitle: ch.subtitle.fa,
}));

export const PLAIN_ERROR_TRANSLATOR_FA: Record<string, string> = {
  unbound_name:
    '`Blood` این اسم رو پیدا نکرد. مثلاً `println` وجود نداره — به جاش بنویس `std.sys.Stdio.write_out("...\\n")?`. توی عبارت‌ها هم از `Option.Some`/`Option.None` یا `.Some`/`.None` استفاده کن.',
  service_wiring:
    'یه سرویس بیرونی رو صدا زدی بدون اینکه توی `needs { ... }` یا `provide { ... }` اعلامش کنی. نمونه: `service_wiring: this call needs `std.sys.Stdio``.',
  old_syntax:
    'این نوشتار قدیمی دیگه قبول نمی‌شه؛ مثلاً به جای `let mut` فقط بنویس `let`.',
  legacy_let_mut:
    'توی Blood واقعی `let mut` وجود نداره. بنویس `let x = ...` و موقع فراخوانی `f(mut x)` بذار.',
  legacy_error_type:
    'این نوع خطا توی Blood واقعی نیست. از خطاهای واقعی مثل `std.sys.IoError`، `Malformed`، `std.Overflow`، `NotFound` یا `std.sys.Nonzero` استفاده کن.',
  legacy_api:
    'این نام API توی Blood واقعی وجود نداره. از نام‌های واقعی مثل `std.sys.Stdio`، `std.sys.MemFs`، `std.r#test.TempDir`، `std.sys.Clock.Fixed`، `std.tasks.SimClock`، `std.Log.Sim` و `pkg/http` استفاده کن.',
  type_mismatch:
    'نوع مقداری که دادی با نوع مورد انتظار نمی‌خونه (مثلاً فرستادن `"21"` جای `u64`).',
  syntax_error:
    'یه قانون نوشتاری شکسته شده — مثل گیومه یا آکولاد جاافتاده، کامنت `/* */`، ترتیب اشتباه امضای تابع (`-> R` قبل از `needs`/`fails`) یا گذاشتن نقطه توی تعریف `enum`.',
  invalid_error_type:
    'نوع خطایی که توی `fails { ... }` میاری باید یه خطای واقعی مثل `std.sys.IoError` یا `struct` خطای خودت باشه.',
  bounds_check:
    'بیرون از بازه مجاز یه `Vec` رو خوندی. وقتی ممکنه خونه نباشه از `.get_cloned(i)` یا `.get_view(i)` استفاده کن.',
  SilentCatch:
    'توی `catch` همه خطاها رو بی‌صدا قورت دادی. خطاهای مورد انتظار رو با اسم بنویس و بقیه رو با `_ => ?` بفرست بالا.',
  use_after_move:
    'این مقدار قبلاً منتقل شده. اگه هنوز اصلش رو لازم داری قبل از انتقال `.clone()` بزن.',
  unsupported:
    `اینجا فقط یه شبیه‌ساز آموزشیه، نه کامپایلر واقعی Blood ${BLOOD_VERSION}. برای کدهای پشتیبانی‌نشده از \`blood check\` / \`blood run\` / \`blood test\` روی سیستم خودت استفاده کن.`,
};

const chapterTitleFaById = new Map(CHAPTERS_FA.map((c) => [c.id, c.title]));

export const LESSONS_FA: Record<string, LessonFaTranslation> = Object.fromEntries(
  ALL_BLOOD_LESSONS.map((lesson) => {
    const firstQuiz = lesson.quiz[0];
    return [
      lesson.id,
      {
        chapterTitle: chapterTitleFaById.get(lesson.chapter) ?? `فصل ${lesson.chapter}`,
        title: lesson.title.fa,
        shortTitle: lesson.shortTitle.fa,
        duration: `${lesson.minutes} دقیقه`,
        concept: lesson.concept.fa,
        explanation: lesson.opening.map((p) => p.fa),
        glossary: lesson.glossary.map((g) => ({ term: g.term, meaning: g.fa })),
        walkthrough: lesson.walkthrough.steps.map((s) => ({
          line: `L${s.line}`,
          meaning: s.note.fa,
        })),
        quiz: {
          question: firstQuiz?.question.fa ?? lesson.summary.fa,
          options: firstQuiz?.options.map((o) => o.fa) ?? ['تأیید'],
          correctIndex: firstQuiz?.correctIndex ?? 0,
          explanation: firstQuiz?.explanation.fa ?? '',
        },
        exercise: lesson.exercise
          ? {
              kind: lesson.exercise.kind,
              prompt: lesson.exercise.prompt.fa,
              code: lesson.exercise.code,
              answers: lesson.exercise.answers,
              placeholder: lesson.exercise.placeholder,
              targetLine: lesson.exercise.targetLine,
              options: lesson.exercise.options,
              correctIndex: lesson.exercise.correctIndex,
              explanation: lesson.exercise.explanation.fa,
            }
          : {
              kind: 'predict_output',
              prompt: firstQuiz?.question.fa ?? lesson.summary.fa,
              code: lesson.examples[0]?.code ?? '',
              options: firstQuiz?.options.map((o) => o.fa) ?? ['تأیید'],
              correctIndex: firstQuiz?.correctIndex ?? 0,
              explanation: firstQuiz?.explanation.fa ?? '',
            },
        keyTakeaway: lesson.task.keyTakeaway.fa,
        task: lesson.task.prompt.fa,
        hint: lesson.task.hints[0]?.fa ?? '',
      } satisfies LessonFaTranslation,
    ];
  })
);
