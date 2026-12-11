// 子命令 refs：一个节点的度数。这里是**分流与小节 id 那一半** —— 上游源码位置那一半
// 与 --top 的全库排行在 `source-refs.ts`，两处都只由本文件调。

import { type Context, type Opts } from './cli.ts';
import { clip, excerpt, paint } from './display.ts';
import { type OutEdge, outEdges, resolveTarget, sameAnchor } from './edges.ts';
import { type Doc, type Link } from './sections.ts';
import { resolveId } from './node.ts';
import { type Section, sectionAt } from './sections.ts';
import { cmdSourceRefs, cmdSourceTop } from './source-refs.ts';
import { isSourceId } from './source.ts';

type Ref = { from: Section; line: number; snippet: string; exact: boolean };

/** 三段（入度、出度、上游源码）各要不要。 */
interface Degrees {
  readonly in: boolean;
  readonly out: boolean;
  readonly src: boolean;
}

/** `--deg` 三段全给；点名 -i / -o / -s 就只给点到的那几段；都不点默认只给入度。 */
function wanted(o: Opts): Degrees {
  // 默认只给入度：它最常问、也最贵（热点节点几十处），而出度读一眼正文就有。
  const picked = o.showIn || o.showOut || o.showSrc;
  return {
    in: o.deg || !picked || o.showIn,
    out: o.deg || o.showOut,
    src: o.deg || o.showSrc,
  };
}

/**
 * 小节的入度：全库扫一遍，找出终点落在这一节上的链接。
 *
 * 带锚点的链接要与这一节同一个锚点才算（先精确比，不中再按 looseAnchor 比 —— 理由见
 * sections）；只指到文件的链接，终点落在该文件的顶级标题上。
 */
function inEdges(docs: readonly Doc[], file: string, self: Section, isTop: boolean): Ref[] {
  const refs: Ref[] = [];
  for (const doc of docs) {
    for (const link of doc.links) {
      const hit = resolveTarget(doc.file, link.target);
      if (hit === null || hit.kind !== 'doc' || hit.file !== file) continue;
      const exact = hit.anchor !== null;
      if (exact ? !sameAnchor(hit.anchor, self) : !isTop) continue;
      const at = sectionAt(doc, link.line);
      if (at === null) continue;
      refs.push({
        from: at,
        line: link.line,
        snippet: excerpt(doc.lines[link.line - 1] ?? '', link.col),
        exact,
      });
    }
  }
  return refs;
}

/** 一行上第 nth 条链接的列号 —— 摘录按列号标出位置。 */
function colOf(links: readonly Link[], line: number, nth: number): number {
  let seen = 0;
  for (const link of links) {
    if (link.line !== line) continue;
    if (seen === nth) return link.col;
    seen += 1;
  }
  return 0;
}

/**
 * 出边**按行归拢，一行只印一条摘录**。
 *
 * ⚠️ 与入度那边形状不同，而这是刻意的：入度的摘录条条来自不同文档，每条都是新信息；
 * 出边全来自本节、常常同一行，逐条印会把同一句话印好几遍。摘录里标出的是该行第一条
 * 链接的位置 —— 同行的几个目标就列在它下面，不必逐个标。
 */
function dumpEdges(
  out: string[],
  doc: Doc,
  list: readonly OutEdge[],
  label: string,
  limit: number,
): void {
  if (list.length === 0) return;
  out.push('', paint('gray', `${label}(${list.length})`));
  const byLine = new Map<number, OutEdge[]>();
  for (const e of list.slice(0, limit)) byLine.set(e.line, [...(byLine.get(e.line) ?? []), e]);
  for (const [line, group] of byLine) {
    // 每组至少有一条（上面按条 push 进来才建的组）
    const [first] = group;
    if (first === undefined) continue;
    const raw = doc.lines[line - 1] ?? '';
    out.push(
      `${paint('gray', `:${line}`)}  ${paint('gray', '「')}${excerpt(raw, colOf(doc.links, line, first.nth))}${paint('gray', '」')}`,
    );
    for (const e of group)
      out.push(`  → ${e.to}${e.text ? paint('gray', `  「${clip(e.text, 28)}」`) : ''}`);
  }
  if (list.length > limit) out.push(paint('gray', `  …还有 ${list.length - limit} 处`));
}

function dump(out: string[], list: readonly Ref[], label: string, limit: number): void {
  if (list.length === 0) return;
  out.push('', paint('gray', `${label}(${list.length})`));
  for (const r of list.slice(0, limit)) {
    out.push(`${r.from.id}:${r.line}`);
    // 摘录自己已经分段上过色（见 `excerpt`），这里不能再整段包灰。
    out.push(`  ${paint('gray', '「')}${r.snippet}${paint('gray', '」')}`);
  }
  if (list.length > limit) out.push(paint('gray', `  …还有 ${list.length - limit} 处`));
}

/** 出边按去向分的三组，与入度一起交给打印。 */
interface Groups {
  readonly outDoc: readonly OutEdge[];
  readonly outSrc: readonly OutEdge[];
  readonly outOther: readonly OutEdge[];
}

function textRefs(
  target: Doc,
  self: Section,
  refs: readonly Ref[],
  groups: Groups,
  view: { want: Degrees; limit: number },
): string {
  const { outDoc, outSrc, outOther } = groups;
  const { want, limit } = view;
  const exact = refs.filter((r) => r.exact);
  const loose = refs.filter((r) => !r.exact);
  const isTop = target.sections[0]?.id === self.id;
  const files = new Set(refs.map((r) => r.from.file)).size;
  const out = [
    `${paint('bold', self.id)} — ${self.line} 行起,跨 ${self.span} 行`,
    [
      want.in ? `入度 ${refs.length}` : '',
      want.out ? `出度 ${outDoc.length}` : '',
      want.src ? `上游 ${outSrc.length}` : '',
    ]
      .filter(Boolean)
      .join(' · ') + (want.in ? `(来自 ${files} 份文档)` : ''),
  ];
  if (want.in) {
    dump(out, exact, '精确指到本节', limit);
    dump(out, loose, isTop ? '只指到文件(落在顶级标题上)' : '', limit);
    if (refs.length === 0) out.push('', paint('gray', '没有文档引用这一节'));
  }
  if (want.out) {
    dumpEdges(out, target, outDoc, '这一节引用的文档', limit);
    dumpEdges(out, target, outOther, '这一节引用的其他去处(我们的 src/ 与外链)', limit);
  }
  if (want.src) dumpEdges(out, target, outSrc, '这一节引用的上游源码', limit);
  return out.join('\n');
}

function sectionRefs(got: { doc: Doc; self: Section }, o: Opts, ctx: Context): unknown {
  const target = got.doc;
  const self = got.self;
  const want = wanted(o);
  const edges = want.out || want.src ? outEdges(ctx.corpus, target, self, ctx.symbols) : [];
  const groups: Groups = {
    outDoc: edges.filter((e) => e.kind === 'section' || e.kind === 'doc'),
    outSrc: edges.filter((e) => e.kind === 'source'),
    outOther: edges.filter((e) => e.kind === 'ours' || e.kind === 'external'),
  };
  const refs = want.in
    ? inEdges(ctx.corpus.docs, target.file, self, target.sections[0]?.id === self.id)
    : [];
  // ⚠️ refs 的 json 也受 --limit 约束：热点节点入度很大，不限量会占满上下文。
  if (o.json)
    return {
      target: self,
      ...(want.in ? { refs: refs.slice(0, o.limit), total: refs.length } : {}),
      ...(want.out ? { out: groups.outDoc.slice(0, o.limit), outTotal: groups.outDoc.length } : {}),
      ...(want.src
        ? { source: groups.outSrc.slice(0, o.limit), sourceTotal: groups.outSrc.length }
        : {}),
    };
  return textRefs(target, self, refs, groups, { want, limit: o.limit });
}

export function cmdRefs(args: readonly string[], o: Opts, ctx: Context): unknown {
  // --top 是全库聚合，不针对某一个节点 —— 所以它不要入参。
  if (o.top) return cmdSourceTop(o, ctx);
  const [id] = args;
  if (args.length !== 1 || id === undefined)
    throw new Error('refs 要给且只给一个小节 id,或用 --top 看排行');
  // 入参两类：小节 id 与上游源码位置。问的是同一件事（入度），所以不另开子命令 ——
  // 多一条命令就多一段帮助，而帮助每调一次都进上下文。
  //
  // ⚠️ **上游源码位置只有入度。** 它的出度是源码自己的调用边，那是 codegraph 的事。
  if (isSourceId(id)) return cmdSourceRefs(id, o, ctx);
  const got = resolveId(ctx.corpus, id);
  if (typeof got === 'string') return got;
  return sectionRefs(got, o, ctx);
}
