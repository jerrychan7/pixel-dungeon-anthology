// 标题用的像素字体：每种语言哪一个文件、多大。打包时按每页的 headings 切出这些文件。

import { FONT_SHEETS } from '@shared/bitmap-font';
import { LANGUAGE_CODES, type LanguageCode } from '@shared/languages';
import { type PixelLanguage, type PixelSize, pixelLanguage } from '@shared/pixel-font';

export interface HeadingFont {
  /** 字体名，也是 fonts/ 下的文件名去掉 .woff2。 */
  readonly name: string;
  /** 一倍时的字号。大标题用两倍。 */
  readonly size: number;
  /** 从哪套像素字体里切；null 是英文，用原版的位图字体图 font2x.png 生成。 */
  readonly source: { readonly language: PixelLanguage; readonly size: PixelSize } | null;
}

export function headingFont(code: LanguageCode): HeadingFont {
  const language = pixelLanguage(code);
  if (language === null) {
    return { name: 'wiki-title-en', size: FONT_SHEETS.font2x.base, source: null };
  }
  // 能用的字号里最大的：汉字 12，希伯来语只有 9，阿拉伯语只有 10。
  const size = language.sizes.at(-1) ?? 12;
  return { name: `wiki-title-${language.id}`, size, source: { language, size } };
}

/**
 * 每种语言的 @font-face，和它的页面用哪个字体、一倍时多大。--title-rem 是同一个大小按读者的字号算，样式表
 * 用它定放大几倍。浏览器只下载页面用到的那一个字体；
 * 文件不在时标题用系统字体。
 */
export function headingFontCss(): string {
  return LANGUAGE_CODES.map((code) => {
    const { name, size } = headingFont(code);
    return [
      `@font-face { font-family: ${name}; src: url(../fonts/${name}.woff2) format('woff2'); font-display: swap; }`,
      `html[lang='${code}'] { --title-font: ${name}; --title-size: ${size}px; --title-rem: ${size / 16}rem; }`,
    ].join('\n');
  }).join('\n');
}
