// 首页自己的小字体：每种用像素字体的语言一个字号，只含首页词条用到的字。首页和生成字体的脚本共用。
// 新写的。

import { type PixelLanguage, type PixelSize, pixelLanguage } from './pixel-font.ts';

/**
 * 这种语言在首页用的像素字体，字号只有一个。取 10 像素：放大整数倍以后比 12 像素更接近原版字体在各种
 * 屏幕上的大小，12 像素在桌面和 320 像素宽的手机上只能画成原版字的一半到七成高。希伯来语的源字体只有
 * 9 像素。不用像素字体的语言返回 null。
 */
export function hubPixelLanguage(code: string): PixelLanguage | null {
  const language = pixelLanguage(code);
  if (language === null) return null;
  const size: PixelSize = language.sizes.includes(10) ? 10 : (language.sizes[0] ?? 10);
  return { ...language, sizes: [size] };
}

/** 相对部署的根路径。名字以 hub- 开头的字体装 service worker 时就存。 */
export function hubFontFile({ id, sizes }: PixelLanguage): string {
  return `fonts/hub-${id}-${sizes[0] ?? 10}.woff2`;
}
