// 对应 [PointF.java](/pd.ignore/original/PD-classes/com/watabou/utils/PointF.java#PointF,PI,PI2,G2R,x,y,clone,scale,invScale,set,polar,offset,negate,normalize,floor,length,sum,diff,inter,distance,angle,toString)。

import { Point } from './Point';

export class PointF {
  public static readonly PI = 3.1415926;
  public static readonly PI2 = PointF.PI * 2;
  public static readonly G2R = PointF.PI / 180;

  public x: number;
  public y: number;

  constructor();
  constructor(x: number, y: number);
  constructor(p: PointF);
  constructor(p: Point);
  constructor(x: number | PointF | Point = 0, y = 0) {
    if (typeof x === 'number') {
      this.x = x;
      this.y = y;
    } else {
      this.x = x.x;
      this.y = x.y;
    }
  }

  clone(): PointF {
    return new PointF(this);
  }

  scale(f: number): this {
    this.x *= f;
    this.y *= f;
    return this;
  }

  invScale(f: number): this {
    this.x /= f;
    this.y /= f;
    return this;
  }

  set(x: number, y: number): this;
  set(p: PointF): this;
  set(v: number): this;
  set(x: number | PointF, y?: number): this {
    if (typeof x === 'number') {
      this.x = x;
      this.y = y ?? x;
    } else {
      this.x = x.x;
      this.y = x.y;
    }
    return this;
  }

  polar(a: number, l: number): this {
    this.x = l * Math.cos(a);
    this.y = l * Math.sin(a);
    return this;
  }

  offset(dx: number, dy: number): this;
  offset(p: PointF): this;
  offset(dx: number | PointF, dy = 0): this {
    if (typeof dx === 'number') {
      this.x += dx;
      this.y += dy;
    } else {
      this.x += dx.x;
      this.y += dx.y;
    }
    return this;
  }

  negate(): this {
    this.x = -this.x;
    this.y = -this.y;
    return this;
  }

  normalize(): this {
    const l = this.length();
    this.x /= l;
    this.y /= l;
    return this;
  }

  floor(): Point {
    return new Point(Math.trunc(this.x), Math.trunc(this.y));
  }

  length(): number {
    return Math.sqrt(this.x * this.x + this.y * this.y);
  }

  static sum(a: PointF, b: PointF): PointF {
    return new PointF(a.x + b.x, a.y + b.y);
  }

  static diff(a: PointF, b: PointF): PointF {
    return new PointF(a.x - b.x, a.y - b.y);
  }

  static inter(a: PointF, b: PointF, d: number): PointF {
    return new PointF(a.x + (b.x - a.x) * d, a.y + (b.y - a.y) * d);
  }

  static distance(a: PointF, b: PointF): number {
    const dx = a.x - b.x;
    const dy = a.y - b.y;
    return Math.sqrt(dx * dx + dy * dy);
  }

  static angle(start: PointF, end: PointF): number {
    return Math.atan2(end.y - start.y, end.x - start.x);
  }

  toString(): string {
    return `${this.x}, ${this.y}`;
  }
}
