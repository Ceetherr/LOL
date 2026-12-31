export type TokenKind =
  | 'keyword'
  | 'type'
  | 'string'
  | 'number'
  | 'comment'
  | 'operator'
  | 'ident'
  | 'whitespace';

export interface HighlightToken {
  kind: TokenKind;
  text: string;
}

const KEYWORDS = new Set([
  'package',
  'import',
  'func',
  'go',
  'chan',
  'select',
  'defer',
  'return',
  'range',
  'struct',
  'interface',
  'type',
  'var',
  'const',
  'if',
  'else',
  'for',
  'switch',
  'case',
  'default',
  'map',
  'break',
  'continue',
  'fallthrough',
  'goto',
]);

const TYPES_AND_BUILTINS = new Set([
  'int',
  'int8',
  'int16',
  'int32',
  'int64',
  'uint',
  'uint8',
  'uint16',
  'uint32',
  'uint64',
  'uintptr',
  'float32',
  'float64',
  'complex64',
  'complex128',
  'string',
  'bool',
  'byte',
  'rune',
  'error',
  'any',
  'fmt',
  'strings',
  'strconv',
  'sort',
  'slices',
  'maps',
  'errors',
  'sync',
  'time',
  'math',
  'testing',
  'utf8',
  'len',
  'cap',
  'append',
  'make',
  'new',
  'copy',
  'delete',
  'close',
  'clear',
  'min',
  'max',
  'panic',
  'recover',
  'print',
  'println',
  'iota',
]);

const LITERALS = new Set(['true', 'false', 'nil']);

export function tokenizeGoForHighlight(code: string): HighlightToken[] {
  const tokens: HighlightToken[] = [];
  let i = 0;
  const n = code.length;

  while (i < n) {
    const ch = code[i];

    // Whitespace
    if (ch === ' ' || ch === '\t' || ch === '\n' || ch === '\r') {
      let j = i + 1;
      while (j < n && (code[j] === ' ' || code[j] === '\t' || code[j] === '\n' || code[j] === '\r')) {
        j++;
      }
      tokens.push({ kind: 'whitespace', text: code.slice(i, j) });
      i = j;
      continue;
    }

    // Line comment
    if (ch === '/' && code[i + 1] === '/') {
      let j = i + 2;
      while (j < n && code[j] !== '\n') j++;
      tokens.push({ kind: 'comment', text: code.slice(i, j) });
      i = j;
      continue;
    }

    // Block comment
    if (ch === '/' && code[i + 1] === '*') {
      let j = i + 2;
      while (j < n && !(code[j] === '*' && code[j + 1] === '/')) j++;
      if (j < n) j += 2;
      tokens.push({ kind: 'comment', text: code.slice(i, j) });
      i = j;
      continue;
    }

    // Interpreted string
    if (ch === '"') {
      let j = i + 1;
      while (j < n) {
        if (code[j] === '\\') {
          j += 2;
          continue;
        }
        if (code[j] === '"' || code[j] === '\n') {
          if (code[j] === '"') j++;
          break;
        }
        j++;
      }
      tokens.push({ kind: 'string', text: code.slice(i, j) });
      i = j;
      continue;
    }

    // Raw string
    if (ch === '`') {
      let j = i + 1;
      while (j < n && code[j] !== '`') j++;
      if (j < n) j++;
      tokens.push({ kind: 'string', text: code.slice(i, j) });
      i = j;
      continue;
    }

    // Rune literal
    if (ch === "'") {
      let j = i + 1;
      while (j < n) {
        if (code[j] === '\\') {
          j += 2;
          continue;
        }
        if (code[j] === "'" || code[j] === '\n') {
          if (code[j] === "'") j++;
          break;
        }
        j++;
      }
      tokens.push({ kind: 'string', text: code.slice(i, j) });
      i = j;
      continue;
    }

    // Number
    if (
      (ch >= '0' && ch <= '9') ||
      (ch === '.' && i + 1 < n && code[i + 1] >= '0' && code[i + 1] <= '9')
    ) {
      let j = i + 1;
      while (j < n && /[0-9a-fA-FxXbBoO_.]/.test(code[j])) {
        if ((code[j] === 'e' || code[j] === 'E') && (code[j + 1] === '+' || code[j + 1] === '-')) {
          j += 2;
          continue;
        }
        j++;
      }
      tokens.push({ kind: 'number', text: code.slice(i, j) });
      i = j;
      continue;
    }

    // Identifier / Keyword
    if (/[a-zA-Z_]/.test(ch)) {
      let j = i + 1;
      while (j < n && /[a-zA-Z0-9_]/.test(code[j])) j++;
      const word = code.slice(i, j);
      if (KEYWORDS.has(word)) {
        tokens.push({ kind: 'keyword', text: word });
      } else if (TYPES_AND_BUILTINS.has(word)) {
        tokens.push({ kind: 'type', text: word });
      } else if (LITERALS.has(word)) {
        tokens.push({ kind: 'number', text: word });
      } else {
        tokens.push({ kind: 'ident', text: word });
      }
      i = j;
      continue;
    }

    // Multi-char operators
    const three = code.slice(i, i + 3);
    if (three === '...' || three === '<<=' || three === '>>=' || three === '&^=') {
      tokens.push({ kind: 'operator', text: three });
      i += 3;
      continue;
    }
    const two = code.slice(i, i + 2);
    if (
      two === ':=' ||
      two === '<-' ||
      two === '==' ||
      two === '!=' ||
      two === '<=' ||
      two === '>=' ||
      two === '&&' ||
      two === '||' ||
      two === '<<' ||
      two === '>>' ||
      two === '&^' ||
      two === '+=' ||
      two === '-=' ||
      two === '*=' ||
      two === '/=' ||
      two === '%=' ||
      two === '++' ||
      two === '--'
    ) {
      tokens.push({ kind: 'operator', text: two });
      i += 2;
      continue;
    }

    tokens.push({ kind: 'operator', text: ch });
    i++;
  }

  return tokens;
}

export function tokenClassName(kind: TokenKind): string {
  switch (kind) {
    case 'keyword':
      return 'text-[#5ea4b8]';
    case 'type':
      return 'text-[#a8a195]';
    case 'string':
    case 'number':
      return 'text-[#d1bc8c]';
    case 'comment':
      return 'text-[#686868] italic';
    case 'operator':
      return 'text-[#8a8a8a]';
    case 'ident':
      return 'text-white';
    default:
      return '';
  }
}
