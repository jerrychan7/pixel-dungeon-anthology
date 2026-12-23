// 启动时把界面字体载进页面：原版的五个，和当前语言的像素字体。别的语言的字体不下载。新写的。

import { FONT_SHEETS } from '@shared/bitmap-font';
import { pixelFontFamily, pixelFontFile, pixelLanguage } from '@shared/pixel-font';
import { bitmapFontFamily, bitmapFontFile } from './bitmap-font-css';

/** 别的东西载完以后，没载好的字体最多再等这么久，过了先用系统字体进页面。 */
export const FONT_TIMEOUT_MS = 8000;

/**
 * 马上开始下载，载好的字体加进 fonts。返回的函数在图片载完以后调用：等字体载好，最多 FONT_TIMEOUT_MS。
 * 时限从那时才算：慢网下字体和图片一起下，从开始下载就算的话，会先用系统字体进页面。
 * 哪一个载入失败或者超时就在控制台报告，不挡住启动；失败了的在调用返回的函数时再下一次，
 * 超时以后才载好的照样加进去，再调用 onLate。
 */
export function loadUiFonts<F>(
  fonts: { add(face: F): unknown },
  urlOf: (file: string) => string,
  /** 浏览器的 FontFace，测试时换掉。 */
  Face: new (family: string, source: string) => { load(): Promise<F> },
  onLate: () => void,
  /** code 是界面语言；像素字体按部署的根路径取。 */
  pixel: { readonly urlOf: (file: string) => string; readonly code: string },
): () => Promise<void> {
  const chosen = pixelLanguage(pixel.code);
  const faces = [
    ...Object.values(FONT_SHEETS).map(({ name }) => ({
      family: bitmapFontFamily(name),
      url: urlOf(bitmapFontFile(name)),
    })),
    ...(chosen === null
      ? []
      : chosen.sizes.map((size) => ({
          family: pixelFontFamily(size),
          url: pixel.urlOf(pixelFontFile(chosen, size)),
        }))),
  ];
  const waits = faces.map(({ family, url }) => {
    let late = false;
    let loading: Promise<void> | null = null;
    const load = async (): Promise<void> => {
      try {
        const face = new Face(family, `url("${url}")`);
        fonts.add(await face.load());
        if (late) {
          onLate();
        }
      } catch (error) {
        loading = null;
        console.error(`界面字体 ${family} 载入失败，用系统字体。`, error);
      }
    };
    const start = (): Promise<void> => (loading ??= load());
    void start();
    return async (): Promise<void> => {
      let timer: ReturnType<typeof setTimeout> | undefined;
      await Promise.race([
        start(),
        new Promise<void>((resolve) => {
          timer = setTimeout(() => {
            late = true;
            console.warn(`界面字体 ${family} 还没载好，先用系统字体。`);
            resolve();
          }, FONT_TIMEOUT_MS);
        }),
      ]);
      clearTimeout(timer);
    };
  });
  return async () => {
    await Promise.all(waits.map((wait) => wait()));
  };
}
