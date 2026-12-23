// 一种语言的像素字体要放哪些字，和这些字从哪些词条来。新写的。

import { readdirSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { LANGUAGES } from '../../../src/shared/languages.ts';
import { isCjk, type PixelLanguage, pixelLanguage } from '../../../src/shared/pixel-font.ts';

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
  ja: [[0x3041, 0x30ff]],
};

/** 零宽字符不用画。 */
const IGNORED = /[\p{Cc}\u200B-\u200F\uFEFF]/u;

/**
 * 不管词条里有没有都放进去的字。字母文字整段放，译文改了也不会缺字；
 * 汉字和谚文太多，只放词条里用到的。
 */
export function baseChars(language: PixelLanguage): { always: string[]; ifPresent: string[] } {
  const expand = (ranges: readonly Range[]): string[] =>
    ranges.flatMap(([from, to]) =>
      Array.from({ length: to - from + 1 }, (_, i) => String.fromCodePoint(from + i)),
    );
  const ranges = [
    ...PUNCTUATION,
    ...(isCjk(language) ? FULL_WIDTH : LATIN),
    ...(EXTRA[language.id] ?? []),
  ];
  // 设置窗口的语言列表里写各种语言自己的名字。源字体没有的（阿拉伯、希伯来字母）退回系统字体。
  const names = charsOf(Object.values(LANGUAGES).map(({ name }) => name));
  return { always: expand([ASCII]), ifPresent: [...expand(ranges), ...names] };
}

/** 词条里要能画出来的字：原样和大写（名字开头会被改成大写）。 */
export function charsOf(texts: Iterable<string>): Set<string> {
  const chars = new Set<string>();
  for (const text of texts) {
    for (const char of Array.from(text)) {
      for (const each of [char, ...Array.from(char.toUpperCase())]) {
        if (!IGNORED.test(each)) chars.add(each);
      }
    }
  }
  return chars;
}

function strings(value: unknown): string[] {
  if (typeof value === 'string') return [value];
  return typeof value === 'object' && value !== null ? Object.values(value).flatMap(strings) : [];
}

/**
 * src 下所有 i18n/ 目录里要用像素字体的词条，按语言代码归在一起。
 * 文件名就是语言代码，例如 i18n/zh-Hans.ts；导出的对象里所有字符串都算。
 */
export async function translationTexts(src: string): Promise<Map<string, string[]>> {
  const texts = new Map<string, string[]>();
  const files = readdirSync(src, { recursive: true, encoding: 'utf8' }).toSorted();
  for (const file of files) {
    const code = /(?:^|\/)i18n\/([^/]+)\.ts$/.exec(file.replaceAll('\\', '/'))?.[1];
    const language = code === undefined ? null : pixelLanguage(code);
    if (language === null) continue;
    const module: unknown = await import(pathToFileURL(join(src, file)).href);
    const list = texts.get(language.id) ?? [];
    list.push(...strings(module));
    texts.set(language.id, list);
  }
  return texts;
}
