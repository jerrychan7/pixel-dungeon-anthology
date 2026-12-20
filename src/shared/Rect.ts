// 对应 [Rect.java](/pd.ignore/original/PD-classes/com/watabou/utils/Rect.java#Rect,left,top,right,bottom,width,height,square,set,isEmpty,setEmpty,intersect,union,inside,shrink)。

import { Point } from './Point';

export class Rect {
  public left: number;
  public top: number;
  public right: number;
  public bottom: number;

  constructor();
  constructor(rect: Rect);
  constructor(left: number, top: number, right: number, bottom: number);
  constructor(left: number | Rect = 0, top = 0, right = 0, bottom = 0) {
    if (left instanceof Rect) {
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

  square(): number {
    return (this.right - this.left) * (this.bottom - this.top);
  }

  set(left: number, top: number, right: number, bottom: number): this;
  set(rect: Rect): this;
  set(left: number | Rect, top = 0, right = 0, bottom = 0): this {
    if (left instanceof Rect) {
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
    return this;
  }

  isEmpty(): boolean {
    return this.right <= this.left || this.bottom <= this.top;
  }

  setEmpty(): this {
    this.left = 0;
    this.right = 0;
    this.top = 0;
    this.bottom = 0;
    return this;
  }

  intersect(other: Rect): Rect {
    return new Rect(
      Math.max(this.left, other.left),
      Math.max(this.top, other.top),
      Math.min(this.right, other.right),
      Math.min(this.bottom, other.bottom),
    );
  }

  union(x: number, y: number): this;
  union(point: Point): this;
  union(x: number | Point, y = 0): this {
    if (typeof x === 'number') {
      if (this.isEmpty()) {
        return this.set(x, y, x + 1, y + 1);
      }
      if (x < this.left) {
        this.left = x;
      } else if (x >= this.right) {
        this.right = x + 1;
      }
      if (y < this.top) {
        this.top = y;
      } else if (y >= this.bottom) {
        this.bottom = y + 1;
      }
      return this;
    }
    return this.union(x.x, x.y);
  }

  inside(point: Point): boolean {
    return (
      point.x >= this.left && point.x < this.right && point.y >= this.top && point.y < this.bottom
    );
  }

  shrink(d: number): Rect;
  shrink(): Rect;
  shrink(d = 1): Rect {
    return new Rect(this.left + d, this.top + d, this.right - d, this.bottom - d);
  }
}
