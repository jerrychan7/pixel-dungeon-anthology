// 边：链接目标 → 小节 id 或源码位置，以及一节自己那几行引出去的边。
//
// **入边与出边不分文件** —— `resolveTarget` 两个方向都要：入度那边拿它比对目标，
// 出边那边靠它分辨一条链接是不是指向库内文档。按方向切会让这份基础件被迫归给
// 其中一侧，而那个归属怎么写都不对。
//
// `outEdges` 把去向分成五类，`refs --out` 与 `--src` 分的就是这五类。
//
// ⚠️ 与参考实现的差别在「路径怎么解」：那边自己拿 `path.resolve` 算相对路径，越出仓库
// 的链接按外部去处算；这里把路径部分交给 scripts/lib/refs/links.ts 的 resolveLinkTarget,
// 与 `pnpm run refs` 核对同一个链接时对路径的解释完全相同（以 / 开头按仓库根算，否则按
// 引用所在文件的目录算，越出仓库单独标出来）。小节 id 的锚点同理走 markdown.ts。

import { decode } from '../refs/markdown.ts';
import { resolveLinkTarget } from '../refs/links.ts';
import { type Corpus } from './corpus.ts';
import { type Doc, type Section, inOwnLines, looseAnchor } from './sections.ts';
import {
  SOURCE_ROOT,
  ownerOf,
  parseSourceId,
  sourceNodeName,
  type SourcePos,
  type SymbolLookup,
} from './source.ts';

/** 指向库内某份文档的链接：`anchor` 为 null 表示只指到文件。 */
export interface DocTarget {
  readonly file: string;
  readonly anchor: string | null;
}

/**
 * 链接目标的分类。`doc` 是库内文档，`source` 是 pd.ignore/ 下的上游源码，`ours` 是本仓
 * 自己的 src/ 代码，`external` 是其余（外链与越出仓库的路径）。
 */
export type Resolved =
  | ({ readonly kind: 'doc' } & DocTarget)
  | { readonly kind: 'source'; readonly pos: SourcePos }
  | { readonly kind: 'ours' | 'external'; readonly raw: string };

const SCHEME = /^[a-z][a-z0-9+.-]*:/i;

/**
 * 一条链接的目标归到哪一类。指向所在文件的锚点链接返回 null —— 同文档的锚点不算
 * 跨节点的边（出边与入度两边同口径）。
 */
export function resolveTarget(fromFile: string, target: string): Resolved | null {
  const raw = decode(target);
  if (SCHEME.test(raw) || raw.startsWith('//')) return { kind: 'external', raw };
  if (target.startsWith('#')) return null;
  const resolved = resolveLinkTarget(fromFile, target);
  if (resolved.repoRel === undefined) return { kind: 'external', raw };
  if (resolved.repoRel.endsWith('.md')) {
    const text = resolved.anchor === undefined ? '' : decode(resolved.anchor);
    return { kind: 'doc', file: resolved.repoRel, anchor: text.length > 0 ? text : null };
  }
  if (resolved.repoRel.startsWith(`${SOURCE_ROOT}/`)) {
    const pos = parseSourceId(raw);
    return {
      kind: 'source',
      pos: { ...pos, file: resolved.repoRel.slice(SOURCE_ROOT.length + 1) },
    };
  }
  return { kind: /(^|\/)src\//.test(raw) ? 'ours' : 'external', raw };
}

/** 一条出边的去向。`kind` 决定它归 `--out` 还是 `--src`。 */
export interface OutEdge {
  readonly kind: 'section' | 'doc' | 'source' | 'ours' | 'external';
  readonly line: number;
  /** 本行第几条链接，0 起 —— 摘录靠它标出位置。 */
  readonly nth: number;
  /** 链接的可见文字。 */
  readonly text: string;
  readonly to: string;
}

/** 链接的可见文字，从原文切：行内链接取 `[` 与 `](` 之间，引用式定义取方括号里的名字。 */
function linkText(doc: Doc, line: number, col: number): string {
  const raw = doc.lines[line - 1] ?? '';
  const inline = raw.indexOf('](', col);
  if (inline !== -1) return raw.slice(col, inline);
  const definition = raw.indexOf(']:', col);
  return definition === -1 ? '' : raw.slice(col, definition);
}

/**
 * 一节自己的出边 —— **只算本节自己那几行，挖掉后代占的行**，与命中数同一个口径。
 * 不这么算的话，一个 H1 的出度就是整篇的出度，而那对「这一节依赖什么」毫无意义。
 *
 * 指向库内文档的边，终点是目标小节：带锚点的先精确比、不中再按 looseAnchor 比；只指到
 * 文件的落在目标文档的顶级标题上；目标文档读不到或没有那一节时，终点只给文件路径。
 * 指向上游源码的边按方法归拢（`source.ownerOf`）。
 */
export function outEdges(
  corpus: Corpus,
  doc: Doc,
  self: Section,
  symbols: SymbolLookup,
): OutEdge[] {
  const edges: OutEdge[] = [];
  for (const link of doc.links) {
    if (!inOwnLines(doc, self, link.line)) continue;
    const base = {
      line: link.line,
      nth: link.nth,
      text: linkText(doc, link.line, link.col),
    };
    const hit = resolveTarget(doc.file, link.target);
    if (hit === null) continue;
    if (hit.kind === 'source') {
      const owner = ownerOf(hit.pos, symbols(`${SOURCE_ROOT}/${hit.pos.file}`));
      edges.push({ ...base, kind: 'source', to: sourceNodeName(hit.pos.file, hit.pos, owner) });
      continue;
    }
    if (hit.kind !== 'doc') {
      edges.push({ ...base, kind: hit.kind, to: hit.raw });
      continue;
    }
    // 指向库内文档的边：带锚点的找目标小节（先精确比、不中再按 looseAnchor 比），
    // 只指到文件的落在目标文档的顶级标题上；目标读不到或没有那一节，终点只给文件路径。
    const sections = corpus.load(hit.file)?.sections ?? [];
    const wanted = hit.anchor ?? '';
    const dest =
      hit.anchor === null
        ? sections[0]
        : (sections.find((s) => s.anchor === wanted) ??
          sections.find((s) => looseAnchor(s.anchor) === looseAnchor(wanted)));
    edges.push({
      ...base,
      kind: hit.anchor === null ? 'doc' : 'section',
      to: dest?.id ?? hit.file,
    });
  }
  return edges;
}

/** 入度那边比目标用：链接指的锚点与本节算不算同一节 —— 先精确比，不中再按 looseAnchor 比。 */
export function sameAnchor(linkAnchor: string | null, self: Section): boolean {
  return linkAnchor === self.anchor || looseAnchor(linkAnchor ?? '') === looseAnchor(self.anchor);
}
