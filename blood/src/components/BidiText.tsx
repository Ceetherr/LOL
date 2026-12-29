import { Fragment, type ReactNode } from 'react';

const PERSIAN_RE = /[\u0600-\u06FF]/;
const BACKTICK_SPLIT_RE = /(`[^`]+`)/g;

/**
 * Matches embedded Latin/code/operator runs inside Persian text so Unicode
 * bidi layout keeps arrows, braces, quotes, error codes, and English phrases
 * strictly in their true left-to-right order.
 */
const LATIN_RUN_RE =
  /(\$\{[A-Za-z0-9_.\s]+\}|"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|⌘[A-Za-z]+|\?\?|->|=>|\+=|>=|<=|==|!=|\b\d+\.\.\d+\b|[A-Za-z_.$][A-Za-z0-9_.$]*(?:\s*\([^()]*\)|\s*\{[^{}]*\})?(?:\s+[A-Za-z0-9_.$+\-*/=<>!&|?:{}()[\]]+(?:\([^()]*\)|\{[^{}]*\})?)*|(?<=\s|^)\?(?=\s|$|[،.؛:)]))/g;

function trimTrailingPunctuation(token: string): { core: string; trailing: string } {
  let core = token;
  let trailing = '';

  while (core.length > 1) {
    const last = core[core.length - 1];
    // Preserve balanced parens/braces/brackets and operators like ?? or ?
    if (last === ')' && (core.match(/\(/g)?.length ?? 0) < (core.match(/\)/g)?.length ?? 0)) {
      trailing = last + trailing;
      core = core.slice(0, -1);
      continue;
    }
    if (last === '}' && (core.match(/\{/g)?.length ?? 0) < (core.match(/\}/g)?.length ?? 0)) {
      trailing = last + trailing;
      core = core.slice(0, -1);
      continue;
    }
    if (last === ']' && (core.match(/\[/g)?.length ?? 0) < (core.match(/\]/g)?.length ?? 0)) {
      trailing = last + trailing;
      core = core.slice(0, -1);
      continue;
    }
    if (last === '.' || last === ',' || last === ':' || last === ';') {
      // Keep leading-dot variants like .Done intact, only strip trailing sentence punctuation
      if (last === '.' && core === '.') break;
      trailing = last + trailing;
      core = core.slice(0, -1);
      continue;
    }
    break;
  }

  return { core, trailing };
}

function isolateLatinSegments(text: string, keyPrefix: string): ReactNode[] {
  if (!PERSIAN_RE.test(text)) {
    return [text];
  }

  const out: ReactNode[] = [];
  let lastIndex = 0;
  LATIN_RUN_RE.lastIndex = 0;

  let match: RegExpExecArray | null;
  let idx = 0;
  while ((match = LATIN_RUN_RE.exec(text)) !== null) {
    const start = match.index;
    const rawToken = match[0];

    if (start > lastIndex) {
      out.push(text.slice(lastIndex, start));
    }

    const { core, trailing } = trimTrailingPunctuation(rawToken);
    if (core) {
      out.push(
        <bdi key={`${keyPrefix}-l-${idx}`} dir="ltr" className="blood-ltr-inline">
          {core}
        </bdi>
      );
    }
    if (trailing) {
      out.push(trailing);
    }

    lastIndex = start + rawToken.length;
    idx += 1;
  }

  if (lastIndex < text.length) {
    out.push(text.slice(lastIndex));
  }

  return out;
}

interface BidiTextProps {
  text: string;
  className?: string;
}

/**
 * Renders mixed Persian/English prose with proper Unicode bidi isolation and
 * turns inline backtick code spans into crisp LTR monospace chips.
 */
export function BidiText({ text, className }: BidiTextProps) {
  const parts = text.split(BACKTICK_SPLIT_RE);

  const content = parts.map((part, idx) => {
    if (part.startsWith('`') && part.endsWith('`') && part.length >= 2) {
      const code = part.slice(1, -1);
      return (
        <code key={`c-${idx}`} dir="ltr" className="blood-inline-code">
          {code}
        </code>
      );
    }
    if (!part) return null;
    return <Fragment key={`t-${idx}`}>{isolateLatinSegments(part, `t-${idx}`)}</Fragment>;
  });

  if (className) {
    return <span className={className}>{content}</span>;
  }
  return <>{content}</>;
}
