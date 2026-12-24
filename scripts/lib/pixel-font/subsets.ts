// 一种语言按它现在的词条要切出哪几个像素字体、各放哪些字，以及切出来。新写的。

import { present } from '../../../src/shared/at.ts';
import {
  ARABIC_ROWS,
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
  /** 阿拉伯语的全部词条，描边按里面实际挨着排的字母让开；别的语言没有。 */
  readonly texts?: readonly string[];
}

/** 缺字时借更大的字号：大一两个像素，仍然读得出来。第一个是自己这个字号。 */
export function sizesFor({ sizes }: PixelLanguage, size: PixelSize): PixelSize[] {
  return sizes.filter((s) => s >= size);
}

/** 这种语言的字分在两套源字体里：自己的文字一套，数字、符号和拉丁字母取缝合像素字体 10 像素的。 */
function isSplit({ variant }: PixelLanguage): boolean {
  return variant === 'hebrew' || variant === 'arabic';
}

/**
 * 切一个字号时依次找字的源字体。希伯来文取 Pixelated Elegance，阿拉伯文取 Arabixel Adventure，这两种
 * 语言的数字、符号、拉丁字母和别的语言的名字取缝合像素字体 10 像素的。
 */
export function sourcesFor(
  language: PixelLanguage,
  size: PixelSize,
): { variant: PixelLanguage['variant']; size: PixelSize }[] {
  const own = sizesFor(language, size).map((s) => ({ variant: language.variant, size: s }));
  return isSplit(language) ? [...own, { variant: 'latin', size: 10 }] : own;
}

const sourcesOf = (root: string, language: PixelLanguage, size: PixelSize) =>
  sourcesFor(language, size).map((source) => vendorFont(root, source.variant, source.size));

/** root 是项目根目录；texts 是这种语言的全部词条。 */
export function planSubset(
  root: string,
  language: PixelLanguage,
  size: PixelSize,
  texts: readonly string[],
): Subset {
  const used = charsOf(texts);
  const { always, ifPresent, names } = baseChars(language);
  const sources = sourcesOf(root, language, size);
  const main = present(sources[0], '源字体');
  const has = (font: typeof main, char: string): boolean => font.has(char.codePointAt(0) ?? 0);
  // 字分在两套源字体里时，任何一套有就放进去，取自哪套也不算借用。
  const split = isSplit(language);
  const wanted = split ? sources : [main];
  const chars = new Set([
    ...always,
    ...ifPresent.filter((c) => wanted.some((font) => has(font, c))),
    ...names.filter((c) => wanted.some((font) => has(font, c))),
    ...used,
  ]);
  const absent = [...chars].filter((c) => !has(main, c));
  const missing = absent.filter((c) => !sources.some((font) => has(font, c)));
  return {
    language,
    size,
    file: pixelFontFile(language, size),
    chars,
    used: used.size,
    borrowed: split ? [] : absent.filter((c) => !missing.includes(c)),
    missing,
    ...(language.variant === 'arabic' ? { texts } : {}),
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

export function buildSubset(root: string, { language, size, chars, texts }: Subset): Buffer {
  // 希伯来字母、数字和大写字母最高在基线上 7 个像素，描边再加 1 个。按字号声明 9 个的话文字框高 11 个
  // 像素，比一行的 10 个高，第一行的框会高出按钮。括号和斜杠再高 1 个像素，描边画到框外，不裁掉。
  const metrics =
    language.variant === 'arabic'
      ? { ascent: ARABIC_ROWS.ascent, descent: ARABIC_ROWS.descent, arabic: texts ?? [] }
      : { ascent: language.variant === 'hebrew' ? 8 : size };
  return buildPixelFont(chars, sourcesOf(root, language, size), size, metrics).woff2;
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
