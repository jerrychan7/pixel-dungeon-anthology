// 覆盖：[ColorBlock.java](/pd.ignore/original/PD-classes/com/watabou/noosa/ColorBlock.java#ColorBlock,size,width,height)。

import { PointF } from '@shared/PointF';
import { expect, test } from 'vitest';
import { ColorBlock } from './ColorBlock';

test('贴图是 1×1 的指定颜色，宽高放在缩放里', () => {
  const block = new ColorBlock(20, 30, 0xff4a4d44);
  expect(block.texture.source).toEqual({ kind: 'solid', color: 0xff4a4d44 });
  expect([block.width, block.height]).toEqual([1, 1]);
  expect(block.scale).toEqual(new PointF(20, 30));
  expect(block.origin).toEqual(new PointF(0, 0));
  expect([block.rm, block.ra]).toEqual([1, 0]);
});

test('size 改缩放', () => {
  const block = new ColorBlock(20, 30, 0xff000000);
  block.size(5, 6);
  expect(block.scale).toEqual(new PointF(5, 6));
  expect([block.width, block.height]).toEqual([1, 1]);
});

test('scaledWidth、scaledHeight 就是缩放，不看 width、height 字段', () => {
  const block = new ColorBlock(20, 30, 0xff000000);
  block.width = 2;
  block.height = 2;
  expect([block.scaledWidth(), block.scaledHeight()]).toEqual([20, 30]);
});
