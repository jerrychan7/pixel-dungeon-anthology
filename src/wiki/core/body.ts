// 一页的正文变成 HTML 文字以后要做的检查、替换，和从里面取出的目录、标题。

import { TAG, textOfMarkup } from './markup';

/** 页首目录的一项。level 是标题级别：条目和条目外的小标题是 2，条目里的小标题是 3。 */
export interface ContentsItem {
  readonly anchor: string;
  readonly title: string;
  readonly level: number;
}

const CONTENTS =
  /<section id="([^"]+)">\s*<h2>([\s\S]*?)<\/h2>|<h([2-6]) id="([^"]+)"[^>]*>([\s\S]*?)<\/h\3>/g;

/** 从页面正文里按出现次序取目录：每个条目，和带锚点的小标题。 */
export function contentsOf(body: string): ContentsItem[] {
  return [...body.matchAll(CONTENTS)].map((match) => {
    const [, entry, name, level = '2', anchor = '', title = ''] = match;
    return {
      anchor: entry ?? anchor,
      title: textOfMarkup(name ?? title),
      level: Number(level),
    };
  });
}

/**
 * 编号列表和标记列表里能搜到的几条：写了 data-find 的 <li>，名字取里面第一个 <bdi>。
 * 它们不是小标题，不进页首目录。
 */
export function listedOf(body: string): ContentsItem[] {
  return [...body.matchAll(/<li id="([^"]+)" data-find>[\s\S]*?<bdi>([\s\S]*?)<\/bdi>/g)].map(
    ([, anchor = '', title = '']) => ({ anchor, title: textOfMarkup(title), level: 2 }),
  );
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

/**
 * 正文里的条目写错时抛错：没有正文；条目里的小标题和条目同级（写在条目外面算好了才放进来的）。
 * 收起的通用规则没有正文、小标题没有字时也抛错。
 */
export function checkBody(body: string): void {
  for (const [, anchor = '', inside = ''] of body.matchAll(
    /<section id="([^"]+)">([\s\S]*?)<\/section>/g,
  )) {
    const rest = inside.replace(/^\s*<h2>[\s\S]*?<\/h2>/, '');
    if (rest.trim() === '') {
      throw new Error(`条目 ${anchor} 的正文是空的。`);
    }
    const heading = /<h2\b[^>]*>([\s\S]*?)<\/h2>/.exec(rest);
    if (heading !== null) {
      throw new Error(
        `条目 ${anchor} 里的小标题「${textOfMarkup(heading[1] ?? '')}」级别不对：<Heading> 要直接写在 <Entry> 里，不能先存进变量。`,
      );
    }
  }
  const blank = /<h[2-6]\b[^>]*>\s*<\/h[2-6]>/.exec(body);
  if (blank !== null) {
    throw new Error(`有一个小标题没有字：${blank[0]}`);
  }
  if (/<details class="rules">\s*<summary>[\s\S]*?<\/summary>\s*<\/details>/.test(body)) {
    throw new Error('页首的通用规则是空的。');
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
