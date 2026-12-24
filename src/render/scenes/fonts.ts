// 对应 [PixelScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/PixelScene.java#create:103-134,font1x,font15x,font2x,font25x,font3x,font,scale,chooseFont:150-206)。
// 原版第一次建页面时才读字体图；浏览器只能异步载入，所以由载入图片的代码在建场景之前调用 createFonts。
// 五张图的尺寸和按字号分档的判断在 src/shared/bitmap-font.ts。
// 原版的 chooseFont 把结果写进静态字段 font、scale，这里直接返回。
// 界面语言要用别的字体时画布上的字现画（GlyphFont.ts），这一部分是新写的。

import { Assets } from '@content/Assets';
import { chooseFontSheet, FONT_SHEETS, type FontSheet } from '@shared/bitmap-font';
import {
  ARABIC_ROWS,
  choosePixelFont,
  drawsWholeLine,
  pixelLanguage,
  type PixelSize,
} from '@shared/pixel-font';
import { Font } from '../noosa/Font';
import { GlyphFont, type Rasterize } from '../noosa/GlyphFont';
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

  const create = (file: string, sheet: FontSheet): Font => {
    const height = sheet.usesImageHeight ? undefined : sheet.height;
    const font = Font.colorMarked(file, bitmapOf(file), 0x00000000, Font.LATIN_FULL, height);
    font.baseLine = sheet.baseLine;
    font.tracking = sheet.tracking;
    return font;
  };

  fonts = {
    font1x: create(Assets.FONTS1X, FONT_SHEETS.font1x),
    font15x: create(Assets.FONTS15X, FONT_SHEETS.font15x),
    font2x: create(Assets.FONTS2X, FONT_SHEETS.font2x),
    font25x: create(Assets.FONTS25X, FONT_SHEETS.font25x),
    font3x: create(Assets.FONTS3X, FONT_SHEETS.font3x),
  };
}

/** 按像素字号画字的办法。side 是左右两边多留几列。 */
export type RasterizerOf = (size: PixelSize, side: number) => Rasterize;

interface GlyphFonts {
  readonly sizes: readonly PixelSize[];
  readonly wholeLine: boolean;
  /** 阿拉伯语的字伸出步进和文字框多，一段文字上下左右多留一些。别的语言按字号留。 */
  readonly room: typeof ARABIC_ROWS | undefined;
  readonly rasterizerOf: RasterizerOf;
  readonly made: Map<PixelSize, GlyphFont>;
}

let glyphs: GlyphFonts | null = null;

/**
 * 按界面语言定画布上用哪种字体，一种语言的全部文字用同一种。英文和查漏用的 test 用原版位图字体；
 * 别的语言用像素字体，其中希伯来语、阿拉伯语整段画。
 */
export function useCanvasFonts(code: string, rasterizerOf: RasterizerOf): void {
  const pixel = pixelLanguage(code);
  glyphs =
    pixel === null
      ? null
      : {
          sizes: pixel.sizes,
          wholeLine: drawsWholeLine(pixel),
          room: pixel.variant === 'arabic' ? ARABIC_ROWS : undefined,
          rasterizerOf,
          made: new Map(),
        };
}

/** 丢掉画过的字，下次重新画。字体晚到时调用：之前是用系统字体画的。 */
export function resetGlyphFonts(): void {
  glyphs?.made.clear();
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
  const choice = chooseFontSheet(size * zoom);
  if (glyphs === null) {
    return { font: fonts[choice.sheet.name], scale: choice.times / zoom };
  }
  const chosen = choosePixelFont(choice, glyphs.sizes);
  let font = glyphs.made.get(chosen.size);
  if (font === undefined || font.nearlyFull) {
    const { rasterizerOf, wholeLine, room } = glyphs;
    const rasterize = rasterizerOf(chosen.size, room?.side ?? 0);
    font = new GlyphFont(chosen.size, rasterize, wholeLine, room);
    glyphs.made.set(chosen.size, font);
  }
  return { font, scale: chosen.times / zoom };
}
