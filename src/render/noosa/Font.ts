// 对应 [BitmapText.java](/pd.ignore/original/PD-classes/com/watabou/noosa/BitmapText.java#Font:209-209,Font:226-230,LATIN_UPPER,LATIN_FULL,texture,tracking,baseLine:220-220,autoUppercase,lineHeight,splitBy,colorMarked,get)。
// 从 BitmapText 里拆出来的内部类 Font，不依赖场景树。BitmapText 的其余部分不在这里。
// 字符表和切字的循环在 src/shared/bitmap-font.ts。
// 原版用位图对象当键取贴图，顺便量字宽；这里贴图和读像素的 Bitmap 分成两个参数。

import { stripIsolates } from '@shared/i18n';
import { LATIN_FULL, LATIN_UPPER, splitColumns } from '@shared/bitmap-font';
import { RectF } from '@shared/RectF';
import type { Bitmap } from '../textures/Bitmap';
import type { SmartTexture } from '../textures/SmartTexture';
import { TextureCache, type TextureKey } from '../textures/TextureCache';
import { type FrameKey, TextureFilm } from './TextureFilm';

// 从上往下 height 个像素是不是都是分隔色。
function isSeparator(bitmap: Bitmap, x: number, height: number, color: number): boolean {
  for (let y = 0; y < height; y += 1) {
    if (bitmap.getPixel(x, y) !== color) {
      return false;
    }
  }
  return true;
}

export class Font extends TextureFilm {
  public static readonly LATIN_UPPER = LATIN_UPPER;
  public static readonly LATIN_FULL = LATIN_FULL;

  public readonly texture: SmartTexture;
  public tracking = 0;
  public baseLine = 0;
  public autoUppercase = false;
  public lineHeight = 0;

  protected constructor(tx: SmartTexture) {
    super(tx);
    this.texture = tx;
  }

  /**
   * 按分隔色量出每个字的宽度，造出字体。chars 是图上从左到右的字；height 是一行字的高，不写时用整张图的高。
   * color 是 0xAARRGGBB；游戏传 0，也就是透明。bitmap 要和 tx 是同一张图。
   */
  static colorMarked(
    tx: TextureKey | SmartTexture,
    bitmap: Bitmap,
    color: number,
    chars: string,
    height = bitmap.height,
  ): Font {
    const texture = TextureCache.get(tx);
    if (texture.width !== bitmap.width || texture.height !== bitmap.height) {
      throw new Error(
        `Font：贴图是 ${texture.width}×${texture.height}，位图是 ${bitmap.width}×${bitmap.height}，不是同一张图。`,
      );
    }
    const font = new Font(texture);
    font.splitBy(bitmap, height, color >>> 0, chars);
    return font;
  }

  /** 一段文字分成哪些块来取贴图，从左到右。原版字体一个字一块；整段画的字体只有一块。 */
  pieces(text: string): string[] {
    // 从右往左的语言给参数加的隔离符不画：位图字体里没有它们。整段画的字体另外处理。
    const shown = stripIsolates(text);
    return Array.from({ length: shown.length }, (_, i) => shown.charAt(i));
  }

  /** 取一个字的矩形；字体里没有这个字时返回 null。 */
  override get(char: FrameKey): RectF | null {
    return super.get(this.autoUppercase && typeof char === 'string' ? char.toUpperCase() : char);
  }

  protected splitBy(bitmap: Bitmap, height: number, color: number, chars: string): void {
    this.autoUppercase = chars === Font.LATIN_UPPER;

    const width = bitmap.width;
    const vHeight = height / bitmap.height;

    const columns = splitColumns(width, (x) => isSeparator(bitmap, x, height, color), chars);
    for (const { char, left, right } of columns) {
      this.add(char, new RectF(left / width, 0, right / width, vHeight));
    }

    const first = this.frames.get(chars.charAt(0));
    if (first === undefined) {
      throw new RangeError('Font：字符表是空的。');
    }
    this.baseLine = this.height(first);
    this.lineHeight = this.baseLine;
  }
}
