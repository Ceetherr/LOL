import type { ReactNode } from 'react';
import { GLOSSARY_TERMS } from '../data/glossary';
import type { GlossaryTerm, Lang } from '../types';
import { BidiText } from './BidiText';
import { TermTip } from './TermTip';

interface AutoTermTextProps {
  text: string;
  lang: Lang;
  className?: string;
}

const SEARCHABLE_PAIRS: { needle: string; term: GlossaryTerm }[] = (() => {
  const list: { needle: string; term: GlossaryTerm }[] = [];
  for (const term of GLOSSARY_TERMS) {
    if (term.term !== ':=' && term.term.length >= 3) {
      list.push({ needle: term.term, term });
    }
    for (const alias of term.aliases) {
      if (alias.length >= 3 && alias !== 'GC') {
        list.push({ needle: alias, term });
      }
    }
  }
  return list.sort((a, b) => b.needle.length - a.needle.length);
})();

export function AutoTermText({ text, lang, className = '' }: AutoTermTextProps) {
  // Find first occurrence of up to 4 distinct glossary terms per paragraph (outside backticks)
  const usedIds = new Set<string>();
  const spans: { start: number; end: number; term: GlossaryTerm; matched: string }[] = [];

  // Build mask of backtick spans (double and single) and **bold** spans so we don't split inside them
  const maskedRanges: [number, number][] = [];
  let scanIdx = 0;
  while (scanIdx < text.length) {
    if (text[scanIdx] === '`' && text[scanIdx + 1] === '`') {
      const end = text.indexOf('``', scanIdx + 2);
      if (end !== -1) {
        maskedRanges.push([scanIdx, end + 2]);
        scanIdx = end + 2;
        continue;
      }
    }
    if (text[scanIdx] === '`') {
      const end = text.indexOf('`', scanIdx + 1);
      if (end !== -1) {
        maskedRanges.push([scanIdx, end + 1]);
        scanIdx = end + 1;
        continue;
      }
    }
    if (text[scanIdx] === '*' && text[scanIdx + 1] === '*' && text[scanIdx - 1] !== '/') {
      const end = text.indexOf('**', scanIdx + 2);
      if (end !== -1) {
        maskedRanges.push([scanIdx, end + 2]);
        scanIdx = end + 2;
        continue;
      }
    }
    scanIdx++;
  }
  const inMasked = (idx: number, end: number) =>
    maskedRanges.some(([s, e]) => idx < e && end > s);
  const overlapsSpan = (idx: number, end: number) =>
    spans.some((sp) => idx < sp.end && end > sp.start);

  const lowerText = text.toLowerCase();

  for (const { needle, term } of SEARCHABLE_PAIRS) {
    if (usedIds.has(term.id)) continue;
    if (spans.length >= 4) break;

    const lowerNeedle = needle.toLowerCase();
    let searchFrom = 0;
    while (searchFrom < lowerText.length) {
      const idx = lowerText.indexOf(lowerNeedle, searchFrom);
      if (idx === -1) break;
      const end = idx + needle.length;
      const before = idx > 0 ? text[idx - 1] : ' ';
      const after = end < text.length ? text[end] : ' ';
      const boundaryOk =
        !/[A-Za-z0-9_آ-ی]/.test(before) && !/[A-Za-z0-9_آ-ی]/.test(after);

      if (boundaryOk && !inMasked(idx, end) && !overlapsSpan(idx, end)) {
        usedIds.add(term.id);
        spans.push({ start: idx, end, term, matched: text.slice(idx, end) });
        break;
      }
      searchFrom = idx + 1;
    }
  }

  spans.sort((a, b) => a.start - b.start);

  if (spans.length === 0) {
    return <BidiText text={text} className={className} />;
  }

  const out: ReactNode[] = [];
  let cursor = 0;
  spans.forEach((sp, i) => {
    if (sp.start > cursor) {
      out.push(<BidiText key={`txt-${i}`} text={text.slice(cursor, sp.start)} />);
    }
    out.push(
      <TermTip key={`tip-${sp.term.id}-${i}`} term={sp.term} lang={lang}>
        {/[A-Za-z]/.test(sp.matched) ? (
          <bdi dir="ltr" className="font-code text-[0.93em]">
            {sp.matched}
          </bdi>
        ) : (
          sp.matched
        )}
      </TermTip>,
    );
    cursor = sp.end;
  });
  if (cursor < text.length) {
    out.push(<BidiText key="txt-end" text={text.slice(cursor)} />);
  }

  return <span className={className}>{out}</span>;
}
