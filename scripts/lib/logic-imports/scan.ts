// 用 TypeScript 7 的同步 API 解析源文件，找出每个文件在运行时 import 哪些逻辑文件、继承谁、加载时用到哪些 import 进来的名字。
//
// 加载时执行的代码指：模块顶层的语句、静态字段的初始值、静态块、extends 后面的表达式。函数体一般不算，下面三种算：
// 当场调用的函数；在顶层调用的、写在同一个文件里的函数；交给方法调用的回调，例如 list.map(() => …)。
// 交给普通函数的回调不算，例如 classSet(() => […])：它们以后才执行。
// 在顶层 new 逻辑里的类单独记下来，不看构造函数里面用到了什么：规则直接禁止这样写。
// 查不出来的：在顶层调用类的静态方法时，那个方法里面用到了什么。
import { posix } from 'node:path';
import type { ImportDeclaration, Node, SourceFile } from 'typescript/ast';
import {
  isArrowFunction,
  isCallExpression,
  isClassDeclaration,
  isClassExpression,
  isComputedPropertyName,
  isExportDeclaration,
  isFunctionDeclaration,
  isFunctionExpression,
  isIdentifier,
  isImportDeclaration,
  isNamedImports,
  isNamespaceImport,
  isNewExpression,
  isParenthesizedExpression,
  isPropertyAccessExpression,
  isPropertyAssignment,
  isPropertyDeclaration,
  isStringLiteral,
  isVariableStatement,
  SyntaxKind,
} from 'typescript/ast';
import { API, ScriptKind } from 'typescript/sync';

export interface LoadUse {
  readonly name: string;
  /** 这个名字是从哪个文件 import 的。 */
  readonly file: string;
  readonly line: number;
}

export interface LoadCreate {
  readonly name: string;
  readonly line: number;
}

export interface LogicFile {
  /** 运行时 import 的逻辑文件。 */
  readonly imports: ReadonlySet<string>;
  /** 这个文件里的类继承的类，是从哪些文件 import 的。 */
  readonly parents: ReadonlySet<string>;
  /** 加载时用到的名字，extends 后面的不算。 */
  readonly usedAtLoad: readonly LoadUse[];
  /** 加载时 new 的逻辑里的类，import 进来的和写在这个文件里的都算。 */
  readonly createdAtLoad: readonly LoadCreate[];
  /** 加载时调用的、import 进来的函数，或者 import 进来的对象的方法。 */
  readonly calledAtLoad: readonly LoadUse[];
}

/** 键是从仓库根算起的路径，用 / 分隔；值是文件内容。import 只解析到这里面有的文件。 */
export function scanSources(sources: ReadonlyMap<string, string>): Map<string, LogicFile> {
  const files = new Map<string, LogicFile>();
  const api = new API();
  try {
    for (const [path, text] of sources) {
      const lease = api.createSourceFile(path, text, { scriptKind: ScriptKind.TS });
      try {
        files.set(path, scanFile(path, text, lease.sourceFile, sources));
      } finally {
        lease.dispose();
      }
    }
  } finally {
    api.close();
  }
  return files;
}

const LOGIC_ALIAS = '@logic/';

function resolveImport(
  from: string,
  specifier: string,
  sources: ReadonlyMap<string, string>,
): string | null {
  let base: string;
  if (specifier.startsWith(LOGIC_ALIAS)) {
    base = posix.join('src/logic', specifier.slice(LOGIC_ALIAS.length));
  } else if (specifier.startsWith('.')) {
    base = posix.join(posix.dirname(from), specifier);
  } else {
    return null;
  }
  return [base, `${base}.ts`, `${base}/index.ts`].find((path) => sources.has(path)) ?? null;
}

/** import 进来以后在运行时有值的名字。 */
function valueNamesOf(node: ImportDeclaration): string[] {
  const clause = node.importClause;
  if (clause === undefined) return [];
  const names = clause.name === undefined ? [] : [clause.name.text];
  const bindings = clause.namedBindings;
  if (bindings === undefined) return names;
  if (isNamespaceImport(bindings)) return [...names, bindings.name.text];
  if (!isNamedImports(bindings)) return names;
  return [
    ...names,
    ...bindings.elements.filter((element) => !element.isTypeOnly).map(({ name }) => name.text),
  ];
}

interface Linked {
  readonly imports: Set<string>;
  /** import 进来的名字到它所在的文件。 */
  readonly names: Map<string, string>;
}

function linkedFilesOf(
  path: string,
  source: SourceFile,
  sources: ReadonlyMap<string, string>,
): Linked {
  const linked: Linked = { imports: new Set(), names: new Map() };
  for (const node of source.statements) {
    // import type 和 export type 编译后就没有了；import { type A } 会留下一句运行时的 import，照样算。
    const isImport = isImportDeclaration(node);
    if (isImport && node.importClause?.phaseModifier === SyntaxKind.TypeKeyword) continue;
    if (!isImport && (!isExportDeclaration(node) || node.isTypeOnly)) continue;
    const specifier = node.moduleSpecifier;
    if (specifier === undefined || !isStringLiteral(specifier)) continue;
    const target = resolveImport(path, specifier.text, sources);
    if (target === null) continue;
    linked.imports.add(target);
    if (isImport) for (const name of valueNamesOf(node)) linked.names.set(name, target);
  }
  return linked;
}

/** 写在模块顶层的函数，按名字取。 */
function localFunctionsOf(source: SourceFile): Map<string, Node> {
  const functions = new Map<string, Node>();
  for (const node of source.statements) {
    if (isFunctionDeclaration(node) && node.name !== undefined) functions.set(node.name.text, node);
    if (!isVariableStatement(node)) continue;
    for (const { name, initializer } of node.declarationList.declarations) {
      if (initializer !== undefined && isIdentifier(name) && isFunctionValue(initializer)) {
        functions.set(name.text, initializer);
      }
    }
  }
  return functions;
}

/** 写在模块顶层的类的名字。 */
function localClassesOf(source: SourceFile): Set<string> {
  const classes = new Set<string>();
  for (const node of source.statements) {
    if (isClassDeclaration(node) && node.name !== undefined) classes.add(node.name.text);
    if (!isVariableStatement(node)) continue;
    for (const { name, initializer } of node.declarationList.declarations) {
      if (initializer !== undefined && isIdentifier(name) && isClassExpression(initializer)) {
        classes.add(name.text);
      }
    }
  }
  return classes;
}

/** a、a.b、a.b.c 最前面的那个名字；别的写法返回 null。 */
function rootNameOf(node: Node): string | null {
  let root = withoutParentheses(node);
  while (isPropertyAccessExpression(root)) root = withoutParentheses(root.expression);
  return isIdentifier(root) ? root.text : null;
}

function isFunctionValue(node: Node): boolean {
  return isArrowFunction(node) || isFunctionExpression(node);
}

function withoutParentheses(node: Node): Node {
  let inner = node;
  while (isParenthesizedExpression(inner)) inner = inner.expression;
  return inner;
}

/** 加载时不执行的：函数，和只有类型的语法。 */
const NOT_EXECUTED: ReadonlySet<SyntaxKind> = new Set([
  SyntaxKind.FunctionDeclaration,
  SyntaxKind.FunctionExpression,
  SyntaxKind.ArrowFunction,
  SyntaxKind.MethodDeclaration,
  SyntaxKind.Constructor,
  SyntaxKind.GetAccessor,
  SyntaxKind.SetAccessor,
  SyntaxKind.InterfaceDeclaration,
  SyntaxKind.TypeAliasDeclaration,
  SyntaxKind.TypeReference,
  SyntaxKind.TypeQuery,
  SyntaxKind.ImportDeclaration,
  SyntaxKind.ExportDeclaration,
]);

function scanFile(
  path: string,
  text: string,
  source: SourceFile,
  sources: ReadonlyMap<string, string>,
): LogicFile {
  const { imports, names } = linkedFilesOf(path, source, sources);
  const localFunctions = localFunctionsOf(source);
  const localClasses = localClassesOf(source);
  const parents = new Set<string>();
  const usedAtLoad: LoadUse[] = [];
  const createdAtLoad: LoadCreate[] = [];
  const calledAtLoad: LoadUse[] = [];
  const executed = new Set<Node>();

  const lineOf = (node: Node): number => text.slice(0, node.getStart(source)).split('\n').length;

  const visitChildren = (node: Node): void => {
    node.forEachChild((child) => {
      visit(child);
      return undefined;
    });
  };

  /** node 会被当场调用。它是一个函数，或者是同一个文件里函数的名字时，函数体也会执行。 */
  const visitCalled = (node: Node): void => {
    const name = rootNameOf(node);
    const file = name === null ? undefined : names.get(name);
    if (name !== null && file !== undefined) calledAtLoad.push({ name, file, line: lineOf(node) });
    const callee = withoutParentheses(node);
    const body = isIdentifier(callee) ? localFunctions.get(callee.text) : callee;
    if (body === undefined || executed.has(body)) return;
    if (!isFunctionValue(body) && !isFunctionDeclaration(body)) return;
    executed.add(body);
    visitChildren(body);
  };

  const visitParent = (node: Node): void => {
    if (isIdentifier(node)) {
      const file = names.get(node.text);
      if (file !== undefined) parents.add(file);
      return;
    }
    if (NOT_EXECUTED.has(node.kind)) return;
    if (isPropertyAccessExpression(node)) {
      visitParent(node.expression);
      return;
    }
    node.forEachChild((child) => {
      visitParent(child);
      return undefined;
    });
  };

  /** new 的是逻辑里的类时记下来，返回 true。 */
  const recordCreated = (callee: Node): boolean => {
    const name = rootNameOf(callee);
    if (name === null || (!names.has(name) && !localClasses.has(name))) return false;
    createdAtLoad.push({ name, line: lineOf(callee) });
    return true;
  };

  /** 类和字段：只看加载时会执行的部分。处理过的返回 true。 */
  const visitClassSyntax = (node: Node): boolean => {
    if (isClassDeclaration(node) || isClassExpression(node)) {
      for (const clause of node.heritageClauses ?? []) {
        if (clause.token === SyntaxKind.ExtendsKeyword) visitParent(clause);
      }
      for (const member of node.members) visit(member);
      return true;
    }
    if (isPropertyDeclaration(node)) {
      if (isComputedPropertyName(node.name)) visit(node.name);
      // 实例字段的初始值在造对象时才执行。
      const isStatic = node.modifiers?.some(({ kind }) => kind === SyntaxKind.StaticKeyword);
      if (isStatic === true && node.initializer !== undefined) visit(node.initializer);
      return true;
    }
    return false;
  };

  /** 有专门写法的几种语法。处理过的返回 true，其余的由 visit 逐个看子节点。 */
  const visitSpecial = (node: Node): boolean => {
    if (visitClassSyntax(node)) return true;
    // 已经记成 new 的，类名不再记一次，只看参数。
    if (isNewExpression(node) && recordCreated(node.expression)) {
      node.arguments?.forEach(visit);
      return true;
    }
    if (isPropertyAccessExpression(node)) {
      visit(node.expression);
      return true;
    }
    if (isPropertyAssignment(node)) {
      if (isComputedPropertyName(node.name)) visit(node.name);
      visit(node.initializer);
      return true;
    }
    return false;
  };

  const visit = (node: Node): void => {
    if (NOT_EXECUTED.has(node.kind) || visitSpecial(node)) return;
    if (isCallExpression(node)) {
      visitCalled(node.expression);
      if (isPropertyAccessExpression(node.expression)) node.arguments.forEach(visitCalled);
    }
    if (isIdentifier(node)) {
      const file = names.get(node.text);
      if (file !== undefined) usedAtLoad.push({ name: node.text, file, line: lineOf(node) });
    }
    visitChildren(node);
  };

  visitChildren(source);
  return { imports, parents, usedAtLoad, createdAtLoad, calledAtLoad };
}
