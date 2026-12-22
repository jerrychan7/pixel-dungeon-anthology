// 对应 [Image.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Image.java#Image,texture,frame,flipHorizontal,flipVertical,vertices,verticesBuffer,dirty,copy,updateFrame,updateVertices,draw)。
// TypeScript 里字段和方法不能同名，子类也不能只改写几个重载里的一个，所以改了几个名字：
// 方法 texture(tx) 叫 setTexture(tx)，字段 frame 叫 frameRect，无参的 frame() 叫 getFrame()，收四个整数的 frame 叫 framePixels。
// 原版的 vertices、verticesBuffer、dirty 用来给显卡传顶点，这里换成 uv、drawnWidth、drawnHeight，画的时候填进 quad。

import { RectF } from '@shared/RectF';
import type { Edges, QuadDraw, Renderer } from '../Renderer';
import { SmartTexture } from '../textures/SmartTexture';
import { TextureCache, type TextureKey } from '../textures/TextureCache';
import { Camera } from './Camera';
import { Visual } from './Visual';

type Mutable<T> = { -readonly [K in keyof T]: T[K] };

export class Image extends Visual {
  /** 空的图片还没有贴图。读 texture 字段时检查。 */
  private currentTexture: SmartTexture | null = null;
  /** 取贴图的哪一块，0 到 1 是整张。和切图表、动画共用同一个对象，不能改它的内容。 */
  protected frameRect: RectF | null = null;

  /** 改了以后，要等下一次换帧才看得出来。 */
  public flipHorizontal = false;
  public flipVertical = false;

  /** 画的时候用的贴图坐标，已经算上翻转。由 updateFrame 写。 */
  protected readonly uv: Mutable<Edges> = { left: 0, top: 0, right: 0, bottom: 0 };
  /** 画的时候用的宽高。由 updateVertices 从 width、height 抄来，之后直接改 width、height 不影响它们。 */
  private drawnWidth = 0;
  private drawnHeight = 0;
  /** 每次画都用同一个对象，第一次画的时候才建。 */
  private quad: Mutable<QuadDraw> | null = null;

  /** 空的，要先设贴图或者 copy 才能画。 */
  constructor();
  /** 复制另一张图片，见 copy。 */
  constructor(src: Image);
  /** 整张贴图。 */
  constructor(tx: TextureKey | SmartTexture);
  /** 贴图的一块，单位是贴图的像素。 */
  constructor(
    tx: TextureKey | SmartTexture,
    left: number,
    top: number,
    width: number,
    height: number,
  );
  constructor(
    src?: Image | TextureKey | SmartTexture,
    left?: number,
    top = 0,
    width = 0,
    height = 0,
  ) {
    super(0, 0, 0, 0);
    if (src === undefined) {
      return;
    }
    if (src instanceof Image) {
      this.copy(src);
      return;
    }
    this.setTexture(src);
    if (left !== undefined) {
      this.framePixels(left, top, width, height);
    }
  }

  /** 还没有贴图时，读它会抛错。 */
  get texture(): SmartTexture {
    if (this.currentTexture === null) {
      throw new Error('Image：还没有设贴图。');
    }
    return this.currentTexture;
  }

  set texture(value: SmartTexture) {
    this.currentTexture = value;
  }

  /** 换贴图，取图范围变成整张。 */
  setTexture(tx: TextureKey | SmartTexture): void {
    this.texture = TextureCache.get(tx);
    this.frame(new RectF(0, 0, 1, 1));
  }

  /** 换取图范围，width、height 变成这一块的像素尺寸。留着传进来的对象，不复制。 */
  frame(rect: RectF): void {
    this.frameRect = rect;

    this.width = rect.width() * this.texture.width;
    this.height = rect.height() * this.texture.height;

    this.updateFrame();
    this.updateVertices();
  }

  /** 同 frame，单位是贴图的像素。 */
  framePixels(left: number, top: number, width: number, height: number): void {
    // 原版这些参数是 int，除法会自动截断；这里漏写 Math.trunc 就抛错。
    for (const value of [left, top, width, height]) {
      if (!Number.isInteger(value)) {
        throw new TypeError(`Image：framePixels 的参数要是整数，收到的是 ${value}。`);
      }
    }
    this.frame(this.texture.uvRect(left, top, left + width, top + height));
  }

  /** 取图范围的副本。 */
  getFrame(): RectF {
    return new RectF(this.requireFrame());
  }

  /** 复制贴图、取图范围、宽高。不复制颜色、缩放、origin 和翻转。 */
  copy(other: Image): void {
    this.texture = other.texture;
    this.frameRect = other.getFrame();

    this.width = other.width;
    this.height = other.height;

    this.updateFrame();
    this.updateVertices();
  }

  protected updateFrame(): void {
    const frame = this.requireFrame();

    this.uv.left = this.flipHorizontal ? frame.right : frame.left;
    this.uv.right = this.flipHorizontal ? frame.left : frame.right;
    this.uv.top = this.flipVertical ? frame.bottom : frame.top;
    this.uv.bottom = this.flipVertical ? frame.top : frame.bottom;
  }

  protected updateVertices(): void {
    this.drawnWidth = this.width;
    this.drawnHeight = this.height;
  }

  override draw(renderer: Renderer): void {
    super.draw(renderer);

    this.quad ??= {
      texture: this.texture,
      uv: this.uv,
      x: 0,
      y: 0,
      width: 0,
      height: 0,
      matrix: this.matrix,
      color: this,
    };
    this.quad.texture = this.texture;
    this.quad.width = this.drawnWidth;
    this.quad.height = this.drawnHeight;

    renderer.setCamera(Camera.orMain(this.getCamera()));
    renderer.drawQuad(this.quad);
  }

  private requireFrame(): RectF {
    if (this.frameRect === null) {
      throw new Error('Image：还没有设取图范围。');
    }
    return this.frameRect;
  }
}
