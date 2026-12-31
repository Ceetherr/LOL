import React from 'react';

const JS_KEYWORDS = new Set([
  'const',
  'let',
  'var',
  'function',
  'return',
  'if',
  'else',
  'for',
  'while',
  'do',
  'switch',
  'case',
  'default',
  'break',
  'continue',
  'new',
  'class',
  'extends',
  'super',
  'this',
  'try',
  'catch',
  'finally',
  'throw',
  'async',
  'await',
  'import',
  'export',
  'from',
  'of',
  'in',
  'typeof',
  'instanceof',
  'void',
  'delete',
]);

const JS_LITERALS = new Set(['true', 'false', 'null', 'undefined', 'NaN', 'Infinity']);

const JS_BUILTINS = new Set([
  'console',
  'Math',
  'Array',
  'Object',
  'String',
  'Number',
  'BigInt',
  'Symbol',
  'Boolean',
  'JSON',
  'Date',
  'Promise',
  'Map',
  'Set',
  'Intl',
  'Error',
  'TypeError',
  'ReferenceError',
  'SyntaxError',
  'RangeError',
  'RegExp',
  'document',
  'window',
  'localStorage',
  'setTimeout',
  'setInterval',
  'clearTimeout',
  'clearInterval',
  'fetch',
  'parseInt',
  'parseFloat',
  'isNaN',
  'assert',
  'expect',
  'log',
  'warn',
  'error',
  'table',
  'map',
  'filter',
  'reduce',
  'forEach',
  'find',
  'some',
  'every',
  'includes',
  'push',
  'pop',
  'slice',
  'splice',
  'join',
  'split',
  'trim',
  'toUpperCase',
  'toLowerCase',
  'replace',
  'keys',
  'values',
  'entries',
  'assign',
  'parse',
  'stringify',
  'querySelector',
  'querySelectorAll',
  'getElementById',
  'createElement',
  'appendChild',
  'addEventListener',
  'preventDefault',
  'classList',
  'textContent',
  'innerHTML',
  'value',
  'length',
  'round',
  'floor',
  'ceil',
  'random',
  'max',
  'min',
  'abs',
]);

interface Token {
  type: 'kw' | 'id' | 'builtin' | 'lit' | 'comment' | 'plain';
  text: string;
}

const TOKEN_COLORS: Record<Token['type'], string> = {
  kw: '#d1bc8c',
  id: '#ffffff',
  builtin: '#a8a195',
  lit: '#e8dec5',
  comment: '#686868',
  plain: '#d4d4d4',
};

function tokenizeJS(code: string): Token[] {
  const tokens: Token[] = [];
  let i = 0;
  const n = code.length;

  while (i < n) {
    const ch = code[i];
    const next = code[i + 1];

    // Single-line comment
    if (ch === '/' && next === '/') {
      let end = code.indexOf('\n', i);
      if (end === -1) end = n;
      tokens.push({ type: 'comment', text: code.slice(i, end) });
      i = end;
      continue;
    }

    // Multi-line comment
    if (ch === '/' && next === '*') {
      let end = code.indexOf('*/', i + 2);
      end = end === -1 ? n : end + 2;
      tokens.push({ type: 'comment', text: code.slice(i, end) });
      i = end;
      continue;
    }

    // String / template literal
    if (ch === '"' || ch === "'" || ch === '`') {
      const quote = ch;
      let j = i + 1;
      while (j < n) {
        if (code[j] === '\\') {
          j += 2;
          continue;
        }
        if (code[j] === quote) {
          j += 1;
          break;
        }
        j += 1;
      }
      tokens.push({ type: 'lit', text: code.slice(i, j) });
      i = j;
      continue;
    }

    // Numbers
    if (/[0-9]/.test(ch)) {
      let j = i + 1;
      while (j < n && /[0-9._eExXbBoO]/.test(code[j])) j += 1;
      tokens.push({ type: 'lit', text: code.slice(i, j) });
      i = j;
      continue;
    }

    // Identifiers / keywords
    if (/[A-Za-z_$]/.test(ch)) {
      let j = i + 1;
      while (j < n && /[A-Za-z0-9_$]/.test(code[j])) j += 1;
      const word = code.slice(i, j);
      if (JS_KEYWORDS.has(word)) {
        tokens.push({ type: 'kw', text: word });
      } else if (JS_LITERALS.has(word)) {
        tokens.push({ type: 'lit', text: word });
      } else if (JS_BUILTINS.has(word)) {
        tokens.push({ type: 'builtin', text: word });
      } else {
        tokens.push({ type: 'id', text: word });
      }
      i = j;
      continue;
    }

    // Operators & punctuation
    let j = i + 1;
    if (ch === '=' && next === '>') {
      tokens.push({ type: 'kw', text: '=>' });
      i += 2;
      continue;
    }
    if (/[=!<>+\-*/%&|^~?:.]/.test(ch)) {
      while (j < n && /[=!<>+\-*/%&|^~?:]/.test(code[j]) && j - i < 3) j += 1;
      tokens.push({ type: 'plain', text: code.slice(i, j) });
      i = j;
      continue;
    }

    tokens.push({ type: 'plain', text: ch });
    i += 1;
  }

  return tokens;
}

function tokenizeMarkup(code: string, lang: 'html' | 'css'): Token[] {
  const tokens: Token[] = [];
  if (lang === 'html') {
    const regex = /(<!--[\s\S]*?-->|<\/?[a-zA-Z0-9-]+|\/?>|"(?:\\.|[^"])*"|'(?:\\.|[^'])*'|[a-zA-Z-]+(?==))/g;
    let last = 0;
    let match: RegExpExecArray | null;
    while ((match = regex.exec(code)) !== null) {
      if (match.index > last) {
        tokens.push({ type: 'plain', text: code.slice(last, match.index) });
      }
      const text = match[0];
      if (text.startsWith('<!--')) tokens.push({ type: 'comment', text });
      else if (text.startsWith('<') || text === '>' || text === '/>') tokens.push({ type: 'kw', text });
      else if (text.startsWith('"') || text.startsWith("'")) tokens.push({ type: 'lit', text });
      else tokens.push({ type: 'builtin', text });
      last = regex.lastIndex;
    }
    if (last < code.length) tokens.push({ type: 'plain', text: code.slice(last) });
    return tokens;
  }

  // CSS
  const regex = /(\/\*[\s\S]*?\*\/|#[0-9a-fA-F]{3,8}|[0-9.]+(?:px|rem|em|%|vh|vw|ms|s)?|[a-z-]+(?=\s*:)|"(?:\\.|[^"])*")/g;
  let last = 0;
  let match: RegExpExecArray | null;
  while ((match = regex.exec(code)) !== null) {
    if (match.index > last) {
      tokens.push({ type: 'plain', text: code.slice(last, match.index) });
    }
    const text = match[0];
    if (text.startsWith('/*')) tokens.push({ type: 'comment', text });
    else if (text.startsWith('#') || /^[0-9]/.test(text) || text.startsWith('"')) tokens.push({ type: 'lit', text });
    else tokens.push({ type: 'kw', text });
    last = regex.lastIndex;
  }
  if (last < code.length) tokens.push({ type: 'plain', text: code.slice(last) });
  return tokens;
}

export function HighlightedCode({
  code,
  language = 'js',
}: {
  code: string;
  language?: 'js' | 'html' | 'css' | 'python';
}) {
  const tokens =
    language === 'html' || language === 'css'
      ? tokenizeMarkup(code, language)
      : tokenizeJS(code);

  return (
    <>
      {tokens.map((tok, idx) => (
        <span
          key={idx}
          style={{
            color: TOKEN_COLORS[tok.type],
            fontStyle: tok.type === 'comment' ? 'italic' : 'normal',
          }}
        >
          {tok.text}
        </span>
      ))}
    </>
  );
}

export function CodeBlock({
  code,
  language = 'js',
  className = '',
  showLineNumbers = false,
  borderless = false,
}: {
  code: string;
  language?: 'js' | 'html' | 'css' | 'python';
  className?: string;
  showLineNumbers?: boolean;
  borderless?: boolean;
}) {
  const lines = code.replace(/\n$/, '').split('\n');
  return (
    <pre
      dir="ltr"
      className={`font-mono-code text-[12.5px] leading-[1.65] overflow-x-auto bg-[#141414] ${
        borderless ? '' : 'border border-[#262626]'
      } p-3.5 m-0 ${className}`}
    >
      {showLineNumbers ? (
        <code className="block">
          {lines.map((line, i) => (
            <div key={i} className="flex gap-4">
              <span className="select-none text-[#686868] w-6 shrink-0 text-right tabular-nums">
                {i + 1}
              </span>
              <span className="flex-1 whitespace-pre">
                <HighlightedCode code={line || ' '} language={language} />
              </span>
            </div>
          ))}
        </code>
      ) : (
        <code className="block whitespace-pre">
          <HighlightedCode code={code.replace(/\n$/, '')} language={language} />
        </code>
      )}
    </pre>
  );
}
