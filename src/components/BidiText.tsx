import {Fragment} from 'react';
import type {Locale} from '../data/languages';

const LATIN_TOKEN_REGEX =
  /(JavaScript & TypeScript|HTML & CSS|SQLite Wasm|SQLite|JSON|LLVM|Wasm|API|CLI|GC|compiler|Blood|Python|Rust|SQL|LOL|Go|C\+\+|Node)/g;

interface BidiTextProps {
  text: string;
  locale: Locale;
  className?: string;
}

/**
 * Wraps embedded Latin/code terms inside Persian prose with <bdi dir="ltr">
 * so punctuation and directionality never scramble.
 */
export function BidiText({text, locale, className}: BidiTextProps) {
  if (locale === 'en') {
    return <span className={className}>{text}</span>;
  }

  const parts = text.split(LATIN_TOKEN_REGEX);

  return (
    <span className={className}>
      {parts.map((part, idx) => {
        if (!part) return null;
        if (idx % 2 === 1) {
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
    </span>
  );
}
