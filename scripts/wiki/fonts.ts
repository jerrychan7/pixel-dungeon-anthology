// wiki 标题用的像素字体：按页面交出的标题文字切出 fonts/wiki-title-编号.woff2。新写的。
// 用哪套字形、多大由 src/wiki/layout/fonts.ts 决定，切的办法和游戏的字体一样。

import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { FONT_SHEETS, LATIN_FULL } from '../../src/shared/bitmap-font.ts';
import type { HeadingFont } from '../../src/wiki/layout/fonts.ts';
import { buildWoff2 } from '../lib/bitmap-font/woff2.ts';
import { baseChars, charsOf } from '../lib/pixel-font/charset.ts';
import { inWorker } from '../lib/pixel-font/generator.ts';
import { missingProblems, sourcesFor, type Subset } from '../lib/pixel-font/subsets.ts';
import { vendorFont } from '../lib/pixel-font/vendor.ts';

/** 原版位图字体里没有的字。空白字符按空格画，不算缺。 */
function missingFromBitmap(headings: readonly string[]): string[] {
  const chars = new Set(headings.join('').replaceAll(/\s/g, ' '));
  return [...chars].filter((char) => !LATIN_FULL.includes(char));
}

function subsetOf(
  root: string,
  { name, source }: HeadingFont & { source: NonNullable<HeadingFont['source']> },
  headings: readonly string[],
): Subset {
  const { language, size } = source;
  const sources = sourcesFor(language, size).map((one) => vendorFont(root, one.variant, one.size));
  const has = (char: string): boolean => sources.some((font) => font.has(char.codePointAt(0) ?? 0));
  const used = charsOf(headings);
  // 阿拉伯字母按在词里的位置换字形，那些字形不在标题的字符里。
  const forms =
    language.variant === 'arabic'
      ? baseChars(language).ifPresent.filter((char) => char >= '\uFE70' && has(char))
      : [];
  const chars = new Set([...used, ...forms]);
  return {
    language,
    size,
    file: `fonts/${name}.woff2`,
    chars,
    used: used.size,
    borrowed: [],
    missing: [...chars].filter((char) => !has(char)),
    ...(language.variant === 'arabic' ? { texts: headings } : {}),
  };
}

/** headings 是用这个字体的全部页面的标题文字。有字体里没有的字时抛错。 */
export async function buildHeadingFont(
  root: string,
  font: HeadingFont,
  headings: readonly string[],
): Promise<Buffer> {
  const { source } = font;
  if (source === null) {
    const missing = missingFromBitmap(headings);
    if (missing.length > 0) {
      throw new Error(`fonts/${font.name}.woff2：原版字体图缺这些字：${missing.join('')}`);
    }
    const png = readFileSync(join(root, 'assets/original/pixel-dungeon/font2x.png'));
    return buildWoff2(png, FONT_SHEETS.font2x);
  }
  const subset = subsetOf(root, { ...font, source }, headings);
  const problems = missingProblems([subset]);
  if (problems.length > 0) {
    throw new Error(problems.join('\n'));
  }
  return inWorker(root, subset);
}
