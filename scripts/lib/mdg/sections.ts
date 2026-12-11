// 小节图的节点：一份文档里「标题 → 小节」。节点是小节而不是文件；文件只给小节 id 当前缀
// （「文件路径#锚点」），自己不承载边。
//
// ⚠️ 锚点用 scripts/lib/refs/markdown.ts 的 anchorList 算，与 `pnpm run refs` 核对链接锚点
// 用的是同一份实现。本仓的链接按 docs/conventions/references.md「标题锚点」一节的规则写锚点
// （去掉全角标点），那里写明「检查器按本文件实现」，所以小节 id 的锚点也只能按这一份算：
// 参考实现自己那份 slugify 保留全角标点（`：`、`，`、`（）`），照搬的话它拼出来的 id
// 与文档里写的锚点对不上。参考实现里「精确比对不中，再只比字母数字」的那一层照搬（见
// looseAnchor），写成别的锚点风格的 id 仍然找得到小节。
import { anchorList, analyzeMarkdown, type Heading, type LinkRef } from '../refs/markdown.ts';

/** 一份文档里的一个小节。`id` 是「文件路径#锚点」，全库唯一。 */
export interface Section {
  readonly id: string;
  /** 相对仓库根的路径。 */
  readonly file: string;
  readonly anchor: string;
  /** 标题渲染后的可见文字。 */
  readonly title: string;
  /** 标题所在行，1 起。 */
  readonly line: number;
  /** 标题行到下一个同级或更上级标题的前一行，含标题行本身、含所有子节。 */
  readonly span: number;
  /** 标题级别，1 到 6。 */
  readonly depth: number;
  /** 上一级小节的 id；顶级标题为 null。 */
  readonly parent: string | null;
  /** 从顶级标题到自己的标题串。 */
  readonly crumb: readonly string[];
}

/** 一条链接及其位置。`nth` 是它在所在行里排第几条，0 起 —— 摘录按它说出标的是哪一条。 */
export interface Link extends LinkRef {
  readonly nth: number;
}

/** 一份文档。`lines` 是原文的各行，`links` 是全部链接（行内链接与引用式定义）及其所在行列。 */
export interface Doc {
  readonly file: string;
  /** 绝对路径，读文件用。 */
  readonly abs: string;
  readonly lines: readonly string[];
  readonly sections: readonly Section[];
  readonly links: readonly Link[];
}

/**
 * JSON 输出里的一条小节，不带 `file` 与 `anchor`:`id` 就是 `${file}#${anchor}`，而锚点里
 * 绝不会有 `#`,`id.split('#')` 无损还原两者 —— `refs` 解析入参用的正是这个办法。
 * 省下的是每条都要重复一遍的那两个字符串。
 */
export function briefSection(s: Section) {
  const { id, title, line, span, depth, parent, crumb } = s;
  return { id, title, line, span, depth, parent, crumb };
}

/**
 * 某一行算不算某一节「自己的」：落在它的跨度里，且不落在它任何一个后代小节的跨度里。
 * 出边与命中数都按这个口径 —— 不挖掉后代的话，一个 H1 的出度就是整篇的出度。
 */
export function inOwnLines(doc: Doc, section: Section, line: number): boolean {
  return (
    line >= section.line &&
    line < section.line + section.span &&
    !doc.sections.some((d) => d.line > section.line && d.line <= line && line < d.line + d.span)
  );
}

/**
 * 宽松归一化：小写之后只留字母数字。锚点精确比对失败后用它再比一次 —— 用户手里的 id
 * 往往是从文档链接里拷来的，写法可能与本仓归一化的结果差在标点或连字符的个数上。
 */
export const looseAnchor = (s: string): string => s.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '');

/** 标题里的行内 markdown 取其渲染后的可见文字：链接只留文字，去掉反引号与强调标记。 */
export function headingText(text: string): string {
  return text
    .replace(/\s+#+\s*$/, '') // 结尾的闭合井号（前面要有空白）不算标题文字
    .replace(/!?\[([^\]\n]*)\]\((?:[^()\n]|\([^()\n]*\))*\)/g, '$1')
    .replace(/[`*~]/g, '') // `_` 保留：它更可能是标识符的一部分
    .trim();
}

interface RawSection {
  readonly id: string;
  readonly file: string;
  readonly anchor: string;
  readonly title: string;
  readonly line: number;
  readonly depth: number;
}

/**
 * 一份文档的全部小节。
 *
 * 哪些行是标题、锚点是什么、重名怎么追加 `-1` / `-2`，都来自 markdown.ts：围栏代码、缩进
 * 代码块、HTML 注释里的 `#` 行不算标题，这些屏蔽规则也与 `pnpm run refs` 一致。参考实现
 * 只屏蔽代码围栏，HTML 注释里的 `#` 行它也当标题；这里按本仓的检查器走，两边认的标题相同，
 * 小节 id 才能用同一套锚点核对。
 *
 * 锚点为空的标题（例如只有标点）不算小节，与参考实现相同：它的 id 会退化成「文件#」，
 * 与「省略锚点取顶级标题」的写法撞在一起。
 */
function rawSections(
  file: string,
  headings: readonly Heading[],
  anchors: readonly string[],
): RawSection[] {
  const out: RawSection[] = [];
  headings.forEach((heading, index) => {
    const anchor = anchors[index] ?? '';
    if (anchor.length === 0) return;
    out.push({
      id: `${file}#${anchor}`,
      file,
      anchor,
      title: headingText(heading.text),
      line: heading.line,
      depth: heading.level,
    });
  });
  return out;
}

/** 一节共几行：到下一个同级或更上级标题的前一行；末节数到文件末行。再补上一级小节与标题路径。 */
function withSpans(raw: readonly RawSection[], lineCount: number): Section[] {
  const stack: Section[] = [];
  return raw.map((h, index) => {
    let next: RawSection | undefined;
    for (const other of raw.slice(index + 1)) {
      if (other.depth <= h.depth) {
        next = other;
        break;
      }
    }
    let top = stack.at(-1);
    while (top !== undefined && top.depth >= h.depth) {
      stack.pop();
      top = stack.at(-1);
    }
    const section: Section = {
      ...h,
      span: (next ? next.line : lineCount + 1) - h.line,
      parent: top?.id ?? null,
      crumb: [...(top?.crumb ?? []), h.title],
    };
    stack.push(section);
    return section;
  });
}

/**
 * 解析一份文档。`file` 是相对仓库根的路径，用来拼小节 id;`abs` 是绝对路径。
 * 行按原文切，行号与编辑器里看到的一致；文件末尾的换行不算一行。
 */
export function parseDoc(file: string, abs: string, text: string): Doc {
  const info = analyzeMarkdown(text);
  const lines = text.split(/\r\n|\r|\n/);
  if (lines.at(-1) === '') lines.pop();
  // 每行上的链接按出现顺序编号，行内链接与引用式定义都算。
  const perLine = new Map<number, number>();
  const links: Link[] = info.links.map((link) => {
    const nth = perLine.get(link.line) ?? 0;
    perLine.set(link.line, nth + 1);
    return { ...link, nth };
  });
  return {
    file,
    abs,
    lines,
    sections: withSpans(rawSections(file, info.headings, anchorList(info.headings)), lines.length),
    links,
  };
}

/**
 * 某一行落在哪个小节里 —— 取包含该行的最深的一节。第一个标题之前的行不属于任何小节。
 */
export function sectionAt(doc: Doc, line: number): Section | null {
  let best: Section | null = null;
  for (const s of doc.sections)
    if (s.line <= line && line < s.line + s.span && (best === null || s.depth > best.depth))
      best = s;
  return best;
}

/** 按锚点找小节：先精确比，不中再按 looseAnchor 比。找不到返回 undefined。 */
export function sectionByAnchor(doc: Doc, anchor: string): Section | undefined {
  const loose = looseAnchor(anchor);
  return (
    doc.sections.find((s) => s.anchor === anchor) ??
    doc.sections.find((s) => looseAnchor(s.anchor) === loose)
  );
}
