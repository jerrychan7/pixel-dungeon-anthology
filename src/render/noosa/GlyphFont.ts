// 画布上现画的字体：用到哪个字才把它画进一张贴图，之后一直留着。新写的。
// 给原版位图字体里没有的文字用，做法见 docs/architecture/tech-stack.md 的「原版字体里没有的文字」一节。

import { RectF } from '@shared/RectF';
import { SmartTexture } from '../textures/SmartTexture';
import { Font } from './Font';
import type { FrameKey } from './TextureFilm';

/** 画好的一个字：每个像素红、绿、蓝、透明度四个字节。 */
export interface RasterGlyph {
  readonly width: number;
  readonly data: Uint8ClampedArray;
}

/**
 * 画一个字：高 height 像素，基线在第 baseLine 行的上边。白色是字形，黑色是描边。
 * 宽度是步进加上描边多出来的列。char 在整段画的字体里是一整段文字。
 */
export type Rasterize = (char: string, height: number, baseLine: number) => RasterGlyph;

/** 贴图的边长。8 到 12 像素的字放得下一千个以上，飘字用到的字远少于这个数。 */
export const ATLAS_SIZE = 512;

/** 抗锯齿留下的中间色归到全透明、白、黑三种，放大以后才清楚。 */
function quantize(
  from: Uint8ClampedArray,
  at: number,
  to: Uint8ClampedArray,
  offset: number,
): void {
  if ((from[at + 3] ?? 0) < 128) return;
  const value = (from[at] ?? 0) < 128 ? 0 : 255;
  to.set([value, value, value, 255], offset);
}

export class GlyphFont extends Font {
  private readonly pixels: { kind: 'pixels'; data: Uint8ClampedArray; version: number };
  private readonly rasterize: Rasterize;
  private readonly cellHeight: number;
  private nextX = 0;
  private nextY = 0;

  private readonly wholeLine: boolean;

  /**
   * size 是字体的像素字号。rows 是基线上面、下面各留几行，不给时按字号留。wholeLine 是真时一段文字整个画，连写字母和书写方向交给浏览器排：
   * 给从右往左的语言用。
   */
  constructor(
    size: number,
    rasterize: Rasterize,
    wholeLine = false,
    // 基线上面 size + 3 行放得下带两层声调的大写字母和描边，下面 4 行放得下字母伸出的部分和描边。
    rows: { readonly above: number; readonly below: number } = { above: size + 3, below: 4 },
  ) {
    const pixels = {
      kind: 'pixels' as const,
      data: new Uint8ClampedArray(ATLAS_SIZE * ATLAS_SIZE * 4),
      version: 0,
    };
    super(new SmartTexture(ATLAS_SIZE, ATLAS_SIZE, pixels));
    this.pixels = pixels;
    this.rasterize = rasterize;
    this.wholeLine = wholeLine;
    this.baseLine = rows.above;
    this.cellHeight = rows.above + rows.below;
    this.lineHeight = this.cellHeight;
    // 步进之外那一列描边和下一个字的叠在一起，和原版字体一样。
    this.tracking = wholeLine ? 0 : -1;
  }

  /** 剩下不到两行时不要再往里加新文字，换一个新的字体。 */
  get nearlyFull(): boolean {
    return this.nextY + this.cellHeight * 2 > ATLAS_SIZE;
  }

  override pieces(text: string): string[] {
    return this.wholeLine ? [text] : super.pieces(text);
  }

  override get(char: FrameKey): RectF | null {
    return super.get(char) ?? (typeof char === 'string' ? this.draw(char) : null);
  }

  private draw(char: string): RectF {
    const raster = this.rasterize(char, this.cellHeight, this.baseLine);
    // 比贴图还宽的整段文字裁掉右边：从右往左的文字裁掉的是开头。画布上只画飘字这类短文字，
    // 碰不到这个宽度。
    const width = Math.min(raster.width, ATLAS_SIZE);
    if (this.nextX + width > ATLAS_SIZE) {
      this.nextX = 0;
      this.nextY += this.cellHeight;
    }
    if (this.nextY + this.cellHeight > ATLAS_SIZE) {
      throw new Error('GlyphFont：贴图放满了。');
    }
    for (let y = 0; y < this.cellHeight; y += 1) {
      for (let x = 0; x < width; x += 1) {
        quantize(
          raster.data,
          (y * raster.width + x) * 4,
          this.pixels.data,
          ((this.nextY + y) * ATLAS_SIZE + this.nextX + x) * 4,
        );
      }
    }
    this.pixels.version += 1;
    const rect = new RectF(
      this.nextX / ATLAS_SIZE,
      this.nextY / ATLAS_SIZE,
      (this.nextX + width) / ATLAS_SIZE,
      (this.nextY + this.cellHeight) / ATLAS_SIZE,
    );
    this.add(char, rect);
    this.nextX += width;
    return rect;
  }
}
