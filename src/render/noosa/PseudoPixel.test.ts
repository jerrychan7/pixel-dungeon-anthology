// 覆盖：[PseudoPixel.java](/pd.ignore/original/PD-classes/com/watabou/noosa/PseudoPixel.java#PseudoPixel,size)。

import { PointF } from '@shared/PointF';
import { expect, test } from 'vitest';
import { PseudoPixel } from './PseudoPixel';

test('1×1 的不透明白点，不给参数时在原点，颜色原样', () => {
  const pixel = new PseudoPixel();
  expect(pixel.texture.source).toEqual({ kind: 'solid', color: 0xffffffff });
  expect([pixel.x, pixel.y, pixel.width, pixel.height]).toEqual([0, 0, 1, 1]);
  expect([pixel.rm, pixel.ra]).toEqual([1, 0]);
});

test('给了位置和颜色：颜色用 color 设，不换贴图', () => {
  const pixel = new PseudoPixel(0, 3, 0x336699);
  expect(pixel.texture).toBe(new PseudoPixel().texture);
  expect([pixel.x, pixel.y]).toEqual([0, 3]);
  expect([pixel.rm, pixel.gm, pixel.bm]).toEqual([0, 0, 0]);
  expect([pixel.ra, pixel.ga, pixel.ba]).toEqual([0.2, 0.4, 0.6]);
  expect(new PseudoPixel(2, 3, 0).x).toBe(2);
});

test('size 改缩放：一个数时两个方向一样', () => {
  const pixel = new PseudoPixel();
  pixel.size(2, 3);
  expect(pixel.scale).toEqual(new PointF(2, 3));
  expect(pixel.width).toBe(1);
  pixel.size(4);
  expect(pixel.scale).toEqual(new PointF(4, 4));
  pixel.size(5, 0);
  expect(pixel.scale).toEqual(new PointF(5, 0));
});
