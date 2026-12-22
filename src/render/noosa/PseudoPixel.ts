// 对应 [PseudoPixel.java](/pd.ignore/original/PD-classes/com/watabou/noosa/PseudoPixel.java#PseudoPixel,size)。

import { TextureCache } from '../textures/TextureCache';
import { Image } from './Image';

/** 1×1 的白点，大小靠缩放，颜色靠 color。 */
export class PseudoPixel extends Image {
  constructor();
  /** color 是 0xRRGGBB。 */
  constructor(x: number, y: number, color: number);
  constructor(x?: number, y = 0, color = 0) {
    super(TextureCache.createSolid(0xffffffff));
    if (x !== undefined) {
      this.x = x;
      this.y = y;
      this.color(color);
    }
  }

  size(w: number, h: number): void;
  size(value: number): void;
  size(w: number, h = w): void {
    this.scale.set(w, h);
  }
}
