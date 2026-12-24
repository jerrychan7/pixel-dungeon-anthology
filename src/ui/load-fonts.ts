// 把界面字体载进页面：启动时载原版的五个、当前语言的像素字体和语言名字的两个小字体，换语言时只换像素字体。别的语言的字体不下载。
// 新写的。

import { FONT_SHEETS } from '@shared/bitmap-font';
import {
  NAME_FONT_SIZES,
  nameFontFamily,
  nameFontFile,
  pixelFontFamily,
  pixelFontFile,
  pixelLanguage,
} from '@shared/pixel-font';
import { bitmapFontFamily, bitmapFontFile } from './bitmap-font-css';
import { LanguageStaleError } from './load-language';

/** 别的东西载完以后，没载好的字体最多再等这么久，过了先用系统字体进页面。 */
export const FONT_TIMEOUT_MS = 8000;

// 页面上现在放着的像素字体各自怎样拿掉，和换过几次语言。按页面的字体集合记。
const pixelFaces = new WeakMap<object, { removals: (() => void)[]; changes: number }>();

function shownPixelFaces(fonts: object): { removals: (() => void)[]; changes: number } {
  let record = pixelFaces.get(fonts);
  if (record === undefined) {
    record = { removals: [], changes: 0 };
    pixelFaces.set(fonts, record);
  }
  return record;
}

/** 这种语言的像素字体：字体名和相对部署根路径的文件名。不用像素字体的语言是空的。 */
function pixelFiles(code: string): readonly { family: string; file: string }[] {
  const chosen = pixelLanguage(code);
  return chosen === null
    ? []
    : chosen.sizes.map((size) => ({
        family: pixelFontFamily(size),
        file: pixelFontFile(chosen, size),
      }));
}

export interface PixelFontSource<F> {
  readonly fonts: { add(face: F): unknown; delete(face: F): unknown };
  readonly urlOf: (file: string) => string;
  readonly Face: new (family: string, source: ArrayBuffer) => { load(): Promise<F> };
  readonly code: string;
  readonly request: (
    url: string,
    init: { signal: AbortSignal },
  ) => Promise<{
    readonly ok: boolean;
    readonly status: number;
    arrayBuffer(): Promise<ArrayBuffer>;
  }>;
  readonly signal: AbortSignal;
}

/**
 * 换语言时用：下载这种语言的像素字体，先不放进页面。返回的函数拿掉原来那种语言的像素字体、放进这些。
 * 任何一个下载不到就抛错，signal 中止时下载一起中止。
 */
export async function preparePixelFonts<F>(source: PixelFontSource<F>): Promise<() => void> {
  const { fonts, urlOf, Face, code, request, signal } = source;
  const loaded = await Promise.all(
    pixelFiles(code).map(async ({ family, file }) => {
      const url = urlOf(file);
      const response = await request(url, { signal });
      if (response.status === 404) {
        throw new LanguageStaleError(`字体文件 ${url} 不在了。`);
      }
      if (!response.ok) {
        throw new Error(`字体文件 ${url} 返回 ${response.status}。`);
      }
      return new Face(family, await response.arrayBuffer()).load();
    }),
  );
  return () => {
    const shown = shownPixelFaces(fonts);
    shown.changes += 1;
    for (const remove of shown.removals) {
      remove();
    }
    shown.removals = loaded.map((face) => () => fonts.delete(face));
    for (const face of loaded) {
      fonts.add(face);
    }
  };
}

/**
 * 马上开始下载，载好的字体加进 fonts。返回的函数在图片载完以后调用：等字体载好，最多 FONT_TIMEOUT_MS。
 * 时限从那时才算：慢网下字体和图片一起下，从开始下载就算的话，会先用系统字体进页面。
 * 哪一个载入失败或者超时就在控制台报告，不挡住启动；失败了的在调用返回的函数时再下一次，
 * 超时以后才载好的照样加进去，再调用 onLate。
 */
export function loadUiFonts<F>(
  fonts: { add(face: F): unknown; delete(face: F): unknown },
  urlOf: (file: string) => string,
  /** 浏览器的 FontFace，测试时换掉。 */
  Face: new (family: string, source: string) => { load(): Promise<F> },
  onLate: () => void,
  /** code 是界面语言；像素字体按部署的根路径取。 */
  pixel: { readonly urlOf: (file: string) => string; readonly code: string },
): () => Promise<void> {
  const shown = shownPixelFaces(fonts);
  // 换过语言以后，原来那种语言的像素字体下载到了也不放进页面。
  const changes = shown.changes;
  const faces = [
    ...Object.values(FONT_SHEETS).map(({ name }) => ({
      family: bitmapFontFamily(name),
      url: urlOf(bitmapFontFile(name)),
      isPixel: false,
    })),
    ...pixelFiles(pixel.code).map(({ family, file }) => ({
      family,
      url: pixel.urlOf(file),
      isPixel: true,
    })),
    // 语言名字的小字体，哪种界面语言都要；换语言时不拿掉，所以不算像素字体。
    ...NAME_FONT_SIZES.map((size) => ({
      family: nameFontFamily(size),
      url: pixel.urlOf(nameFontFile(size)),
      isPixel: false,
    })),
  ];
  const waits = faces.map(({ family, url, isPixel }) => {
    let late = false;
    let loading: Promise<void> | null = null;
    const load = async (): Promise<void> => {
      try {
        const face = new Face(family, `url("${url}")`);
        const ready = await face.load();
        if (isPixel) {
          if (shown.changes !== changes) {
            return;
          }
          shown.removals.push(() => fonts.delete(ready));
        }
        fonts.add(ready);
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
