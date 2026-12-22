// 对应 [TextureFilm.java](/pd.ignore/original/PD-classes/com/watabou/noosa/TextureFilm.java#TextureFilm,FULL,texWidth,texHeight,frames,add,get,width,height)。

import { RectF } from '@shared/RectF';
import type { SmartTexture } from '../textures/SmartTexture';
import { TextureCache, type TextureKey } from '../textures/TextureCache';

/** 一格的键：切出来的格子是编号，字体里是字符，null 是整张贴图。 */
export type FrameKey = string | number | null;

const FULL = new RectF(0, 0, 1, 1);

function checkCellSize(width: number, height: number): void {
  // 原版的宽高是 int，是 0 时整数除法抛异常；这里不检查就会一直循环下去。
  for (const size of [width, height]) {
    if (!Number.isInteger(size) || size === 0) {
      throw new RangeError(`TextureFilm：格子的宽高要是不为 0 的整数，收到 ${width}×${height}。`);
    }
  }
}

export class TextureFilm {
  protected readonly frames = new Map<FrameKey, RectF>();
  private readonly texWidth: number;
  private readonly texHeight: number;

  /** 只登记整张贴图，键是 null。 */
  constructor(tx: TextureKey | SmartTexture);
  /** 把整张贴图切成格子；不写高度时用贴图的高。 */
  constructor(tx: TextureKey | SmartTexture, width: number, height?: number);
  /** 把另一张切图表里的一格再切成更小的格子。 */
  constructor(atlas: TextureFilm, key: FrameKey, width: number, height: number);
  constructor(
    source: TextureKey | SmartTexture | TextureFilm,
    a?: FrameKey,
    b?: number,
    c?: number,
  ) {
    if (source instanceof TextureFilm) {
      this.texWidth = source.texWidth;
      this.texHeight = source.texHeight;

      const patch = source.get(a ?? null);
      if (patch === null) {
        throw new Error(`TextureFilm：切图表里没有「${a}」这一格。`);
      }
      this.cut(patch, Number(b), Number(c));
      return;
    }

    const texture = TextureCache.get(source);
    this.texWidth = texture.width;
    this.texHeight = texture.height;
    if (a === undefined) {
      this.add(null, FULL);
    } else {
      this.cut(FULL, Number(a), b ?? texture.height);
    }
  }

  add(id: FrameKey, rect: RectF): void {
    this.frames.set(id, rect);
  }

  /** 返回登记的那个矩形对象本身；没有登记过返回 null。 */
  get(id: FrameKey): RectF | null {
    return this.frames.get(id) ?? null;
  }

  /** 这一格宽多少像素。 */
  width(frame: RectF): number {
    return frame.width() * this.texWidth;
  }

  /** 这一格高多少像素。 */
  height(frame: RectF): number {
    return frame.height() * this.texHeight;
  }

  // 原版两个切格子的构造各写了一遍同样的循环，合在这里。切整张贴图时，原版直接用贴图的宽高做整数除法，
  // 这里是 1 × 宽高，结果相同。
  private cut(patch: RectF, width: number, height: number): void {
    checkCellSize(width, height);

    const uw = width / this.texWidth;
    const vh = height / this.texHeight;
    const cols = Math.trunc(this.width(patch) / width);
    const rows = Math.trunc(this.height(patch) / height);

    for (let i = 0; i < rows; i += 1) {
      for (let j = 0; j < cols; j += 1) {
        const rect = new RectF(j * uw, i * vh, (j + 1) * uw, (i + 1) * vh);
        rect.offset(patch.left, patch.top);
        this.add(i * cols + j, rect);
      }
    }
  }
}
