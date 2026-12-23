import { expect, test } from 'vitest';
import { overhang, snapOffset } from './snap-text';

test('挪到最近的整数个屏幕像素', () => {
  expect(snapOffset(10, 1)).toBe(0);
  expect(snapOffset(10.5, 1)).toBe(0.5);
  expect(snapOffset(10.5, 2)).toBe(0);
  expect(snapOffset(10.25, 2)).toBe(0.25);
  expect(snapOffset(10.2, 1)).toBeCloseTo(-0.2);
});

test('伸出去的一截是字距乘放大倍数', () => {
  // font1x 放大 2 倍：字号 14，字距 1 个图上像素。
  expect(overhang('pd-font1x, system-ui, sans-serif', 14)).toBe(2);
  // font15x 不能被认成 font1x。
  expect(overhang('"pd-font15x", system-ui', 10)).toBe(1);
  // font3x 的字距是 2。
  expect(overhang('pd-font3x, system-ui', 38)).toBe(4);
  expect(overhang('system-ui, sans-serif', 16)).toBe(0);
});
