// 一页的正文变成 HTML 文字以后要做的检查、替换，和从里面取出的目录、标题。

import { TAG, textOfMarkup } from './markup';

/** 页首目录的一项。level 是标题级别：条目和条目外的小标题是 2，条目里的小标题是 3。 */
export interface ContentsItem {
  readonly anchor: string;
  readonly title: string;
  readonly level: number;
}

export interface Element {
  readonly name: string;
  /** 开头的标签，包括属性。 */
  readonly tag: string;
  /** 里面的 HTML。 */
  readonly inside: string;
  /** 开头的标签在正文的哪里。 */
  readonly at: number;
}

/** 正文里叫这几个名字的元素，按开头标签的次序。标签多了属性、里面多包一层都照样认得。 */
export function elementsOf(body: string, ...names: readonly string[]): Element[] {
  const open: { name: string; tag: string; at: number }[] = [];
  const found: Element[] = [];
  for (const { 0: tag, index } of body.matchAll(TAG)) {
    const [, closing, name = ''] = /^<(\/?)([\w-]+)/.exec(tag) ?? [];
    if (!names.includes(name)) {
      continue;
    }
    if (closing === '') {
      open.push({ name, tag, at: index });
      continue;
    }
    const start = open.pop();
    if (start?.name !== name) {
      throw new Error(`正文里的 ${tag} 没有对应的开头。`);
    }
    found.push({ ...start, inside: body.slice(start.at + start.tag.length, index) });
  }
  return found.toSorted((a, b) => a.at - b.at);
}

const attributeOf = (tag: string, name: string): string | undefined =>
  new RegExp(`\\s${name}(?:="([^"]*)")?(?=[\\s/>])`).exec(tag)?.[1];

const hasAttribute = (tag: string, name: string): boolean =>
  new RegExp(`\\s${name}(?=[\\s=/>])`).test(tag);

const HEADINGS = ['h2', 'h3', 'h4', 'h5', 'h6'] as const;

// 带 id 的 <section> 是一个条目，见 components/sections.tsx 的 Entry。里面第一个 h2 是它的名字。
function entriesOf(body: string): (Element & { anchor: string; title: string; rest: string })[] {
  return elementsOf(body, 'section').flatMap((section) => {
    const anchor = attributeOf(section.tag, 'id');
    if (anchor === undefined) {
      return [];
    }
    const [name] = elementsOf(section.inside, 'h2');
    if (name === undefined) {
      throw new Error(`条目 ${anchor} 没有写名字的 h2。`);
    }
    const end = name.at + name.tag.length + name.inside.length + '</h2>'.length;
    return [{ ...section, anchor, title: name.inside, rest: section.inside.slice(end) }];
  });
}

/** 从页面正文里按出现次序取目录：每个条目，和带锚点的小标题。 */
export function contentsOf(body: string): ContentsItem[] {
  const headings = elementsOf(body, ...HEADINGS).flatMap(({ name, tag, inside, at }) => {
    const anchor = attributeOf(tag, 'id');
    return anchor === undefined
      ? []
      : [{ at, anchor, title: inside, level: Number(name.slice(1)) }];
  });
  return [...entriesOf(body).map((entry) => ({ ...entry, level: 2 })), ...headings]
    .toSorted((a, b) => a.at - b.at)
    .map(({ anchor, title, level }) => ({ anchor, title: textOfMarkup(title), level }));
}

/**
 * 编号列表和标记列表里能搜到的几条：写了 data-find 的 <li>，名字取里面第一个 <bdi>。
 * 它们不是小标题，不进页首目录。
 */
export function listedOf(body: string): ContentsItem[] {
  return elementsOf(body, 'li')
    .filter(({ tag }) => hasAttribute(tag, 'data-find'))
    .map(({ tag, inside }) => {
      const anchor = attributeOf(tag, 'id');
      const [name] = elementsOf(inside, 'bdi');
      if (anchor === undefined || name === undefined) {
        throw new Error(`写了 data-find 的 <li> 要有 id，里面要有写名字的 <bdi>：${tag}`);
      }
      return { anchor, title: textOfMarkup(name.inside), level: 2 };
    });
}

/**
 * 页面里用标题字体显示的文字。从最后的 HTML 里取，直接写的标题标签也算得到。
 * 标签之间和属性里的 < 都转义过，不会把别处当成标题。
 */
export function headingTexts(html: string): string[] {
  return [...html.matchAll(/<(h[1-6])\b[^>]*>([\s\S]*?)<\/\1>/g)].map((match) =>
    // 不断行空格按空格画。
    textOfMarkup((match[2] ?? '').replaceAll('&nbsp;', ' ')),
  );
}

// 里面没有文字，也没有图。光有空标签也算空的。
const isBlank = (html: string): boolean =>
  html.replaceAll(TAG, (tag) => (/^<(span|img|svg|input)\b/.test(tag) ? '图' : '')).trim() === '';

/** 一页写了哪些锚点，各是条目还是小标题的。由 Entry 和 Heading 登记。 */
export type Anchors = ReadonlyMap<string, 'entry' | 'heading'>;

/**
 * 正文写错时抛错：条目没有正文；条目里的小标题和条目同级（写在条目外面算好了才放进来的）；收起的通用
 * 规则、小标题、段落、列表、表格是空的。
 * 登记过的锚点在正文里认不出来时也抛错：那样目录、搜索和上面几项检查都会漏掉它，说明改了 Entry 或
 * Heading 的标签，这个文件没有跟着改。
 */
export function checkBody(body: string, anchors: Anchors): void {
  const entries = entriesOf(body);
  const known = new Set(entries.map(({ anchor }) => anchor));
  const listed = new Set(contentsOf(body).map(({ anchor }) => anchor));
  for (const [anchor, kind] of anchors) {
    if (!(kind === 'entry' ? known : listed).has(anchor)) {
      throw new Error(`正文里认不出锚点 ${anchor}，core/body.ts 要跟着标签的写法改。`);
    }
  }
  for (const { anchor, rest } of entries) {
    if (isBlank(rest)) {
      throw new Error(`条目 ${anchor} 的正文是空的。`);
    }
    const [heading] = elementsOf(rest, 'h2');
    if (heading !== undefined) {
      throw new Error(
        `条目 ${anchor} 里的小标题「${textOfMarkup(heading.inside)}」级别不对：<Heading> 要直接写在 <Entry> 里，不能先存进变量。`,
      );
    }
  }
  for (const { tag, inside } of elementsOf(body, 'details')) {
    const [summary] = elementsOf(inside, 'summary');
    const end = summary === undefined ? 0 : inside.indexOf('</summary>') + '</summary>'.length;
    if (isBlank(inside.slice(end))) {
      throw new Error(`收起的一栏是空的：${tag}`);
    }
  }
  const blank = elementsOf(body, ...HEADINGS, 'p', 'ul', 'ol', 'tbody').find(({ inside }) =>
    isBlank(inside),
  );
  if (blank !== undefined) {
    throw new Error(`有一个 ${blank.tag} 里面没有内容。条件要写在标签外面。`);
  }
}

/**
 * 游戏的说明原文用一对下划线括起要强调的部分（画面上的做法见 ui/widgets/highlight.ts）。
 * 把正文里标记以外的这种写法换成 strong；页面生成时对整页正文做一次，分类不用自己处理。
 */
export function emphasize(body: string): string {
  let last = 0;
  let out = '';
  const strong = (text: string): string => text.replaceAll(/_([^_]+)_/g, '<strong>$1</strong>');
  for (const tag of body.matchAll(TAG)) {
    out += strong(body.slice(last, tag.index)) + tag[0];
    last = tag.index + tag[0].length;
  }
  return out + strong(body.slice(last));
}
