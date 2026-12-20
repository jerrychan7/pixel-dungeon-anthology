// 对应 [Point.java](/pd.ignore/original/PD-classes/com/watabou/utils/Point.java#Point,x,y,set,clone,scale,offset,equals)。

export class Point {
  public x: number;
  public y: number;

  constructor();
  constructor(x: number, y: number);
  constructor(p: Point);
  constructor(x: number | Point = 0, y = 0) {
    if (x instanceof Point) {
      this.x = x.x;
      this.y = x.y;
    } else {
      this.x = x;
      this.y = y;
    }
  }

  set(x: number, y: number): this;
  set(p: Point): this;
  set(x: number | Point, y = 0): this {
    if (typeof x === 'number') {
      this.x = x;
      this.y = y;
    } else {
      this.x = x.x;
      this.y = x.y;
    }
    return this;
  }

  clone(): Point {
    return new Point(this);
  }

  scale(f: number): this {
    this.x = Math.trunc(this.x * f);
    this.y = Math.trunc(this.y * f);
    return this;
  }

  offset(dx: number, dy: number): this;
  offset(d: Point): this;
  offset(dx: number | Point, dy = 0): this {
    if (typeof dx === 'number') {
      this.x += dx;
      this.y += dy;
    } else {
      this.x += dx.x;
      this.y += dx.y;
    }
    return this;
  }

  equals(other: unknown): boolean {
    if (other instanceof Point) {
      return other.x === this.x && other.y === this.y;
    }
    return false;
  }
}
