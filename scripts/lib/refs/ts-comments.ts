// 用 typescript6（JavaScript 实现）提出 TS/TSX 文件里的注释和声明名。
import ts from 'typescript6';

export interface TsComment {
  readonly start: number;
  readonly text: string;
}

export interface DeclRange {
  readonly startLine: number;
  readonly endLine: number;
}

export interface TsInfo {
  readonly comments: TsComment[];
  readonly diagnostics: number;
  readonly lineStarts: readonly number[];
  readonly declarations: Map<string, DeclRange[]>;
}

export function analyzeTs(fileName: string, text: string): TsInfo {
  const kind = fileName.endsWith('.tsx') ? ts.ScriptKind.TSX : ts.ScriptKind.TS;
  const sourceFile = ts.createSourceFile(fileName, text, ts.ScriptTarget.Latest, true, kind);
  return {
    comments: commentsOf(sourceFile, text),
    diagnostics: diagnosticsOf(sourceFile),
    lineStarts: lineStartsOf(text),
    declarations: declarationsOf(sourceFile),
  };
}

export function lineStartsOf(text: string): number[] {
  const starts = [0];
  for (let index = 0; index < text.length; index += 1) {
    if (text[index] === '\n') starts.push(index + 1);
  }
  return starts;
}

export function positionOf(
  lineStarts: readonly number[],
  offset: number,
): { line: number; col: number } {
  let low = 0;
  let high = lineStarts.length - 1;
  while (low < high) {
    const mid = Math.ceil((low + high) / 2);
    if ((lineStarts[mid] ?? 0) <= offset) low = mid;
    else high = mid - 1;
  }
  return { line: low + 1, col: offset - (lineStarts[low] ?? 0) + 1 };
}

const FUNCTION_LIKE = new Set<ts.SyntaxKind>([
  ts.SyntaxKind.FunctionDeclaration,
  ts.SyntaxKind.FunctionExpression,
  ts.SyntaxKind.ArrowFunction,
  ts.SyntaxKind.MethodDeclaration,
  ts.SyntaxKind.Constructor,
  ts.SyntaxKind.GetAccessor,
  ts.SyntaxKind.SetAccessor,
]);

function commentsOf(sourceFile: ts.SourceFile, text: string): TsComment[] {
  const comments: TsComment[] = [];
  const visit = (node: ts.Node): void => {
    if (node.kind === ts.SyntaxKind.JSDoc) return;
    if (isLeaf(node)) {
      const trivia = text.slice(node.pos, node.getStart(sourceFile));
      for (const range of ts.getLeadingCommentRanges(trivia, 0) ?? []) {
        comments.push({ start: node.pos + range.pos, text: trivia.slice(range.pos, range.end) });
      }
      return;
    }
    for (const child of node.getChildren(sourceFile)) visit(child);
  };
  visit(sourceFile);
  return comments;
}

function isLeaf(node: ts.Node): boolean {
  if (node.kind > ts.SyntaxKind.LastToken) return false;
  return node.kind !== ts.SyntaxKind.JsxText && node.kind !== ts.SyntaxKind.JsxTextAllWhiteSpaces;
}

function diagnosticsOf(sourceFile: ts.SourceFile): number {
  // parseDiagnostics 不在公开类型里，用 in 做类型守卫，不靠 as unknown as 关掉类型检查。
  if (!('parseDiagnostics' in sourceFile)) return 0;
  const diagnostics = sourceFile.parseDiagnostics;
  return Array.isArray(diagnostics) ? diagnostics.length : 0;
}

function declarationsOf(sourceFile: ts.SourceFile): Map<string, DeclRange[]> {
  const declarations = new Map<string, DeclRange[]>();
  const add = (name: string, startLine: number, endLine: number): void => {
    const list = declarations.get(name) ?? [];
    list.push({ startLine, endLine });
    declarations.set(name, list);
  };
  const lineAt = (position: number): number =>
    sourceFile.getLineAndCharacterOfPosition(position).line + 1;
  const record = (node: ts.Node, name: ts.Node | undefined, isMember: boolean): void => {
    if (name === undefined) return;
    const text = nameText(name);
    if (text === undefined) return;
    if (inFunction(node, isMember)) return;
    add(text, lineAt(name.getStart(sourceFile)), lineAt(node.end - 1));
  };
  const visit = (node: ts.Node): void => {
    if (ts.isParameter(node) && ts.isParameterPropertyDeclaration(node, node.parent))
      record(node, node.name, true);
    else if (isDeclarationName(node)) record(node, node.name, false);
    ts.forEachChild(node, visit);
  };
  visit(sourceFile);
  return declarations;
}

function isDeclarationName(node: ts.Node): node is ts.Node & { name?: ts.Node } {
  return isTypeDeclaration(node) || isMemberDeclaration(node);
}

function isTypeDeclaration(node: ts.Node): node is ts.Node & { name?: ts.Node } {
  return (
    ts.isClassDeclaration(node) ||
    ts.isClassExpression(node) ||
    ts.isInterfaceDeclaration(node) ||
    ts.isTypeAliasDeclaration(node) ||
    ts.isEnumDeclaration(node) ||
    ts.isEnumMember(node) ||
    ts.isModuleDeclaration(node)
  );
}

function isMemberDeclaration(node: ts.Node): node is ts.Node & { name?: ts.Node } {
  return (
    ts.isFunctionDeclaration(node) ||
    ts.isFunctionExpression(node) ||
    ts.isVariableDeclaration(node) ||
    ts.isPropertyDeclaration(node) ||
    ts.isPropertySignature(node) ||
    ts.isMethodDeclaration(node) ||
    ts.isMethodSignature(node) ||
    ts.isGetAccessor(node) ||
    ts.isSetAccessor(node)
  );
}

function parentOf(node: ts.Node | undefined): ts.Node | undefined {
  // ts.Node 的类型声明里 parent 不是可选的，但根节点在运行时没有 parent。
  return node === undefined ? undefined : node.parent;
}

function inFunction(node: ts.Node, isMember: boolean): boolean {
  let current = isMember ? parentOf(parentOf(node)) : parentOf(node);
  while (current !== undefined) {
    if (FUNCTION_LIKE.has(current.kind)) return true;
    current = parentOf(current);
  }
  return false;
}

function nameText(name: ts.Node): string | undefined {
  if (
    ts.isIdentifier(name) ||
    ts.isPrivateIdentifier(name) ||
    ts.isStringLiteralLike(name) ||
    ts.isNumericLiteral(name)
  )
    return name.text;
  if (ts.isComputedPropertyName(name)) {
    const { expression } = name;
    if (ts.isStringLiteralLike(expression) || ts.isNumericLiteral(expression))
      return expression.text;
    return expression.getText();
  }
  return undefined;
}
