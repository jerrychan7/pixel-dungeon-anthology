// 节点（本工具的节点就是小节）那一层：从一个 id 找到它，以及取它的正文。
// section / explore / refs 三条都要这两步。

import { type Corpus } from './corpus.ts';
import { paint } from './display.ts';
import { type Doc, type Section, sectionByAnchor } from './sections.ts';

/**
 * 小节 id → 它所在的文档与那一节。省略 `#anchor` 取该文件的顶级标题。
 *
 * anchor 先精确比，不中再按 `looseAnchor` 比一次 —— 用户手里的 id 往往是从文档链接里
 * 拷来的，写法可能与算出来的锚点差在标点或连字符的个数上。这一层不做这层降级的话，
 * `refs` / `section` 会对着一个看上去没有错的 id 报「没有这一节」。
 *
 * 出错时返回一句给人看的话，调用方原样返回即可。
 */
export function resolveId(corpus: Corpus, id: string): { doc: Doc; self: Section } | string {
  const [file, anchor] = id.split('#');
  if (file === undefined || file.length === 0)
    return paint('red', `小节 id 要写成 文件路径#anchor,收到:${id}`);
  const doc = corpus.load(file);
  if (doc === null) return paint('red', `读不到 ${file}`);
  if (anchor === undefined || anchor.length === 0) {
    const top = doc.sections[0];
    return top === undefined ? paint('red', `${file} 里一个标题都没有`) : { doc, self: top };
  }
  const self = sectionByAnchor(doc, anchor);
  return self === undefined
    ? paint('red', `${file} 里没有 anchor 为 ${anchor} 的小节`)
    : { doc, self };
}

/** 一节的正文，格式与 Read 相同：行号 + tab + 原文，拿到就能直接改。 */
export const bodyLines = (doc: Doc, s: Section): string[] =>
  Array.from({ length: s.span }, (_, i) => `${s.line + i}\t${doc.lines[s.line - 1 + i] ?? ''}`);
