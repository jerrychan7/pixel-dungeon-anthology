// 对应 [SkinnedBlock.java](/pd.ignore/original/PD-classes/com/watabou/noosa/SkinnedBlock.java#SkinnedBlock,scaleX,scaleY,offsetX,offsetY,autoAdjust,frame,updateFrame,offsetTo,offset,scale,size)。
// 原版的方法 scale(x, y) 在这里叫 setTextureScale(x, y)：scale 是继承来的字段。
// 原版的方法 offsetX()、offsetY() 去掉了，直接读同名的字段。

import { RectF } from '@shared/RectF';
import type { SmartTexture } from '../textures/SmartTexture';
import type { TextureKey } from '../textures/TextureCache';
import { Image } from './Image';

/** 用重复平铺的贴图填满一块。 */
export class SkinnedBlock extends Image {
  // 这四个字段由父类的构造调用 frame 赋值，所以要写 declare：普通的字段声明会在父类构造之后把它们改回 undefined。
  /** 贴图放大的倍数，2 表示图案画成两倍大。 */
  declare protected scaleX: number;
  declare protected scaleY: number;
  /** 图案的偏移，单位是贴图的像素。只读；要改就调用 offsetTo 或 offset。 */
  declare public offsetX: number;
  declare public offsetY: number;

  /** 是真时，每次重算都把偏移收回到一张贴图以内。 */
  public autoAdjust = false;

  /** 贴图会改成重复平铺；同一张贴图是共用的，别处也跟着变。 */
  constructor(width: number, height: number, tx: TextureKey | SmartTexture) {
    super(tx);

    this.texture.wrap = 'repeat';

    this.size(width, height);
  }

  /** 和原版一样忽略参数：取图范围总是整张，偏移和贴图的倍数都还原。 */
  override frame(_rect: RectF): void {
    this.scaleX = 1;
    this.scaleY = 1;

    this.offsetX = 0;
    this.offsetY = 0;

    super.frame(new RectF(0, 0, 1, 1));
  }

  protected override updateFrame(): void {
    const { width: texWidth, height: texHeight } = this.texture;

    if (this.autoAdjust) {
      while (this.offsetX > texWidth) {
        this.offsetX -= texWidth;
      }
      while (this.offsetX < -texWidth) {
        this.offsetX += texWidth;
      }
      while (this.offsetY > texHeight) {
        this.offsetY -= texHeight;
      }
      while (this.offsetY < -texHeight) {
        this.offsetY += texHeight;
      }
    }

    const tw = 1 / texWidth;
    const th = 1 / texHeight;

    this.uv.left = this.offsetX * tw;
    this.uv.top = this.offsetY * th;
    this.uv.right = this.uv.left + (this.width * tw) / this.scaleX;
    this.uv.bottom = this.uv.top + (this.height * th) / this.scaleY;
  }

  offsetTo(x: number, y: number): void {
    this.offsetX = x;
    this.offsetY = y;
    this.updateFrame();
  }

  /** 在现在的偏移上再加。 */
  offset(x: number, y: number): void {
    this.offsetX += x;
    this.offsetY += y;
    this.updateFrame();
  }

  setTextureScale(x: number, y: number): void {
    this.scaleX = x;
    this.scaleY = y;
    this.updateFrame();
  }

  size(w: number, h: number): void {
    this.width = w;
    this.height = h;
    this.updateFrame();
    this.updateVertices();
  }
}
