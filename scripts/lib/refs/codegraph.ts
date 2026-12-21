// 用 CodeGraph 的索引核对 Java 符号：索引里的名字、行段与内容哈希来自语法树解析。
// 只读打开：不写索引、不拿写锁；索引是否与钉住提交一致由调用方用内容哈希判断。
import { createRequire } from 'node:module';
import { IndexNotBuiltError, indexStateOf } from './index-problems.ts';

// 只有这些种类的节点算「符号」，局部变量、参数、导入不算。
const SYMBOL_KINDS = new Set([
  'class',
  'interface',
  'method',
  'function',
  'field',
  'constant',
  'enum',
  'enum_member',
  'type_alias',
  'namespace',
]);
// CodeGraph 给 Lombok 生成的方法挂这个标记，它们没有对应的 Java 源码，不算符号，也不算成员。
const LOMBOK = /^Lombok-generated/;

/** 节点的 docstring 带没带 Lombok 合成的标记；toSymbolMap 和成员模型共用这一处判断。 */
export function isLombokGenerated(docstring: string | null | undefined): boolean {
  return typeof docstring === 'string' && LOMBOK.test(docstring);
}

export interface SymbolRange {
  readonly startLine: number;
  readonly endLine: number;
}

export type SymbolMap = Map<string, SymbolRange[]>;

export interface SymbolNode {
  readonly kind: string;
  readonly name: string;
  readonly startLine: number;
  readonly endLine: number;
  readonly docstring?: string | null;
  /** 索引记的限定名，形如 `com.watabou.pixeldungeon.actors.hero::Hero::ready`。 */
  readonly qualifiedName?: string;
}

export interface SymbolIndex {
  /** 文件在索引里查到的符号；文件不在索引里时返回 undefined。 */
  symbolsIn(relativePath: string): SymbolMap | undefined;
  /**
   * 文件在索引里的全部节点，带种类（method、field、class……）与限定名，不做筛选；
   * 文件不在索引里时返回 undefined。需要区分「方法」与「字段、类」的调用方用它。
   */
  nodesIn(relativePath: string): readonly SymbolNode[] | undefined;
  /** 索引记录的该文件内容哈希；文件不在索引里时返回 undefined。 */
  contentHash(relativePath: string): string | undefined;
  close(): void;
}

interface GraphLike {
  getNodesInFile(relativePath: string): readonly SymbolNode[];
  getFile(relativePath: string): { readonly contentHash?: string | null } | null;
  close(): void;
}

/** CodeGraph 的静态接口：只用到建索引状态查询和打开。 */
interface CodeGraphStatic {
  isInitialized(projectRoot: string): boolean;
  open(projectRoot: string, options?: { readonly readOnly?: boolean }): Promise<GraphLike>;
}

export async function openSymbolIndex(indexRoot: string): Promise<SymbolIndex> {
  // 和 index-reader.ts 的 openIndex 一样：目录在、库文件不在时用我们自己的话说，不转述 codegraph 的。
  if (indexStateOf(indexRoot) === 'noDatabase') throw new IndexNotBuiltError(indexRoot);
  const { CodeGraph } = loadCodeGraphModule();
  if (!CodeGraph.isInitialized(indexRoot)) throw new Error('没有 .codegraph 索引');
  let graph: GraphLike;
  try {
    graph = await CodeGraph.open(indexRoot, { readOnly: true });
  } catch (error) {
    const text = error instanceof Error ? error.message : String(error);
    if (/lock/i.test(text)) throw new Error('索引正被另一个进程使用（锁冲突）');
    throw new Error(`打开索引失败：${text}`);
  }
  return {
    symbolsIn: (relativePath: string): SymbolMap | undefined => symbolsIn(graph, relativePath),
    nodesIn: (relativePath: string): readonly SymbolNode[] | undefined =>
      nodesIn(graph, relativePath),
    contentHash: (relativePath: string): string | undefined =>
      graph.getFile(relativePath)?.contentHash ?? undefined,
    close: (): void => {
      graph.close();
    },
  };
}

/** 把节点折成「名字 → 行段列表」，只留符号种类、跳过 Lombok 合成的方法。 */
export function toSymbolMap(nodes: readonly SymbolNode[]): SymbolMap {
  const map: SymbolMap = new Map();
  for (const node of nodes) {
    if (!SYMBOL_KINDS.has(node.kind)) continue;
    if (isLombokGenerated(node.docstring)) continue;
    const list = map.get(node.name) ?? [];
    list.push({ startLine: node.startLine, endLine: node.endLine });
    map.set(node.name, list);
  }
  return map;
}

function symbolsIn(graph: GraphLike, relativePath: string): SymbolMap | undefined {
  const map = toSymbolMap(graph.getNodesInFile(relativePath));
  // 既没有文件记录也没有符号：这个文件不在索引里。
  if (map.size === 0 && graph.getFile(relativePath) === null) return undefined;
  return map;
}

function nodesIn(graph: GraphLike, relativePath: string): readonly SymbolNode[] | undefined {
  const nodes = graph.getNodesInFile(relativePath);
  // 既没有文件记录也没有节点：这个文件不在索引里。
  if (nodes.length === 0 && graph.getFile(relativePath) === null) return undefined;
  return nodes;
}

function loadCodeGraphModule(): { readonly CodeGraph: CodeGraphStatic } {
  const require = createRequire(import.meta.url);
  const loaded: unknown = require('@colbymchenry/codegraph');
  if (!isModuleWithCodeGraph(loaded)) throw new Error('@colbymchenry/codegraph 的接口变了');
  return { CodeGraph: loaded.CodeGraph };
}

function isModuleWithCodeGraph(value: unknown): value is { readonly CodeGraph: CodeGraphStatic } {
  if (typeof value !== 'object' || value === null || !('CodeGraph' in value)) return false;
  return isCodeGraphClass(value.CodeGraph);
}

function isCodeGraphClass(value: unknown): value is CodeGraphStatic {
  return typeof value === 'function' && 'isInitialized' in value && 'open' in value;
}
