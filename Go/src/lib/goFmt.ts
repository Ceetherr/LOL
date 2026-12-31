// Clean gofmt-style formatter for browser Go code
// Normalizes indentation (tabs -> 2 spaces or canonical tabs; let's use 2-space or tab cleanly — in web editors 2 spaces or \t; Go uses \t canonically, and CSS tab-size: 4 makes \t crisp!)
export function formatGoCode(source: string): string {
  const lines = source.replace(/\r\n/g, '\n').split('\n');
  const out: string[] = [];
  let indent = 0;
  let inBlockComment = false;
  let inRawString = false;
  let prevBlank = false;

  for (let idx = 0; idx < lines.length; idx++) {
    const rawLine = lines[idx];

    if (inRawString) {
      out.push(rawLine);
      const backticks = (rawLine.match(/`/g) || []).length;
      if (backticks % 2 === 1) inRawString = false;
      prevBlank = false;
      continue;
    }

    const trimmed = rawLine.trim();

    if (trimmed === '') {
      if (!prevBlank && out.length > 0) {
        out.push('');
        prevBlank = true;
      }
      continue;
    }
    prevBlank = false;

    if (inBlockComment) {
      out.push('\t'.repeat(indent) + trimmed);
      if (trimmed.includes('*/')) inBlockComment = false;
      continue;
    }

    // Count leading closing braces/parens
    let leadingClose = 0;
    for (let k = 0; k < trimmed.length; k++) {
      const c = trimmed[k];
      if (c === '}' || c === ')') leadingClose++;
      else break;
    }

    const lineIndent = Math.max(0, indent - leadingClose);

    // Format spacing inside non-comment, non-string code minimally
    const formattedLine = normalizeGoLineSpacing(trimmed);

    // Keep case/default aligned with switch/select
    const isCaseLine =
      formattedLine.startsWith('case ') ||
      formattedLine.startsWith('default:') ||
      formattedLine === 'default';
    const effectiveIndent = isCaseLine ? Math.max(0, lineIndent - 1) : lineIndent;

    out.push('\t'.repeat(effectiveIndent) + formattedLine);

    // Update brace/paren depth outside strings and comments
    let delta = 0;
    let inStr = false;
    let strChar = '';
    for (let k = 0; k < trimmed.length; k++) {
      const c = trimmed[k];
      const next = trimmed[k + 1];
      if (inStr) {
        if (strChar !== '`' && c === '\\') {
          k++;
          continue;
        }
        if (c === strChar) inStr = false;
        continue;
      }
      if (c === '/' && next === '/') break;
      if (c === '/' && next === '*') {
        inBlockComment = true;
        k++;
        continue;
      }
      if (c === '"' || c === "'" || c === '`') {
        inStr = true;
        strChar = c;
        continue;
      }
      if (c === '{' || c === '(') delta++;
      else if (c === '}' || c === ')') delta--;
    }

    if (inStr && strChar === '`') {
      inRawString = true;
    }

    indent = Math.max(0, indent + delta);
  }

  while (out.length > 0 && out[out.length - 1] === '') {
    out.pop();
  }

  return out.join('\n') + '\n';
}

function normalizeGoLineSpacing(line: string): string {
  // Collapse multiple spaces outside strings/comments and normalize brace spacing like `){` -> `) {`
  let res = '';
  let inStr = false;
  let strChar = '';
  for (let i = 0; i < line.length; i++) {
    const c = line[i];
    const next = line[i + 1];
    if (inStr) {
      res += c;
      if (strChar !== '`' && c === '\\' && i + 1 < line.length) {
        res += line[i + 1];
        i++;
        continue;
      }
      if (c === strChar) inStr = false;
      continue;
    }
    if (c === '/' && next === '/') {
      const comment = line.slice(i);
      if (res.length > 0 && !res.endsWith(' ')) res += ' ';
      res += comment;
      break;
    }
    if (c === '"' || c === "'" || c === '`') {
      inStr = true;
      strChar = c;
      res += c;
      continue;
    }
    if (c === ' ' || c === '\t') {
      if (res.length > 0 && !res.endsWith(' ')) res += ' ';
      continue;
    }
    if (c === '{' && res.length > 0 && !res.endsWith(' ') && !res.endsWith('(') && !res.endsWith('[') && !res.endsWith('{')) {
      res += ' {';
      continue;
    }
    res += c;
  }
  return res.trimEnd();
}
