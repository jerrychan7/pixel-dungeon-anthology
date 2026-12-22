import { expect, test } from 'vitest';
import { Bitmap } from './Bitmap';

// 两列两行，四个像素互不相同。
const bitmap = new Bitmap({
  width: 2,
  height: 2,
  data: [0x11, 0x22, 0x33, 0xff, 0x44, 0x55, 0x66, 0x80, 0x77, 0x88, 0x99, 0x00, 1, 2, 3, 1],
});

test('getPixel 返回无符号的 0xAARRGGBB', () => {
  expect(bitmap.getPixel(0, 0)).toBe(0xff112233);
  expect(bitmap.getPixel(1, 0)).toBe(0x80445566);
  expect(bitmap.getPixel(1, 1)).toBe(0x01010203);
});

test('透明像素里存着的颜色读成 0', () => {
  expect(bitmap.getPixel(0, 1)).toBe(0);
});

test.each([
  [-1, 0],
  [-1, 1],
  [2, 0],
  [0, -1],
  [0, 2],
  [0.5, 0],
  [0, 0.5],
])('读图片外面或者不是整数的坐标 (%d, %d) 抛错', (x, y) => {
  expect(() => bitmap.getPixel(x, y)).toThrow(`没有 (${x}, ${y}) 这个像素`);
});

test('字节数和宽高对不上时抛错', () => {
  expect(() => new Bitmap({ width: 2, height: 1, data: [0, 0, 0, 0] })).toThrow('收到 4 个字节');
});
