// 覆盖：[PixelParticle.java](/pd.ignore/original/PD-classes/com/watabou/noosa/particles/PixelParticle.java#PixelParticle,size,lifespan,left,reset,update:48-55,update:58-62)。

import { Game } from '@platform/Game';
import { PointF } from '@shared/PointF';
import { afterEach, expect, test } from 'vitest';
import { Group } from '../Group';
import { PixelParticle, ShrinkingParticle } from './PixelParticle';

afterEach(() => {
  Game.elapsed = 0;
});

function step(p: PixelParticle, elapsed: number): void {
  Game.elapsed = elapsed;
  p.update();
}

test('从中心缩放', () => {
  expect(new PixelParticle().origin).toEqual(new PointF(0.5, 0.5));
});

test('resetPixel 复活并重设位置、颜色、大小，不动速度和透明度', () => {
  const p = new PixelParticle();
  p.kill();
  p.speed.set(3, 4);
  p.acc.set(5, 6);
  p.angle = 7;
  p.am = 0.5;
  p.aa = 0.25;
  p.resetPixel(10, 20, 0xff3300, 2, 1);
  expect([p.alive, p.exists]).toEqual([true, true]);
  expect([p.x, p.y]).toEqual([10, 20]);
  expect([p.rm, p.gm, p.bm, p.ra, p.ga, p.ba]).toEqual([0, 0, 0, 1, 0.2, 0]);
  expect(p.scale).toEqual(new PointF(2, 2));
  expect([p.speed, p.acc, p.angle]).toEqual([new PointF(3, 4), new PointF(5, 6), 7]);
  expect([p.am, p.aa]).toEqual([0.5, 0.25]);
});

test('更新时按速度移动，大小不变，时间正好用完就 kill，仍然留在组里', () => {
  const group = new Group();
  const p = group.add(new PixelParticle());
  p.resetPixel(0, 0, 0, 2, 1);
  p.speed.set(8, 0);
  step(p, 0.75);
  expect([p.x, p.exists]).toEqual([6, true]);
  expect(p.scale).toEqual(new PointF(2, 2));
  step(p, 0.25);
  expect([p.x, p.alive, p.exists]).toEqual([8, false, false]);
  expect(group.indexOf(p)).toBe(0);
  // 再用时寿命从头算。
  p.resetPixel(0, 0, 0, 2, 1);
  step(p, 0.75);
  expect(p.exists).toBe(true);
});

test('ShrinkingParticle 按剩余时间占寿命的比例缩小，减过这一帧的时间以后才算', () => {
  const p = new ShrinkingParticle();
  p.resetPixel(0, 0, 0, 8, 4);
  step(p, 1);
  expect(p.scale).toEqual(new PointF(6, 6));
  step(p, 1);
  expect(p.scale).toEqual(new PointF(4, 4));
  expect(p.exists).toBe(true);
  // 死掉的那一帧也照算，得到负数。
  step(p, 3);
  expect(p.scale).toEqual(new PointF(-2, -2));
  expect(p.exists).toBe(false);
});
