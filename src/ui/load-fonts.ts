// 启动时把五个界面字体载进页面。新写的。

import { FONT_SHEETS } from '@shared/bitmap-font';
import { bitmapFontFamily, bitmapFontFile } from './bitmap-font-css';

/** 一个字体最多等这么久，过了先用系统字体进页面。 */
export const FONT_TIMEOUT_MS = 8000;

/**
 * 载好的字体加进 fonts。哪一个载入失败或者超时就在控制台报告，不挡住启动；
 * 超时以后才载好的照样加进去，再调用 onLate。
 */
export async function loadUiFonts<F>(
  fonts: { add(face: F): unknown },
  urlOf: (file: string) => string,
  /** 浏览器的 FontFace，测试时换掉。 */
  Face: new (family: string, source: string) => { load(): Promise<F> },
  onLate: () => void,
): Promise<void> {
  await Promise.all(
    Object.values(FONT_SHEETS).map(async ({ name }) => {
      let late = false;
      const load = async (): Promise<void> => {
        try {
          const face = new Face(bitmapFontFamily(name), `url("${urlOf(bitmapFontFile(name))}")`);
          fonts.add(await face.load());
          if (late) {
            onLate();
          }
        } catch (error) {
          console.error(`界面字体 ${name} 载入失败，用系统字体。`, error);
        }
      };
      let timer: ReturnType<typeof setTimeout> | undefined;
      await Promise.race([
        load(),
        new Promise<void>((resolve) => {
          timer = setTimeout(() => {
            late = true;
            console.warn(`界面字体 ${name} 还没载好，先用系统字体。`);
            resolve();
          }, FONT_TIMEOUT_MS);
        }),
      ]);
      clearTimeout(timer);
    }),
  );
}
