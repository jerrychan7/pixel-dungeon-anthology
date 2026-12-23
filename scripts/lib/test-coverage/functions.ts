// 从一个 TypeScript 源文件里列出有函数体的函数，以及每个函数里可以单独判断“执行过没有”的节点。
import { parseSync } from 'vite';

export interface Span {
  readonly start: number;
  readonly end: number;
}

export interface Unit extends Span {
  readonly type: string;
}

export interface SourceFunction {
  readonly name: string;
  /** 所在的类名，或者装着它的对象字面量的变量名；顶层函数是 null。 */
  readonly owner: string | null;
  readonly body: Span;
  /** 函数体里的语句、三元表达式的两支、逻辑运算的右边。 */
  readonly units: readonly Unit[];
}

export interface SourceFile {
  readonly functions: readonly SourceFunction[];
  /** 类、类字段、顶层常量、对象属性的名字：原版的方法改成数据时按它认。 */
  readonly data: ReadonlySet<string>;
  readonly classes: ReadonlySet<string>;
}

interface Node extends Span {
  readonly type: string;
  readonly [key: string]: unknown;
}

const isNode = (value: unknown): value is Node =>
  typeof value === 'object' && value !== null && 'type' in value && 'start' in value;

const child = (node: Node, key: string): Node | null => {
  const value = node[key];
  return isNode(value) ? value : null;
};

const childrenOf = (node: Node): Node[] => Object.values(node).flat().filter(isNode);

const FUNCTION = new Set(['FunctionDeclaration', 'FunctionExpression', 'ArrowFunctionExpression']);
const CLASS = new Set(['ClassDeclaration', 'ClassExpression']);
const BINDING = new Set([
  'MethodDefinition',
  'PropertyDefinition',
  'Property',
  'VariableDeclarator',
]);

/** 带名字的位置：方法、属性、变量、函数声明。 */
function nameOf(node: Node): string | null {
  const key = child(node, 'key') ?? child(node, 'id');
  const name = key?.['name'] ?? key?.['value'];
  return typeof name === 'string' ? name : null;
}

function unitsOf(body: Node): Unit[] {
  const units: Unit[] = [];
  const add = (node: unknown): void => {
    if (isNode(node)) units.push({ type: node.type, start: node.start, end: node.end });
  };
  const visit = (node: Node): void => {
    if (/(Statement|^VariableDeclaration)$/.test(node.type) && node.type !== 'BlockStatement')
      add(node);
    if (node.type === 'ConditionalExpression') {
      add(node['consequent']);
      add(node['alternate']);
    }
    if (node.type === 'LogicalExpression') add(node['right']);
    childrenOf(node).forEach(visit);
  };
  visit(body);
  if (body.type !== 'BlockStatement') add(body);
  return units;
}

export function readSource(path: string, text: string): SourceFile {
  const parsed = parseSync(path, text);
  if (parsed.errors.length > 0) throw new Error(`解析失败：${path}`);
  const functions: SourceFunction[] = [];
  const data = new Set<string>();
  const classes = new Set<string>();

  const addFunction = (node: Node, owner: string | null, name: string | null): void => {
    const body = child(node, 'body');
    const own = nameOf(node) ?? name;
    if (body && own !== null)
      functions.push({
        name: own,
        owner,
        body: { start: body.start, end: body.end },
        units: unitsOf(body),
      });
  };

  const visit = (node: Node, owner: string | null, name: string | null): void => {
    let nextOwner = owner;
    let nextName: string | null = null;
    if (CLASS.has(node.type)) {
      nextOwner = nameOf(node) ?? name;
      if (nextOwner !== null) classes.add(nextOwner);
    } else if (BINDING.has(node.type)) {
      nextName = nameOf(node);
      const value = child(node, 'value') ?? child(node, 'init');
      if (nextName !== null && !FUNCTION.has(value?.type ?? '')) {
        data.add(nextName);
        if (value?.type === 'ObjectExpression') nextOwner = nextName;
      }
    } else if (FUNCTION.has(node.type)) {
      addFunction(node, owner, name);
    }
    for (const next of childrenOf(node)) visit(next, nextOwner, nextName);
  };
  if (!isNode(parsed.program)) throw new Error(`解析结果里没有语法树：${path}`);
  visit(parsed.program, null, null);
  return { functions, data, classes };
}
