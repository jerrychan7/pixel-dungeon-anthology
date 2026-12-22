// 对应 [Matrix.java](/pd.ignore/original/PD-classes/com/watabou/glwrap/Matrix.java#Matrix,G2RAD,setIdentity,rotate,scale,translate)。
// 原版用 16 个数的数组，实际只用到下标 0、1、4、5、12、13；这里只存这 6 个，按同样的先后排列，
// 也就是画图接口的 AffineMatrix：x' = a·x + c·y + e，y' = b·x + d·y + f。

/** 可以原地修改的 AffineMatrix。 */
export type MutableMatrix = [a: number, b: number, c: number, d: number, e: number, f: number];

export class Matrix {
  public static readonly G2RAD = 0.017453292519943295;

  static setIdentity(m: MutableMatrix): void {
    m[0] = 1;
    m[1] = 0;
    m[2] = 0;
    m[3] = 1;
    m[4] = 0;
    m[5] = 0;
  }

  /** a 的单位是度。 */
  static rotate(m: MutableMatrix, a: number): void {
    const sin = Math.sin(a * Matrix.G2RAD);
    const cos = Math.cos(a * Matrix.G2RAD);
    const [m0, m1, m2, m3] = m;
    m[0] = m0 * cos + m2 * sin;
    m[1] = m1 * cos + m3 * sin;
    m[2] = -m0 * sin + m2 * cos;
    m[3] = -m1 * sin + m3 * cos;
  }

  static scale(m: MutableMatrix, x: number, y: number): void {
    m[0] *= x;
    m[1] *= x;
    m[2] *= y;
    m[3] *= y;
  }

  static translate(m: MutableMatrix, x: number, y: number): void {
    m[4] += m[0] * x + m[2] * y;
    m[5] += m[1] * x + m[3] * y;
  }
}
