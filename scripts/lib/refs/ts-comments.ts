// 用 TypeScript 7 的同步 API 提出 TS/TSX 文件里的注释和声明名。
import type { Node, SourceFile } from 'typescript/ast';
import {
  getLeadingCommentRanges,
  isClassDeclaration,
  isClassExpression,
  isComputedPropertyName,
  isEnumDeclaration,
  isEnumMember,
  isFunctionDeclaration,
  isFunctionExpression,
  isGetAccessorDeclaration,
  isIdentifier,
  isInterfaceDeclaration,
  isMethodDeclaration,
  isMethodSignatureDeclaration,
  isModuleDeclaration,
  isNumericLiteral,
  isParameterDeclaration,
  isParameterPropertyDeclaration,
  isPrivateIdentifier,
  isPropertyDeclaration,
  isPropertySignatureDeclaration,
  isSetAccessorDeclaration,
  isStringLiteralLikeNode,
  isTypeAliasDeclaration,
  isVariableDeclaration,
  SyntaxKind,
} from 'typescript/ast';
import { createFileSystem } from 'typescript/fs';
import { API } from 'typescript/sync';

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

const VIRTUAL_TS = '/__ts_analysis__/input.ts';
const VIRTUAL_TSX = '/__ts_analysis__/input.tsx';

let sharedApi: API | undefined;

function typescriptApi(): API {
  if (sharedApi !== undefined) return sharedApi;
  const api = new API();
  sharedApi = api;
  process.once('exit', () => {
    api.close();
  });
  return api;
}

export function analyzeTs(fileName: string, text: string): TsInfo {
  const virtualName = fileName.endsWith('.tsx') ? VIRTUAL_TSX : VIRTUAL_TS;
  const snapshot = typescriptApi().createSnapshot({
    fileSystem: createFileSystem([[virtualName, text]]),
    createPrograms: [
      {
        rootFiles: [virtualName],
        compilerOptions: { noLib: true, noResolve: true },
      },
    ],
  });
  try {
    const [project] = snapshot.getProjects();
    const sourceFile = project?.program.getSourceFile(virtualName);
    if (project === undefined || sourceFile === undefined) {
      throw new Error(`TypeScript 7 没有解析 ${fileName}`);
    }
    return {
      comments: commentsOf(sourceFile, text),
      diagnostics: project.program.getSyntacticDiagnostics(virtualName).length,
      lineStarts: lineStartsOf(text),
      declarations: declarationsOf(sourceFile),
    };
  } finally {
    snapshot.dispose();
  }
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

const FUNCTION_LIKE = new Set<SyntaxKind>([
  SyntaxKind.FunctionDeclaration,
  SyntaxKind.FunctionExpression,
  SyntaxKind.ArrowFunction,
  SyntaxKind.MethodDeclaration,
  SyntaxKind.Constructor,
  SyntaxKind.GetAccessor,
  SyntaxKind.SetAccessor,
]);

function commentsOf(sourceFile: SourceFile, text: string): TsComment[] {
  const comments: TsComment[] = [];
  const visit = (node: Node): void => {
    if (node.kind === SyntaxKind.JSDoc) return;
    if (isLeaf(node)) {
      const trivia = text.slice(node.pos, node.getStart(sourceFile));
      for (const range of getLeadingCommentRanges(trivia, 0) ?? []) {
        comments.push({ start: node.pos + range.pos, text: trivia.slice(range.pos, range.end) });
      }
      return;
    }
    for (const child of node.getChildren(sourceFile)) visit(child);
  };
  visit(sourceFile);
  return comments;
}

function isLeaf(node: Node): boolean {
  if (node.kind > SyntaxKind.LastToken) return false;
  return node.kind !== SyntaxKind.JsxText && node.kind !== SyntaxKind.JsxTextAllWhiteSpaces;
}

function declarationsOf(sourceFile: SourceFile): Map<string, DeclRange[]> {
  const declarations = new Map<string, DeclRange[]>();
  const add = (name: string, startLine: number, endLine: number): void => {
    const list = declarations.get(name) ?? [];
    list.push({ startLine, endLine });
    declarations.set(name, list);
  };
  const lineAt = (position: number): number =>
    sourceFile.getLineAndCharacterOfPosition(position).line + 1;
  const record = (node: Node, name: Node | undefined, isMember: boolean): void => {
    if (name === undefined) return;
    const text = nameText(name);
    if (text === undefined) return;
    if (inFunction(node, isMember)) return;
    add(text, lineAt(name.getStart(sourceFile)), lineAt(node.end - 1));
  };
  const visit = (node: Node): void => {
    if (isParameterDeclaration(node) && isParameterPropertyDeclaration(node, node.parent))
      record(node, node.name, true);
    else if (isDeclarationName(node)) record(node, node.name, false);
    node.forEachChild(visit);
  };
  visit(sourceFile);
  return declarations;
}

function isDeclarationName(node: Node): node is Node & { name?: Node } {
  return isTypeDeclaration(node) || isMemberDeclaration(node);
}

function isTypeDeclaration(node: Node): node is Node & { name?: Node } {
  return (
    isClassDeclaration(node) ||
    isClassExpression(node) ||
    isInterfaceDeclaration(node) ||
    isTypeAliasDeclaration(node) ||
    isEnumDeclaration(node) ||
    isEnumMember(node) ||
    isModuleDeclaration(node)
  );
}

function isMemberDeclaration(node: Node): node is Node & { name?: Node } {
  return (
    isFunctionDeclaration(node) ||
    isFunctionExpression(node) ||
    isVariableDeclaration(node) ||
    isPropertyDeclaration(node) ||
    isPropertySignatureDeclaration(node) ||
    isMethodDeclaration(node) ||
    isMethodSignatureDeclaration(node) ||
    isGetAccessorDeclaration(node) ||
    isSetAccessorDeclaration(node)
  );
}

function parentOf(node: Node | undefined): Node | undefined {
  // Node 的类型声明里 parent 不是可选的，但根节点在运行时没有 parent。
  return node === undefined ? undefined : node.parent;
}

function inFunction(node: Node, isMember: boolean): boolean {
  let current = isMember ? parentOf(parentOf(node)) : parentOf(node);
  while (current !== undefined) {
    if (FUNCTION_LIKE.has(current.kind)) return true;
    current = parentOf(current);
  }
  return false;
}

function nameText(name: Node): string | undefined {
  if (
    isIdentifier(name) ||
    isPrivateIdentifier(name) ||
    isStringLiteralLikeNode(name) ||
    isNumericLiteral(name)
  )
    return name.text;
  if (isComputedPropertyName(name)) {
    const { expression } = name;
    if (isStringLiteralLikeNode(expression) || isNumericLiteral(expression)) return expression.text;
    return expression.getText();
  }
  return undefined;
}
