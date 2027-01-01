import React, { useState, useEffect } from 'react';
import { Check, RotateCcw, X } from 'lucide-react';
import type { InteractiveExerciseData } from '../data/lessons';
import { useI18n } from '../lib/i18n';

interface InteractiveExerciseProps {
  lessonId: string;
  exercise: InteractiveExerciseData;
  onComplete?: () => void;
}

const KIND_LABELS = {
  fill_blank: { en: 'FILL THE BLANK', fa: 'جاخالی' },
  choose_line: { en: 'CLICK THE BUGGY LINE', fa: 'روی خط اشتباه بزنید' },
  predict_output: { en: 'PREDICT THE OUTPUT', fa: 'خروجی رو حدس بزنید' },
};

export const InteractiveExercise: React.FC<InteractiveExerciseProps> = ({
  lessonId,
  exercise,
  onComplete,
}) => {
  const { lang } = useI18n();
  const isFa = lang === 'fa';
  const [blankValue, setBlankValue] = useState('');
  const [selectedLine, setSelectedLine] = useState<number | null>(null);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [status, setStatus] = useState<'idle' | 'correct' | 'wrong'>('idle');

  useEffect(() => {
    setBlankValue('');
    setSelectedLine(null);
    setSelectedOption(null);
    setStatus('idle');
  }, [lessonId]);

  const codeLines = exercise.code.split('\n');

  const checkFillBlank = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = blankValue.trim().replace(/\s+/g, ' ');
    const accepted = (exercise.answers ?? []).map((a) => a.trim().replace(/\s+/g, ' '));
    const ok = cleaned.length > 0 && accepted.includes(cleaned);
    setStatus(ok ? 'correct' : 'wrong');
    if (ok) onComplete?.();
  };

  const handleSelectLine = (lineNum: number) => {
    setSelectedLine(lineNum);
    const ok = lineNum === exercise.targetLine;
    setStatus(ok ? 'correct' : 'wrong');
    if (ok) onComplete?.();
  };

  const handleSelectOption = (idx: number) => {
    setSelectedOption(idx);
    const ok = idx === exercise.correctIndex;
    setStatus(ok ? 'correct' : 'wrong');
    if (ok) onComplete?.();
  };

  const reset = () => {
    setBlankValue('');
    setSelectedLine(null);
    setSelectedOption(null);
    setStatus('idle');
  };

  const label = KIND_LABELS[exercise.kind];

  return (
    <div className="bg-[#0e0e0e] border border-[#222222] p-5 space-y-4">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 flex-wrap">
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#f23652]">
            {isFa ? 'تمرین تعاملی' : 'INTERACTIVE CHECK'}
          </span>
          <span className="text-[#3a3a3a]">·</span>
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#8a8a8a]">
            {isFa ? label.fa : label.en}
          </span>
        </div>
        {status !== 'idle' && (
          <button
            type="button"
            onClick={reset}
            className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#8a8a8a] hover:text-white transition-colors"
          >
            <RotateCcw className="w-3 h-3" />
            <span>{isFa ? 'تلاش دوباره' : 'retry'}</span>
          </button>
        )}
      </div>

      <p className="text-[14px] text-[#dedede] leading-relaxed">{exercise.prompt}</p>

      {/* Code block: clickable lines for choose_line, plain monospace otherwise */}
      <div className="bg-[#0a0a0a] border border-[#1d1d1d] overflow-x-auto" dir="ltr">
        {exercise.kind === 'choose_line' ? (
          <div className="py-2">
            {codeLines.map((line, i) => {
              const lineNum = i + 1;
              const isSelected = selectedLine === lineNum;
              const isTarget = exercise.targetLine === lineNum;
              let rowClass =
                'hover:bg-[#161616] text-[#d4d4d4] border-l-2 border-transparent';
              if (isSelected && status === 'correct') {
                rowClass = 'bg-[#dc1f3a]/15 text-white border-l-2 border-[#dc1f3a]';
              } else if (isSelected && status === 'wrong') {
                rowClass = 'bg-[#1c1113] text-[#f23652] border-l-2 border-[#f23652]';
              } else if (status === 'correct' && isTarget) {
                rowClass = 'bg-[#dc1f3a]/10 text-white border-l-2 border-[#dc1f3a]';
              }
              return (
                <button
                  key={lineNum}
                  type="button"
                  onClick={() => handleSelectLine(lineNum)}
                  className={`w-full text-left font-mono text-[12.5px] leading-6 px-3 flex items-start gap-4 transition-colors ${rowClass}`}
                >
                  <span className="w-5 shrink-0 select-none text-right text-[#525252]">
                    {lineNum}
                  </span>
                  <span className="whitespace-pre">{line || ' '}</span>
                </button>
              );
            })}
          </div>
        ) : (
          <pre className="p-3.5 font-mono text-[12.5px] leading-6 text-[#d4d4d4] whitespace-pre overflow-x-auto">
            {exercise.code}
          </pre>
        )}
      </div>

      {/* Answer controls */}
      {exercise.kind === 'fill_blank' && (
        <form onSubmit={checkFillBlank} className="flex flex-col sm:flex-row gap-2.5">
          <input
            type="text"
            dir="ltr"
            value={blankValue}
            onChange={(e) => {
              setBlankValue(e.target.value);
              if (status !== 'idle') setStatus('idle');
            }}
            placeholder={exercise.placeholder || (isFa ? 'جواب رو تایپ کنید...' : 'type the missing part...')}
            className="flex-1 bg-[#0a0a0a] border border-[#2a2a2a] focus:border-[#dc1f3a] outline-none px-3.5 py-2 font-mono text-[13px] text-white placeholder:text-[#555555]"
          />
          <button
            type="submit"
            className="px-4 py-2 bg-[#dc1f3a] hover:bg-[#f23652] text-white font-mono text-[11px] uppercase tracking-[0.16em] transition-colors shrink-0"
          >
            {isFa ? 'بررسی' : 'check'}
          </button>
        </form>
      )}

      {exercise.kind === 'predict_output' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {(exercise.options ?? []).map((opt, idx) => {
            const isSelected = selectedOption === idx;
            const isCorrect = idx === exercise.correctIndex;
            let cls =
              'bg-[#111111] border-[#242424] text-[#d4d4d4] hover:border-[#4a4a4a] hover:text-white';
            if (isSelected && status === 'correct') {
              cls = 'bg-[#dc1f3a]/15 border-[#dc1f3a] text-white';
            } else if (isSelected && status === 'wrong') {
              cls = 'bg-[#1a1012] border-[#f23652] text-[#f23652]';
            } else if (status === 'correct' && isCorrect) {
              cls = 'bg-[#dc1f3a]/10 border-[#dc1f3a] text-white';
            }
            return (
              <button
                key={idx}
                type="button"
                dir="ltr"
                onClick={() => handleSelectOption(idx)}
                className={`text-left px-3.5 py-2.5 border font-mono text-[12.5px] whitespace-pre-wrap transition-colors ${cls}`}
              >
                {opt}
              </button>
            );
          })}
        </div>
      )}

      {/* Stored-answer feedback */}
      {status !== 'idle' && (
        <div
          className={`border-l-2 pl-3.5 py-1.5 text-[13px] leading-relaxed ${
            status === 'correct'
              ? 'border-[#dc1f3a] text-[#e5e5e5]'
              : 'border-[#686868] text-[#b0b0b0]'
          }`}
        >
          <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] mb-1">
            {status === 'correct' ? (
              <>
                <Check className="w-3.5 h-3.5 text-[#f23652]" />
                <span className="text-[#f23652]">
                  {isFa ? 'درست بود — پاسخ ذخیره‌شده' : 'CORRECT — STORED ANSWER'}
                </span>
              </>
            ) : (
              <>
                <X className="w-3.5 h-3.5 text-[#8a8a8a]" />
                <span className="text-[#8a8a8a]">
                  {isFa ? 'نه هنوز — یه بار دیگه امتحان کنید' : 'NOT QUITE — TRY AGAIN'}
                </span>
              </>
            )}
          </div>
          <p>{exercise.explanation}</p>
        </div>
      )}
    </div>
  );
};
