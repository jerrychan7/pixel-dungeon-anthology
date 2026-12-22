// 覆盖：[ColorMath.java](/pd.ignore/original/PD-classes/com/watabou/utils/ColorMath.java#ColorMath,interpolate,random)。

import { expect, test } from 'vitest';
import { ColorMath } from './ColorMath';

test('interpolate 在两端原样返回两个颜色', () => {
  expect(ColorMath.interpolate(0x112233, 0x445566, 0)).toBe(0x112233);
  expect(ColorMath.interpolate(0x112233, 0x445566, -1)).toBe(0x112233);
  expect(ColorMath.interpolate(0, 0xff112233, 1)).toBe(0xff112233);
  // 带透明度时能看出是原样返回：重新拼出来的会是负数
  expect(ColorMath.interpolate(0xff112233, 0, 0)).toBe(0xff112233);
  expect(ColorMath.interpolate(0x112233, 0x445566, 1)).toBe(0x445566);
  expect(ColorMath.interpolate(0x112233, 0x445566, 2)).toBe(0x445566);
});

test('interpolate 三个分量各自插值后截断', () => {
  // 红 0.75*0x10+0.25*0x23=20.75，绿 0.75*0x20+0.25*0x43=40.75，蓝 0.75*0xfd+0.25*0=189.75
  expect(ColorMath.interpolate(0x1020fd, 0x234300, 0.25)).toBe((20 << 16) + (40 << 8) + 189);
});

test('interpolate 的红色分量带着透明度一起算，截断向零', () => {
  // 0xFF000000 右移 16 位是 -256，-256 * 0.5 = -128；拼回去是 0xFF800000 对应的负整数
  expect(ColorMath.interpolate(0xff000000, 0, 0.5)).toBe(-128 * 65536);
  expect(ColorMath.interpolate(0, 0xff000000, 0.5)).toBe(-128 * 65536);
  // -1 * 0.5 = -0.5，向零截断是 0
  expect(ColorMath.interpolate(0xffff0000, 0, 0.5)).toBe(0);
});

test('interpolateColors 在两端返回第一个和最后一个颜色', () => {
  expect(ColorMath.interpolateColors(0, 1, 2, 3)).toBe(1);
  expect(ColorMath.interpolateColors(1, 1, 2, 3)).toBe(3);
  expect(ColorMath.interpolateColors(-1, 1, 2, 3)).toBe(1);
  expect(ColorMath.interpolateColors(2, 1, 2, 3)).toBe(3);
  expect(() => ColorMath.interpolateColors(0)).toThrow(RangeError);
  expect(() => ColorMath.interpolateColors(1)).toThrow(RangeError);
});

test('interpolateColors 用颜色个数算哪一段，用颜色个数减一算段内比例', () => {
  // 第 (int)(3 * 0.25) = 0 段，段内比例 (0.25 * 2) % 1 = 0.5
  expect(ColorMath.interpolateColors(0.25, 200, 0, 100)).toBe(100);
  // 第 (int)(3 * 0.375) = 1 段，段内比例 (0.375 * 2) % 1 = 0.75
  expect(ColorMath.interpolateColors(0.375, 200, 0, 100)).toBe(75);
});

test('interpolateColors 的 p 落在最后一份里时越界抛错', () => {
  expect(() => ColorMath.interpolateColors(0.5, 0, 100)).toThrow(RangeError);
  expect(() => ColorMath.interpolateColors(0.75, 0, 50, 100)).toThrow(RangeError);
});

test('random 用取到的一个随机数当比例', () => {
  let calls = 0;
  const color = ColorMath.random(0, 100, () => {
    calls += 1;
    return 0.25;
  });
  expect(color).toBe(25);
  expect(calls).toBe(1);
});
