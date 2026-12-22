// 覆盖：[SkinnedBlock.java](/pd.ignore/original/PD-classes/com/watabou/noosa/SkinnedBlock.java#SkinnedBlock,scaleX,scaleY,offsetX,offsetY,autoAdjust,frame,updateFrame,offsetTo,offset,scale,size)。

import { RectF } from '@shared/RectF';
import { expect, test } from 'vitest';
import { RecordingRenderer } from '../recording-renderer';
import type { Edges } from '../Renderer';
import { SmartTexture } from '../textures/SmartTexture';
import { Camera } from './Camera';
import { Image } from './Image';
import { SkinnedBlock } from './SkinnedBlock';

// 两个方向的尺寸不同，好发现写混的。
function texture(): SmartTexture {
  return new SmartTexture(32, 16, { kind: 'image', name: 'water.png' });
}

function drawn(block: SkinnedBlock): { uv: Edges; size: [number, number]; wrap: string } {
  block.camera = new Camera(0, 0, 100, 100, 1);
  const renderer = new RecordingRenderer();
  renderer.beginFrame(100, 100);
  block.draw(renderer);
  const [draw] = renderer.draws;
  if (draw?.kind !== 'quad') {
    throw new Error('应该画一个四边形');
  }
  return { uv: draw.uv, size: [draw.width, draw.height], wrap: draw.textureState.wrap };
}

test('新建：贴图改成重复平铺，用给的大小，从图案的左上角铺起', () => {
  const tx = texture();
  const block = new SkinnedBlock(64, 40, tx);
  expect(tx.wrap).toBe('repeat');
  expect([block.width, block.height]).toEqual([64, 40]);
  expect([block.offsetX, block.offsetY, block.autoAdjust]).toEqual([0, 0, false]);
  expect(drawn(block)).toEqual({
    uv: { left: 0, top: 0, right: 2, bottom: 2.5 },
    size: [64, 40],
    wrap: 'repeat',
  });
});

test('offsetTo 设偏移，offset 在现在的上面加，都立刻重算', () => {
  const block = new SkinnedBlock(64, 40, texture());
  block.offsetTo(8, 4);
  expect(drawn(block).uv).toEqual({ left: 0.25, top: 0.25, right: 2.25, bottom: 2.75 });
  block.offset(8, 8);
  expect([block.offsetX, block.offsetY]).toEqual([16, 12]);
  expect(drawn(block).uv).toEqual({ left: 0.5, top: 0.75, right: 2.5, bottom: 3.25 });
  block.offsetTo(0, 0);
  expect(drawn(block).uv).toEqual({ left: 0, top: 0, right: 2, bottom: 2.5 });
});

test('setTextureScale 放大图案，偏移和画出来的大小不变', () => {
  const block = new SkinnedBlock(64, 40, texture());
  block.offsetTo(8, 4);
  block.setTextureScale(2, 4);
  expect(drawn(block)).toMatchObject({
    uv: { left: 0.25, top: 0.25, right: 1.25, bottom: 0.875 },
    size: [64, 40],
  });
  expect([block.scale.x, block.scale.y]).toEqual([1, 1]);
});

test('size 改大小，图案不拉伸，偏移不变', () => {
  const block = new SkinnedBlock(64, 40, texture());
  block.offsetTo(8, 4);
  block.size(32, 16);
  expect([block.width, block.height]).toEqual([32, 16]);
  expect(drawn(block)).toMatchObject({
    uv: { left: 0.25, top: 0.25, right: 1.25, bottom: 1.25 },
    size: [32, 16],
  });
});

test('没有打开 autoAdjust 时，偏移可以一直累加到负数', () => {
  const block = new SkinnedBlock(32, 16, texture());
  block.offset(0, -160);
  expect(block.offsetY).toBe(-160);
  expect(drawn(block).uv).toEqual({ left: 0, top: -10, right: 1, bottom: -9 });
});

test('打开 autoAdjust 时把偏移收回到一张贴图以内，正好一张不动', () => {
  const block = new SkinnedBlock(32, 16, texture());
  block.autoAdjust = true;
  block.offsetTo(32 * 3 + 5, 16 * 3 + 6);
  expect([block.offsetX, block.offsetY]).toEqual([5, 6]);
  block.offsetTo(-32 * 3 - 5, -16 * 3 - 6);
  expect([block.offsetX, block.offsetY]).toEqual([-5, -6]);
  expect(drawn(block).uv).toEqual({
    left: -5 / 32,
    top: -6 / 16,
    right: 1 - 5 / 32,
    bottom: 1 - 6 / 16,
  });
  block.offsetTo(32, 16);
  expect([block.offsetX, block.offsetY]).toEqual([32, 16]);
  block.offsetTo(-32, -16);
  expect([block.offsetX, block.offsetY]).toEqual([-32, -16]);
});

test('frame 忽略参数：取图范围是整张，偏移和倍数还原，大小变成贴图的大小', () => {
  const block = new SkinnedBlock(64, 40, texture());
  block.offsetTo(8, 4);
  block.setTextureScale(2, 4);
  block.frame(new RectF(0.5, 0.5, 0.75, 0.75));
  expect(block.getFrame()).toEqual(new RectF(0, 0, 1, 1));
  expect([block.offsetX, block.offsetY]).toEqual([0, 0]);
  expect(drawn(block)).toMatchObject({
    uv: { left: 0, top: 0, right: 1, bottom: 1 },
    size: [32, 16],
  });
});

test('getFrame 不会还原偏移', () => {
  const block = new SkinnedBlock(64, 40, texture());
  block.offsetTo(8, 4);
  block.getFrame();
  expect([block.offsetX, block.offsetY]).toEqual([8, 4]);
});

test('copy 只抄贴图和大小，取图仍按自己的偏移算', () => {
  const tx = new SmartTexture(64, 32, { kind: 'image', name: 'big.png' });
  const block = new SkinnedBlock(64, 32, tx);
  block.offsetTo(8, 4);
  block.copy(new Image(tx, 8, 8, 16, 8));
  expect(drawn(block)).toMatchObject({
    uv: { left: 0.125, top: 0.125, right: 0.375, bottom: 0.375 },
    size: [16, 8],
  });
});
