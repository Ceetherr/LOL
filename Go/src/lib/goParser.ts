import type { Diagnostic, SymbolInfo } from '../types';

export type TokType =
  | 'IDENT'
  | 'INT'
  | 'FLOAT'
  | 'STRING'
  | 'RUNE'
  | 'KW'
  | 'OP'
  | 'SEMI'
  | 'EOF';

export interface Token {
  type: TokType;
  value: string;
  line: number;
  col: number;
}

const GO_KEYWORDS = new Set([
  'break',
  'case',
  'chan',
  'const',
  'continue',
  'default',
  'defer',
  'else',
  'fallthrough',
  'for',
  'func',
  'go',
  'goto',
  'if',
  'import',
  'interface',
  'map',
  'package',
  'range',
  'return',
  'select',
  'struct',
  'switch',
  'type',
  'var',
]);

function shouldInsertSemi(prev: Token | undefined): boolean {
  if (!prev) return false;
  if (prev.type === 'IDENT' || prev.type === 'INT' || prev.type === 'FLOAT' || prev.type === 'STRING' || prev.type === 'RUNE') {
    return true;
  }
  if (prev.type === 'KW') {
    return prev.value === 'break' || prev.value === 'continue' || prev.value === 'fallthrough' || prev.value === 'return';
  }
  if (prev.type === 'OP') {
    return prev.value === '++' || prev.value === '--' || prev.value === ')' || prev.value === ']' || prev.value === '}';
  }
  return false;
}

export function lexGo(source: string): { tokens: Token[]; errors: Diagnostic[] } {
  const tokens: Token[] = [];
  const errors: Diagnostic[] = [];
  let i = 0;
  let line = 1;
  let col = 1;
  const n = source.length;

  const pushTok = (type: TokType, value: string, tokLine: number, tokCol: number) => {
    tokens.push({ type, value, line: tokLine, col: tokCol });
  };

  while (i < n) {
    const ch = source[i];

    if (ch === '\r') {
      i++;
      continue;
    }

    if (ch === '\n') {
      if (shouldInsertSemi(tokens[tokens.length - 1])) {
        pushTok('SEMI', ';', line, col);
      }
      i++;
      line++;
      col = 1;
      continue;
    }

    if (ch === ' ' || ch === '\t') {
      i++;
      col++;
      continue;
    }

    // Line comment
    if (ch === '/' && source[i + 1] === '/') {
      while (i < n && source[i] !== '\n') {
        i++;
        col++;
      }
      continue;
    }

    // Block comment
    if (ch === '/' && source[i + 1] === '*') {
      const startLine = line;
      const startCol = col;
      let sawNewline = false;
      i += 2;
      col += 2;
      while (i < n && !(source[i] === '*' && source[i + 1] === '/')) {
        if (source[i] === '\n') {
          sawNewline = true;
          line++;
          col = 1;
        } else {
          col++;
        }
        i++;
      }
      if (i >= n) {
        errors.push({
          line: startLine,
          col: startCol,
          severity: 'error',
          code: 'UNCLOSED_COMMENT',
          messageEn: 'comment not terminated',
          messageFa: 'کامنت بلوکی /* */ بسته نشده است',
        });
      } else {
        i += 2;
        col += 2;
        if (sawNewline && shouldInsertSemi(tokens[tokens.length - 1])) {
          pushTok('SEMI', ';', line, col);
        }
      }
      continue;
    }

    const tokLine = line;
    const tokCol = col;

    // Interpreted string
    if (ch === '"') {
      let val = '';
      i++;
      col++;
      let closed = false;
      while (i < n) {
        const c = source[i];
        if (c === '\n') break;
        if (c === '"') {
          closed = true;
          i++;
          col++;
          break;
        }
        if (c === '\\') {
          i++;
          col++;
          if (i >= n) break;
          const esc = source[i];
          if (esc === 'n') val += '\n';
          else if (esc === 't') val += '\t';
          else if (esc === 'r') val += '\r';
          else if (esc === '\\') val += '\\';
          else if (esc === '"') val += '"';
          else if (esc === 'a') val += '\x07';
          else if (esc === 'b') val += '\b';
          else if (esc === 'f') val += '\f';
          else if (esc === 'v') val += '\v';
          else if (esc === 'x' && i + 2 < n) {
            const hex = source.slice(i + 1, i + 3);
            const code = parseInt(hex, 16);
            if (!Number.isNaN(code)) {
              val += String.fromCharCode(code);
              i += 2;
              col += 2;
            } else {
              val += esc;
            }
          } else if (esc === 'u' && i + 4 < n) {
            const hex = source.slice(i + 1, i + 5);
            const code = parseInt(hex, 16);
            if (!Number.isNaN(code)) {
              val += String.fromCodePoint(code);
              i += 4;
              col += 4;
            } else {
              val += esc;
            }
          } else {
            val += esc;
          }
          i++;
          col++;
          continue;
        }
        val += c;
        i++;
        col++;
      }
      if (!closed) {
        errors.push({
          line: tokLine,
          col: tokCol,
          severity: 'error',
          code: 'UNCLOSED_STRING',
          messageEn: 'string literal not terminated',
          messageFa: 'رشته متنی با " بسته نشده است',
        });
      }
      pushTok('STRING', val, tokLine, tokCol);
      continue;
    }

    // Raw string
    if (ch === '`') {
      let val = '';
      i++;
      col++;
      let closed = false;
      while (i < n) {
        const c = source[i];
        if (c === '`') {
          closed = true;
          i++;
          col++;
          break;
        }
        if (c === '\n') {
          line++;
          col = 1;
        } else {
          col++;
        }
        if (c !== '\r') val += c;
        i++;
      }
      if (!closed) {
        errors.push({
          line: tokLine,
          col: tokCol,
          severity: 'error',
          code: 'UNCLOSED_RAW_STRING',
          messageEn: 'raw string literal not terminated',
          messageFa: 'رشته خام با ` بسته نشده است',
        });
      }
      pushTok('STRING', val, tokLine, tokCol);
      continue;
    }

    // Rune literal
    if (ch === "'") {
      let val = '';
      i++;
      col++;
      let closed = false;
      while (i < n) {
        const c = source[i];
        if (c === '\n') break;
        if (c === "'") {
          closed = true;
          i++;
          col++;
          break;
        }
        if (c === '\\') {
          i++;
          col++;
          if (i >= n) break;
          const esc = source[i];
          if (esc === 'n') val += '\n';
          else if (esc === 't') val += '\t';
          else if (esc === 'r') val += '\r';
          else if (esc === '\\') val += '\\';
          else if (esc === "'") val += "'";
          else val += esc;
          i++;
          col++;
          continue;
        }
        val += c;
        i++;
        col++;
      }
      if (!closed) {
        errors.push({
          line: tokLine,
          col: tokCol,
          severity: 'error',
          code: 'UNCLOSED_RUNE',
          messageEn: 'rune literal not terminated',
          messageFa: 'کاراکتر rune با \' بسته نشده است',
        });
      }
      pushTok('RUNE', val, tokLine, tokCol);
      continue;
    }

    // Numbers
    if ((ch >= '0' && ch <= '9') || (ch === '.' && i + 1 < n && source[i + 1] >= '0' && source[i + 1] <= '9')) {
      let j = i;
      let isFloat = ch === '.';
      if (ch === '0' && (source[i + 1] === 'x' || source[i + 1] === 'X' || source[i + 1] === 'b' || source[i + 1] === 'B' || source[i + 1] === 'o' || source[i + 1] === 'O')) {
        j += 2;
        while (j < n && /[0-9a-fA-F_]/.test(source[j])) j++;
      } else {
        while (j < n && /[0-9_]/.test(source[j])) j++;
        if (j < n && source[j] === '.' && source[j + 1] !== '.') {
          isFloat = true;
          j++;
          while (j < n && /[0-9_]/.test(source[j])) j++;
        }
        if (j < n && (source[j] === 'e' || source[j] === 'E')) {
          isFloat = true;
          j++;
          if (j < n && (source[j] === '+' || source[j] === '-')) j++;
          while (j < n && /[0-9_]/.test(source[j])) j++;
        }
      }
      const raw = source.slice(i, j).replace(/_/g, '');
      col += j - i;
      i = j;
      pushTok(isFloat ? 'FLOAT' : 'INT', raw, tokLine, tokCol);
      continue;
    }

    // Identifiers and keywords
    if (/[a-zA-Z_]/.test(ch)) {
      let j = i + 1;
      while (j < n && /[a-zA-Z0-9_]/.test(source[j])) j++;
      const word = source.slice(i, j);
      col += j - i;
      i = j;
      pushTok(GO_KEYWORDS.has(word) ? 'KW' : 'IDENT', word, tokLine, tokCol);
      continue;
    }

    // 3-char operators
    const three = source.slice(i, i + 3);
    if (three === '...' || three === '<<=' || three === '>>=' || three === '&^=') {
      pushTok('OP', three, tokLine, tokCol);
      i += 3;
      col += 3;
      continue;
    }

    // 2-char operators
    const two = source.slice(i, i + 2);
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
      two === '&=' ||
      two === '|=' ||
      two === '^=' ||
      two === '++' ||
      two === '--'
    ) {
      pushTok('OP', two, tokLine, tokCol);
      i += 2;
      col += 2;
      continue;
    }

    if (ch === ';') {
      pushTok('SEMI', ';', tokLine, tokCol);
      i++;
      col++;
      continue;
    }

    pushTok('OP', ch, tokLine, tokCol);
    i++;
    col++;
  }

  if (shouldInsertSemi(tokens[tokens.length - 1])) {
    pushTok('SEMI', ';', line, col);
  }
  pushTok('EOF', '', line, col);

  return { tokens, errors };
}

// ==================== AST DEFINITIONS ====================

export type TypeExpr =
  | { kind: 'named'; pkg?: string; name: string }
  | { kind: 'ptr'; elem: TypeExpr }
  | { kind: 'slice'; elem: TypeExpr }
  | { kind: 'array'; len: number | null; elem: TypeExpr } // null = [...]
  | { kind: 'map'; key: TypeExpr; val: TypeExpr }
  | { kind: 'chan'; dir: 'both' | 'send' | 'recv'; elem: TypeExpr }
  | { kind: 'func'; params: TypeExpr[]; returns: TypeExpr[] }
  | { kind: 'struct'; fields: StructFieldDecl[] }
  | { kind: 'interface'; methods: InterfaceMethodDecl[] };

export interface ParamDecl {
  names: string[];
  type: TypeExpr;
  variadic?: boolean;
  line?: number;
}

export interface StructFieldDecl {
  name: string; // empty string if embedded
  type: TypeExpr;
  embedded?: boolean;
  tag?: string;
}

export interface InterfaceMethodDecl {
  name: string;
  params: ParamDecl[];
  returns: ParamDecl[];
}

export interface ImportSpec {
  alias?: string;
  path: string;
  line: number;
}

export interface VarSpec {
  names: string[];
  type?: TypeExpr;
  values?: Expr[];
  line: number;
}

export interface ConstSpec {
  names: string[];
  type?: TypeExpr;
  values?: Expr[];
  line: number;
}

export interface FuncDecl {
  kind: 'func';
  name: string;
  recv?: ParamDecl;
  params: ParamDecl[];
  returns: ParamDecl[];
  body?: BlockStmt;
  line: number;
}

export interface TypeDecl {
  kind: 'type';
  name: string;
  type: TypeExpr;
  isAlias?: boolean;
  line: number;
}

export interface VarDecl {
  kind: 'var';
  specs: VarSpec[];
  line: number;
}

export interface ConstDecl {
  kind: 'const';
  specs: ConstSpec[];
  line: number;
}

export type TopDecl = FuncDecl | TypeDecl | VarDecl | ConstDecl;

export interface GoFileAST {
  fileName: string;
  packageName: string;
  imports: ImportSpec[];
  decls: TopDecl[];
}

export interface BlockStmt {
  kind: 'block';
  stmts: Stmt[];
  line: number;
}

export type Stmt =
  | BlockStmt
  | { kind: 'var'; specs: VarSpec[]; line: number }
  | { kind: 'const'; specs: ConstSpec[]; line: number }
  | { kind: 'type'; name: string; type: TypeExpr; line: number }
  | { kind: 'assign'; op: string; lhs: Expr[]; rhs: Expr[]; line: number }
  | { kind: 'incdec'; op: '++' | '--'; target: Expr; line: number }
  | { kind: 'expr'; expr: Expr; line: number }
  | { kind: 'send'; chan: Expr; val: Expr; line: number }
  | { kind: 'return'; results: Expr[]; line: number }
  | { kind: 'if'; init?: Stmt; cond: Expr; then: BlockStmt; elseStmt?: Stmt; line: number }
  | { kind: 'for'; init?: Stmt; cond?: Expr; post?: Stmt; body: BlockStmt; line: number }
  | { kind: 'range'; key?: Expr; val?: Expr; define: boolean; iterable: Expr; body: BlockStmt; line: number }
  | { kind: 'switch'; init?: Stmt; tag?: Expr; cases: SwitchCase[]; line: number }
  | { kind: 'select'; cases: SelectCase[]; line: number }
  | { kind: 'defer'; call: Expr; line: number }
  | { kind: 'go'; call: Expr; line: number }
  | { kind: 'break'; line: number }
  | { kind: 'continue'; line: number }
  | { kind: 'empty'; line: number };

export interface SwitchCase {
  exprs: Expr[] | null; // null = default
  stmts: Stmt[];
  line: number;
}

export interface SelectCase {
  comm?:
    | { kind: 'send'; chan: Expr; val: Expr }
    | { kind: 'recv'; lhs?: Expr[]; define?: boolean; chan: Expr };
  stmts: Stmt[];
  line: number;
}

export type Expr =
  | { kind: 'ident'; name: string; line: number }
  | { kind: 'int'; value: number; line: number }
  | { kind: 'float'; value: number; line: number }
  | { kind: 'string'; value: string; line: number }
  | { kind: 'rune'; value: number; char: string; line: number }
  | { kind: 'unary'; op: string; expr: Expr; line: number }
  | { kind: 'binary'; op: string; left: Expr; right: Expr; line: number }
  | { kind: 'call'; callee: Expr; args: Expr[]; spread?: boolean; line: number }
  | { kind: 'selector'; target: Expr; field: string; line: number }
  | { kind: 'index'; target: Expr; index: Expr; line: number }
  | { kind: 'slice'; target: Expr; low?: Expr; high?: Expr; max?: Expr; line: number }
  | { kind: 'typeAssert'; target: Expr; assertType: TypeExpr; line: number }
  | { kind: 'compositeLit'; type?: TypeExpr; elements: CompositeElem[]; line: number }
  | { kind: 'funcLit'; params: ParamDecl[]; returns: ParamDecl[]; body: BlockStmt; line: number }
  | { kind: 'typeArg'; type: TypeExpr; line: number }; // used in make([]int, 3) or new(User)

export interface CompositeElem {
  key?: Expr | string;
  val: Expr;
}

export function formatTypeExpr(t: TypeExpr): string {
  switch (t.kind) {
    case 'named':
      return t.pkg ? `${t.pkg}.${t.name}` : t.name;
    case 'ptr':
      return `*${formatTypeExpr(t.elem)}`;
    case 'slice':
      return `[]${formatTypeExpr(t.elem)}`;
    case 'array':
      return `[${t.len === null ? '...' : t.len}]${formatTypeExpr(t.elem)}`;
    case 'map':
      return `map[${formatTypeExpr(t.key)}]${formatTypeExpr(t.val)}`;
    case 'chan':
      if (t.dir === 'send') return `chan<- ${formatTypeExpr(t.elem)}`;
      if (t.dir === 'recv') return `<-chan ${formatTypeExpr(t.elem)}`;
      return `chan ${formatTypeExpr(t.elem)}`;
    case 'func':
      return `func(${t.params.map(formatTypeExpr).join(', ')})`;
    case 'struct':
      return 'struct{...}';
    case 'interface':
      return t.methods.length === 0 ? 'any' : 'interface{...}';
  }
}

// ==================== PARSER ====================

class Parser {
  private pos = 0;
  public errors: Diagnostic[] = [];
  private disallowBraceLit = false;

  constructor(private tokens: Token[], private fileName: string) {}

  private cur(): Token {
    return this.tokens[this.pos] ?? this.tokens[this.tokens.length - 1];
  }

  private peek(offset = 1): Token {
    return this.tokens[this.pos + offset] ?? this.tokens[this.tokens.length - 1];
  }

  private at(type: TokType, val?: string): boolean {
    const t = this.cur();
    if (t.type !== type) return false;
    return val === undefined || t.value === val;
  }

  private eat(type: TokType, val?: string): Token | null {
    if (this.at(type, val)) {
      const t = this.cur();
      this.pos++;
      return t;
    }
    return null;
  }

  private expect(type: TokType, val?: string, msgEn?: string, msgFa?: string): Token {
    const t = this.cur();
    if (this.at(type, val)) {
      this.pos++;
      return t;
    }
    this.addError(
      t.line,
      t.col,
      'SYNTAX_ERROR',
      msgEn || `expected '${val ?? type}', found '${t.value || t.type}'`,
      msgFa || `انتظار '${val ?? type}' می‌رفت، اما '${t.value || t.type}' دیده شد`
    );
    return t;
  }

  private addError(line: number, col: number, code: string, messageEn: string, messageFa: string) {
    if (this.errors.length > 0 && this.errors[this.errors.length - 1].line === line) return;
    this.errors.push({ line, col, severity: 'error', code, messageEn, messageFa });
  }

  private skipSemi() {
    while (this.at('SEMI')) this.pos++;
  }

  private syncToTop() {
    while (!this.at('EOF')) {
      if (this.at('KW', 'func') || this.at('KW', 'var') || this.at('KW', 'const') || this.at('KW', 'type') || this.at('KW', 'import')) {
        return;
      }
      this.pos++;
    }
  }

  public parseFile(): GoFileAST {
    let packageName = 'main';
    const imports: ImportSpec[] = [];
    const decls: TopDecl[] = [];

    this.skipSemi();
    if (this.at('KW', 'package')) {
      this.pos++;
      const id = this.expect('IDENT', undefined, 'expected package name', 'نام پکیج مشخص نشده است');
      packageName = id.value || 'main';
      this.skipSemi();
    } else if (!this.at('EOF')) {
      const t = this.cur();
      this.addError(
        t.line,
        t.col,
        'MISSING_PACKAGE',
        "expected 'package', found '" + (t.value || t.type) + "'",
        "فایل Go باید با 'package main' شروع شود"
      );
    }

    while (this.at('KW', 'import')) {
      this.parseImportDecl(imports);
      this.skipSemi();
    }

    while (!this.at('EOF')) {
      this.skipSemi();
      if (this.at('EOF')) break;
      if (this.at('KW', 'func')) {
        decls.push(this.parseFuncDecl());
      } else if (this.at('KW', 'var')) {
        decls.push(this.parseVarDecl());
      } else if (this.at('KW', 'const')) {
        decls.push(this.parseConstDecl());
      } else if (this.at('KW', 'type')) {
        decls.push(this.parseTypeDecl());
      } else if (this.at('KW', 'import')) {
        this.parseImportDecl(imports);
      } else {
        const t = this.cur();
        this.addError(
          t.line,
          t.col,
          'NON_DECL_OUTSIDE_FUNC',
          'syntax error: non-declaration statement outside function body',
          'خطای نحوی: دستور اجرایی نمی‌تواند بیرون از بدنه تابع نوشته شود'
        );
        this.pos++;
        this.syncToTop();
      }
      this.skipSemi();
    }

    return {
      fileName: this.fileName,
      packageName,
      imports,
      decls,
    };
  }

  private parseImportDecl(out: ImportSpec[]) {
    this.pos++; // import
    if (this.eat('OP', '(')) {
      this.skipSemi();
      while (!this.at('OP', ')') && !this.at('EOF')) {
        out.push(this.parseImportSpec());
        this.skipSemi();
      }
      this.expect('OP', ')');
    } else {
      out.push(this.parseImportSpec());
    }
  }

  private parseImportSpec(): ImportSpec {
    const line = this.cur().line;
    let alias: string | undefined;
    if (this.at('IDENT') || this.at('OP', '.')) {
      alias = this.cur().value;
      this.pos++;
    }
    const str = this.expect('STRING', undefined, 'expected import path string', 'مسیر import باید در کوتیشن باشد');
    return { alias, path: str.value, line };
  }

  private parseVarDecl(): VarDecl {
    const line = this.cur().line;
    this.pos++; // var
    const specs: VarSpec[] = [];
    if (this.eat('OP', '(')) {
      this.skipSemi();
      while (!this.at('OP', ')') && !this.at('EOF')) {
        specs.push(this.parseVarSpec());
        this.skipSemi();
      }
      this.expect('OP', ')');
    } else {
      specs.push(this.parseVarSpec());
    }
    return { kind: 'var', specs, line };
  }

  private parseVarSpec(): VarSpec {
    const line = this.cur().line;
    const names: string[] = [];
    names.push(this.expect('IDENT').value || '_');
    while (this.eat('OP', ',')) {
      names.push(this.expect('IDENT').value || '_');
    }
    let type: TypeExpr | undefined;
    if (!this.at('OP', '=') && !this.at('SEMI') && !this.at('OP', ')') && !this.at('EOF')) {
      type = this.parseType();
    }
    let values: Expr[] | undefined;
    if (this.eat('OP', '=')) {
      values = this.parseExprList();
    }
    return { names, type, values, line };
  }

  private parseConstDecl(): ConstDecl {
    const line = this.cur().line;
    this.pos++; // const
    const specs: ConstSpec[] = [];
    if (this.eat('OP', '(')) {
      this.skipSemi();
      while (!this.at('OP', ')') && !this.at('EOF')) {
        specs.push(this.parseConstSpec());
        this.skipSemi();
      }
      this.expect('OP', ')');
    } else {
      specs.push(this.parseConstSpec());
    }
    return { kind: 'const', specs, line };
  }

  private parseConstSpec(): ConstSpec {
    const line = this.cur().line;
    const names: string[] = [this.expect('IDENT').value || '_'];
    while (this.eat('OP', ',')) {
      names.push(this.expect('IDENT').value || '_');
    }
    let type: TypeExpr | undefined;
    if (!this.at('OP', '=') && !this.at('SEMI') && !this.at('OP', ')') && !this.at('EOF')) {
      type = this.parseType();
    }
    let values: Expr[] | undefined;
    if (this.eat('OP', '=')) {
      values = this.parseExprList();
    }
    return { names, type, values, line };
  }

  private parseTypeDecl(): TypeDecl {
    const line = this.cur().line;
    this.pos++; // type
    const name = this.expect('IDENT').value || 'Anon';
    let isAlias = false;
    if (this.eat('OP', '=')) {
      isAlias = true;
    }
    const type = this.parseType();
    return { kind: 'type', name, type, isAlias, line };
  }

  private parseFuncDecl(): FuncDecl {
    const line = this.cur().line;
    this.pos++; // func
    let recv: ParamDecl | undefined;
    if (this.at('OP', '(')) {
      const recvList = this.parseParamList();
      recv = recvList[0];
    }
    const name = this.expect('IDENT').value || 'anon';
    const params = this.parseParamList();
    const returns = this.parseReturnList();
    let body: BlockStmt | undefined;
    if (this.at('OP', '{')) {
      body = this.parseBlock();
    }
    return { kind: 'func', name, recv, params, returns, body, line };
  }

  private parseParamList(): ParamDecl[] {
    this.expect('OP', '(');
    const params: ParamDecl[] = [];
    if (this.eat('OP', ')')) return params;

    const rawItems: { names: string[]; type?: TypeExpr; variadic?: boolean; line: number }[] = [];
    while (!this.at('OP', ')') && !this.at('EOF')) {
      this.skipSemi();
      if (this.at('OP', ')')) break;
      const itemLine = this.cur().line;

      // Check if param starts with name(s) followed by type, OR just a type
      if (this.at('IDENT') && !this.looksLikeTypeStartOnly()) {
        const idents: string[] = [this.cur().value];
        this.pos++;
        while (
          this.at('OP', ',') &&
          this.tokens[this.pos + 1]?.type === 'IDENT' &&
          !(
            this.tokens[this.pos + 2]?.type === 'OP' &&
            this.tokens[this.pos + 2]?.value === '.'
          )
        ) {
          this.pos++; // ','
          idents.push(this.cur().value);
          this.pos++; // IDENT
        }
        // Check if followed by a type or '...' or ',' or ')'
        if (this.at('OP', ')') || this.at('OP', ',')) {
          // These were unnamed type names like (int, string) or (pkg.Type)
          for (const id of idents) {
            rawItems.push({ names: [], type: { kind: 'named', name: id }, line: itemLine });
          }
        } else if (this.at('OP', '.')) {
          // Qualified type pkg.Type
          this.pos++;
          const sel = this.expect('IDENT').value;
          rawItems.push({ names: [], type: { kind: 'named', pkg: idents[0], name: sel }, line: itemLine });
        } else {
          let variadic = false;
          if (this.eat('OP', '...')) variadic = true;
          const type = this.parseType();
          rawItems.push({ names: idents, type, variadic, line: itemLine });
        }
      } else {
        let variadic = false;
        if (this.eat('OP', '...')) variadic = true;
        const type = this.parseType();
        rawItems.push({ names: [], type, variadic, line: itemLine });
      }

      if (!this.eat('OP', ',')) break;
    }
    this.skipSemi();
    this.expect('OP', ')');

    const hasNamed = rawItems.some((it) => it.names.length > 0);
    const hasUnnamed = rawItems.some((it) => it.names.length === 0);
    if (hasNamed && hasUnnamed) {
      const bad = rawItems.find((it) => it.names.length === 0) ?? rawItems[0];
      this.addError(
        bad.line,
        1,
        'MISSING_PARAM_TYPE',
        'syntax error: missing parameter type',
        'خطای نحوی: نوع پارامتر مشخص نشده است'
      );
    }

    for (let i = 0; i < rawItems.length; i++) {
      const item = rawItems[i];
      if (item.variadic && i !== rawItems.length - 1) {
        this.addError(
          item.line,
          1,
          'VARIADIC_NOT_FINAL',
          'can only use ... with final parameter',
          'پارامتر variadic (...) فقط می‌تواند آخرین پارامتر تابع باشد'
        );
      }
      if (item.type) {
        params.push({ names: item.names, type: item.type, variadic: item.variadic, line: item.line });
      }
    }
    return params;
  }

  private looksLikeTypeStartOnly(): boolean {
    return this.cur().type !== 'IDENT';
  }

  private parseReturnList(): ParamDecl[] {
    if (
      this.at('OP', '{') ||
      this.at('OP', '}') ||
      this.at('OP', ')') ||
      this.at('OP', ',') ||
      this.at('SEMI') ||
      this.at('EOF')
    ) {
      return [];
    }
    if (this.at('OP', '(')) {
      return this.parseParamList();
    }
    const type = this.parseType();
    return [{ names: [], type }];
  }

  private parseType(): TypeExpr {
    if (this.eat('OP', '*')) {
      return { kind: 'ptr', elem: this.parseType() };
    }
    if (this.eat('OP', '[')) {
      if (this.eat('OP', ']')) {
        return { kind: 'slice', elem: this.parseType() };
      }
      let len: number | null = null;
      if (this.eat('OP', '...')) {
        len = null;
      } else {
        const numTok = this.expect('INT');
        len = parseInt(numTok.value, 10) || 0;
      }
      this.expect('OP', ']');
      return { kind: 'array', len, elem: this.parseType() };
    }
    if (this.eat('KW', 'map')) {
      this.expect('OP', '[');
      const key = this.parseType();
      this.expect('OP', ']');
      const val = this.parseType();
      return { kind: 'map', key, val };
    }
    if (this.eat('KW', 'chan')) {
      let dir: 'both' | 'send' | 'recv' = 'both';
      if (this.eat('OP', '<-')) dir = 'send';
      return { kind: 'chan', dir, elem: this.parseType() };
    }
    if (this.at('OP', '<-') && this.peek().type === 'KW' && this.peek().value === 'chan') {
      this.pos += 2;
      return { kind: 'chan', dir: 'recv', elem: this.parseType() };
    }
    if (this.eat('KW', 'func')) {
      const p = this.parseParamList();
      const r = this.parseReturnList();
      return {
        kind: 'func',
        params: p.map((x) => x.type),
        returns: r.map((x) => x.type),
      };
    }
    if (this.eat('KW', 'struct')) {
      this.expect('OP', '{');
      this.skipSemi();
      const fields: StructFieldDecl[] = [];
      while (!this.at('OP', '}') && !this.at('EOF')) {
        // Could be embedded field (*User or User) or named field(s) (Name, Email string)
        if (this.at('OP', '*')) {
          const type = this.parseType();
          const name = type.kind === 'ptr' && type.elem.kind === 'named' ? type.elem.name : '';
          fields.push({ name, type, embedded: true });
        } else {
          const names: string[] = [this.expect('IDENT').value || ''];
          while (this.eat('OP', ',')) {
            names.push(this.expect('IDENT').value || '');
          }
          if (this.at('SEMI') || this.at('OP', '}') || this.at('STRING')) {
            // Embedded struct type
            const type: TypeExpr = { kind: 'named', name: names[0] };
            let tag: string | undefined;
            if (this.at('STRING')) {
              tag = this.cur().value;
              this.pos++;
            }
            fields.push({ name: names[0], type, embedded: true, tag });
          } else if (this.at('OP', '.')) {
            // Embedded pkg.Type
            this.pos++;
            const typeName = this.expect('IDENT').value;
            let tag: string | undefined;
            if (this.at('STRING')) {
              tag = this.cur().value;
              this.pos++;
            }
            fields.push({
              name: typeName,
              type: { kind: 'named', pkg: names[0], name: typeName },
              embedded: true,
              tag,
            });
          } else {
            const type = this.parseType();
            let tag: string | undefined;
            if (this.at('STRING')) {
              tag = this.cur().value;
              this.pos++;
            }
            for (const n of names) {
              fields.push({ name: n, type, tag });
            }
          }
        }
        this.skipSemi();
      }
      this.expect('OP', '}');
      return { kind: 'struct', fields };
    }
    if (this.eat('KW', 'interface')) {
      this.expect('OP', '{');
      this.skipSemi();
      const methods: InterfaceMethodDecl[] = [];
      while (!this.at('OP', '}') && !this.at('EOF')) {
        const mName = this.expect('IDENT').value || '';
        if (this.at('OP', '(')) {
          const params = this.parseParamList();
          const returns = this.parseReturnList();
          methods.push({ name: mName, params, returns });
        } else if (this.eat('OP', '.')) {
          const sub = this.expect('IDENT').value || '';
          methods.push({ name: `${mName}.${sub}`, params: [], returns: [] });
        } else {
          // Embedded interface identifier
          methods.push({ name: mName, params: [], returns: [] });
        }
        this.skipSemi();
      }
      this.expect('OP', '}');
      return { kind: 'interface', methods };
    }

    const id = this.expect('IDENT', undefined, 'expected type name', 'نام نوع داده مشخص نیست');
    if (this.eat('OP', '.')) {
      const sub = this.expect('IDENT');
      return { kind: 'named', pkg: id.value, name: sub.value };
    }
    return { kind: 'named', name: id.value || 'any' };
  }

  private parseBlock(): BlockStmt {
    const open = this.expect('OP', '{');
    const stmts: Stmt[] = [];
    this.skipSemi();
    while (!this.at('OP', '}') && !this.at('EOF')) {
      stmts.push(this.parseStmt());
      if (!this.at('SEMI') && !this.at('OP', '}') && !this.at('EOF')) {
        const t = this.cur();
        const desc = t.type === 'IDENT' || t.type === 'KW' ? `name ${t.value}` : (t.value || t.type);
        this.addError(
          t.line,
          t.col,
          'SYNTAX_ERROR',
          `syntax error: unexpected ${desc} at end of statement`,
          `خطای نحوی: توکن غیرمنتظره '${t.value || t.type}' در انتهای دستور`
        );
        while (!this.at('SEMI') && !this.at('OP', '}') && !this.at('EOF')) {
          this.pos++;
        }
      }
      this.skipSemi();
    }
    this.expect('OP', '}', 'expected }', 'آکولاد بسته } فراموش شده است');
    return { kind: 'block', stmts, line: open.line };
  }

  private parseStmt(): Stmt {
    this.skipSemi();
    const t = this.cur();
    if (this.at('OP', '{')) return this.parseBlock();
    if (this.at('KW', 'var')) {
      const v = this.parseVarDecl();
      return { kind: 'var', specs: v.specs, line: v.line };
    }
    if (this.at('KW', 'const')) {
      const c = this.parseConstDecl();
      return { kind: 'const', specs: c.specs, line: c.line };
    }
    if (this.at('KW', 'type')) {
      const td = this.parseTypeDecl();
      return { kind: 'type', name: td.name, type: td.type, line: td.line };
    }
    if (this.at('KW', 'return')) {
      this.pos++;
      const results: Expr[] = [];
      if (!this.at('SEMI') && !this.at('OP', '}') && !this.at('EOF')) {
        results.push(...this.parseExprList());
      }
      return { kind: 'return', results, line: t.line };
    }
    if (this.at('KW', 'break')) {
      this.pos++;
      return { kind: 'break', line: t.line };
    }
    if (this.at('KW', 'continue')) {
      this.pos++;
      return { kind: 'continue', line: t.line };
    }
    if (this.at('KW', 'defer')) {
      this.pos++;
      const call = this.parseExpr();
      return { kind: 'defer', call, line: t.line };
    }
    if (this.at('KW', 'go')) {
      this.pos++;
      const call = this.parseExpr();
      return { kind: 'go', call, line: t.line };
    }
    if (this.at('KW', 'if')) return this.parseIfStmt();
    if (this.at('KW', 'for')) return this.parseForStmt();
    if (this.at('KW', 'switch')) return this.parseSwitchStmt();
    if (this.at('KW', 'select')) return this.parseSelectStmt();

    return this.parseSimpleStmt();
  }

  private parseSimpleStmt(): Stmt {
    const line = this.cur().line;
    if (this.at('SEMI') || this.at('OP', '}')) {
      return { kind: 'empty', line };
    }
    const lhs = this.parseExprList();

    // Channel send: ch <- val
    if (lhs.length === 1 && this.eat('OP', '<-')) {
      const val = this.parseExpr();
      return { kind: 'send', chan: lhs[0], val, line };
    }

    // Inc / dec: x++ or x--
    if (lhs.length === 1 && (this.at('OP', '++') || this.at('OP', '--'))) {
      const op = this.cur().value as '++' | '--';
      this.pos++;
      return { kind: 'incdec', op, target: lhs[0], line };
    }

    // Assignment or :=
    const assignOps = new Set(['=', ':=', '+=', '-=', '*=', '/=', '%=', '&=', '|=', '^=', '<<=', '>>=', '&^=']);
    if (this.cur().type === 'OP' && assignOps.has(this.cur().value)) {
      const op = this.cur().value;
      this.pos++;
      const rhs = this.parseExprList();
      return { kind: 'assign', op, lhs, rhs, line };
    }

    return { kind: 'expr', expr: lhs[0], line };
  }

  private parseIfStmt(): Stmt {
    const line = this.cur().line;
    this.pos++; // if
    const prevDisallow = this.disallowBraceLit;
    this.disallowBraceLit = true;

    let first: Stmt | Expr;
    // Check if there is an init statement followed by ';'
    const s1 = this.parseSimpleStmt();
    let init: Stmt | undefined;
    let cond: Expr;
    if (this.eat('SEMI')) {
      init = s1;
      cond = this.parseExpr();
    } else if (s1.kind === 'expr') {
      cond = s1.expr;
    } else {
      cond = { kind: 'ident', name: 'true', line };
      init = s1;
    }

    this.disallowBraceLit = prevDisallow;
    const then = this.parseBlock();
    let elseStmt: Stmt | undefined;
    if (this.eat('KW', 'else')) {
      if (this.at('KW', 'if')) {
        elseStmt = this.parseIfStmt();
      } else {
        elseStmt = this.parseBlock();
      }
    }
    return { kind: 'if', init, cond, then, elseStmt, line };
  }

  private parseForStmt(): Stmt {
    const line = this.cur().line;
    this.pos++; // for
    const prevDisallow = this.disallowBraceLit;
    this.disallowBraceLit = true;

    // Infinite loop: for { ... }
    if (this.at('OP', '{')) {
      this.disallowBraceLit = prevDisallow;
      const body = this.parseBlock();
      return { kind: 'for', body, line };
    }

    // Check for `for range x { ... }`
    if (this.eat('KW', 'range')) {
      const iterable = this.parseExpr();
      this.disallowBraceLit = prevDisallow;
      const body = this.parseBlock();
      return { kind: 'range', define: false, iterable, body, line };
    }

    // 3-clause for with empty init: `for ; cond; post { ... }`
    if (this.eat('SEMI')) {
      let cond: Expr | undefined;
      if (!this.at('SEMI')) {
        cond = this.parseExpr();
      }
      this.expect('SEMI');
      let post: Stmt | undefined;
      if (!this.at('OP', '{')) {
        post = this.parseSimpleStmt();
      }
      this.disallowBraceLit = prevDisallow;
      const body = this.parseBlock();
      return { kind: 'for', cond, post, body, line };
    }

    // Try reading first clause: could be `for cond`, `for k, v := range x`, or `for init; cond; post`
    const lhs = this.parseExprList();

    // `for k, v := range x` or `for k, v = range x`
    if ((this.at('OP', ':=') || this.at('OP', '=')) && this.peek(1).type === 'KW' && this.peek(1).value === 'range') {
      const define = this.cur().value === ':=';
      this.pos += 2; // op + range
      const iterable = this.parseExpr();
      this.disallowBraceLit = prevDisallow;
      const body = this.parseBlock();
      return {
        kind: 'range',
        key: lhs[0],
        val: lhs[1],
        define,
        iterable,
        body,
        line,
      };
    }

    // `for init; cond; post`
    let firstStmt: Stmt;
    const assignOps = new Set(['=', ':=', '+=', '-=', '*=', '/=', '%=']);
    if (lhs.length === 1 && (this.at('OP', '++') || this.at('OP', '--'))) {
      const op = this.cur().value as '++' | '--';
      this.pos++;
      firstStmt = { kind: 'incdec', op, target: lhs[0], line };
    } else if (this.cur().type === 'OP' && assignOps.has(this.cur().value)) {
      const op = this.cur().value;
      this.pos++;
      const rhs = this.parseExprList();
      firstStmt = { kind: 'assign', op, lhs, rhs, line };
    } else {
      firstStmt = { kind: 'expr', expr: lhs[0], line };
    }

    if (this.eat('SEMI')) {
      // 3-clause for loop (could also have empty init if ';' was first, handled if needed)
      let cond: Expr | undefined;
      if (!this.at('SEMI')) {
        cond = this.parseExpr();
      }
      this.expect('SEMI');
      let post: Stmt | undefined;
      if (!this.at('OP', '{')) {
        post = this.parseSimpleStmt();
      }
      this.disallowBraceLit = prevDisallow;
      const body = this.parseBlock();
      return { kind: 'for', init: firstStmt, cond, post, body, line };
    }

    // While-style: `for cond { ... }`
    this.disallowBraceLit = prevDisallow;
    const body = this.parseBlock();
    return {
      kind: 'for',
      cond: firstStmt.kind === 'expr' ? firstStmt.expr : undefined,
      body,
      line,
    };
  }

  private parseSwitchStmt(): Stmt {
    const line = this.cur().line;
    this.pos++; // switch
    const prevDisallow = this.disallowBraceLit;
    this.disallowBraceLit = true;

    let init: Stmt | undefined;
    let tag: Expr | undefined;
    if (!this.at('OP', '{')) {
        const s = this.parseSimpleStmt();
      if (this.eat('SEMI')) {
        init = s;
        if (!this.at('OP', '{')) {
          const next = this.parseSimpleStmt();
          if (next.kind === 'assign') {
            // e.g. switch init; val := x.(type) { ... }
            init = { kind: 'block', stmts: [s, next], line: s.line };
            tag = next.rhs[0];
          } else if (next.kind === 'expr') {
            tag = next.expr;
          }
        }
      } else if (s.kind === 'expr') {
        tag = s.expr;
      } else if (s.kind === 'assign') {
        // Type switch guard: switch val := x.(type) { ... }
        init = s;
        tag = s.rhs[0];
      }
    }

    const isTypeSwitch =
      tag?.kind === 'typeAssert' &&
      tag.assertType.kind === 'named' &&
      tag.assertType.name === '__type__';

    this.disallowBraceLit = prevDisallow;
    this.expect('OP', '{');
    this.skipSemi();
    const cases: SwitchCase[] = [];
    while (!this.at('OP', '}') && !this.at('EOF')) {
      const cLine = this.cur().line;
      let exprs: Expr[] | null = null;
      if (this.eat('KW', 'case')) {
        if (isTypeSwitch) {
          exprs = [];
          do {
            if (this.at('IDENT', 'nil')) {
              const nt = this.cur();
              this.pos++;
              exprs.push({ kind: 'ident', name: 'nil', line: nt.line });
            } else {
              const tl = this.cur().line;
              exprs.push({ kind: 'typeArg', type: this.parseType(), line: tl });
            }
          } while (this.eat('OP', ','));
        } else {
          exprs = this.parseExprList();
        }
      } else {
        this.expect('KW', 'default');
      }
      this.expect('OP', ':');
      this.skipSemi();
      const stmts: Stmt[] = [];
      while (!this.at('KW', 'case') && !this.at('KW', 'default') && !this.at('OP', '}') && !this.at('EOF')) {
        stmts.push(this.parseStmt());
        this.skipSemi();
      }
      cases.push({ exprs, stmts, line: cLine });
    }
    this.expect('OP', '}');
    return { kind: 'switch', init, tag, cases, line };
  }

  private parseSelectStmt(): Stmt {
    const line = this.cur().line;
    this.pos++; // select
    this.expect('OP', '{');
    this.skipSemi();
    const cases: SelectCase[] = [];
    while (!this.at('OP', '}') && !this.at('EOF')) {
      const cLine = this.cur().line;
      let comm: SelectCase['comm'];
      if (this.eat('KW', 'case')) {
        const s = this.parseSimpleStmt();
        if (s.kind === 'send') {
          comm = { kind: 'send', chan: s.chan, val: s.val };
        } else if (s.kind === 'assign' && (s.op === ':=' || s.op === '=') && s.rhs[0]?.kind === 'unary' && s.rhs[0].op === '<-') {
          comm = { kind: 'recv', lhs: s.lhs, define: s.op === ':=', chan: s.rhs[0].expr };
        } else if (s.kind === 'expr' && s.expr.kind === 'unary' && s.expr.op === '<-') {
          comm = { kind: 'recv', chan: s.expr.expr };
        }
      } else {
        this.expect('KW', 'default');
      }
      this.expect('OP', ':');
      this.skipSemi();
      const stmts: Stmt[] = [];
      while (!this.at('KW', 'case') && !this.at('KW', 'default') && !this.at('OP', '}') && !this.at('EOF')) {
        stmts.push(this.parseStmt());
        this.skipSemi();
      }
      cases.push({ comm, stmts, line: cLine });
    }
    this.expect('OP', '}');
    return { kind: 'select', cases, line };
  }

  private parseExprList(): Expr[] {
    const list: Expr[] = [this.parseExpr()];
    while (this.eat('OP', ',')) {
      list.push(this.parseExpr());
    }
    return list;
  }

  private parseExpr(): Expr {
    return this.parseOr();
  }

  private parseOr(): Expr {
    let left = this.parseAnd();
    while (this.eat('OP', '||')) {
      const right = this.parseAnd();
      left = { kind: 'binary', op: '||', left, right, line: left.line };
    }
    return left;
  }

  private parseAnd(): Expr {
    let left = this.parseCmp();
    while (this.eat('OP', '&&')) {
      const right = this.parseCmp();
      left = { kind: 'binary', op: '&&', left, right, line: left.line };
    }
    return left;
  }

  private parseCmp(): Expr {
    let left = this.parseAdd();
    const ops = new Set(['==', '!=', '<', '<=', '>', '>=']);
    while (this.cur().type === 'OP' && ops.has(this.cur().value)) {
      const op = this.cur().value;
      this.pos++;
      const right = this.parseAdd();
      left = { kind: 'binary', op, left, right, line: left.line };
    }
    return left;
  }

  private parseAdd(): Expr {
    let left = this.parseMul();
    const ops = new Set(['+', '-', '|', '^']);
    while (this.cur().type === 'OP' && ops.has(this.cur().value)) {
      const op = this.cur().value;
      this.pos++;
      const right = this.parseMul();
      left = { kind: 'binary', op, left, right, line: left.line };
    }
    return left;
  }

  private parseMul(): Expr {
    let left = this.parseUnary();
    const ops = new Set(['*', '/', '%', '<<', '>>', '&', '&^']);
    while (this.cur().type === 'OP' && ops.has(this.cur().value)) {
      const op = this.cur().value;
      this.pos++;
      const right = this.parseUnary();
      left = { kind: 'binary', op, left, right, line: left.line };
    }
    return left;
  }

  private parseUnary(): Expr {
    const t = this.cur();
    if (t.type === 'OP' && (t.value === '+' || t.value === '-' || t.value === '!' || t.value === '^' || t.value === '*' || t.value === '&' || t.value === '<-')) {
      this.pos++;
      const expr = this.parseUnary();
      return { kind: 'unary', op: t.value, expr, line: t.line };
    }
    return this.parsePostfix();
  }

  private parsePostfix(): Expr {
    let expr = this.parsePrimary();
    while (true) {
      if (this.eat('OP', '.')) {
        if (this.eat('OP', '(')) {
          if (this.eat('KW', 'type')) {
            this.expect('OP', ')');
            expr = { kind: 'typeAssert', target: expr, assertType: { kind: 'named', name: '__type__' }, line: expr.line };
          } else {
            const assertType = this.parseType();
            this.expect('OP', ')');
            expr = { kind: 'typeAssert', target: expr, assertType, line: expr.line };
          }
        } else {
          const field = this.expect('IDENT').value || '';
          expr = { kind: 'selector', target: expr, field, line: expr.line };
        }
      } else if (this.eat('OP', '[')) {
        // index or slice [low:high] or [low:high:max]
        let low: Expr | undefined;
        let isSlice = false;
        let high: Expr | undefined;
        let max: Expr | undefined;
        if (!this.at('OP', ':')) {
          low = this.parseExpr();
        }
        if (this.eat('OP', ':')) {
          isSlice = true;
          if (!this.at('OP', ':') && !this.at('OP', ']')) {
            high = this.parseExpr();
          }
          if (this.eat('OP', ':')) {
            max = this.parseExpr();
          }
        }
        this.expect('OP', ']');
        if (isSlice) {
          expr = { kind: 'slice', target: expr, low, high, max, line: expr.line };
        } else {
          expr = { kind: 'index', target: expr, index: low!, line: expr.line };
        }
      } else if (this.eat('OP', '(')) {
        const prevDisallow = this.disallowBraceLit;
        this.disallowBraceLit = false;
        const args: Expr[] = [];
        let spread = false;
        this.skipSemi();
        while (!this.at('OP', ')') && !this.at('EOF')) {
          // Special handling for `make(chan int, 2)`, `make([]int, 3)`, `make(map[string]int)`, `new(Struct)`
          if (
            expr.kind === 'ident' &&
            (expr.name === 'make' || expr.name === 'new') &&
            args.length === 0 &&
            (expr.name === 'new' || expr.name === 'make' || this.looksLikeMakeOrNewTypeArg())
          ) {
            const t = this.parseType();
            args.push({ kind: 'typeArg', type: t, line: this.cur().line });
          } else {
            args.push(this.parseExpr());
          }
          if (this.eat('OP', '...')) spread = true;
          if (!this.eat('OP', ',')) break;
          this.skipSemi();
        }
        this.skipSemi();
        this.expect('OP', ')');
        this.disallowBraceLit = prevDisallow;
        expr = { kind: 'call', callee: expr, args, spread, line: expr.line };
      } else if (!this.disallowBraceLit && this.at('OP', '{') && this.canStartCompositeLit(expr)) {
        const compType = this.exprToTypeExpr(expr);
        expr = this.parseCompositeLit(compType, expr.line);
      } else {
        break;
      }
    }
    return expr;
  }

  private looksLikeMakeOrNewTypeArg(): boolean {
    if (this.at('OP', '[') || this.at('KW', 'map') || this.at('KW', 'chan') || this.at('OP', '<-') || this.at('OP', '*') || this.at('KW', 'struct')) {
      return true;
    }
    return false;
  }

  private canStartCompositeLit(expr: Expr): boolean {
    return expr.kind === 'ident' || expr.kind === 'selector';
  }

  private exprToTypeExpr(expr: Expr): TypeExpr | undefined {
    if (expr.kind === 'ident') return { kind: 'named', name: expr.name };
    if (expr.kind === 'selector' && expr.target.kind === 'ident') {
      return { kind: 'named', pkg: expr.target.name, name: expr.field };
    }
    return undefined;
  }

  private parsePrimary(): Expr {
    const t = this.cur();
    if (this.at('INT')) {
      this.pos++;
      return { kind: 'int', value: Number(t.value), line: t.line };
    }
    if (this.at('FLOAT')) {
      this.pos++;
      return { kind: 'float', value: Number(t.value), line: t.line };
    }
    if (this.at('STRING')) {
      this.pos++;
      return { kind: 'string', value: t.value, line: t.line };
    }
    if (this.at('RUNE')) {
      this.pos++;
      const cp = t.value.codePointAt(0) ?? 0;
      return { kind: 'rune', value: cp, char: t.value, line: t.line };
    }
    if (this.at('IDENT')) {
      this.pos++;
      return { kind: 'ident', name: t.value, line: t.line };
    }
    if (this.eat('OP', '(')) {
      const prevDisallow = this.disallowBraceLit;
      this.disallowBraceLit = false;
      const inner = this.parseExpr();
      this.expect('OP', ')');
      this.disallowBraceLit = prevDisallow;
      return inner;
    }
    if (this.eat('KW', 'func')) {
      const params = this.parseParamList();
      const returns = this.parseReturnList();
      const body = this.parseBlock();
      return { kind: 'funcLit', params, returns, body, line: t.line };
    }
    // Slice / array / map / struct composite literal: []int{1,2}, [3]string{"a"}, map[string]int{"a":1}
    if (this.at('OP', '[') || this.at('KW', 'map') || this.at('KW', 'struct') || this.at('KW', 'chan')) {
      const type = this.parseType();
      if (this.at('OP', '{')) {
        return this.parseCompositeLit(type, t.line);
      }
      // Might be type conversion like []byte("abc") or []rune(s)
      if (this.eat('OP', '(')) {
        const arg = this.parseExpr();
        this.expect('OP', ')');
        return { kind: 'call', callee: { kind: 'typeArg', type, line: t.line }, args: [arg], line: t.line };
      }
      return { kind: 'typeArg', type, line: t.line };
    }

    this.addError(
      t.line,
      t.col,
      'UNEXPECTED_TOKEN',
      `unexpected token '${t.value || t.type}'`,
      `توکن غیرمنتظره '${t.value || t.type}'`
    );
    this.pos++;
    return { kind: 'ident', name: '_', line: t.line };
  }

  private parseCompositeLit(type: TypeExpr | undefined, line: number): Expr {
    this.expect('OP', '{');
    const prevDisallow = this.disallowBraceLit;
    this.disallowBraceLit = false;
    const elements: CompositeElem[] = [];
    this.skipSemi();
    while (!this.at('OP', '}') && !this.at('EOF')) {
      let elem: CompositeElem;
      if (this.at('OP', '{')) {
        // Nested composite literal element e.g. [][]int{{1,2}, {3,4}}
        const val = this.parseCompositeLit(undefined, this.cur().line);
        elem = { val };
      } else {
        const first = this.parseExpr();
        if (this.eat('OP', ':')) {
          const val = this.at('OP', '{') ? this.parseCompositeLit(undefined, this.cur().line) : this.parseExpr();
          elem = { key: first, val };
        } else {
          elem = { val: first };
        }
      }
      elements.push(elem);
      this.skipSemi();
      if (!this.eat('OP', ',')) break;
      this.skipSemi();
    }
    this.skipSemi();
    this.expect('OP', '}');
    this.disallowBraceLit = prevDisallow;
    return { kind: 'compositeLit', type, elements, line };
  }
}

export function parseGoFile(source: string, fileName = 'main.go'): { ast: GoFileAST; errors: Diagnostic[] } {
  const { tokens, errors } = lexGo(source);
  const parser = new Parser(tokens, fileName);
  const ast = parser.parseFile();
  return { ast, errors: [...errors, ...parser.errors] };
}

// ==================== STATIC CHECKER & SYMBOLS ====================

export function checkGoAST(ast: GoFileAST, source: string, isTestMode = false): { diagnostics: Diagnostic[]; symbols: SymbolInfo[] } {
  const diagnostics: Diagnostic[] = [];
  const symbols: SymbolInfo[] = [];

  // Extract symbols
  for (const d of ast.decls) {
    if (d.kind === 'func') {
      const pStr = d.params.map((p) => `${p.names.join(', ')} ${formatTypeExpr(p.type)}`.trim()).join(', ');
      const rStr = d.returns.length > 0 ? ' ' + d.returns.map((r) => formatTypeExpr(r.type)).join(', ') : '';
      if (d.recv) {
        symbols.push({
          kind: 'method',
          name: `${formatTypeExpr(d.recv.type)}.${d.name}`,
          signature: `func (${d.recv.names[0] || ''} ${formatTypeExpr(d.recv.type)}) ${d.name}(${pStr})${rStr}`,
          line: d.line,
        });
      } else {
        symbols.push({
          kind: 'func',
          name: d.name,
          signature: `func ${d.name}(${pStr})${rStr}`,
          line: d.line,
        });
      }
    } else if (d.kind === 'type') {
      symbols.push({
        kind: d.type.kind === 'interface' ? 'interface' : 'struct',
        name: d.name,
        signature: `type ${d.name} ${formatTypeExpr(d.type)}`,
        line: d.line,
      });
    } else if (d.kind === 'const') {
      for (const s of d.specs) {
        for (const n of s.names) {
          symbols.push({ kind: 'const', name: n, signature: `const ${n}`, line: s.line });
        }
      }
    } else if (d.kind === 'var') {
      for (const s of d.specs) {
        for (const n of s.names) {
          symbols.push({
            kind: 'var',
            name: n,
            signature: `var ${n}${s.type ? ' ' + formatTypeExpr(s.type) : ''}`,
            line: s.line,
          });
        }
      }
    }
  }

  // Check unused imports
  const usedPkgNames = new Set<string>();
  const collectUsedPkgIdents = (expr?: Expr) => {
    if (!expr) return;
    switch (expr.kind) {
      case 'ident':
        usedPkgNames.add(expr.name);
        break;
      case 'selector':
        if (expr.target.kind === 'ident') usedPkgNames.add(expr.target.name);
        collectUsedPkgIdents(expr.target);
        break;
      case 'call':
        collectUsedPkgIdents(expr.callee);
        expr.args.forEach(collectUsedPkgIdents);
        break;
      case 'binary':
        collectUsedPkgIdents(expr.left);
        collectUsedPkgIdents(expr.right);
        break;
      case 'unary':
        collectUsedPkgIdents(expr.expr);
        break;
      case 'index':
        collectUsedPkgIdents(expr.target);
        collectUsedPkgIdents(expr.index);
        break;
      case 'slice':
        collectUsedPkgIdents(expr.target);
        collectUsedPkgIdents(expr.low);
        collectUsedPkgIdents(expr.high);
        collectUsedPkgIdents(expr.max);
        break;
      case 'compositeLit':
        if (expr.type) collectTypePkg(expr.type);
        expr.elements.forEach((e) => {
          if (e.key && typeof e.key !== 'string') collectUsedPkgIdents(e.key);
          collectUsedPkgIdents(e.val);
        });
        break;
      case 'funcLit':
        collectStmtPkg(expr.body);
        break;
      case 'typeArg':
        collectTypePkg(expr.type);
        break;
      case 'typeAssert':
        collectUsedPkgIdents(expr.target);
        collectTypePkg(expr.assertType);
        break;
    }
  };
  const collectTypePkg = (t: TypeExpr) => {
    if (t.kind === 'named' && t.pkg) usedPkgNames.add(t.pkg);
    else if (t.kind === 'ptr' || t.kind === 'slice' || t.kind === 'array' || t.kind === 'chan') collectTypePkg(t.elem);
    else if (t.kind === 'map') {
      collectTypePkg(t.key);
      collectTypePkg(t.val);
    } else if (t.kind === 'struct') {
      t.fields.forEach((f) => collectTypePkg(f.type));
    }
  };
  const collectStmtPkg = (s?: Stmt) => {
    if (!s) return;
    switch (s.kind) {
      case 'block':
        s.stmts.forEach(collectStmtPkg);
        break;
      case 'var':
        s.specs.forEach((sp) => {
          if (sp.type) collectTypePkg(sp.type);
          sp.values?.forEach(collectUsedPkgIdents);
        });
        break;
      case 'const':
        s.specs.forEach((sp) => sp.values?.forEach(collectUsedPkgIdents));
        break;
      case 'assign':
        s.lhs.forEach(collectUsedPkgIdents);
        s.rhs.forEach(collectUsedPkgIdents);
        break;
      case 'incdec':
        collectUsedPkgIdents(s.target);
        break;
      case 'expr':
        collectUsedPkgIdents(s.expr);
        break;
      case 'send':
        collectUsedPkgIdents(s.chan);
        collectUsedPkgIdents(s.val);
        break;
      case 'return':
        s.results.forEach(collectUsedPkgIdents);
        break;
      case 'if':
        collectStmtPkg(s.init);
        collectUsedPkgIdents(s.cond);
        collectStmtPkg(s.then);
        collectStmtPkg(s.elseStmt);
        break;
      case 'for':
        collectStmtPkg(s.init);
        collectUsedPkgIdents(s.cond);
        collectStmtPkg(s.post);
        collectStmtPkg(s.body);
        break;
      case 'range':
        collectUsedPkgIdents(s.iterable);
        collectStmtPkg(s.body);
        break;
      case 'switch':
        collectStmtPkg(s.init);
        collectUsedPkgIdents(s.tag);
        s.cases.forEach((c) => {
          c.exprs?.forEach(collectUsedPkgIdents);
          c.stmts.forEach(collectStmtPkg);
        });
        break;
      case 'select':
        s.cases.forEach((c) => {
          if (c.comm?.kind === 'send') {
            collectUsedPkgIdents(c.comm.chan);
            collectUsedPkgIdents(c.comm.val);
          } else if (c.comm?.kind === 'recv') {
            collectUsedPkgIdents(c.comm.chan);
          }
          c.stmts.forEach(collectStmtPkg);
        });
        break;
      case 'defer':
      case 'go':
        collectUsedPkgIdents(s.call);
        break;
    }
  };

  for (const d of ast.decls) {
    if (d.kind === 'func') {
      d.params.forEach((p) => collectTypePkg(p.type));
      d.returns.forEach((r) => collectTypePkg(r.type));
      if (d.recv) collectTypePkg(d.recv.type);
      collectStmtPkg(d.body);
    } else if (d.kind === 'var') {
      d.specs.forEach((sp) => {
        if (sp.type) collectTypePkg(sp.type);
        sp.values?.forEach(collectUsedPkgIdents);
      });
    } else if (d.kind === 'type') {
      collectTypePkg(d.type);
    }
  }

  for (const imp of ast.imports) {
    if (imp.alias === '_' || imp.alias === '.') continue;
    const shortName = imp.alias || imp.path.split('/').pop() || imp.path;
    if (!usedPkgNames.has(shortName)) {
      diagnostics.push({
        line: imp.line,
        col: 1,
        severity: 'error',
        code: 'UNUSED_IMPORT',
        messageEn: `imported and not used: "${imp.path}"`,
        messageFa: `پکیج "${imp.path}" وارد شده اما استفاده نشده است`,
        quickFix: {
          labelEn: `Remove unused import "${imp.path}"`,
          labelFa: `حذف import استفاده‌نشده "${imp.path}"`,
          apply: (src) => {
            const lines = src.split('\n');
            return lines
              .filter((_, idx) => idx + 1 !== imp.line)
              .join('\n');
          },
        },
      });
    }
  }

  // Check local variables (declared and not used, no new vars on :=) & missing return
  interface VarTracker {
    name: string;
    line: number;
    readCount: number;
    isNilMap?: boolean;
  }

  const checkFunctionBody = (fn: FuncDecl) => {
    if (!fn.body) return;
    const scopes: Map<string, VarTracker>[] = [new Map()];

    const pushScope = () => scopes.push(new Map());
    const popScope = () => {
      const top = scopes.pop()!;
      for (const v of top.values()) {
        if (v.name !== '_' && v.readCount === 0) {
          diagnostics.push({
            line: v.line,
            col: 1,
            severity: 'error',
            code: 'UNUSED_VAR',
            messageEn: `${v.name} declared and not used`,
            messageFa: `متغیر '${v.name}' تعریف شده اما استفاده نشده است`,
            quickFix: {
              labelEn: `Silence with _ = ${v.name}`,
              labelFa: `رفع موقت با _ = ${v.name}`,
              apply: (src) => {
                const lines = src.split('\n');
                const targetLine = lines[v.line - 1] ?? '';
                const indent = targetLine.match(/^[\t ]*/)?.[0] ?? '';
                lines.splice(v.line, 0, `${indent}_ = ${v.name}`);
                return lines.join('\n');
              },
            },
          });
        }
      }
    };

    const declareVar = (name: string, line: number, isNilMap = false) => {
      if (name === '_') return;
      scopes[scopes.length - 1].set(name, { name, line, readCount: 0, isNilMap });
    };

    const markRead = (name: string) => {
      for (let i = scopes.length - 1; i >= 0; i--) {
        const v = scopes[i].get(name);
        if (v) {
          v.readCount++;
          return;
        }
      }
    };

    const lookupCurrent = (name: string) => scopes[scopes.length - 1].get(name);
    const lookupAny = (name: string) => {
      for (let i = scopes.length - 1; i >= 0; i--) {
        const v = scopes[i].get(name);
        if (v) return v;
      }
      return undefined;
    };

    const scanExprReads = (e?: Expr) => {
      if (!e) return;
      switch (e.kind) {
        case 'ident':
          markRead(e.name);
          break;
        case 'binary':
          scanExprReads(e.left);
          scanExprReads(e.right);
          break;
        case 'unary':
          scanExprReads(e.expr);
          break;
        case 'call':
          scanExprReads(e.callee);
          e.args.forEach(scanExprReads);
          break;
        case 'selector':
          scanExprReads(e.target);
          break;
        case 'index':
          scanExprReads(e.target);
          scanExprReads(e.index);
          break;
        case 'slice':
          scanExprReads(e.target);
          scanExprReads(e.low);
          scanExprReads(e.high);
          scanExprReads(e.max);
          break;
        case 'typeAssert':
          scanExprReads(e.target);
          break;
        case 'compositeLit':
          e.elements.forEach((el) => {
            if (el.key && typeof el.key !== 'string') {
              // Key could be field name on struct literal! Only mark read if not a simple struct field name
              // Conservative: if it's a variable name in scope for map/slice key, wait - struct literal Field: val has key as ident; don't mark struct field names as var reads unless needed, or harmless if read.
              if (el.key.kind !== 'ident') scanExprReads(el.key);
              else if (lookupAny(el.key.name)) markRead(el.key.name);
            }
            scanExprReads(el.val);
          });
          break;
        case 'funcLit':
          pushScope();
          e.params.forEach((p) => p.names.forEach((n) => markRead(n)));
          e.body.stmts.forEach(scanStmt);
          popScope();
          break;
      }
    };

    const scanStmt = (s?: Stmt) => {
      if (!s) return;
      switch (s.kind) {
        case 'block':
          pushScope();
          s.stmts.forEach(scanStmt);
          popScope();
          break;
        case 'var':
          for (const sp of s.specs) {
            sp.values?.forEach(scanExprReads);
            const isNilMap = sp.type?.kind === 'map' && (!sp.values || sp.values.length === 0);
            for (const n of sp.names) declareVar(n, sp.line, isNilMap);
          }
          break;
        case 'const':
          for (const sp of s.specs) {
            sp.values?.forEach(scanExprReads);
          }
          break;
        case 'assign': {
          s.rhs.forEach(scanExprReads);
          if (s.op === ':=') {
            let newCount = 0;
            const lhsNames: string[] = [];
            for (const l of s.lhs) {
              if (l.kind === 'ident') {
                lhsNames.push(l.name);
                if (l.name !== '_' && !lookupCurrent(l.name)) {
                  newCount++;
                  declareVar(l.name, s.line);
                }
              }
            }
            if (newCount === 0 && lhsNames.some((n) => n !== '_')) {
              diagnostics.push({
                line: s.line,
                col: 1,
                severity: 'error',
                code: 'NO_NEW_VARS',
                messageEn: 'no new variables on left side of :=',
                messageFa: 'در سمت چپ := متغیر جدیدی وجود ندارد (همه قبلاً تعریف شده‌اند)',
                quickFix: {
                  labelEn: 'Replace := with =',
                  labelFa: 'تبدیل := به =',
                  apply: (src) => {
                    const lines = src.split('\n');
                    lines[s.line - 1] = (lines[s.line - 1] || '').replace(':=', '=');
                    return lines.join('\n');
                  },
                },
              });
            }
          } else {
            // Normal assignment: check nil map write & mark reads on LHS index/selector targets
            for (const l of s.lhs) {
              if (l.kind === 'index') {
                if (l.target.kind === 'ident') {
                  const v = lookupAny(l.target.name);
                  if (v?.isNilMap) {
                    diagnostics.push({
                      line: s.line,
                      col: 1,
                      severity: 'warning',
                      code: 'NIL_MAP_WRITE',
                      messageEn: `possible assignment to entry in nil map '${l.target.name}'`,
                      messageFa: `احتمال خطای اجرا: نوشتن در map مقداردهی‌نشده (nil) '${l.target.name}'`,
                    });
                  }
                }
                scanExprReads(l.target);
                scanExprReads(l.index);
              } else if (l.kind === 'selector') {
                scanExprReads(l.target);
              } else if (l.kind === 'unary' && l.op === '*') {
                scanExprReads(l.expr);
              } else if (s.op !== '=' && l.kind === 'ident') {
                markRead(l.name);
              }
            }
          }
          break;
        }
        case 'incdec':
          scanExprReads(s.target);
          break;
        case 'expr':
          scanExprReads(s.expr);
          break;
        case 'send':
          scanExprReads(s.chan);
          scanExprReads(s.val);
          break;
        case 'return':
          s.results.forEach(scanExprReads);
          break;
        case 'if':
          pushScope();
          scanStmt(s.init);
          scanExprReads(s.cond);
          scanStmt(s.then);
          if (s.elseStmt) scanStmt(s.elseStmt);
          popScope();
          break;
        case 'for':
          pushScope();
          scanStmt(s.init);
          scanExprReads(s.cond);
          scanStmt(s.post);
          s.body.stmts.forEach(scanStmt);
          popScope();
          break;
        case 'range':
          scanExprReads(s.iterable);
          pushScope();
          if (s.define) {
            if (s.key?.kind === 'ident') declareVar(s.key.name, s.line);
            if (s.val?.kind === 'ident') declareVar(s.val.name, s.line);
          } else {
            scanExprReads(s.key);
            scanExprReads(s.val);
          }
          s.body.stmts.forEach(scanStmt);
          popScope();
          break;
        case 'switch':
          pushScope();
          scanStmt(s.init);
          scanExprReads(s.tag);
          for (const c of s.cases) {
            c.exprs?.forEach(scanExprReads);
            pushScope();
            c.stmts.forEach(scanStmt);
            popScope();
          }
          popScope();
          break;
        case 'select':
          for (const c of s.cases) {
            pushScope();
            if (c.comm?.kind === 'send') {
              scanExprReads(c.comm.chan);
              scanExprReads(c.comm.val);
            } else if (c.comm?.kind === 'recv') {
              scanExprReads(c.comm.chan);
              if (c.comm.define && c.comm.lhs) {
                c.comm.lhs.forEach((l) => {
                  if (l.kind === 'ident') declareVar(l.name, c.line);
                });
              }
            }
            c.stmts.forEach(scanStmt);
            popScope();
          }
          break;
        case 'defer':
        case 'go':
          scanExprReads(s.call);
          break;
      }
    };

    fn.body.stmts.forEach(scanStmt);
    popScope();

    // Missing return check
    if (fn.returns.length > 0 && !endsWithReturn(fn.body)) {
      const endLine = fn.body.stmts.length > 0 ? fn.body.stmts[fn.body.stmts.length - 1].line : fn.line;
      diagnostics.push({
        line: endLine,
        col: 1,
        severity: 'error',
        code: 'MISSING_RETURN',
        messageEn: `missing return at end of function '${fn.name}'`,
        messageFa: `در انتهای تابع '${fn.name}' دستور return وجود ندارد`,
      });
    }
  };

  for (const d of ast.decls) {
    if (d.kind === 'func') checkFunctionBody(d);
  }

  // Check missing main function only when single non-test run
  if (!isTestMode && ast.packageName === 'main') {
    const hasMain = ast.decls.some((d) => d.kind === 'func' && d.name === 'main' && !d.recv);
    const hasTests = ast.decls.some((d) => d.kind === 'func' && d.name.startsWith('Test'));
    if (!hasMain && !hasTests && source.trim().length > 0) {
      diagnostics.push({
        line: 1,
        col: 1,
        severity: 'warning',
        code: 'NO_MAIN',
        messageEn: 'function main is undeclared in the main package',
        messageFa: 'تابع main() در پکیج main تعریف نشده است',
      });
    }
  }

  return { diagnostics, symbols };
}

function endsWithReturn(s: Stmt): boolean {
  if (s.kind === 'return') return true;
  if (s.kind === 'expr' && s.expr.kind === 'call' && s.expr.callee.kind === 'ident' && s.expr.callee.name === 'panic') {
    return true;
  }
  if (s.kind === 'block') {
    if (s.stmts.length === 0) return false;
    return endsWithReturn(s.stmts[s.stmts.length - 1]);
  }
  if (s.kind === 'if') {
    if (!s.elseStmt) return false;
    return endsWithReturn(s.then) && endsWithReturn(s.elseStmt);
  }
  if (s.kind === 'switch') {
    const hasDefault = s.cases.some((c) => c.exprs === null);
    if (!hasDefault) return false;
    return s.cases.every((c) => c.stmts.length > 0 && endsWithReturn(c.stmts[c.stmts.length - 1]));
  }
  if (s.kind === 'select') {
    return s.cases.length > 0 && s.cases.every((c) => c.stmts.length > 0 && endsWithReturn(c.stmts[c.stmts.length - 1]));
  }
  return false;
}
