// 一种语言按它现在的词条要切出哪几个像素字体、各放哪些字，以及切出来。新写的。

import { present } from '../../../src/shared/at.ts';
import {
  type PixelLanguage,
  pixelFontFile,
  type PixelSize,
} from '../../../src/shared/pixel-font.ts';
import { buildPixelFont } from './build.ts';
import { baseChars, charsOf } from './charset.ts';
import { vendorFont } from './vendor.ts';

export interface Subset {
  readonly language: PixelLanguage;
  readonly size: PixelSize;
  /** 页面取它的路径，相对部署的根路径。 */
  readonly file: string;
  /** 要放进字体的字。 */
  readonly chars: ReadonlySet<string>;
  /** 词条里用到了几个字。 */
  readonly used: number;
  /** 这个字号没有、借大一号的字。 */
  readonly borrowed: readonly string[];
  /** 哪个字号的源字体都没有的字。 */
  readonly missing: readonly string[];
}

/** 缺字时借更大的字号：大一两个像素，仍然读得出来。第一个是自己这个字号。 */
export function sizesFor({ sizes }: PixelLanguage, size: PixelSize): PixelSize[] {
  return sizes.filter((s) => s >= size);
}

const sourcesOf = (root: string, language: PixelLanguage, size: PixelSize) =>
  sizesFor(language, size).map((s) => vendorFont(root, language.variant, s));

/** root 是项目根目录；texts 是这种语言的全部词条。 */
export function planSubset(
  root: string,
  language: PixelLanguage,
  size: PixelSize,
  texts: readonly string[],
): Subset {
  const used = charsOf(texts);
  const { always, ifPresent } = baseChars(language);
  const sources = sourcesOf(root, language, size);
  const main = present(sources[0], '源字体');
  const has = (font: typeof main, char: string): boolean => font.has(char.codePointAt(0) ?? 0);
  const chars = new Set([...always, ...ifPresent.filter((c) => has(main, c)), ...used]);
  const absent = [...chars].filter((c) => !has(main, c));
  const missing = absent.filter((c) => !sources.some((font) => has(font, c)));
  return {
    language,
    size,
    file: pixelFontFile(language, size),
    chars,
    used: used.size,
    borrowed: absent.filter((c) => !missing.includes(c)),
    missing,
  };
}

/** 每个字号一项。 */
export function planSubsets(
  root: string,
  language: PixelLanguage,
  texts: readonly string[],
): Subset[] {
  return language.sizes.map((size) => planSubset(root, language, size, texts));
}

export function buildSubset(root: string, { language, size, chars }: Subset): Buffer {
  return buildPixelFont(chars, sourcesOf(root, language, size), size).woff2;
}

/** 缺字的每个字体一行。 */
export function missingProblems(subsets: readonly Subset[]): string[] {
  return subsets
    .filter(({ missing }) => missing.length > 0)
    .map(
      ({ file, missing }) =>
        `${file}：源字体缺 ${missing.length} 个字：${missing.join('')}。要改译文或换字体。`,
    );
}
