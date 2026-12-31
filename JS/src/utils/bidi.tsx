import React, { useState, useRef, useEffect } from 'react';
import type { GlossaryTerm, Lang } from '../types';
import { GLOSSARY_TERMS } from '../data/glossary';

type InlineToken =
  | { type: 'text'; value: string }
  | { type: 'code'; value: string }
  | { type: 'bold'; value: string };

/**
 * Single-pass tokenizer for inline code (`...`) and bold (**...**).
 * Code spans take precedence so `2 ** 3` stays literal code, while
 * **`<script>` and `</script>`** properly nests code inside bold.
 */
export function tokenizeInlineMarkdown(input: string): InlineToken[] {
  const tokens: InlineToken[] = [];
  let buf = '';
  let i = 0;

  const flushText = () => {
    if (buf) {
      tokens.push({ type: 'text', value: buf });
      buf = '';
    }
  };

  while (i < input.length) {
    // 1. Inline code span (`...` or ``...``)
    if (input[i] === '`') {
      let tickLen = 0;
      while (input[i + tickLen] === '`') tickLen += 1;
      const fence = '`'.repeat(tickLen);
      const close = input.indexOf(fence, i + tickLen);
      if (close > i + tickLen) {
        flushText();
        const rawCode = input.slice(i + tickLen, close);
        const value =
          tickLen > 1 && rawCode.startsWith(' ') && rawCode.endsWith(' ') && rawCode.trim().length > 0
            ? rawCode.slice(1, -1)
            : rawCode;
        tokens.push({ type: 'code', value });
        i = close + tickLen;
        continue;
      }
    }

    // 2. Bold span (**...**), skipping over inner backticked code while finding closing **
    if (input[i] === '*' && input[i + 1] === '*') {
      let j = i + 2;
      let close = -1;
      while (j < input.length - 1) {
        if (input[j] === '`') {
          let tickLen = 0;
          while (input[j + tickLen] === '`') tickLen += 1;
          const fence = '`'.repeat(tickLen);
          const codeEnd = input.indexOf(fence, j + tickLen);
          if (codeEnd !== -1) {
            j = codeEnd + tickLen;
            continue;
          }
        }
        if (input[j] === '*' && input[j + 1] === '*') {
          close = j;
          break;
        }
        j += 1;
      }
      if (close > i + 2) {
        flushText();
        tokens.push({ type: 'bold', value: input.slice(i + 2, close) });
        i = close + 2;
        continue;
      }
    }

    buf += input[i];
    i += 1;
  }

  flushText();
  return tokens;
}

function renderCodeChip(code: string, key: string): React.ReactNode {
  return (
    <code
      key={key}
      dir="ltr"
      className="font-mono-code text-[0.88em] text-[#e8dec5] bg-[#171717] px-1 py-0 mx-[1px] inline leading-[1.3] rounded-[2px]"
    >
      {code}
    </code>
  );
}

/**
 * Renders inline **bold** and `code` spans safely, isolating code inside
 * dir="ltr" so Persian RTL prose never scrambles operators or punctuation.
 */
export function BidiText({
  text,
  className = '',
}: {
  text: string;
  className?: string;
}) {
  const renderTokens = (input: string, prefix: string): React.ReactNode[] =>
    tokenizeInlineMarkdown(input).map((tok, idx) => {
      const key = `${prefix}-${idx}`;
      if (tok.type === 'code') {
        return renderCodeChip(tok.value, key);
      }
      if (tok.type === 'bold') {
        return (
          <strong key={key} className="font-bold text-white">
            {renderTokens(tok.value, `${key}b`)}
          </strong>
        );
      }
      return <React.Fragment key={key}>{tok.value}</React.Fragment>;
    });

  return <span className={className}>{renderTokens(text, 't')}</span>;
}

/**
 * Interactive inline glossary tooltip (TermTip)
 */
export function TermTip({
  term,
  label,
  lang,
}: {
  term: GlossaryTerm;
  label: string;
  lang: Lang;
}) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!open) return;
    const onOutside = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', onOutside);
    return () => document.removeEventListener('mousedown', onOutside);
  }, [open]);

  return (
    <span ref={wrapRef} className="relative inline">
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          setOpen((v) => !v);
        }}
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={() => setOpen(false)}
        className="inline text-[#d1bc8c] border-b border-dotted border-[#d1bc8c]/70 hover:text-[#e0ce9f] cursor-help font-inherit p-0 m-0 bg-transparent"
      >
        <bdi dir="ltr">{label}</bdi>
      </button>
      {open && (
        <span
          role="tooltip"
          dir={lang === 'fa' ? 'rtl' : 'ltr'}
          className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 z-50 w-72 max-w-[85vw] bg-[#141414] border border-[#262626] p-3 text-start block pointer-events-auto rounded-[2px]"
        >
          <span className="block text-[12px] font-bold text-[#d1bc8c] mb-1">
            <BidiText text={term.title[lang]} />
          </span>
          <span className="block text-[12px] text-[#e8dec5] leading-relaxed">
            <BidiText text={term.definition[lang]} />
          </span>
          {term.example && (
            <code
              dir="ltr"
              className="block whitespace-pre mt-2 font-mono-code text-[11px] bg-[#0a0a0a] border border-[#262626] p-2 text-[#a8a195] overflow-x-auto rounded-[2px]"
            >
              {term.example}
            </code>
          )}
        </span>
      )}
    </span>
  );
}

/**
 * Automatically highlights the first occurrence of key glossary terms
 * inside explanatory prose, renders **bold** properly, and wraps inline
 * code in <code dir="ltr">.
 */
export function AutoTermText({
  text,
  lang,
  className = '',
}: {
  text: string;
  lang: Lang;
  className?: string;
}) {
  const usedIds = new Set<string>();

  const aliasPairs: Array<{ alias: string; term: GlossaryTerm }> = [];
  GLOSSARY_TERMS.forEach((term) => {
    term.aliases.forEach((alias) => {
      if (alias.length >= 3 && !/[?.=]/.test(alias)) {
        aliasPairs.push({ alias, term });
      }
    });
  });
  aliasPairs.sort((a, b) => b.alias.length - a.alias.length);

  const annotatePlainProse = (seg: string, keyPrefix: string): React.ReactNode[] => {
    const nodes: React.ReactNode[] = [seg];
    for (const { alias, term } of aliasPairs) {
      if (usedIds.has(term.id)) continue;
      const isLatin = /^[A-Za-z0-9/\s-]+$/.test(alias);
      const escaped = alias.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const pattern = isLatin
        ? new RegExp(`\\b(${escaped})\\b`, 'i')
        : new RegExp(`(${escaped})`);

      for (let i = 0; i < nodes.length; i += 1) {
        const node = nodes[i];
        if (typeof node !== 'string') continue;
        const match = pattern.exec(node);
        if (match) {
          usedIds.add(term.id);
          const before = node.slice(0, match.index);
          const found = match[1];
          const after = node.slice(match.index + found.length);
          nodes.splice(
            i,
            1,
            before,
            <TermTip key={`${keyPrefix}-${term.id}`} term={term} label={found} lang={lang} />,
            after
          );
          break;
        }
      }
    }
    return nodes;
  };

  const renderTokens = (input: string, prefix: string): React.ReactNode[] =>
    tokenizeInlineMarkdown(input).map((tok, idx) => {
      const key = `${prefix}-${idx}`;
      if (tok.type === 'code') {
        const matched = GLOSSARY_TERMS.find(
          (t) => t.term.toLowerCase() === tok.value.toLowerCase() && !usedIds.has(t.id)
        );
        if (matched) {
          usedIds.add(matched.id);
          return <TermTip key={key} term={matched} label={tok.value} lang={lang} />;
        }
        return renderCodeChip(tok.value, key);
      }
      if (tok.type === 'bold') {
        return (
          <strong key={key} className="font-bold text-white">
            {renderTokens(tok.value, `${key}b`)}
          </strong>
        );
      }
      return <React.Fragment key={key}>{annotatePlainProse(tok.value, key)}</React.Fragment>;
    });

  return <span className={className}>{renderTokens(text, 'a')}</span>;
}
