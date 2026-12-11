// 子命令 find：关键词 → 命中的小节，给次数、行号、跨度、标题、id。

import { type Context, type Opts } from './cli.ts';
import { briefSection } from './sections.ts';
import { clip, padEnd, padStart, paint, width } from './display.ts';
import { noHitHint, search } from './search.ts';
import type { Section } from './sections.ts';

export function cmdFind(terms: readonly string[], o: Opts, ctx: Context): unknown {
  if (terms.length === 0) throw new Error('find 要给关键词');
  const hits = search(ctx.corpus.docs, terms, o);
  // ⚠️ json 同样受 --limit 约束 —— 不限量的话，常用词会把全库命中一次全部输出，
  // 而本工具存在的理由就是别把这些塞进上下文。
  if (o.json)
    return hits.slice(0, o.limit).map((h) => ({ ...briefSection(h.section), count: h.count }));
  // ⚠️ 诊断只走文本这一路：json 的零命中是 `[]`，在里面补一句提示会把它从数组变成对象。
  if (hits.length === 0)
    return [
      paint('gray', `没有小节同时包含:${terms.join(' ')}`),
      ...noHitHint('find', terms, o, ctx.corpus.docs),
    ].join('\n');

  const shown = hits.slice(0, o.limit);
  const files = new Set(hits.map((h) => h.file)).size;
  const cntW = Math.max(width('次数'), ...shown.map((h) => String(h.count).length));
  const lineW = Math.max(width('行'), ...shown.map((h) => String(h.section.line).length));
  const spanW = Math.max(width('跨度'), ...shown.map((h) => String(h.section.span).length));
  // 章节列与 outline 同形（`###` 前缀带出层级）—— 看完 outline 想接着 refs 时，
  // 两处的标题对得上；而 id 是 refs 的入参，两列都得给。过长的标题截断，id 不截。
  const titleOf = (x: Section): string => `${'#'.repeat(x.depth)} ${x.title}`;
  // `#` 前缀灰掉，与 outline 一致 —— 它表示层级，不是标题的字。
  // ⚠️ 上色必须在补齐宽度之后：颜色是转义码，`width` 会把它们也算成字符，先上色就对不齐。
  const paintHashes = (s: string): string => s.replace(/^(#+)/, (hashes) => paint('gray', hashes));
  const titleW = Math.min(
    46,
    Math.max(width('章节'), ...shown.map((h) => width(titleOf(h.section)))),
  );
  const out = [
    `${hits.length} 节命中,来自 ${files} 份文档${hits.length > shown.length ? `(显示前 ${shown.length})` : ''}`,
    paint(
      'gray',
      `${padStart('次数', cntW)}  ${padStart('行', lineW)}  ${padStart('跨度', spanW)}  ` +
        `${padEnd('章节', titleW)}  小节 id`,
    ),
  ];
  for (const h of shown)
    out.push(
      `${padStart(String(h.count), cntW)}  ` +
        `${paint('gray', padStart(String(h.section.line), lineW))}  ` +
        `${paint('gray', padStart(String(h.section.span), spanW))}  ` +
        `${paintHashes(padEnd(clip(titleOf(h.section), titleW), titleW))}  ` +
        `${paint('gray', h.section.id)}`,
    );
  return out.join('\n');
}
