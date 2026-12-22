// 对应 [Visual.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Visual.java#Visual,x,y,width,height,scale,origin,matrix,rm,gm,bm,am,ra,ga,ba,aa,speed,acc,angle,angularSpeed,update,draw,updateMatrix,point,center,updateMotion,alpha,invert,lightness,brightness,tint,color,hardlight,resetColor,overlapsPoint,overlapsScreenPoint,isVisible)。
// 原版的方法 width()、height() 在这里叫 scaledWidth()、scaledHeight()：TypeScript 里字段和方法不能同名。
// 八个颜色字段的名字和画图接口的 ColorTransform 一样，画的时候可以直接把物体自己当颜色传。

import { Game } from '@platform/Game';
import { GameMath } from '@shared/GameMath';
import type { Point } from '@shared/Point';
import { PointF } from '@shared/PointF';
import type { Renderer } from '../Renderer';
import { Gizmo } from './Gizmo';
import { Matrix, type MutableMatrix } from './Matrix';

export class Visual extends Gizmo {
  /** 左上角。 */
  public x: number;
  public y: number;
  /** 没有乘缩放的宽高。乘过缩放的见 scaledWidth、scaledHeight。 */
  public width: number;
  public height: number;

  public scale = new PointF(1, 1);
  /** 旋转和缩放的中心，相对左上角。 */
  public origin = new PointF();

  /** 画的时候才算，见 updateMatrix。 */
  protected readonly matrix: MutableMatrix = [0, 0, 0, 0, 0, 0];

  public rm = 1;
  public gm = 1;
  public bm = 1;
  public am = 1;
  public ra = 0;
  public ga = 0;
  public ba = 0;
  public aa = 0;

  public speed = new PointF();
  public acc = new PointF();

  /** 单位是度。 */
  public angle = 0;
  public angularSpeed = 0;

  constructor(x: number, y: number, width: number, height: number) {
    super();
    this.x = x;
    this.y = y;
    this.width = width;
    this.height = height;
  }

  override update(): void {
    this.updateMotion();
  }

  override draw(_renderer: Renderer): void {
    this.updateMatrix();
  }

  protected updateMatrix(): void {
    Matrix.setIdentity(this.matrix);
    Matrix.translate(this.matrix, this.x, this.y);
    Matrix.translate(this.matrix, this.origin.x, this.origin.y);
    if (this.angle !== 0) {
      Matrix.rotate(this.matrix, this.angle);
    }
    if (this.scale.x !== 1 || this.scale.y !== 1) {
      Matrix.scale(this.matrix, this.scale.x, this.scale.y);
    }
    Matrix.translate(this.matrix, -this.origin.x, -this.origin.y);
  }

  point(): PointF;
  point<T extends PointF | Point>(p: T): T;
  point(p?: PointF | Point): PointF | Point {
    if (p === undefined) {
      return new PointF(this.x, this.y);
    }
    this.x = p.x;
    this.y = p.y;
    return p;
  }

  /** 中心用没有乘缩放的宽高算。 */
  center(): PointF;
  center(p: PointF): PointF;
  center(p?: PointF): PointF {
    if (p === undefined) {
      return new PointF(this.x + this.width / 2, this.y + this.height / 2);
    }
    this.x = p.x - this.width / 2;
    this.y = p.y - this.height / 2;
    return p;
  }

  scaledWidth(): number {
    return this.width * this.scale.x;
  }

  scaledHeight(): number {
    return this.height * this.scale.y;
  }

  // 先加一半速度变化，再移动，再加另一半，位移用的是这一帧的平均速度。
  protected updateMotion(): void {
    const elapsed = Game.elapsed;

    let d = (GameMath.speed(this.speed.x, this.acc.x, elapsed) - this.speed.x) / 2;
    this.speed.x += d;
    this.x += this.speed.x * elapsed;
    this.speed.x += d;

    d = (GameMath.speed(this.speed.y, this.acc.y, elapsed) - this.speed.y) / 2;
    this.speed.y += d;
    this.y += this.speed.y * elapsed;
    this.speed.y += d;

    this.angle += this.angularSpeed * elapsed;
  }

  alpha(): number;
  alpha(value: number): void;
  alpha(value?: number): number | undefined {
    if (value === undefined) {
      return this.am + this.aa;
    }
    this.am = value;
    this.aa = 0;
    return undefined;
  }

  invert(): void {
    this.multiplyAll(-1);
    this.addEach(1, 1, 1);
  }

  lightness(value: number): void {
    if (value < 0.5) {
      this.multiplyAll(value * 2);
      this.addEach(0, 0, 0);
    } else {
      this.multiplyAll(2 - value * 2);
      const added = value * 2 - 1;
      this.addEach(added, added, added);
    }
  }

  /** 只改三个颜色的乘，不动加。 */
  brightness(value: number): void {
    this.multiplyAll(value);
  }

  /** color 是 0xRRGGBB。 */
  tint(color: number, strength: number): void;
  tint(r: number, g: number, b: number, strength: number): void;
  tint(...args: [number, number] | [number, number, number, number]): void {
    if (args.length === 2) {
      const [color, strength] = args;
      this.tint(
        ((color >> 16) & 0xff) / 255,
        ((color >> 8) & 0xff) / 255,
        (color & 0xff) / 255,
        strength,
      );
      return;
    }
    const [r, g, b, strength] = args;
    this.multiplyAll(1 - strength);
    this.addEach(r * strength, g * strength, b * strength);
  }

  /** color 是 0xRRGGBB。 */
  color(color: number): void;
  color(r: number, g: number, b: number): void;
  color(...args: [number] | [number, number, number]): void {
    if (args.length === 1) {
      const [color] = args;
      this.color(((color >> 16) & 0xff) / 255, ((color >> 8) & 0xff) / 255, (color & 0xff) / 255);
      return;
    }
    this.multiplyAll(0);
    this.addEach(...args);
  }

  /** color 是 0xRRGGBB。 */
  hardlight(color: number): void;
  hardlight(r: number, g: number, b: number): void;
  hardlight(...args: [number] | [number, number, number]): void {
    if (args.length === 1) {
      const [color] = args;
      // 和原版一样，红色没有去掉高 8 位，和 color、tint 不同。
      this.hardlight((color >> 16) / 255, ((color >> 8) & 0xff) / 255, (color & 0xff) / 255);
      return;
    }
    this.addEach(0, 0, 0);
    [this.rm, this.gm, this.bm] = args;
  }

  /** 八个数全部还原，透明度也还原。 */
  resetColor(): void {
    this.multiplyAll(1);
    this.am = 1;
    this.addEach(0, 0, 0);
    this.aa = 0;
  }

  overlapsPoint(x: number, y: number): boolean {
    return (
      x >= this.x &&
      x < this.x + this.width * this.scale.x &&
      y >= this.y &&
      y < this.y + this.height * this.scale.y
    );
  }

  /** x、y 是画布坐标，要是整数，由调用方先截断，收到小数就抛错。 */
  overlapsScreenPoint(x: number, y: number): boolean {
    const c = this.getCamera();
    if (c === null) {
      return false;
    }
    const p = c.screenToCamera(x, y);
    return this.overlapsPoint(p.x, p.y);
  }

  /** 外框和镜头的范围有没有相交。和原版一样，不看 visible 字段，也不看父节点；没有镜头时抛错。 */
  override isVisible(): boolean {
    const c = this.getCamera();
    if (c === null) {
      throw new Error('Visual.isVisible：没有镜头。');
    }
    const cx = c.scroll.x;
    const cy = c.scroll.y;
    return (
      this.x + this.scaledWidth() >= cx &&
      this.y + this.scaledHeight() >= cy &&
      this.x < cx + c.width &&
      this.y < cy + c.height
    );
  }

  private multiplyAll(value: number): void {
    this.rm = value;
    this.gm = value;
    this.bm = value;
  }

  private addEach(r: number, g: number, b: number): void {
    this.ra = r;
    this.ga = g;
    this.ba = b;
  }
}
