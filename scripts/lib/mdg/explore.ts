// 子命令 explore:find 的结果外加从顶级标题到本节的标题路径，--text 再带上正文。

import { type Context, type Opts } from './cli.ts';
import { paint } from './display.ts';
import { bodyLines } from './node.ts';
import { noHitHint, search } from './search.ts';

export function cmdExplore(terms: readonly string[], o: Opts, ctx: Context): unknown {
  if (terms.length === 0) throw new Error('explore 要给关键词');
  const hits = search(ctx.corpus.docs, terms, o).slice(0, o.limit);
  if (hits.length === 0)
    return [
      paint('gray', `没有小节同时包含:${terms.join(' ')}`),
      ...noHitHint('explore', terms, o, ctx.corpus.docs),
    ].join('\n');
  if (o.json) return hits.map((h) => ({ ...h.section, count: h.count }));

  const out: string[] = [];
  for (const h of hits) {
    const s = h.section;
    out.push(
      `${paint('bold', s.id)}  ${paint('gray', s.crumb.join(' › '))}  ` +
        paint('gray', `(${s.line} 行起,跨 ${s.span} 行,命中 ${h.count})`),
    );
    if (!o.text) continue;
    const doc = ctx.corpus.load(s.file);
    if (doc === null) continue;
    out.push(...bodyLines(doc, s), '');
  }
  if (!o.text) out.push('', paint('gray', '加 --text 带上正文,或按上面的行号与跨度自己去读'));
  return out.join('\n');
}
