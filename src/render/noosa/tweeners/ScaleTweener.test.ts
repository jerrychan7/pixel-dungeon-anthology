// 覆盖：[ScaleTweener.java](/pd.ignore/original/PD-classes/com/watabou/noosa/tweeners/ScaleTweener.java#ScaleTweener,visual,start,end,updateValues)。

import { Game } from '@platform/Game';
import { PointF } from '@shared/PointF';
import { afterEach, expect, test } from 'vitest';
import { Visual } from '../Visual';
import { ScaleTweener } from './ScaleTweener';

afterEach(() => {
  Game.elapsed = 0;
});

test('每次换一个新的 scale 对象，起点不跟着变', () => {
  const v = new Visual(0, 0, 1, 1);
  const original = v.scale.set(2, 4);
  const end = new PointF(0, 0);
  const t = new ScaleTweener(v, end, 4);
  expect(t.target).toBe(v);
  expect(t.visual).toBe(v);
  expect(t.interval).toBe(4);
  expect(t.start).toBe(original);
  expect(t.end).toBe(end);

  Game.elapsed = 1;
  t.update();
  const first = v.scale;
  expect(first).toEqual(new PointF(1.5, 3));
  t.update();
  expect(v.scale).toEqual(new PointF(1, 2));
  expect(first).toEqual(new PointF(1.5, 3));
  expect(original).toEqual(new PointF(2, 4));
  Game.elapsed = 10;
  t.update();
  expect(v.scale).toEqual(new PointF(0, 0));
  expect(v.scale).not.toBe(end);
});

test('起点就是物体原来的 scale 对象，有人原地改它，起点跟着变', () => {
  const v = new Visual(0, 0, 1, 1);
  const t = new ScaleTweener(v, new PointF(0, 0), 2);
  v.scale.set(8, 6);
  Game.elapsed = 1;
  t.update();
  expect(v.scale).toEqual(new PointF(4, 3));
});
