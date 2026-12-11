// 子命令 section：按 id 取正文，每行是「行号 + tab + 原文」。

import { type Context, type Opts } from './cli.ts';
import { paint } from './display.ts';
import { bodyLines, resolveId } from './node.ts';
import { briefSection, type Doc, type Section } from './sections.ts';

/**
 * 按 id 取正文 —— **给没有 Read 工具的 harness 用**，有 Read 的直接按 `行`/`跨度` 读。
 *
 * 收多个 id：一次调用取回散在几份文档里的几节，省的是往返而不是 token（字节照付）。
 * 跨度含子节，所以给一个 H1 就是整篇 —— 那是调用方点名要的，不替他截。
 */
export function cmdSection(ids: readonly string[], o: Opts, ctx: Context): unknown {
  if (ids.length === 0) throw new Error('section 要给至少一个小节 id');
  const picked: { doc: Doc; self: Section }[] = [];
  const errs: string[] = [];
  for (const id of ids) {
    const got = resolveId(ctx.corpus, id);
    if (typeof got === 'string') errs.push(got);
    else picked.push(got);
  }
  if (o.json)
    return picked.map(({ doc, self }) => ({
      ...briefSection(self),
      text: doc.lines.slice(self.line - 1, self.line - 1 + self.span).join('\n'),
    }));
  if (picked.length === 0) return errs.join('\n');

  const out: string[] = [];
  for (const { doc, self } of picked) {
    out.push(
      `${paint('bold', self.id)}  ${paint('gray', self.crumb.join(' › '))}  ` +
        paint('gray', `(${self.line} 行起,跨 ${self.span} 行)`),
      ...bodyLines(doc, self),
      '',
    );
  }
  return [...out, ...errs].join('\n');
}
