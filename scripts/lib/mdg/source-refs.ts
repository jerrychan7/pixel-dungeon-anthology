// refs 的另一半入参：谁研究过上游源码的某个位置。`--top` 的全库排行也在这里 ——
// 它问的是同一件事，只是把「一个节点的入度」换成了「全库按入度排」。
//
// ⚠️ 与参考实现的差别在「一行归哪个方法」：那边现算 C# 的缩进与大括号；这里查上游仓库的
// CodeGraph 索引（scripts/lib/refs/codegraph.ts，与 `pnpm run refs` 核对时用的是同一份），
// 文档链接里按 docs/conventions/references.md 写的符号名（`#ready`）也认。归属仍然只有
// 方法与文件两级，见 source.ts 的 `Owner`。

import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { type Context, type Opts } from './cli.ts';
import { inIndexDoc } from './corpus.ts';
import { excerpt, padEnd, padStart, paint, width } from './display.ts';
import { resolveTarget } from './edges.ts';
import { type Doc, type Link, type Section, sectionAt } from './sections.ts';
import {
  SOURCE_ROOT,
  findSourceFile,
  isSourceFile,
  ownerLabel,
  ownerNote,
  ownerOf,
  parseSourceId,
  sourceKey,
  type Owner,
  type SymbolAnswer,
} from './source.ts';

const NO_SOURCE = `找不到上游源码:${SOURCE_ROOT}(上游仓库没下载到本地,重建办法见 README「目录」一节)`;

/** 一条命中的引用：哪一节的第几行，指向目标的哪一行。 */
interface SourceHit {
  readonly from: Section;
  readonly line: number;
  /** 链接指到的行；没给行号的是 null。 */
  readonly target: number | null;
  /** 链接只指到文件：没有行号，也没有符号名。 */
  readonly fileOnly: boolean;
  readonly snippet: string;
}

/** 本文件里归到别的方法的那些引用：方法名 → 被几处引用、方法从第几行起（没有索引时是 null）。 */
type Others = Map<string, { n: number; start: number | null }>;

const byCount = (a: [string, { n: number }], b: [string, { n: number }]): number =>
  b[1].n - a[1].n || a[0].localeCompare(b[0]);

/**
 * 入参定位到的文件与归属。`parseSourceId` 只拆位置串，文件名要到 pd.ignore/ 下对一下：
 * 裸文件名在全树里不唯一时返回全部同名，由调用方让用户写清路径。
 */
function locate(
  ctx: Context,
  id: string,
): { found: string; self: Owner; bare: boolean; problem: string | null } | string {
  if (!existsSync(join(ctx.repoRoot, SOURCE_ROOT))) return paint('red', NO_SOURCE);
  const pos = parseSourceId(id);
  const found = findSourceFile(join(ctx.repoRoot, SOURCE_ROOT), pos.file);
  if (Array.isArray(found))
    return paint(
      'red',
      found.length === 0
        ? `${SOURCE_ROOT} 下没有 ${pos.file}`
        : `${pos.file} 有 ${found.length} 处同名,写清路径:\n` +
            found.map((p) => `  ${p}`).join('\n'),
    );
  const answer: SymbolAnswer = ctx.symbols(`${SOURCE_ROOT}/${found}`);
  return {
    found,
    self: ownerOf({ ...pos, file: found }, answer),
    // 裸文件名（没给行号也没给符号名）问的是文件级那一档。
    bare: pos.line === null && pos.name === null,
    problem: answer.problem,
  };
}

/**
 * 文档里指向 `found` 这个文件的链接：落在哪一节、归哪个方法。
 * 不是源码链接、或指的是别的文件，返回 undefined。
 */
function linkSource(
  doc: Doc,
  link: Link,
  found: string,
  answer: SymbolAnswer,
): (SourceHit & { owner: Owner }) | undefined {
  const hit = resolveTarget(doc.file, link.target);
  if (hit === null || hit.kind !== 'source' || hit.pos.file !== found) return undefined;
  const from = sectionAt(doc, link.line);
  if (from === null) return undefined;
  return {
    from,
    line: link.line,
    owner: ownerOf(hit.pos, answer),
    target: hit.pos.line,
    fileOnly: hit.pos.line === null && hit.pos.name === null,
    snippet: excerpt(doc.lines[link.line - 1] ?? '', link.col),
  };
}

/**
 * 全库扫一遍：指向同一个方法的引用算命中。行号落在方法外的归文件级，与目标同档才算。
 */
function scanSourceRefs(
  ctx: Context,
  o: Opts,
  found: string,
  self: Owner,
  bare: boolean,
): { hits: SourceHit[]; others: Others } {
  const hits: SourceHit[] = [];
  // 归到别的方法名下的那些。**只在入参是裸文件名时才收集** —— 它唯一的用途是 narrowHint,
  // 而给了行号就是点名要那一处，再列出同文件的邻居只是噪声。
  const others: Others = new Map();
  const answer = ctx.symbols(`${SOURCE_ROOT}/${found}`);
  for (const doc of ctx.corpus.docs) {
    // ⚠️ 指路的文档不算研究过 —— 名单小节所在的文档逐条提到全库每个主题，计进去会让它出现在
    // 几乎每个方法名下，而「索引提到了这个方法」不是一条信息。
    if (!o.all && inIndexDoc(doc.file)) continue;
    for (const link of doc.links) {
      const hit = linkSource(doc, link, found, answer);
      if (hit === undefined) continue;
      const { owner, ...ref } = hit;
      if (owner.name === self.name) {
        hits.push(ref);
        continue;
      }
      // 同一个方法被引用几次只记一条；方法起始行以索引给得出的那次为准。
      const { name, start } = owner;
      const seen = name === null ? undefined : others.get(name);
      if (bare && name !== null)
        others.set(name, { n: (seen?.n ?? 0) + 1, start: start ?? seen?.start ?? null });
    }
  }
  return { hits, others };
}

/**
 * 裸文件名的收窄提示 —— **`refs 'Hero.java'` 答的是文件级那一档，不是「这个文件有没有
 * 人研究过」。** 两个问题的答案常常恰好相同，于是误读不会被发现；而下一次那个文件已经
 * 被研究过一半时，同一个误读给出的是假阴性，它照样不报错。
 *
 * ⚠️ **零命中时更要出这一段** —— 那正是最危险的一刻：「0 处引用 / 没有文档研究过这一处」
 * 读起来像「没人碰过这个文件」，而底下可能压着几十处方法级的引用。
 *
 * 行号给方法的起始行而不是某条链接指到的那一行：起始行是这个方法的规范坐标，拿它回查
 * 必然落回同一个方法，而链接指到的行只是碰巧有人引过。
 */
function narrowHint(found: string, others: Others, o: Opts): string[] {
  if (others.size === 0) return [];
  const rows = [...others].sort(byCount);
  const shown = rows.slice(0, o.limit);
  const nW = Math.max(...shown.map(([, v]) => String(v.n).length));
  const nameW = Math.max(...shown.map(([name]) => width(`${name}()`)));
  return [
    '',
    paint(
      'gray',
      `裸文件名只查得到文件级那一档 —— 本文件另有 ${rows.length} 个方法各自被研究过,带上 #行号 或 #方法名 精确到方法:`,
    ),
    ...shown.map(
      ([name, v]) =>
        `  ${padStart(String(v.n), nW)} 处  ${padEnd(`${name}()`, nameW)}  ` +
        paint('gray', v.start === null ? `${found}#${name}` : `${found}#L${v.start}`),
    ),
    ...(rows.length > shown.length
      ? [paint('gray', `  …还有 ${rows.length - shown.length} 个`)]
      : []),
  ];
}

function sourceRefsText(
  found: string,
  self: Owner,
  problem: string | null,
  scanned: { hits: SourceHit[]; others: Others },
  o: Opts,
): string {
  const { hits, others } = scanned;
  const span = self.start !== null && self.end !== null ? ` — ${self.start}–${self.end} 行` : '';
  const head = [
    `${paint('bold', `${found} · ${ownerLabel(self)}`)}${span}`,
    // 文件级没有方法可确认，那一行就别出 —— 否则会说「范围按…求得」而根本没有范围。
    // ⚠️ 文件级有两种来法，措辞不能合并：**没给行号**是「没问到方法这一层」，
    // **给的行号落在方法体外**才是「问了，而那里本来就不属于任何方法」。
    paint('gray', ownerNote(self, problem)),
    `${hits.length} 处引用,来自 ${new Set(hits.map((h) => h.from.file)).size} 份文档`,
  ];
  const hint = narrowHint(found, others, o);
  if (hits.length === 0)
    return [...head, '', paint('gray', '没有文档研究过这一处'), ...hint].join('\n');
  const out = [...head, ''];
  for (const h of hits.slice(0, o.limit)) {
    out.push(`${h.from.id}:${h.line}${h.fileOnly ? paint('gray', '  (只指到文件)') : ''}`);
    out.push(`  ${paint('gray', '「')}${h.snippet}${paint('gray', '」')}`);
  }
  if (hits.length > o.limit) out.push(paint('gray', `  …还有 ${hits.length - o.limit} 处`));
  return [...out, ...hint].join('\n');
}

/**
 * 谁研究过上游源码的这个位置 —— `refs` 的另一半入参。
 *
 * 一个方法的**入度** = 研究过它的文档份数。归属按方法算而不是按行号比：两份文档引用同一个
 * 方法的不同行，该算同一处。落在任何方法体外的（字段区 / 类头 / 数据表）归「文件级」。
 */
export function cmdSourceRefs(id: string, o: Opts, ctx: Context): unknown {
  const located = locate(ctx, id);
  if (typeof located === 'string') return located;
  const { found, self, bare, problem } = located;
  const { hits, others } = scanSourceRefs(ctx, o, found, self, bare);
  if (o.json)
    return {
      source: {
        file: found,
        method: self.name,
        qualified: self.qualified,
        start: self.start,
        end: self.end,
      },
      refs: hits
        .slice(0, o.limit)
        .map((h) => ({ id: h.from.id, line: h.line, sourceLine: h.target })),
      total: hits.length,
      ...(others.size > 0
        ? {
            otherMethods: [...others]
              .sort(byCount)
              .slice(0, o.limit)
              .map(([method, v]) => ({ method, start: v.start, total: v.n })),
          }
        : {}),
    };
  return sourceRefsText(found, self, problem, { hits, others }, o);
}

/**
 * 全库源码节点的入度排行 —— 被反复研究的方法就是难点，那是排期输入。
 *
 * ⚠️ **这一段 `refs <一个节点>` 结构上答不了**：它一次只算一个节点的度数，而排行要
 * 扫全库才知道。现算全库不到一秒（解析文档 + 按需查索引），所以不建产物 ——
 * 与「不给 md-graph 建常驻索引」同一条判据。
 */
export function cmdSourceTop(o: Opts, ctx: Context): unknown {
  if (!existsSync(join(ctx.repoRoot, SOURCE_ROOT))) return paint('red', NO_SOURCE);
  const deg = new Map<string, Set<string>>();
  for (const doc of ctx.corpus.docs) {
    // 指路的文档不算研究过 —— 理由同 `scanSourceRefs` 里那条。
    if (!o.all && inIndexDoc(doc.file)) continue;
    for (const link of doc.links) {
      const hit = resolveTarget(doc.file, link.target);
      if (hit === null || hit.kind !== 'source' || !isSourceFile(hit.pos.file)) continue;
      const owner = ownerOf(hit.pos, ctx.symbols(`${SOURCE_ROOT}/${hit.pos.file}`));
      const key = sourceKey(hit.pos.file, owner);
      const seen = deg.get(key) ?? new Set<string>();
      seen.add(doc.file);
      deg.set(key, seen);
    }
  }
  const rows = [...deg]
    .map(([node, docs]) => ({ node, docs: docs.size }))
    .sort((a, b) => b.docs - a.docs || a.node.localeCompare(b.node));
  if (o.json) return { total: rows.length, top: rows.slice(0, o.limit) };
  if (rows.length === 0) return paint('gray', '没有文档引用过上游源码');
  const shown = rows.slice(0, o.limit);
  const w = Math.max(width('份数'), ...shown.map((r) => String(r.docs).length));
  const out = [
    `${rows.length} 个源码节点被研究过${rows.length > shown.length ? `(显示前 ${shown.length})` : ''}`,
    paint('gray', `${padStart('份数', w)}  源码节点`),
  ];
  for (const r of shown) out.push(`${padStart(String(r.docs), w)}  ${r.node}`);
  return out.join('\n');
}
