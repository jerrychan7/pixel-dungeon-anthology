// 画图时不碰 WebGL 的计算：颜色、矩阵、贴图坐标、顶点数据。这里的函数都能在 Node 里测。

import type { AffineMatrix, ColorTransform, Edges, QuadDraw } from '../Renderer';

/** 一个四边形占几个浮点数：矩阵 6、贴图坐标 4、颜色的乘 4、颜色的加 4、是否加法混合 1。 */
export const QUAD_FLOATS = 19;

export interface MutableColor {
  rm: number;
  gm: number;
  bm: number;
  am: number;
  ra: number;
  ga: number;
  ba: number;
  aa: number;
}

/**
 * 纯色贴图不用上传：把它的颜色算进「加」里，「乘」全设成 0，取到什么像素都不影响结果。
 * 这样纯色四边形可以和前后任何贴图的四边形合成一批。solid 是 0xAARRGGBB。
 */
export function foldSolid(solid: number, color: ColorTransform, out: MutableColor): MutableColor {
  const a = (solid >>> 24) / 255;
  const r = ((solid >>> 16) & 0xff) / 255;
  const g = ((solid >>> 8) & 0xff) / 255;
  const b = (solid & 0xff) / 255;
  out.ra = r * color.rm + color.ra;
  out.ga = g * color.gm + color.ga;
  out.ba = b * color.bm + color.ba;
  out.aa = a * color.am + color.aa;
  out.rm = 0;
  out.gm = 0;
  out.bm = 0;
  out.am = 0;
  return out;
}

/** 先做 inner 再做 outer 的矩阵：inner 是物体到地牢，outer 是地牢到画布。 */
export function multiply(outer: AffineMatrix, inner: AffineMatrix): AffineMatrix {
  const [a, b, c, d, e, f] = outer;
  return [
    a * inner[0] + c * inner[1],
    b * inner[0] + d * inner[1],
    a * inner[2] + c * inner[3],
    b * inner[2] + d * inner[3],
    a * inner[4] + c * inner[5] + e,
    b * inner[4] + d * inner[5] + f,
  ];
}

/**
 * 重复平铺时把两个方向的贴图坐标整体减去整数，让较小的一边落在 0 到 1 之间。
 * 取到的颜色不变；水面的偏移一直累加，不减的话换成 32 位浮点数以后图案会抖。
 */
export function wrapUv(uv: Edges): Edges {
  const u = Math.floor(Math.min(uv.left, uv.right));
  const v = Math.floor(Math.min(uv.top, uv.bottom));
  return { left: uv.left - u, top: uv.top - v, right: uv.right - u, bottom: uv.bottom - v };
}

/**
 * 把一个四边形写进 out 的第 index 个位置。矩阵写的是把 (0,0) 到 (1,1) 的正方形直接换算到画布像素的矩阵。
 */
export function writeQuad(
  out: Float32Array,
  index: number,
  camera: AffineMatrix,
  quad: Pick<QuadDraw, 'x' | 'y' | 'width' | 'height' | 'matrix'>,
  look: { readonly uv: Edges; readonly color: ColorTransform; readonly add: boolean },
): void {
  const [a, b, c, d, e, f] = multiply(camera, quad.matrix);
  const { x, y, width, height } = quad;
  const { uv, color, add } = look;
  const at = index * QUAD_FLOATS;
  out[at] = a * width;
  out[at + 1] = b * width;
  out[at + 2] = c * height;
  out[at + 3] = d * height;
  out[at + 4] = a * x + c * y + e;
  out[at + 5] = b * x + d * y + f;
  out[at + 6] = uv.left;
  out[at + 7] = uv.top;
  out[at + 8] = uv.right;
  out[at + 9] = uv.bottom;
  out[at + 10] = color.rm;
  out[at + 11] = color.gm;
  out[at + 12] = color.bm;
  out[at + 13] = color.am;
  out[at + 14] = color.ra;
  out[at + 15] = color.ga;
  out[at + 16] = color.ba;
  out[at + 17] = color.aa;
  out[at + 18] = add ? 1 : 0;
}

/** 光芒的顶点，每个是 x、y、t。t 在原点是 1，在外侧是 0。形状见 RaysDraw。 */
export function rayVertices(count: number, radius: number): Float32Array {
  const rays = Math.max(0, Math.trunc(count));
  const out = new Float32Array(rays * 9);
  for (let i = 0; i < rays; i += 1) {
    const start = (Math.PI * 2 * i) / rays;
    const end = start + Math.PI / rays;
    out.set(
      [
        0,
        0,
        1,
        Math.cos(start) * radius,
        Math.sin(start) * radius,
        0,
        Math.cos(end) * radius,
        Math.sin(end) * radius,
        0,
      ],
      i * 9,
    );
  }
  return out;
}
