import { expect, test } from 'vitest';
import type { AffineMatrix, ColorTransform } from '../Renderer';
import {
  QUAD_FLOATS,
  foldSolid,
  multiply,
  rayVertices,
  wrapUv,
  writeQuad,
  type MutableColor,
} from './quad-data';

const color: ColorTransform = { rm: 2, gm: 3, bm: 4, am: 5, ra: 6, ga: 7, ba: 8, aa: 9 };

function empty(): MutableColor {
  return { rm: 1, gm: 1, bm: 1, am: 1, ra: 1, ga: 1, ba: 1, aa: 1 };
}

test('纯色并进「加」里，「乘」清成 0', () => {
  const out = foldSolid(0x80ff8040, color, empty());
  expect(out).toMatchObject({ rm: 0, gm: 0, bm: 0, am: 0 });
  expect(out.ra).toBeCloseTo(1 * 2 + 6);
  expect(out.ga).toBeCloseTo((128 / 255) * 3 + 7);
  expect(out.ba).toBeCloseTo((64 / 255) * 4 + 8);
  expect(out.aa).toBeCloseTo((128 / 255) * 5 + 9);
});

test('矩阵相乘：先做里面的，再做外面的', () => {
  // 里面先平移 (1, 2)，外面放大 2 倍、3 倍再平移。
  expect(multiply([2, 0, 0, 3, 10, 20], [1, 0, 0, 1, 1, 2])).toEqual([2, 0, 0, 3, 12, 26]);
  // 外面转 90 度：里面的 x 方向变成 y 方向。
  expect(multiply([0, 1, -1, 0, 0, 0], [2, 0, 0, 1, 3, 0])).toEqual([0, 2, -1, 0, 0, 3]);
});

test('四边形的 19 个数', () => {
  const out = new Float32Array(QUAD_FLOATS * 2);
  const camera: AffineMatrix = [2, 0, 0, 2, 100, 200];
  const quad = { x: 1, y: 2, width: 3, height: 4, matrix: [1, 0, 0, 1, 10, 20] as const };
  const uv = { left: 0.25, top: 0.5, right: 0.75, bottom: 1 };
  writeQuad(out, 1, camera, quad, { uv, color, add: true });
  expect([...out.subarray(0, QUAD_FLOATS)]).toEqual(Array.from({ length: QUAD_FLOATS }, () => 0));
  expect([...out.subarray(QUAD_FLOATS)]).toEqual([
    6, 0, 0, 8, 122, 244, 0.25, 0.5, 0.75, 1, 2, 3, 4, 5, 6, 7, 8, 9, 1,
  ]);
});

test('重复平铺的贴图坐标整体减去整数', () => {
  expect(wrapUv({ left: -100000.25, top: 7.5, right: -99999.25, bottom: 9 })).toEqual({
    left: 0.75,
    top: 0.5,
    right: 1.75,
    bottom: 2,
  });
  // 翻转时按较小的一边算。
  expect(wrapUv({ left: 3, top: 0, right: 2.5, bottom: 1 })).toEqual({
    left: 1,
    top: 0,
    right: 0.5,
    bottom: 1,
  });
});

test('每条光芒三个顶点：原点 t 是 1，外侧两点 t 是 0', () => {
  const out = rayVertices(4, 10);
  expect(out.length).toBe(4 * 9);
  expect([...out.subarray(0, 3)]).toEqual([0, 0, 1]);
  // 第二条从 90 度到 135 度。
  const [x, y, t, x2, y2, t2] = out.subarray(12, 18);
  expect(x).toBeCloseTo(0);
  expect(y).toBeCloseTo(10);
  expect(x2).toBeCloseTo(-Math.SQRT1_2 * 10);
  expect(y2).toBeCloseTo(Math.SQRT1_2 * 10);
  expect([t, t2]).toEqual([0, 0]);
});

test('没有光芒时没有顶点', () => {
  expect(rayVertices(0, 10).length).toBe(0);
});
