// 界面测试在真的 Chrome 里跑时的准备工作：载入真的图片和字体。新写的。

import { vi } from 'vitest';
import { AtlasImages } from '@platform/atlas-images';
import { browserAtlas, readPixels } from '@platform/browser-images';
import { ImageStore } from '@render/textures/ImageStore';
import { FONT_SHEETS } from '@shared/bitmap-font';
import type { LanguageCode } from '@shared/languages';
import { pixelFontFamily, pixelLanguage } from '@shared/pixel-font';
import { ASSET_PATH } from '../asset-path';
import { bitmapFontFamily } from '../bitmap-font-css';
import { deployUrl } from '../deploy-url';
import { imageNames } from '../image-names';
import { loadUiFonts } from '../load-fonts';
import { provideAssets } from '../widgets/assets';
import { installChrome } from '../widgets/chrome';
import { installMirroredStatus } from '../widgets/status-rtl';

const assetUrlOf = (name: string): string => deployUrl(`${ASSET_PATH}${name}`);

let images: Promise<void> | null = null;

/** 图片和外框都用真的，和 App.tsx 的启动步骤一样。整个页面只做一次。 */
export function loadImages(): Promise<void> {
  images ??= (async () => {
    const atlas = new AtlasImages(assetUrlOf, browserAtlas);
    await new ImageStore<ImageBitmap>({ decode: atlas.decode, readPixels }).load(imageNames());
    provideAssets((name) => atlas.url(name));
    await installChrome(document);
    await installMirroredStatus(document);
  })();
  return images;
}

let fontsOf: LanguageCode | null = null;

// 每个网址的字体只下载一次。
const faces = new Map<string, FontFace>();

class SharedFace {
  private readonly key: string;
  private readonly create: () => FontFace;

  constructor(family: string, source: string) {
    this.key = `${family} ${source}`;
    this.create = () => new FontFace(family, source);
  }

  load(): Promise<FontFace> {
    const face = faces.get(this.key) ?? this.create();
    faces.set(this.key, face);
    return face.load();
  }
}

/**
 * 载入这种语言用的字体，用的是页面自己的载入代码。像素字体的名字不分语言，所以先去掉上一种语言的。
 * 有一个没载好就抛错：用系统字体量出来的宽度是错的。
 */
export async function loadFonts(code: LanguageCode): Promise<void> {
  if (fontsOf === code) {
    return;
  }
  // 中途失败时，下一个用例要重新载入。
  fontsOf = null;
  document.fonts.clear();
  await loadUiFonts(document.fonts, assetUrlOf, SharedFace, () => {}, { urlOf: deployUrl, code })();
  const wanted = [
    ...Object.values(FONT_SHEETS).map(({ name }) => bitmapFontFamily(name)),
    ...(pixelLanguage(code)?.sizes ?? []).map((size) => pixelFontFamily(size)),
  ];
  const missing = (): string[] => {
    const loaded = new Set(
      [...document.fonts]
        .filter(({ status }) => status === 'loaded')
        .map(({ family }) => family.replaceAll('"', '')),
    );
    return wanted.filter((family) => !loaded.has(family));
  };
  // 机器忙时页面自己的载入代码会先放弃等待，晚到的字体随后才加进来。
  await vi.waitFor(
    () => {
      if (missing().length > 0) {
        throw new Error(`字体没有载好：${missing().join('、')}`);
      }
    },
    { timeout: 15_000, interval: 20 },
  );
  fontsOf = code;
}
