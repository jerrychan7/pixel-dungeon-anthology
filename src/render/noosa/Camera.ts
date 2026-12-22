// 对应 [Camera.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Camera.java#Camera,all,main,zoom,x,y,width,height,screenWidth,screenHeight,matrix,scroll,target,shakeMagX,shakeMagY,shakeTime,shakeDuration,shakeX,shakeY,reset,add,remove,updateAll,createFullscreen,destroy,resize,update,center,hitTest,focusOn,screenToCamera,cameraToScreen,updateMatrix,shake)。
// 另外包含 [NoosaScript.java](/pd.ignore/original/PD-classes/com/watabou/noosa/NoosaScript.java#camera:121-123) 里「镜头是空就用主镜头」的几行，见 orMain。
// 原版的方法 zoom(…) 在这里叫 setZoom(…)，screenWidth()、screenHeight() 叫 scaledWidth()、scaledHeight()：
// TypeScript 里字段和方法不能同名。
// 原版的 updateMatrix 算的是显卡坐标，这里算的是画布像素，所以没有 invW2 和 invH2。

import { Game } from '@platform/Game';
import { Point } from '@shared/Point';
import { PointF } from '@shared/PointF';
import type { CameraView } from '../Renderer';
import { renderRandom } from '../render-random';
import { Gizmo } from './Gizmo';
import type { MutableMatrix } from './Matrix';
import type { Visual } from './Visual';

// 对应 Java 的 (int)。加 0 把 −0 变成 0：Java 的 int 没有 −0。
function toInt(value: number): number {
  return Math.trunc(value) + 0;
}

// 原版这些参数是 int，(int) 漏写时编译不过；这里收到小数就抛错。
function checkIntegers(method: string, ...values: number[]): void {
  for (const value of values) {
    if (!Number.isInteger(value)) {
      throw new TypeError(`Camera：${method} 的参数要是整数，收到的是 ${value}。`);
    }
  }
}

export class Camera extends Gizmo implements CameraView {
  private static readonly all: Camera[] = [];

  /** 主镜头。换场景时由 reset 设置，在那以前是 null。 */
  public static main: Camera | null = null;

  public zoom: number;

  /** 在画布上的左上角，单位是画布像素。 */
  public x: number;
  public y: number;
  /** 能看到多少地牢像素。 */
  public width: number;
  public height: number;

  /** 在画布上占多大，裁剪用它。和 scaledWidth、scaledHeight 可以不相等。 */
  public screenWidth: number;
  public screenHeight: number;

  /** 左上角对着的地牢坐标。 */
  public scroll = new PointF();
  /** 不是 null 时，每次更新都对准它的中心。 */
  public target: Visual | null = null;

  /** 把地牢坐标换算成画布像素。更新时才重算。 */
  public readonly matrix: MutableMatrix = [1, 0, 0, 1, 0, 0];

  private shakeMagX = 10;
  private shakeMagY = 10;
  private shakeTime = 0;
  private shakeDuration = 1;

  protected shakeX = 0;
  protected shakeY = 0;

  constructor(x: number, y: number, width: number, height: number, zoom: number) {
    super();
    checkIntegers('构造函数', x, y, width, height);
    this.x = x;
    this.y = y;
    this.width = width;
    this.height = height;
    this.zoom = zoom;
    this.screenWidth = toInt(width * zoom);
    this.screenHeight = toInt(height * zoom);
  }

  /** 销毁并清空全部镜头，再把 newCamera 设成主镜头。 */
  static reset(newCamera: Camera = Camera.createFullscreen(1)): Camera {
    for (const camera of Camera.all) {
      camera.destroy();
    }
    Camera.all.length = 0;

    Camera.main = Camera.add(newCamera);
    return Camera.main;
  }

  /** 加进更新的列表。不在列表里的镜头不会更新，矩阵一直是单位矩阵。 */
  static add<T extends Camera>(camera: T): T {
    Camera.all.push(camera);
    return camera;
  }

  static remove<T extends Camera>(camera: T): T {
    const index = Camera.all.indexOf(camera);
    if (index !== -1) {
      Camera.all.splice(index, 1);
    }
    return camera;
  }

  // 长度只在开头读一次，和 Group.update 不同：更新途中加进来的镜头，下一帧才更新；途中移走镜头，原版会越界抛错。
  static updateAll(): void {
    const length = Camera.all.length;
    for (let i = 0; i < length; i += 1) {
      const camera = Camera.all[i];
      if (camera === undefined) {
        throw new RangeError('Camera.updateAll：更新途中有镜头被移走。');
      }
      if (camera.exists && camera.active) {
        camera.update();
      }
    }
  }

  /** 盖满画布的镜头。宽高向上取整，所以可能比画布大，x、y 可能是负数。 */
  static createFullscreen(zoom: number): Camera {
    const w = Math.ceil(Game.width / zoom);
    const h = Math.ceil(Game.height / zoom);
    return new Camera(
      toInt(toInt(Game.width - w * zoom) / 2),
      toInt(toInt(Game.height - h * zoom) / 2),
      w,
      h,
      zoom,
    );
  }

  /** 物体画的时候用哪个镜头：给的是 null 时用主镜头，主镜头也没有时抛错。 */
  static orMain(camera: Camera | null): Camera {
    const result = camera ?? Camera.main;
    if (result === null) {
      throw new Error('Camera：还没有主镜头。');
    }
    return result;
  }

  // 原版还把 matrix 设成空，这里不清：清空只会让每个读它的地方都要判断是不是空。
  override destroy(): void {
    this.target = null;
  }

  /** 改倍数。不给 fx、fy 时保持画面中心，给了就对准它。screenWidth 和 screenHeight 不变。 */
  setZoom(value: number): void;
  setZoom(value: number, fx: number, fy: number): void;
  setZoom(
    value: number,
    fx = this.scroll.x + toInt(this.width / 2),
    fy = this.scroll.y + toInt(this.height / 2),
  ): void {
    this.zoom = value;
    this.width = toInt(this.screenWidth / this.zoom);
    this.height = toInt(this.screenHeight / this.zoom);

    this.focusOn(fx, fy);
  }

  /** 改能看到的范围，在画布上占的大小跟着变。 */
  resize(width: number, height: number): void {
    checkIntegers('resize', width, height);
    this.width = width;
    this.height = height;
    this.screenWidth = toInt(width * this.zoom);
    this.screenHeight = toInt(height * this.zoom);
  }

  override update(): void {
    if (this.target !== null) {
      this.focusOn(this.target);
    }

    this.shakeTime -= Game.elapsed;
    if (this.shakeTime > 0) {
      const damping = this.shakeTime / this.shakeDuration;
      this.shakeX = renderRandom.Float(-this.shakeMagX, this.shakeMagX) * damping;
      this.shakeY = renderRandom.Float(-this.shakeMagY, this.shakeMagY) * damping;
    } else {
      this.shakeX = 0;
      this.shakeY = 0;
    }

    this.updateMatrix();
  }

  /** 宽高的一半，不含 scroll。 */
  center(): PointF {
    return new PointF(toInt(this.width / 2), toInt(this.height / 2));
  }

  hitTest(x: number, y: number): boolean {
    return (
      x >= this.x && y >= this.y && x < this.x + this.screenWidth && y < this.y + this.screenHeight
    );
  }

  focusOn(x: number, y: number): void;
  focusOn(point: PointF): void;
  focusOn(visual: Visual): void;
  focusOn(x: number | PointF | Visual, y = 0): void {
    if (typeof x === 'number') {
      this.scroll.set(x - toInt(this.width / 2), y - toInt(this.height / 2));
      return;
    }
    const point = x instanceof PointF ? x : x.center();
    this.focusOn(point.x, point.y);
  }

  /** 画布坐标换成地牢坐标，不算震动。x、y 要是整数，由调用方先截断，收到小数就抛错。 */
  screenToCamera(x: number, y: number): PointF {
    checkIntegers('screenToCamera', x, y);
    return new PointF(
      (x - this.x) / this.zoom + this.scroll.x,
      (y - this.y) / this.zoom + this.scroll.y,
    );
  }

  /** 地牢坐标换成画布坐标，截断成整数，不算震动。 */
  cameraToScreen(x: number, y: number): Point {
    return new Point(
      toInt((x - this.scroll.x) * this.zoom + this.x),
      toInt((y - this.scroll.y) * this.zoom + this.y),
    );
  }

  scaledWidth(): number {
    return this.width * this.zoom;
  }

  scaledHeight(): number {
    return this.height * this.zoom;
  }

  protected updateMatrix(): void {
    const m = this.matrix;
    m[0] = this.zoom;
    m[3] = this.zoom;
    m[4] = this.x - (this.scroll.x + this.shakeX) * this.zoom;
    m[5] = this.y - (this.scroll.y + this.shakeY) * this.zoom;
  }

  /** magnitude 是最大的偏移，单位是地牢像素；duration 是秒数。 */
  shake(magnitude: number, duration: number): void {
    this.shakeMagX = magnitude;
    this.shakeMagY = magnitude;
    this.shakeTime = duration;
    this.shakeDuration = duration;
  }
}
