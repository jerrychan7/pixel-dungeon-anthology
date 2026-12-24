// 原版字体图里没有的文字用别的像素字体，希伯来语的希伯来字母用 Pixelated Elegance，别的字用缝合像素字体：哪种语言用哪一套字形，原版的每种字号换成几像素的字、放大几倍。新写的。
// 界面（src/ui）、画布（src/render）和生成字体的脚本共用。导入带 .ts 扩展名的相对路径，脚本才能用 node 直接读它。

import { at } from './at.ts';
import type { FontChoice } from './bitmap-font.ts';

export const PIXEL_SIZES = [8, 9, 10, 12] as const;

export type PixelSize = (typeof PIXEL_SIZES)[number];

export interface PixelLanguage {
  /** 语言代码，也是字体文件名的开头。 */
  readonly id: string;
  /** 用哪套源字体：'hebrew' 的希伯来文是 Pixelated Elegance、别的字是缝合像素字体，别的是缝合像素字体按地区分的字形。 */
  readonly variant: 'zh_hans' | 'zh_hant' | 'ja' | 'ko' | 'latin' | 'hebrew';
  /** 源字体里能用的像素字号。缺这种文字大部分字母的字号不列。 */
  readonly sizes: readonly PixelSize[];
}

const ALL: readonly PixelSize[] = [8, 10, 12];
// 8 像素的源字体没有西里尔和希腊字母，越南语带声调的字母也缺得多。
const NO_8: readonly PixelSize[] = [10, 12];

const CJK: Readonly<Record<string, PixelLanguage>> = {
  'zh-Hans': { id: 'zh-Hans', variant: 'zh_hans', sizes: ALL },
  'zh-Hant': { id: 'zh-Hant', variant: 'zh_hant', sizes: ALL },
  ja: { id: 'ja', variant: 'ja', sizes: ALL },
  ko: { id: 'ko', variant: 'ko', sizes: ALL },
};

const latin = (id: string, sizes = ALL): [string, PixelLanguage] => [
  id,
  { id, variant: 'latin', sizes },
];

// 阿拉伯语不在里面：这两套源字体都没有阿拉伯字母。
const OTHERS: Readonly<Record<string, PixelLanguage>> = Object.fromEntries([
  ...['de', 'fr', 'es', 'pt-BR', 'it', 'nl', 'pl', 'hu', 'cs', 'tr', 'sv', 'id', 'ms', 'eo'].map(
    (id) => latin(id),
  ),
  ...['ru', 'uk', 'be', 'el', 'vi'].map((id) => latin(id, NO_8)),
  // Pixelated Elegance 只有 9 像素一种字号。
  ['he', { id: 'he', variant: 'hebrew', sizes: [9] }],
]);

/**
 * 语言代码用哪套像素字体。返回 null 的语言只用原版的字体：英文、查漏用的 test、还不支持的语言。
 * 'zh' 按简体中文。
 */
export function pixelLanguage(code: string): PixelLanguage | null {
  const id = code === 'zh' ? 'zh-Hans' : code;
  return CJK[id] ?? OTHERS[id] ?? null;
}

export function isCjk({ variant }: PixelLanguage): boolean {
  return variant !== 'latin' && variant !== 'hebrew';
}

/**
 * 画布上一段文字要不要整个画。希伯来语从右往左写，还会夹着数字和英文，逐字从左往右贴图字序会反；
 * 整个画时次序由浏览器按 Unicode 双向规则排。
 */
export function drawsWholeLine({ variant }: PixelLanguage): boolean {
  return variant === 'hebrew';
}

/**
 * 界面里一行至少比像素字号多几个像素。汉字、假名、谚文占满整个字格，多 2 个像素上下两圈描边才不叠。
 * 字母文字多数字母矮，多 1 个，行高和原版一样或很接近；只有带声调的大写字母正好在下伸字母下面时，
 * 墨迹叠一个像素。越南语声调叠两层，多 4 个。
 */
export function lineExtra(language: PixelLanguage): number {
  if (isCjk(language)) return 2;
  return language.id === 'vi' ? 4 : 1;
}

/** 界面和画布里这个字号的字体名。不分语言：页面上只载入当前语言的那一份。 */
export function pixelFontFamily(size: PixelSize): string {
  return `pd-pixel-${size}`;
}

/** 相对部署的根路径。 */
export function pixelFontFile({ id }: PixelLanguage, size: PixelSize): string {
  return `fonts/${id}-${size}.woff2`;
}

export interface PixelChoice {
  readonly size: PixelSize;
  /** 字体的一个像素画成几个屏幕像素。 */
  readonly times: number;
}

/**
 * 代替 chooseFontSheet 选中的那张图：像素字号乘整数倍，不超过那张图一行字在屏幕上的高。
 * 10 像素以上的字号放得下时不用 8 像素：8 像素的汉字笔画省得多，放大了也难认。
 * 能放下的最大高度的 85% 以上都算够大，里面取像素字号最大的，笔画细节多。什么都放不下时用最小的字号一倍。
 * sizes 从小到大排。
 */
export function choosePixelFont(
  { sheet, times }: FontChoice,
  sizes: readonly PixelSize[],
): PixelChoice {
  const target = sheet.height * times;
  const small = sizes.filter((size) => size <= target);
  const detailed = small.filter((size) => size >= 10);
  const fits = (detailed.length > 0 ? detailed : small).map((size) => ({
    size,
    times: Math.trunc(target / size),
  }));
  const max = Math.max(...fits.map((c) => c.size * c.times));
  const best = fits
    .filter((c) => c.size * c.times >= max * 0.85)
    .toSorted((a, b) => b.size - a.size);
  return best[0] ?? { size: at(sizes, 0), times: 1 };
}

// 语言名字自己的小字体：语言列表在哪种界面语言下都用它，见 scripts/lib/pixel-font/names.ts。
export const NAME_FONT_SIZES = [10, 12] as const satisfies readonly PixelSize[];

export function nameFontFamily(size: PixelSize): string {
  return `pd-names-${size}`;
}

/** 相对部署的根路径。 */
export function nameFontFile(size: PixelSize): string {
  return `fonts/names-${size}.woff2`;
}
