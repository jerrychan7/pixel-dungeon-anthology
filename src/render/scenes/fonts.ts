// 对应 [PixelScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/PixelScene.java#create:103-134,font1x,font15x,font2x,font25x,font3x,font,scale,chooseFont:150-206)。
// 原版第一次建页面时才读字体图；浏览器只能异步载入，所以由载入图片的代码在建场景之前调用 createFonts。
// 原版的 chooseFont 把结果写进静态字段 font、scale，这里直接返回。

import { Assets } from '@content/Assets';
import { Font } from '../noosa/Font';
import type { Bitmap } from '../textures/Bitmap';

interface Fonts {
  readonly font1x: Font;
  readonly font15x: Font;
  readonly font2x: Font;
  readonly font25x: Font;
  readonly font3x: Font;
}

let fonts: Fonts | null = null;

/**
 * 造好五种字体。已经造过就什么也不做。
 * bitmapOf 按资源文件名返回解码后的图，同名的贴图要先在 TextureCache 里登记好。
 */
export function createFonts(bitmapOf: (name: string) => Bitmap): void {
  if (fonts !== null) {
    return;
  }

  // 不写高度时用整张图的高。
  const create = (name: string, baseLine: number, tracking: number, height?: number): Font => {
    const font = Font.colorMarked(name, bitmapOf(name), 0x00000000, Font.LATIN_FULL, height);
    font.baseLine = baseLine;
    font.tracking = tracking;
    return font;
  };

  fonts = {
    // 3x5 (6)
    font1x: create(Assets.FONTS1X, 6, -1),
    // 5x8 (10)
    font15x: create(Assets.FONTS15X, 9, -1, 12),
    // 6x10 (12)
    font2x: create(Assets.FONTS2X, 11, -1, 14),
    // 7x12 (15)
    font25x: create(Assets.FONTS25X, 13, -1, 17),
    // 9x15 (18)
    font3x: create(Assets.FONTS3X, 17, -2, 22),
  };
}

/** 选中的字体，和文字物体要设的缩放。 */
export interface ChosenFont {
  readonly font: Font;
  readonly scale: number;
}

/** 选一种字体，放大整数倍以后最接近想要的字号。size 是地牢像素，zoom 是镜头的倍数。 */
export function chooseFont(size: number, zoom: number): ChosenFont {
  if (fonts === null) {
    throw new Error('chooseFont：还没有调用 createFonts。');
  }
  const { font1x, font15x, font2x, font25x, font3x } = fonts;

  const pt = size * zoom;

  const choose = (font: Font, base: number): ChosenFont => ({
    font,
    scale: Math.trunc(pt / base) / zoom,
  });

  // 每一档里，差一点就到两倍时，改用小一号的字体放大。照原版写：只有第一档真的走得到这个分支。
  if (pt >= 19) {
    const scale = pt / 19;
    return scale >= 1.5 && scale < 2 ? choose(font25x, 14) : choose(font3x, 19);
  }
  if (pt >= 14) {
    const scale = pt / 14;
    return scale >= 1.8 && scale < 2 ? choose(font2x, 12) : choose(font25x, 14);
  }
  if (pt >= 12) {
    const scale = pt / 12;
    return scale >= 1.7 && scale < 2 ? choose(font15x, 10) : choose(font2x, 12);
  }
  if (pt >= 10) {
    const scale = pt / 10;
    return scale >= 1.4 && scale < 2 ? choose(font1x, 7) : choose(font15x, 10);
  }
  return { font: font1x, scale: Math.max(1, Math.trunc(pt / 7)) / zoom };
}
