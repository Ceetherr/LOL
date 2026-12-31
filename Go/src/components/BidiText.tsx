import type { ReactNode } from 'react';

interface BidiTextProps {
  text: string;
  className?: string;
}

const CODE_SPAN_CLASS =
  'font-code mx-0.5 inline-block rounded-[2px] bg-[#141414] px-1.5 py-[1px] text-[0.88em] text-[#d1bc8c]';

const OP_PATTERN = /(:=|<-|\.\.\.|==|!=|<=|>=|&&|\|\|)/g;

/**
 * Isolates only Go operators (`:=`, `<-`, `...`, `==`, `!=`, `<=`, `>=`, `&&`, `||`)
 * in plain text; lets the browser's bidi algorithm handle plain words, numbers, and parentheses.
 */
function renderPlainWithOps(segment: string, nextKey: () => string): ReactNode[] {
  const out: ReactNode[] = [];
  let lastIdx = 0;
  let match: RegExpExecArray | null;
  OP_PATTERN.lastIndex = 0;

  while ((match = OP_PATTERN.exec(segment)) !== null) {
    if (match.index > lastIdx) {
      out.push(segment.slice(lastIdx, match.index));
    }
    out.push(
      <bdi key={nextKey()} dir="ltr" className="font-code text-[0.93em]">
        {match[0]}
      </bdi>,
    );
    lastIdx = match.index + match[0].length;
  }
  if (lastIdx < segment.length) {
    out.push(segment.slice(lastIdx));
  }
  return out;
}

/**
 * Parses inline markdown-style formatting cleanly in a single pass:
 * - Double backticks `` ``...`` `` (trims one optional leading/trailing space)
 * - Single backticks `` `...` ``
 * - Bold `**...**` (may contain inline backticks and Go operators)
 * - Standalone Go operators (`:=`, `<-`, `...`, `==`, `!=`, `<=`, `>=`, `&&`, `||`)
 */
function parseInline(input: string, nextKey: () => string, allowBold = true): ReactNode[] {
  const nodes: ReactNode[] = [];
  let i = 0;
  let plainStart = 0;

  const flushPlain = (end: number) => {
    if (end > plainStart) {
      nodes.push(...renderPlainWithOps(input.slice(plainStart, end), nextKey));
    }
  };

  while (i < input.length) {
    // Double backtick code span: `` ... ``
    if (input[i] === '`' && input[i + 1] === '`') {
      const closeIdx = input.indexOf('``', i + 2);
      if (closeIdx !== -1) {
        flushPlain(i);
        let inner = input.slice(i + 2, closeIdx);
        if (inner.length >= 2 && inner.startsWith(' ') && inner.endsWith(' ')) {
          inner = inner.slice(1, -1);
        } else {
          inner = inner.trim();
        }
        nodes.push(
          <bdi key={nextKey()} dir="ltr" className={CODE_SPAN_CLASS}>
            {inner}
          </bdi>,
        );
        i = closeIdx + 2;
        plainStart = i;
        continue;
      }
    }

    // Single backtick code span: ` ... `
    if (input[i] === '`') {
      const closeIdx = input.indexOf('`', i + 1);
      if (closeIdx !== -1) {
        flushPlain(i);
        const inner = input.slice(i + 1, closeIdx);
        nodes.push(
          <bdi key={nextKey()} dir="ltr" className={CODE_SPAN_CLASS}>
            {inner}
          </bdi>,
        );
        i = closeIdx + 1;
        plainStart = i;
        continue;
      }
    }

    // Bold span: ** ... ** (avoid matching /** doc-comment openers)
    if (allowBold && input[i] === '*' && input[i + 1] === '*' && input[i - 1] !== '/') {
      // Find closing ** outside backtick spans
      let j = i + 2;
      let closeIdx = -1;
      while (j < input.length) {
        if (input[j] === '`' && input[j + 1] === '`') {
          const endBt = input.indexOf('``', j + 2);
          if (endBt !== -1) {
            j = endBt + 2;
            continue;
          }
        }
        if (input[j] === '`') {
          const endBt = input.indexOf('`', j + 1);
          if (endBt !== -1) {
            j = endBt + 1;
            continue;
          }
        }
        if (input[j] === '*' && input[j + 1] === '*') {
          closeIdx = j;
          break;
        }
        j++;
      }

      if (closeIdx > i + 2) {
        flushPlain(i);
        const inner = input.slice(i + 2, closeIdx);
        nodes.push(
          <strong key={nextKey()} className="font-semibold text-white">
            {parseInline(inner, nextKey, false)}
          </strong>,
        );
        i = closeIdx + 2;
        plainStart = i;
        continue;
      }
    }

    i++;
  }

  flushPlain(input.length);
  return nodes;
}

export function BidiText({ text, className = '' }: BidiTextProps) {
  let keyCounter = 0;
  const nextKey = () => `bd-${keyCounter++}`;
  return <span className={className}>{parseInline(text, nextKey, true)}</span>;
}
