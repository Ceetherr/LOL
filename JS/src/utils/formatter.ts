import type { ExtractedSymbol } from '../types';

/**
 * Lightweight, zero-dependency JavaScript formatter for browser playground use.
 * Normalizes trailing whitespace, indentation by brace depth, and spacing around blank lines.
 */
export function formatJavaScript(source: string): string {
  const rawLines = source.replace(/\r\n/g, '\n').split('\n');
  let indent = 0;
  let inBlockComment = false;
  let blankRun = 0;
  const out: string[] = [];

  for (const rawLine of rawLines) {
    const trimmed = rawLine.trim();

    if (!trimmed) {
      blankRun += 1;
      if (blankRun <= 1 && out.length > 0) {
        out.push('');
      }
      continue;
    }
    blankRun = 0;

    if (inBlockComment) {
      out.push(`${'  '.repeat(indent)} ${trimmed}`);
      if (trimmed.includes('*/')) inBlockComment = false;
      continue;
    }

    if (trimmed.startsWith('/*') && !trimmed.includes('*/')) {
      out.push(`${'  '.repeat(indent)}${trimmed}`);
      inBlockComment = true;
      continue;
    }

    // Dedent lines starting with closing brace/bracket
    let leadingClose = 0;
    for (const ch of trimmed) {
      if (ch === '}' || ch === ']' || ch === ')') {
        leadingClose += 1;
      } else {
        break;
      }
    }

    const lineIndent = Math.max(0, indent - leadingClose);
    out.push(`${'  '.repeat(lineIndent)}${trimmed}`);

    // Count net brace delta ignoring strings and single-line comments
    let delta = 0;
    let quote: string | null = null;
    for (let i = 0; i < trimmed.length; i += 1) {
      const ch = trimmed[i];
      const next = trimmed[i + 1];
      if (!quote && ch === '/' && next === '/') break;
      if (quote) {
        if (ch === '\\') {
          i += 1;
        } else if (ch === quote) {
          quote = null;
        }
        continue;
      }
      if (ch === '"' || ch === "'" || ch === '`') {
        quote = ch;
        continue;
      }
      if (ch === '{' || ch === '[') delta += 1;
      else if (ch === '}' || ch === ']') delta -= 1;
    }

    indent = Math.max(0, indent + delta);
  }

  return out.join('\n').trimEnd() + '\n';
}

/**
 * Extracts functions, classes, arrow functions, const, and let declarations
 * for the Playground SYMBOLS inspector tab.
 */
export function extractSymbols(source: string): ExtractedSymbol[] {
  const symbols: ExtractedSymbol[] = [];
  const lines = source.split('\n');

  lines.forEach((line, idx) => {
    const lineNum = idx + 1;
    const trimmed = line.trim();
    if (trimmed.startsWith('//') || trimmed.startsWith('*') || trimmed.startsWith('/*')) return;

    const fnMatch = trimmed.match(/^(?:export\s+)?(?:async\s+)?function\s+([A-Za-z_$][\w$]*)\s*\(/);
    if (fnMatch) {
      symbols.push({ name: fnMatch[1], kind: 'function', line: lineNum });
      return;
    }

    const classMatch = trimmed.match(/^(?:export\s+)?class\s+([A-Za-z_$][\w$]*)/);
    if (classMatch) {
      symbols.push({ name: classMatch[1], kind: 'class', line: lineNum });
      return;
    }

    const arrowMatch = trimmed.match(
      /^(?:export\s+)?(?:const|let)\s+([A-Za-z_$][\w$]*)\s*=\s*(?:async\s*)?(?:\([^)]*\)|[A-Za-z_$][\w$]*)\s*=>/
    );
    if (arrowMatch) {
      symbols.push({ name: arrowMatch[1], kind: 'arrow', line: lineNum });
      return;
    }

    const constMatch = trimmed.match(/^(?:export\s+)?const\s+([A-Za-z_$][\w$]*)\s*=/);
    if (constMatch) {
      symbols.push({ name: constMatch[1], kind: 'const', line: lineNum });
      return;
    }

    const letMatch = trimmed.match(/^(?:export\s+)?let\s+([A-Za-z_$][\w$]*)\s*(?:=|;|$)/);
    if (letMatch) {
      symbols.push({ name: letMatch[1], kind: 'let', line: lineNum });
    }
  });

  return symbols;
}
