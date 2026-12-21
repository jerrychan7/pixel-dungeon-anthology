// 只读打开 pd.ignore/ 下一个仓库目录的 CodeGraph 索引，取文件列表、每个文件的声明节点和内容哈希。
// 哪个仓库用哪个索引、文件在索引里的路径是什么，见 lock.ts 的 locateRepo 和 indexPathOf：
// 原版两个仓库共用 pd.ignore/original 下这一个索引，文件在索引里的路径前面多出仓库目录名；其余仓库各用自己目录下的索引。
// 不写索引、不跑同步；索引与钉住提交是否一致由 generate 用内容哈希判断。
import { createRequire } from 'node:module';
import { IndexNotBuiltError, indexStateOf } from './index-problems.ts';

/** 索引里的一个节点，只列清单用得到的字段。 */
export interface IndexNode {
  readonly kind: string;
  readonly name: string;
  /** 形如 com.watabou.pixeldungeon.actors.hero::Hero::ready；匿名类的名字形如 <Listener$anon@28>。 */
  readonly qualifiedName: string;
  readonly startLine: number;
  readonly endLine: number;
  /** 方法与构造器的签名；别的节点是空字符串。 */
  readonly signature: string;
  /** 节点的文档字符串；CodeGraph 给 Lombok 合成的方法挂的标记也在这里，没有时是 null。 */
  readonly docstring?: string | null;
}

export interface IndexFileRecord {
  /** 相对索引根的路径，第一段是仓库目录名。 */
  readonly path: string;
  readonly contentHash: string | null;
}

export interface IndexReader {
  files(): readonly IndexFileRecord[];
  /** 文件不在索引里时返回 null。 */
  file(relativePath: string): IndexFileRecord | null;
  nodesIn(relativePath: string): readonly IndexNode[];
  /**
   * 一次取出多个文件的节点，按文件路径分组；没有节点的文件不在表里。
   * 同一个文件里节点的先后可以和 nodesIn 给的不一样，所以要和清单逐个对照时用 nodesIn；只数个数时用这个。
   */
  nodesInFiles(relativePaths: readonly string[]): ReadonlyMap<string, readonly IndexNode[]>;
  close(): void;
}

interface GraphLike {
  getFiles(): unknown;
  getFile(relativePath: string): unknown;
  getNodesInFile(relativePath: string): unknown;
  getNodesInFiles(relativePaths: readonly string[]): unknown;
  close(): void;
}

/** CodeGraph 的静态接口：只用到建索引状态查询和打开。 */
interface CodeGraphStatic {
  isInitialized(projectRoot: string): boolean;
  open(projectRoot: string, options?: { readonly readOnly?: boolean }): Promise<unknown>;
}

export async function openIndex(indexRoot: string): Promise<IndexReader> {
  // 先看 .codegraph 目录里有没有 codegraph.db：目录在、库文件不在时用我们自己的话说（index-problems.ts），
  // 不转述 codegraph 的「下没有 .codegraph 索引」。库文件在、索引没建完的才交给 codegraph 判断。
  if (indexStateOf(indexRoot) === 'noDatabase') throw new IndexNotBuiltError(indexRoot);
  const { CodeGraph } = loadCodeGraphModule();
  if (!CodeGraph.isInitialized(indexRoot)) throw new Error(`${indexRoot} 下没有 .codegraph 索引`);
  let opened: unknown;
  try {
    opened = await CodeGraph.open(indexRoot, { readOnly: true });
  } catch (error) {
    const text = error instanceof Error ? error.message : String(error);
    if (/lock/i.test(text)) throw new Error('索引正被另一个进程使用（锁冲突）');
    throw new Error(`打开索引失败：${text}`);
  }
  if (!isGraphLike(opened)) throw new Error('@colbymchenry/codegraph 的接口变了');
  const graph = opened;
  return {
    files: (): readonly IndexFileRecord[] => fileRecords(graph.getFiles()),
    file: (relativePath: string): IndexFileRecord | null => fileRecord(graph.getFile(relativePath)),
    nodesIn: (relativePath: string): readonly IndexNode[] =>
      nodesOf(graph.getNodesInFile(relativePath)),
    nodesInFiles: (relativePaths: readonly string[]): ReadonlyMap<string, readonly IndexNode[]> =>
      nodesByFile(graph.getNodesInFiles(relativePaths)),
    close: (): void => {
      graph.close();
    },
  };
}

/** getNodesInFiles 给的是一串带 filePath 的节点，按 filePath 归到各自的文件下。 */
function nodesByFile(value: unknown): ReadonlyMap<string, readonly IndexNode[]> {
  if (!Array.isArray(value)) throw new Error('@colbymchenry/codegraph 的接口变了：getNodesInFiles');
  const grouped = new Map<string, IndexNode[]>();
  for (const node of value) {
    if (!isNodeShape(node) || !('filePath' in node) || typeof node.filePath !== 'string')
      throw new Error('@colbymchenry/codegraph 的接口变了：getNodesInFiles 的节点没有 filePath');
    const list = grouped.get(node.filePath) ?? [];
    list.push(nodeItem(node));
    grouped.set(node.filePath, list);
  }
  return grouped;
}

function fileRecords(value: unknown): readonly IndexFileRecord[] {
  if (!Array.isArray(value)) throw new Error('@colbymchenry/codegraph 的接口变了：getFiles');
  return value.map(fileRecord).filter((record): record is IndexFileRecord => record !== null);
}

function fileRecord(value: unknown): IndexFileRecord | null {
  if (!isRecord(value) || typeof value.path !== 'string') return null;
  return {
    path: value.path,
    contentHash: typeof value.contentHash === 'string' ? value.contentHash : null,
  };
}

function nodesOf(value: unknown): readonly IndexNode[] {
  if (!Array.isArray(value)) throw new Error('@colbymchenry/codegraph 的接口变了：getNodesInFile');
  const nodes: IndexNode[] = [];
  for (const node of value) if (isNodeShape(node)) nodes.push(nodeItem(node));
  return nodes;
}

interface NodeShape {
  readonly kind: string;
  readonly name: string;
  readonly qualifiedName: string;
  readonly startLine: number;
  readonly endLine: number;
  readonly signature: unknown;
  readonly docstring?: unknown;
}

function isNodeShape(value: unknown): value is NodeShape {
  return (
    isRecord(value) &&
    typeof value.kind === 'string' &&
    typeof value.name === 'string' &&
    typeof value.qualifiedName === 'string' &&
    typeof value.startLine === 'number' &&
    typeof value.endLine === 'number'
  );
}

function nodeItem(node: NodeShape): IndexNode {
  return {
    kind: node.kind,
    name: node.name,
    qualifiedName: node.qualifiedName,
    startLine: node.startLine,
    endLine: node.endLine,
    signature: typeof node.signature === 'string' ? node.signature : '',
    docstring: typeof node.docstring === 'string' ? node.docstring : null,
  };
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function isGraphLike(value: unknown): value is GraphLike {
  return (
    isRecord(value) &&
    typeof value.getFiles === 'function' &&
    typeof value.getFile === 'function' &&
    typeof value.getNodesInFile === 'function' &&
    typeof value.getNodesInFiles === 'function' &&
    typeof value.close === 'function'
  );
}

function loadCodeGraphModule(): { readonly CodeGraph: CodeGraphStatic } {
  const require = createRequire(import.meta.url);
  const loaded: unknown = require('@colbymchenry/codegraph');
  if (!isRecord(loaded) || !isCodeGraphClass(loaded.CodeGraph))
    throw new Error('@colbymchenry/codegraph 的接口变了');
  return { CodeGraph: loaded.CodeGraph };
}

function isCodeGraphClass(value: unknown): value is CodeGraphStatic {
  return typeof value === 'function' && 'isInitialized' in value && 'open' in value;
}
