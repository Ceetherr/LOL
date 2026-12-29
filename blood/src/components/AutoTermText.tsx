import { Fragment, type ReactNode } from 'react';
import { BLOOD_GLOSSARY } from '../data/glossary';
import { BidiText } from './BidiText';
import { TermTip } from './TermTip';

interface AutoTermRule {
  id: string;
  phrase: string;
  regex: RegExp;
}

const SKIP_PLAIN_IDS = new Set(['str', 'i64', 'bool', 'fails']);
const CASE_SENSITIVE_TERMS = new Set(['CLI', 'JSON', 'HTTP', 'GC', 'LLVM', 'LLM', 'WASM', 'Mock']);

function escapeRegex(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function buildRules(): AutoTermRule[] {
  const candidates: Array<{ id: string; phrase: string; sensitive: boolean }> = [];

  for (const entry of BLOOD_GLOSSARY) {
    if (SKIP_PLAIN_IDS.has(entry.id)) continue;
    candidates.push({
      id: entry.id,
      phrase: entry.term,
      sensitive: CASE_SENSITIVE_TERMS.has(entry.term),
    });
    if (entry.aliases) {
      for (const alias of entry.aliases) {
        if (alias.length < 3) continue;
        // Skip Persian alias auto-matching inside mixed runs; keep exact Latin/technical terms
        if (/[\u0600-\u06FF]/.test(alias)) continue;
        if (alias.toLowerCase() === 'fails' || alias.toLowerCase() === 'seeded') continue;
        candidates.push({
          id: entry.id,
          phrase: alias,
          sensitive: CASE_SENSITIVE_TERMS.has(alias),
        });
      }
    }
  }

  // Match longer phrases first (e.g., "std.rand.Seeded" before "std.rand", "exhaustive match" before "exhaustive")
  candidates.sort((a, b) => b.phrase.length - a.phrase.length);

  return candidates.map((c) => {
    const flags = c.sensitive ? 'g' : 'gi';
    const escaped = escapeRegex(c.phrase);
    return {
      id: c.id,
      phrase: c.phrase,
      // Avoid matching inside larger identifiers like "my_compiler" or "MemFsTest"
      regex: new RegExp(`(?<![A-Za-z0-9_.])${escaped}(?![A-Za-z0-9_])`, flags),
    };
  });
}

const AUTO_TERM_RULES = buildRules();

interface MatchSpan {
  start: number;
  end: number;
  termId: string;
  text: string;
}

function findFirstTermSpans(text: string, seenIds: Set<string>): MatchSpan[] {
  const spans: MatchSpan[] = [];
  const usedRanges: Array<[number, number]> = [];

  for (const rule of AUTO_TERM_RULES) {
    if (seenIds.has(rule.id)) continue;
    rule.regex.lastIndex = 0;
    let m: RegExpExecArray | null;
    while ((m = rule.regex.exec(text)) !== null) {
      const start = m.index;
      const end = start + m[0].length;
      const overlaps = usedRanges.some(([s, e]) => start < e && end > s);
      if (!overlaps) {
        spans.push({ start, end, termId: rule.id, text: m[0] });
        usedRanges.push([start, end]);
        seenIds.add(rule.id);
        break;
      }
    }
  }

  spans.sort((a, b) => a.start - b.start);
  return spans;
}

interface AutoTermTextProps {
  text: string;
  onOpenGlossary?: (term: string) => void;
  className?: string;
}

/**
 * Renders inline lesson prose preserving backticked code spans and RTL/LTR bidi
 * isolation while automatically highlighting the first occurrence per paragraph
 * of recognized glossary terms with interactive TermTip tooltips.
 */
export function AutoTermText({ text, onOpenGlossary, className }: AutoTermTextProps) {
  const seenIds = new Set<string>();
  const backtickParts = text.split(/(`[^`]+`)/g);
  const out: ReactNode[] = [];

  backtickParts.forEach((part, partIdx) => {
    if (!part) return;
    if (part.startsWith('`') && part.endsWith('`') && part.length >= 2) {
      out.push(
        <code key={`code-${partIdx}`} dir="ltr" className="blood-inline-code">
          {part.slice(1, -1)}
        </code>
      );
      return;
    }

    const spans = findFirstTermSpans(part, seenIds);
    if (spans.length === 0) {
      out.push(
        <Fragment key={`plain-${partIdx}`}>
          <BidiText text={part} />
        </Fragment>
      );
      return;
    }

    let cursor = 0;
    spans.forEach((span, spanIdx) => {
      if (span.start > cursor) {
        out.push(
          <Fragment key={`seg-${partIdx}-${spanIdx}-pre`}>
            <BidiText text={part.slice(cursor, span.start)} />
          </Fragment>
        );
      }
      out.push(
        <TermTip
          key={`tip-${partIdx}-${spanIdx}`}
          term={span.termId}
          label={span.text}
          onOpenGlossary={onOpenGlossary}
        />
      );
      cursor = span.end;
    });

    if (cursor < part.length) {
      out.push(
        <Fragment key={`seg-${partIdx}-tail`}>
          <BidiText text={part.slice(cursor)} />
        </Fragment>
      );
    }
  });

  if (className) {
    return <span className={className}>{out}</span>;
  }
  return <>{out}</>;
}
