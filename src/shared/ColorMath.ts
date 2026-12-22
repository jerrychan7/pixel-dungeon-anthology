// 对应 [ColorMath.java](/pd.ignore/original/PD-classes/com/watabou/utils/ColorMath.java#ColorMath,interpolate,random)。
// 原版的 interpolate(float, int...) 在这里叫 interpolateColors：Java 靠 float 和 int 区分两个重载，
// TypeScript 里都是 number，传三个数时分不出是哪一个。

function colorAt(colors: readonly number[], index: number): number {
  const color = colors[index];
  if (color === undefined) {
    throw new RangeError(`ColorMath：下标 ${index} 越界，颜色个数是 ${colors.length}。`);
  }
  return color;
}

export class ColorMath {
  static interpolate(A: number, B: number, p: number): number {
    if (p <= 0) {
      return A;
    }
    if (p >= 1) {
      return B;
    }

    const ra = A >> 16;
    const ga = (A >> 8) & 0xff;
    const ba = A & 0xff;

    const rb = B >> 16;
    const gb = (B >> 8) & 0xff;
    const bb = B & 0xff;

    const p1 = 1 - p;

    const r = Math.trunc(p1 * ra + p * rb);
    const g = Math.trunc(p1 * ga + p * gb);
    const b = Math.trunc(p1 * ba + p * bb);

    return (r << 16) + (g << 8) + b;
  }

  // 算哪一段用的是颜色个数，算段内比例用的是颜色个数减一，和原版一样；
  // p 小于 1、又大于等于（颜色个数 - 1）/ 颜色个数时会越界抛错，也和原版一样。
  static interpolateColors(p: number, ...colors: number[]): number {
    if (p <= 0) {
      return colorAt(colors, 0);
    }
    if (p >= 1) {
      return colorAt(colors, colors.length - 1);
    }
    const segment = Math.trunc(colors.length * p);
    return ColorMath.interpolate(
      colorAt(colors, segment),
      colorAt(colors, segment + 1),
      (p * (colors.length - 1)) % 1,
    );
  }

  // random 返回大于等于 0、小于 1 的随机数。原版直接调用 Random.Float()，公共小工具不能 import 平台服务，所以由调用方传入。
  static random(a: number, b: number, random: () => number): number {
    return ColorMath.interpolate(a, b, random());
  }
}
