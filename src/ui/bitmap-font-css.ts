// 界面里怎样用原版的字体：按界面倍数给每个原版字号选一种字体，写成 CSS 变量。新写的。
// 字体文件按「部署的根路径 + ASSET_PATH + bitmapFontFile(名字)」取，做法见
// docs/architecture/tech-stack.md 的「界面文字用的字体」和「原版字体里没有的文字」两节。字体在 load-fonts.ts 里载入。

import { chooseFontSheet, FONT_SHEETS, type FontSheet } from '@shared/bitmap-font';
import {
  choosePixelFont,
  lineExtra,
  NAME_FONT_SIZES,
  nameFontFamily,
  type PixelLanguage,
  pixelFontFamily,
  pixelLanguage,
} from '@shared/pixel-font';
import { LANGUAGES } from '@shared/languages';

/** 原版传给 createText、createMultiline 的字号。 */
export const UI_FONT_SIZES = [6, 7, 8, 9] as const;

/** 在 `font-family` 和 `new FontFace` 里用的名字。 */
export function bitmapFontFamily(name: FontSheet['name']): string {
  return `pd-${name}`;
}

export function bitmapFontFile(name: FontSheet['name']): string {
  return `${name}.woff2`;
}

export interface UiFont {
  readonly name: FontSheet['name'];
  /** 图上一个像素画成几个屏幕像素。 */
  readonly times: number;
  /** 单位是 CSS 像素。 */
  readonly fontSize: number;
  readonly lineHeight: number;
}

/**
 * size 是原版代码里的字号；zoom 是界面倍数，和传给 applyUiScale 的相同；density 是屏幕密度。
 * 倍数和 uiPixel 一样先取整数个画布像素，字才和界面的图片一样大。
 */
export function uiFont(size: number, zoom: number, density: number): UiFont {
  const { sheet, times } = chooseFontSheet(size * Math.max(1, Math.round(zoom)));
  return {
    name: sheet.name,
    times,
    fontSize: (sheet.base * times) / density,
    lineHeight: (sheet.height * times) / density,
  };
}

/**
 * 原版有些地方不经过 chooseFont，直接用 font1x：图上一个像素画成界面倍数个屏幕像素。
 * zoom、density 同 uiFont。
 */
export function uiFont1x(zoom: number, density: number): UiFont {
  const { name, base, height } = FONT_SHEETS.font1x;
  const times = Math.max(1, Math.round(zoom));
  return {
    name,
    times,
    fontSize: (base * times) / density,
    lineHeight: (height * times) / density,
  };
}

function css(fontSize: number, lineHeight: number, family: string): string {
  return `${fontSize}px/${lineHeight}px ${family}, system-ui, sans-serif`;
}

function shorthand({ name, fontSize, lineHeight }: UiFont): string {
  return css(fontSize, lineHeight, bitmapFontFamily(name));
}

/** 像素字体的字号和行高，参数同 uiFont。行高和原版同一档一样，放不下时按 lineExtra 加高。 */
export function pixelShorthand(
  size: number,
  zoom: number,
  density: number,
  pixel: PixelLanguage,
): string {
  const original = chooseFontSheet(size * Math.max(1, Math.round(zoom)));
  const choice = choosePixelFont(original, pixel.sizes);
  const line = Math.max(
    original.sheet.height * original.times,
    (choice.size + lineExtra(pixel)) * choice.times,
  );
  return css((choice.size * choice.times) / density, line / density, pixelFontFamily(choice.size));
}

/**
 * 语言名字的字号只按界面倍数挑，不按界面语言，名字在哪种语言下都一样大。line 是按钮文字现在的行高
 * （CSS 像素），照旧用它；比名字的字号加上下描边还矮时加高。
 */
export function nameShorthand(zoom: number, density: number, line: number): string {
  const choice = choosePixelFont(
    chooseFontSheet(9 * Math.max(1, Math.round(zoom))),
    NAME_FONT_SIZES,
  );
  const least = ((choice.size + 2) * choice.times) / density;
  return css(
    (choice.size * choice.times) / density,
    Math.max(line, least),
    nameFontFamily(choice.size),
  );
}

// 阿拉伯字母上下伸得比拉丁字母多，行高至少是字号的这么多倍。
const RTL_LINE = 1.5;

/** 阿拉伯语的字是系统字体画的，原版各档的行高放不下。行高取整数个屏幕像素。 */
function rtlShorthand(size: number, zoom: number, density: number): string {
  const font = uiFont(size, zoom, density);
  const line = Math.max(font.lineHeight, Math.ceil(font.fontSize * RTL_LINE * density) / density);
  return shorthand({ ...font, lineHeight: line });
}

function isRtl(code: string): boolean {
  return Object.entries(LANGUAGES).some(([known, l]) => known === code && l.direction === 'rtl');
}

/**
 * 写 `--font-6` 到 `--font-9` 和 `--font-1x`，样式里用 `font: var(--font-6)`。
 * `--font-1x` 给原版直接用 font1x 的那些地方，只写数字和版本号，所有语言都用原版字体。
 * code 是界面语言；要用像素字体的语言，--font-6 到 --font-9 整个换成像素字体。
 */
export function applyUiFonts(
  root: { readonly style: { setProperty(name: string, value: string): void } },
  zoom: number,
  density: number,
  code: string,
): void {
  const pixel = pixelLanguage(code);
  const text = (size: number): string => {
    if (pixel !== null) return pixelShorthand(size, zoom, density, pixel);
    return isRtl(code) ? rtlShorthand(size, zoom, density) : shorthand(uiFont(size, zoom, density));
  };
  for (const size of UI_FONT_SIZES) {
    root.style.setProperty(`--font-${size}`, text(size));
  }
  // 按钮文字的行高，写在字号后面的斜线后。
  const line = Number.parseFloat(text(9).split('/')[1] ?? '');
  root.style.setProperty('--font-names', nameShorthand(zoom, density, line));
  root.style.setProperty('--font-1x', shorthand(uiFont1x(zoom, density)));
}
