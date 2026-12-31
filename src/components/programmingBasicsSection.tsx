import {Fragment, useEffect, useState} from 'react';
import {ArrowUpRight} from 'lucide-react';
import {LANGUAGES, type Locale} from '../data/languages';
import {
  BASICS_COPY,
  BASICS_LESSONS,
  W3SCHOOLS_PROGRAMMING_URL,
  type BasicsLesson,
} from '../data/programmingBasics';
import {Stamp} from './Stamp';

interface ProgrammingBasicsSectionProps {
  locale: Locale;
}

const TOKEN_SPLIT_REGEX = /(`[^`]+`|Python|W3Schools)/g;

/**
 * Renders prose while keeping inline `code` and Latin brand names isolated LTR.
 */
function BasicsInlineText({text, locale}: {text: string; locale: Locale}) {
  const parts = text.split(TOKEN_SPLIT_REGEX);

  return (
    <>
      {parts.map((part, idx) => {
        if (!part) return null;
        if (part.startsWith('`') && part.endsWith('`')) {
          return (
            <code
              key={idx}
              dir="ltr"
              className="font-mono-num inline-block bg-[#1c1c1c] text-[#eae6df] px-1.5 py-0.5 mx-0.5 text-[0.9em]"
            >
              {part.slice(1, -1)}
            </code>
          );
        }
        if (locale === 'fa' && (part === 'Python' || part === 'W3Schools')) {
          return (
            <bdi
              key={idx}
              dir="ltr"
              className="font-mono-num inline-block px-0.5 text-[0.92em]"
            >
              {part}
            </bdi>
          );
        }
        return <Fragment key={idx}>{part}</Fragment>;
      })}
    </>
  );
}

function resolveLessonIdFromHash(hash: string): BasicsLesson['id'] | null {
  if (!hash.startsWith('#start-here-')) return null;
  const candidate = hash.slice('#start-here-'.length);
  const found = BASICS_LESSONS.find((lesson) => lesson.id === candidate);
  return found ? found.id : null;
}

function getInitialBasicsState(): {
  isOpen: boolean;
  lessonId: BasicsLesson['id'];
} {
  if (typeof window === 'undefined') {
    return {isOpen: false, lessonId: '1'};
  }
  const matched = resolveLessonIdFromHash(window.location.hash);
  if (matched) {
    return {isOpen: true, lessonId: matched};
  }
  return {isOpen: false, lessonId: '1'};
}

export function ProgrammingBasicsSection({
  locale,
}: ProgrammingBasicsSectionProps) {
  const copy = BASICS_COPY[locale];
  const [initialState] = useState(getInitialBasicsState);
  const [isOpen, setIsOpen] = useState<boolean>(initialState.isOpen);
  const [activeLessonId, setActiveLessonId] = useState<BasicsLesson['id']>(
    initialState.lessonId,
  );
  const [openAnswers, setOpenAnswers] = useState<Record<string, boolean>>({});

  const currentIndex = BASICS_LESSONS.findIndex(
    (lesson) => lesson.id === activeLessonId,
  );
  const currentLesson = BASICS_LESSONS[currentIndex] ?? BASICS_LESSONS[0];
  const isFirst = currentIndex <= 0;
  const isLast = currentIndex === BASICS_LESSONS.length - 1;

  const liveLanguages = LANGUAGES.filter(
    (lang) => lang.status === 'LIVE' && Boolean(lang.url),
  );

  useEffect(() => {
    const syncFromHash = () => {
      const matched = resolveLessonIdFromHash(window.location.hash);
      if (matched) {
        setActiveLessonId(matched);
        setIsOpen(true);
      }
    };
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  const openLesson = (id: BasicsLesson['id']) => {
    setActiveLessonId(id);
    setIsOpen(true);
    if (typeof window !== 'undefined') {
      const targetHash = `#start-here-${id}`;
      if (window.location.hash !== targetHash) {
        window.history.replaceState(null, '', targetHash);
      }
    }
  };

  const closeReader = () => {
    setIsOpen(false);
    if (
      typeof window !== 'undefined' &&
      window.location.hash.startsWith('#start-here')
    ) {
      window.history.replaceState(null, '', '#start-here');
    }
  };

  const toggleAnswer = (exerciseId: string) => {
    setOpenAnswers((prev) => ({
      ...prev,
      [exerciseId]: !prev[exerciseId],
    }));
  };

  return (
    <section
      id="start-here"
      className="py-16 sm:py-20 border-b border-[var(--hairline)]"
    >
      <div className="lol-container">
        <div className="grid grid-cols-1 lg:grid-cols-[260px_minmax(0,1fr)] gap-10 lg:gap-14 items-start">
          {/* 260px Rail — Single source of lesson selection */}
          <aside className="lg:sticky lg:top-8 space-y-5">
            <div className="space-y-3">
              <p className="text-[12px] text-[#8a8a8a]">{copy.kicker}</p>
              <h2 className="text-[24px] sm:text-[28px] font-bold text-[#eae6df] tracking-tight leading-snug text-balance">
                {copy.heading}
              </h2>
              <div className="pt-1">
                <Stamp seed={4} locale={locale}>
                  {copy.badge}
                </Stamp>
              </div>
            </div>

            {isOpen && (
              <>
                <nav
                  aria-label={copy.heading}
                  className="flex flex-wrap lg:flex-col items-start gap-x-4 gap-y-1.5 pt-4 border-t border-[var(--hairline)] lg:max-h-[60vh] lg:overflow-y-auto editorial-scroll"
                >
                  {BASICS_LESSONS.map((lesson) => {
                    const active = lesson.id === activeLessonId;
                    return (
                      <button
                        key={lesson.id}
                        type="button"
                        aria-current={active ? 'step' : undefined}
                        onClick={() => openLesson(lesson.id)}
                        className={`cursor-pointer flex items-baseline gap-2.5 py-1 text-[13px] transition-colors border-b ${
                          active
                            ? 'text-[#eae6df] font-bold border-[#eae6df]'
                            : 'text-[#8a8a8a] border-transparent hover:text-[#f4f4f2]'
                        }`}
                      >
                        <span className="font-mono-num text-[11px] text-[#686868]">
                          {lesson.indexCode}
                        </span>
                        <span className="whitespace-nowrap">
                          {lesson.shortTitle[locale]}
                        </span>
                      </button>
                    );
                  })}
                </nav>

                <div className="pt-3 border-t border-[var(--hairline)] flex flex-col items-start gap-2">
                  <p className="text-[12px] text-[#686868]">
                    {copy.previewNote}
                  </p>
                  <button
                    type="button"
                    onClick={closeReader}
                    className="cursor-pointer text-[12px] text-[#8a8a8a] hover:text-[#eae6df] underline-offset-4 hover:underline"
                  >
                    {copy.closeLessons}
                  </button>
                </div>
              </>
            )}
          </aside>

          {/* Right Column: Compact Option Card when closed, Full Reader when opened */}
          <div className="min-w-0">
            {!isOpen ? (
              <div className="bg-[#141414] border border-[var(--hairline)] p-6 sm:p-8 space-y-6">
                <p className="text-[15px] text-[#f4f4f2] max-w-[62ch] leading-[1.85]">
                  <BasicsInlineText text={copy.intro} locale={locale} />
                </p>

                {/* Compact 2-column syllabus grid on desktop */}
                <ol className="grid grid-cols-1 md:grid-cols-2 gap-x-8 border-t border-[var(--hairline)]">
                  {BASICS_LESSONS.map((lesson) => (
                    <li
                      key={lesson.id}
                      className="border-b border-[var(--hairline)]"
                    >
                      <button
                        type="button"
                        onClick={() => openLesson(lesson.id)}
                        className="cursor-pointer w-full py-3 flex items-baseline justify-between gap-3 text-start group"
                      >
                        <span className="flex items-baseline gap-2.5 min-w-0">
                          <span className="font-mono-num text-[11px] text-[#686868] shrink-0">
                            {lesson.indexCode}
                          </span>
                          <span className="text-[14px] font-bold text-[#eae6df] group-hover:underline underline-offset-4 truncate">
                            <BasicsInlineText
                              text={lesson.shortTitle[locale]}
                              locale={locale}
                            />
                          </span>
                        </span>
                        <span
                          aria-hidden="true"
                          className="text-[11px] text-[#686868] group-hover:text-[#eae6df] transition-colors shrink-0"
                        >
                          ↗
                        </span>
                      </button>
                    </li>
                  ))}
                </ol>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                  <button
                    type="button"
                    onClick={() => openLesson('1')}
                    className="cursor-pointer inline-flex items-center justify-center min-h-[42px] px-5 py-2 bg-[#eae6df] text-[#0a0a0a] font-bold text-[13px] hover:bg-white transition-colors whitespace-nowrap shrink-0"
                  >
                    {copy.startReading}
                  </button>
                  <span className="text-[12px] text-[#686868]">
                    {copy.previewNote}
                  </span>
                </div>
              </div>
            ) : (
              <article
                key={currentLesson.id}
                id={`basics-panel-${currentLesson.id}`}
                className="animate-ink-in space-y-9"
              >
                {/* Lesson Header */}
                <header className="space-y-2.5 pb-6 border-b border-[var(--hairline)]">
                  <p className="font-mono-num text-[12px] text-[#686868]">
                    {copy.lessonLabel} {currentLesson.indexCode} /{' '}
                    {String(BASICS_LESSONS.length).padStart(2, '0')}
                  </p>
                  <h3 className="text-[22px] sm:text-[26px] font-bold text-[#eae6df] leading-snug text-balance">
                    <BasicsInlineText
                      text={currentLesson.title[locale]}
                      locale={locale}
                    />
                  </h3>
                  <p className="text-[14px] sm:text-[15px] text-[#f4f4f2]/90 max-w-[65ch] leading-[1.8]">
                    <BasicsInlineText
                      text={currentLesson.takeaway[locale]}
                      locale={locale}
                    />
                  </p>
                </header>

                {/* 1. Explanation + Everyday Analogy */}
                <div className="space-y-5">
                  <div className="space-y-2.5 max-w-[65ch]">
                    <h4 className="text-[12px] text-[#8a8a8a]">
                      {copy.explanationLabel}
                    </h4>
                    {currentLesson.explanation[locale].map((sentence, idx) => (
                      <p
                        key={idx}
                        className="text-[14px] sm:text-[15px] text-[#f4f4f2] leading-[1.85]"
                      >
                        <BasicsInlineText text={sentence} locale={locale} />
                      </p>
                    ))}
                  </div>

                  <div className="bg-[#141414] border border-[var(--hairline)] px-5 py-4 max-w-[65ch] space-y-1.5">
                    <p className="text-[12px] font-bold text-[#eae6df]">
                      {copy.analogyLabel}
                    </p>
                    <p className="text-[14px] text-[#8a8a8a] leading-[1.85]">
                      <BasicsInlineText
                        text={currentLesson.analogy[locale]}
                        locale={locale}
                      />
                    </p>
                  </div>
                </div>

                {/* 2. Pseudocode & Python Example (strictly LTR) */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2 min-w-0">
                    <h4 className="text-[12px] text-[#8a8a8a]">
                      {copy.pseudocodeLabel}
                    </h4>
                    <pre
                      dir="ltr"
                      className="font-mono-num text-left text-[13px] leading-[1.7] bg-[#141414] border border-[var(--hairline)] text-[#eae6df] p-4 overflow-x-auto editorial-scroll"
                    >
                      <code>{currentLesson.pseudocode}</code>
                    </pre>
                  </div>

                  <div className="space-y-2 min-w-0">
                    <h4 className="text-[12px] text-[#8a8a8a]">
                      {copy.pythonLabel}
                    </h4>
                    <pre
                      dir="ltr"
                      className="font-mono-num text-left text-[13px] leading-[1.7] bg-[#141414] border border-[var(--hairline)] text-[#f4f4f2] p-4 overflow-x-auto editorial-scroll"
                    >
                      <code>{currentLesson.pythonCode}</code>
                    </pre>
                    {currentLesson.sampleInput && (
                      <div className="bg-[#0a0a0a] border border-[var(--hairline)] px-4 py-3 space-y-1">
                        <p className="text-[11px] text-[#686868]">
                          {copy.sampleInputLabel}
                        </p>
                        <pre
                          dir="ltr"
                          className="font-mono-num text-left text-[12px] leading-[1.6] text-[#eae6df] overflow-x-auto editorial-scroll"
                        >
                          <code>{currentLesson.sampleInput}</code>
                        </pre>
                      </div>
                    )}
                    <div className="bg-[#0a0a0a] border border-[var(--hairline)] px-4 py-3 space-y-1">
                      <p className="text-[11px] text-[#686868]">
                        {copy.outputLabel}
                      </p>
                      <pre
                        dir="ltr"
                        className="font-mono-num text-left text-[12px] leading-[1.6] text-[#8a8a8a] overflow-x-auto editorial-scroll"
                      >
                        <code>{currentLesson.expectedOutput}</code>
                      </pre>
                    </div>
                  </div>
                </div>

                {/* 3. Two Exercises with Hidden Answers */}
                <div className="pt-2 space-y-4">
                  <h4 className="text-[13px] font-bold text-[#eae6df]">
                    {copy.exercisesLabel}
                  </h4>

                  <div className="border-t border-[var(--hairline)]">
                    {currentLesson.exercises.map((exercise, idx) => {
                      const isOpenAnswer = Boolean(openAnswers[exercise.id]);
                      return (
                        <div
                          key={exercise.id}
                          className="py-5 border-b border-[var(--hairline)] space-y-3"
                        >
                          <div className="flex flex-wrap items-baseline justify-between gap-3">
                            <span className="font-mono-num text-[12px] text-[#686868]">
                              {copy.exercisePrefix} 0{idx + 1}
                            </span>

                            <button
                              type="button"
                              aria-expanded={isOpenAnswer}
                              onClick={() => toggleAnswer(exercise.id)}
                              className="cursor-pointer text-[12px] text-[#eae6df] hover:underline underline-offset-4 py-1 whitespace-nowrap shrink-0"
                            >
                              {isOpenAnswer
                                ? copy.hideAnswer
                                : copy.showAnswer}
                            </button>
                          </div>

                          <p className="text-[14px] text-[#f4f4f2] max-w-[65ch] leading-[1.85]">
                            <BasicsInlineText
                              text={exercise.prompt[locale]}
                              locale={locale}
                            />
                          </p>

                          {exercise.promptCode && (
                            <pre
                              dir="ltr"
                              className="font-mono-num text-left text-[13px] leading-[1.65] bg-[#141414] border border-[var(--hairline)] text-[#f4f4f2] p-3.5 max-w-md overflow-x-auto editorial-scroll"
                            >
                              <code>{exercise.promptCode}</code>
                            </pre>
                          )}

                          {isOpenAnswer && (
                            <div className="animate-ink-in bg-[#141414] border border-[var(--hairline)] p-4 space-y-3 max-w-[65ch]">
                              <p className="text-[13px] text-[#eae6df] leading-[1.8]">
                                <BasicsInlineText
                                  text={exercise.answerText[locale]}
                                  locale={locale}
                                />
                              </p>
                              {exercise.answerCode && (
                                <pre
                                  dir="ltr"
                                  className="font-mono-num text-left text-[13px] leading-[1.65] bg-[#0a0a0a] border border-[var(--hairline)] text-[#f4f4f2] p-3.5 overflow-x-auto editorial-scroll"
                                >
                                  <code>{exercise.answerCode}</code>
                                </pre>
                              )}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* 4. Last Lesson Next Steps (Language courses + W3Schools further reading) */}
                {isLast && (
                  <div className="bg-[#141414] border border-[var(--hairline)] p-6 space-y-5">
                    <div className="space-y-2 max-w-[65ch]">
                      <h4 className="text-[17px] font-bold text-[#eae6df]">
                        {copy.nextStepsTitle}
                      </h4>
                      <p className="text-[14px] text-[#8a8a8a] leading-[1.8]">
                        {copy.nextStepsBody}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-5">
                      <a
                        href="#paths"
                        className="inline-flex items-center justify-center min-h-[42px] px-5 py-2 bg-[#eae6df] text-[#0a0a0a] font-bold text-[13px] hover:bg-white transition-colors whitespace-nowrap shrink-0"
                      >
                        {copy.goToPaths}
                      </a>
                      <a
                        href="#languages"
                        className="inline-flex items-center min-h-[42px] text-[13px] text-[#eae6df] border-b border-[#686868] hover:border-[#eae6df] transition-colors whitespace-nowrap shrink-0"
                      >
                        {copy.goToLanguages}
                      </a>
                    </div>

                    {liveLanguages.length > 0 && (
                      <div className="pt-4 border-t border-[var(--hairline)] flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px]">
                        <span className="text-[#8a8a8a]">
                          {copy.liveCoursesLabel}
                        </span>
                        {liveLanguages.map((lang) => (
                          <a
                            key={lang.id}
                            href={lang.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-[#eae6df] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
                          >
                            <bdi dir="ltr" className="font-mono-num font-bold">
                              {lang.name[locale]}
                            </bdi>
                            <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
                          </a>
                        ))}
                      </div>
                    )}

                    <div className="pt-3 border-t border-[var(--hairline)] flex flex-wrap items-center gap-x-3 gap-y-1 text-[12px] text-[#8a8a8a]">
                      <span>{copy.furtherReadingLabel}</span>
                      <a
                        href={W3SCHOOLS_PROGRAMMING_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[#eae6df] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
                      >
                        <span>{copy.furtherReadingLink}</span>
                        <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
                      </a>
                    </div>
                  </div>
                )}

                {/* Stepper controls */}
                <div className="flex items-center justify-between gap-4 pt-2">
                  {!isFirst ? (
                    <button
                      type="button"
                      onClick={() =>
                        openLesson(BASICS_LESSONS[currentIndex - 1].id)
                      }
                      className="cursor-pointer min-h-[40px] px-4 py-2 text-[13px] text-[#8a8a8a] hover:text-[#eae6df] border-b border-transparent hover:border-[#eae6df] transition-colors whitespace-nowrap shrink-0"
                    >
                      {copy.prevLesson}
                    </button>
                  ) : (
                    <span />
                  )}

                  {!isLast && (
                    <button
                      type="button"
                      onClick={() =>
                        openLesson(BASICS_LESSONS[currentIndex + 1].id)
                      }
                      className="cursor-pointer min-h-[42px] px-5 py-2 bg-[#eae6df] text-[#0a0a0a] font-bold text-[13px] hover:bg-white transition-colors whitespace-nowrap shrink-0"
                    >
                      {copy.nextLesson}
                    </button>
                  )}
                </div>
              </article>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
