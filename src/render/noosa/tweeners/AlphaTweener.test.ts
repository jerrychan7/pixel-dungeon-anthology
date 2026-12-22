// 覆盖：[AlphaTweener.java](/pd.ignore/original/PD-classes/com/watabou/noosa/tweeners/AlphaTweener.java#AlphaTweener,image,start,delta,updateValues)。

import { Game } from '@platform/Game';
import { afterEach, expect, test } from 'vitest';
import { Visual } from '../Visual';
import { AlphaTweener } from './AlphaTweener';

afterEach(() => {
  Game.elapsed = 0;
});

test('起点是乘的和加的透明度之和，更新时把加的清零', () => {
  const v = new Visual(0, 0, 1, 1);
  v.am = 0.5;
  v.aa = 0.25;
  const t = new AlphaTweener(v, 0.25, 2);
  expect(t.target).toBe(v);
  expect(t.image).toBe(v);
  expect([t.start, t.delta, t.interval]).toEqual([0.75, -0.5, 2]);
  expect([v.am, v.aa]).toEqual([0.5, 0.25]);

  Game.elapsed = 1;
  t.update();
  expect([v.am, v.aa]).toEqual([0.5, 0]);
  t.update();
  expect([v.am, v.aa]).toEqual([0.25, 0]);
});
