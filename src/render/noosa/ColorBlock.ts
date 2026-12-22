// 对应 [ColorBlock.java](/pd.ignore/original/PD-classes/com/watabou/noosa/ColorBlock.java#ColorBlock,size,width,height)。
// 原版的方法 width()、height() 在这里叫 scaledWidth()、scaledHeight()，和 Visual 一样。

import { TextureCache } from '../textures/TextureCache';
import { Image } from './Image';

/** 纯色的矩形。贴图是 1×1，大小就是缩放。 */
export class ColorBlock extends Image {
  /** color 是 0xAARRGGBB。 */
  constructor(width: number, height: number, color: number) {
    super(TextureCache.createSolid(color));
    this.scale.set(width, height);
    this.origin.set(0, 0);
  }

  size(width: number, height: number): void {
    this.scale.set(width, height);
  }

  override scaledWidth(): number {
    return this.scale.x;
  }

  override scaledHeight(): number {
    return this.scale.y;
  }
}
