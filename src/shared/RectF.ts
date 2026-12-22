// 代替安卓自带的 RectF：四条边可以是小数的矩形。只有移植后的代码用到的几个方法。
// 四条边不检查大小：left 大于 right 表示左右翻转，这时 width() 是负数。

export class RectF {
  public left: number;
  public top: number;
  public right: number;
  public bottom: number;

  constructor(rect: RectF);
  constructor(left: number, top: number, right: number, bottom: number);
  constructor(left: number | RectF, top = 0, right = 0, bottom = 0) {
    if (left instanceof RectF) {
      this.left = left.left;
      this.top = left.top;
      this.right = left.right;
      this.bottom = left.bottom;
    } else {
      this.left = left;
      this.top = top;
      this.right = right;
      this.bottom = bottom;
    }
  }

  width(): number {
    return this.right - this.left;
  }

  height(): number {
    return this.bottom - this.top;
  }

  /** 原地平移，大小不变。 */
  offset(dx: number, dy: number): void {
    this.left += dx;
    this.top += dy;
    this.right += dx;
    this.bottom += dy;
  }
}
