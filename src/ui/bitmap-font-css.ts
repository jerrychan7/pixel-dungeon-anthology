// 界面里怎样用原版的字体：按界面倍数给每个原版字号选一种字体，写成 CSS 变量。新写的。
// 字体文件按「部署的根路径 + ASSET_PATH + bitmapFontFile(名字)」取，做法见
// docs/architecture/tech-stack.md 的「界面文字用的字体」一节。字体在 load-fonts.ts 里载入。

import { chooseFontSheet, FONT_SHEETS, type FontSheet } from '@shared/bitmap-font';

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

function shorthand({ name, fontSize, lineHeight }: UiFont): string {
  return `${fontSize}px/${lineHeight}px ${bitmapFontFamily(name)}, system-ui, sans-serif`;
}

/**
 * 写 `--font-6` 到 `--font-9` 和 `--font-1x`，样式里用 `font: var(--font-6)`。
 * `--font-1x` 给原版直接用 font1x 的那些地方。
 */
export function applyUiFonts(
  root: { readonly style: { setProperty(name: string, value: string): void } },
  zoom: number,
  density: number,
): void {
  for (const size of UI_FONT_SIZES) {
    root.style.setProperty(`--font-${size}`, shorthand(uiFont(size, zoom, density)));
  }
  root.style.setProperty('--font-1x', shorthand(uiFont1x(zoom, density)));
}
