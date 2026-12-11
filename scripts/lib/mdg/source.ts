// 上游源码那一类节点：从一个位置串定位到文件与方法。它们的入度与全库排行在 source-refs.ts。
//
// 参考实现的「本体源码」是反编译出来的 C# 源码树，方法范围靠缩进与大括号现算；本仓的上游
// 源码在 pd.ignore/ 下（README「目录」一节），都是 Java 仓库，方法范围直接取各仓库的 CodeGraph
// 索引（scripts/lib/refs/codegraph.ts），`pnpm run refs` 核对时查的也是这份索引。
import { existsSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import type { SymbolNode } from '../refs/codegraph.ts';
import { lineItem, splitItems, symbolItem } from '../refs/items.ts';

/** 上游源码的根，相对仓库根。 */
export const SOURCE_ROOT = 'pd.ignore';

/**
 * 入参是上游源码位置还是小节 id —— 按扩展名分，`.md` 之外的都当源码。
 * 只收 pd.ignore/ 下的上游源码，不收本仓自己的 `src/`：本仓代码两个方向都归 CodeGraph 管。
 */
export const isSourceId = (id: string): boolean => !id.replace(/#.*$/, '').endsWith('.md');

/** 一个源码位置：`file` 相对 pd.ignore/;`line` 是片段里的起始行；`name` 是片段里的符号名。 */
export interface SourcePos {
  readonly file: string;
  readonly line: number | null;
  readonly name: string | null;
}

const HASH_LINE = /^L(\d+)(?:-L?\d+)?$/;
const COLON_LINE = /^(.*?):(\d+)(?:-\d+)?$/;

/**
 * 拆开一个源码位置串。行号有两种写法，`#L802` 与 `:802`，参考实现认这两种；本仓的文档
 * 还按 docs/conventions/references.md 写符号名（`#ready`），或符号名带行段（`#ready:466-470`），
 * 所以多认这两种：符号名直接给出归属的方法，行段给出起始行。
 */
export function parseSourceId(id: string): SourcePos {
  const hash = id.indexOf('#');
  if (hash !== -1) {
    const file = id.slice(0, hash);
    const fragment = id.slice(hash + 1);
    const plain = HASH_LINE.exec(fragment);
    if (plain?.[1] !== undefined) return { file, line: Number(plain[1]), name: null };
    return { file, ...parseFragment(fragment) };
  }
  const byColon = COLON_LINE.exec(id);
  if (byColon?.[1] !== undefined && byColon[2] !== undefined)
    return { file: byColon[1], line: Number(byColon[2]), name: null };
  return { file: id, line: null, name: null };
}

/** 片段的第一项：行号段给起始行，符号项给名字与行段。 */
function parseFragment(fragment: string): Pick<SourcePos, 'line' | 'name'> {
  const item = splitItems(fragment)[0];
  if (item === undefined) return { line: null, name: null };
  const line = lineItem(item);
  if (line !== null) return { line: line[0], name: null };
  const symbol = symbolItem(item);
  if (symbol === null) return { line: null, name: null };
  return { line: symbol.range?.[0] ?? null, name: symbol.name };
}

/**
 * 把用户写的文件名对到源码树里的路径（相对 pd.ignore/）。裸文件名（`Hero.java`）也认 ——
 * 文档里的链接写全路径，而人手敲的时候不会。裸文件名在全树里不唯一时返回全部命中，
 * 由调用方让用户写清路径。
 */
export function findSourceFile(root: string, name: string): string | string[] {
  const direct = join(root, name);
  if (existsSync(direct) && statSync(direct).isFile()) return name;
  const base = name.slice(name.lastIndexOf('/') + 1);
  const hits: string[] = [];
  walkFor(root, '', base, hits);
  // readdir 给的顺序随文件系统变；同名文件的清单按路径排好，每次输出都一样。
  hits.sort();
  const [only] = hits;
  return hits.length === 1 && only !== undefined ? only : hits;
}

// 逛源码树时不进这几个目录：它们不是源码，文件却很多。
const SKIP_DIRS = new Set(['.git', '.codegraph', 'node_modules']);

function walkFor(dir: string, rel: string, base: string, hits: string[]): void {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const childRel = rel ? `${rel}/${entry.name}` : entry.name;
    if (entry.isDirectory()) {
      if (!SKIP_DIRS.has(entry.name)) walkFor(join(dir, entry.name), childRel, base, hits);
    } else if (entry.name === base) hits.push(childRel);
  }
}

/** CodeGraph 索引里算方法的节点种类。构造函数在 Java 索引里也记成 method。 */
const METHOD_KINDS = new Set(['method', 'function']);

/** 一次索引查询的结果：`nodes` 是该文件在索引里的全部节点，文件不在索引里是 undefined。 */
export interface SymbolAnswer {
  readonly nodes: readonly SymbolNode[] | undefined;
  /** 索引用不了的原因（没建索引、被别的进程占着）；能用时为 null。 */
  readonly problem: string | null;
}

/** 查一个文件在 CodeGraph 索引里的节点，入参与返回的路径都相对仓库根。 */
export type SymbolLookup = (file: string) => SymbolAnswer;

/**
 * 一个源码位置归谁。只有方法（含构造函数）能归属；`name` 为 null 表示按文件级归拢，
 * 此时 `why` 写明原因。归到方法时 `start` / `end` / `qualified` 是索引给的；没有索引、
 * 或索引里查不到这个名字时只有 `name`。
 *
 * ⚠️ **归属只有方法与文件两级，与参考实现相同：落在方法体外的（字段区 / 类头 / 数据表）归
 * 「文件级」。** CodeGraph 的节点里还有类、字段、枚举常量，这里不拿它们当归属：参考实现
 * 的 `refs` 把「文件级」定义成「不属于任何方法的行」，`--top` 的排行与裸文件名的收窄提示
 * 都建立在这个二分上；多出一级就要重新定义那几处，而收益只是把类头上的几条引用单列。
 */
export interface Owner {
  readonly name: string | null;
  readonly start: number | null;
  readonly end: number | null;
  readonly qualified: string | null;
  readonly why: 'no-line' | 'outside' | 'no-index' | null;
}

/** 按文件级归拢：没有方法，`why` 写明原因。 */
function noOwner(why: Owner['why']): Owner {
  return { name: null, start: null, end: null, qualified: null, why };
}

function ownerOfNode(node: SymbolNode): Owner {
  return {
    name: node.name,
    start: node.startLine,
    end: node.endLine,
    qualified: node.qualifiedName?.replace(/::/g, '.') ?? node.name,
    why: null,
  };
}

/** 包含这一行、行段最小的那个方法（嵌套类、匿名类里的方法算它们自己的）；不在任何方法体里返回 undefined。 */
function methodAtLine(nodes: readonly SymbolNode[], line: number): SymbolNode | undefined {
  let best: SymbolNode | undefined;
  for (const node of nodes) {
    if (!METHOD_KINDS.has(node.kind) || node.startLine > line || node.endLine < line) continue;
    if (best === undefined || node.endLine - node.startLine < best.endLine - best.startLine)
      best = node;
  }
  return best;
}

/** 同名的几个方法（重载、内部类里的同名方法）里挑一个：给了行号就挑包含它的，否则第一个。 */
function pickMethod(methods: readonly SymbolNode[], line: number | null): SymbolNode | undefined {
  if (line === null) return methods[0];
  return methods.find((node) => node.startLine <= line && line <= node.endLine) ?? methods[0];
}

/**
 * 给了符号名的位置：名字指的是方法就归到那个方法；指的是类、字段等别的声明就按文件级归拢
 * （它们在方法体外）。索引里根本没有这个名字、或者没有索引时也按方法算：名字是链接里写的，
 * 文档作者指的就是那个方法，范围无从确认而已。
 */
function ownerByName(pos: SourcePos, answer: SymbolAnswer): Owner {
  const same =
    answer.nodes === undefined ? [] : answer.nodes.filter((node) => node.name === pos.name);
  const methods = same.filter((node) => METHOD_KINDS.has(node.kind));
  if (same.length === 0)
    return { name: pos.name, start: null, end: null, qualified: null, why: null };
  const node = methods.length === 0 ? undefined : pickMethod(methods, pos.line);
  return node === undefined ? noOwner('outside') : ownerOfNode(node);
}

/** 一个源码位置归到哪个方法：给了符号名按名字找，只给行号按行找，都没给就是文件级。 */
export function ownerOf(pos: SourcePos, answer: SymbolAnswer): Owner {
  if (pos.name !== null) return ownerByName(pos, answer);
  if (pos.line === null) return noOwner('no-line');
  const node = answer.nodes === undefined ? undefined : methodAtLine(answer.nodes, pos.line);
  if (node === undefined) return noOwner(answer.nodes === undefined ? 'no-index' : 'outside');
  return ownerOfNode(node);
}

/** 归属的名字：方法写成 `name()`，文件级是「— 文件级 —」。 */
export function ownerLabel(owner: Owner): string {
  return owner.name === null ? '— 文件级 —' : `${owner.name}()`;
}

/** 文本输出里归属下面那一行说明：归到了方法就给限定名，按文件级归拢就给原因。 */
export function ownerNote(owner: Owner, problem: string | null): string {
  if (owner.name !== null) {
    if (owner.start !== null) return `${owner.qualified}(codegraph 确认了范围)`;
    if (problem !== null) return `${problem} —— 方法名取自链接,范围无从确认`;
    return '索引里没有这个名字的方法 —— 方法名取自链接,范围无从确认';
  }
  if (owner.why === 'no-line') return '入参没给行号,查的是文件级那一档';
  if (owner.why === 'outside') return '落在方法体外(字段区 / 类头 / 数据表),按文件级归拢';
  const cause = problem ?? '没有 CodeGraph 索引';
  return `${cause} —— 行号归不到方法,按文件级归拢`;
}

/**
 * 出边的去向与 `--top` 的节点名共用的写法：`路径:行号 · 方法()`；文件级只写路径与行号。
 * 入参 `under` 是相对 pd.ignore/ 的路径，与文档里链接的写法一致。
 */
export function sourceNodeName(under: string, pos: SourcePos, owner: Owner): string {
  const line = pos.line === null ? '' : `:${pos.line}`;
  const method = owner.name === null ? '' : ` · ${ownerLabel(owner)}`;
  return `${under}${line}${method}`;
}

/** `--top` 排行里的节点名：`路径 · 方法()`，文件级是 `路径 · — 文件级 —`。 */
export function sourceKey(under: string, owner: Owner): string {
  return `${under} · ${ownerLabel(owner)}`;
}

/**
 * 算上游源码的文件扩展名，与 docs/conventions/references.md「各目标的片段」一节列的
 * 可以带行号段和符号名的文件相同。参考实现的 `--top` 只数 `.cs`；目录链接与图片、
 * 配置等文件不是「位置」，不进排行。
 */
const SOURCE_EXT = new Set(['.java', '.ts', '.tsx']);

/** 这个目标是不是上游源码里的一个文件（不是目录，也不是图片、配置）。 */
export function isSourceFile(rel: string): boolean {
  const dot = rel.lastIndexOf('.');
  return dot !== -1 && SOURCE_EXT.has(rel.slice(dot));
}
