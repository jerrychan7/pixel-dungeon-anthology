// 一种语言的像素字体要放哪些字。新写的。

import { LANGUAGES } from '../../../src/shared/languages.ts';
import { isCjk, type PixelLanguage } from '../../../src/shared/pixel-font.ts';

/** [起, 止] 两端都含。 */
type Range = readonly [number, number];

const ASCII: Range = [0x20, 0x7e];
const PUNCTUATION: Range[] = [
  [0x2010, 0x2027],
  [0x2030, 0x203a],
  [0x2190, 0x2193],
];
const FULL_WIDTH: Range[] = [
  [0x3000, 0x3011],
  [0xff01, 0xff5e],
];
const LATIN: Range[] = [[0xa0, 0x17f]];
const EXTRA: Readonly<Record<string, Range[]>> = {
  ru: [[0x400, 0x45f]],
  uk: [
    [0x400, 0x45f],
    [0x490, 0x491],
  ],
  be: [[0x400, 0x45f]],
  el: [[0x370, 0x3ff]],
  vi: [
    [0x1a0, 0x1b0],
    [0x300, 0x323],
    [0x1ea0, 0x1ef9],
  ],
  eo: [[0x20b7, 0x20b7]],
  // 希伯来字母和三个标点（־ ׳ ״）。
  he: [
    [0x5be, 0x5be],
    [0x5d0, 0x5ea],
    [0x5f3, 0x5f4],
  ],
  ja: [[0x3041, 0x30ff]],
  // 阿拉伯语的标点、字母、变音符号，和各位置的字形（展示形式）。
  ar: [
    [0x60c, 0x60c],
    [0x61b, 0x61b],
    [0x61f, 0x61f],
    [0x621, 0x63a],
    [0x641, 0x652],
    [0xfe80, 0xfefc],
  ],
};

/** 零宽字符不用画。 */
const IGNORED = /[\p{Cc}\u200B-\u200F\u2066-\u2069\uFEFF]/u;

/**
 * 不管词条里有没有都放进去的字。字母文字整段放，译文改了也不会缺字；
 * 汉字和谚文太多，只放词条里用到的。
 */
export function baseChars(language: PixelLanguage): {
  always: string[];
  ifPresent: string[];
  names: string[];
} {
  const expand = (ranges: readonly Range[]): string[] =>
    ranges.flatMap(([from, to]) =>
      Array.from({ length: to - from + 1 }, (_, i) => String.fromCodePoint(from + i)),
    );
  const ranges = [
    ...PUNCTUATION,
    ...(isCjk(language) ? FULL_WIDTH : LATIN),
    ...(EXTRA[language.id] ?? []),
  ];
  // 设置窗口的语言列表里写各种语言自己的名字。这套源字体没有的（例如别的语言界面里的阿拉伯字母）不放进去。
  const names = charsOf(Object.values(LANGUAGES).map(({ name }) => name));
  return { always: expand([ASCII]), ifPresent: expand(ranges), names: [...names] };
}

/** 词条里要能画出来的字：原样和大写（名字开头会被改成大写）。 */
export function charsOf(texts: Iterable<string>): Set<string> {
  const chars = new Set<string>();
  for (const text of texts) {
    for (const char of Array.from(text)) {
      // ΐ 一类没有现成大写字母的字，不分语言地转大写会拆出单独的附加符号，源字体没有；
      // 希腊语界面转大写得到的是 Ϊ。所以拆出来的附加符号不要，另外按希腊语再转一次。
      const upper = Array.from(char.toUpperCase()).filter((each) => !/\p{M}/u.test(each));
      for (const each of [char, ...upper, ...Array.from(char.toLocaleUpperCase('el'))]) {
        if (!IGNORED.test(each)) chars.add(each);
      }
    }
  }
  return chars;
}
