// 覆盖：[PosTweener.java](/pd.ignore/original/PD-classes/com/watabou/noosa/tweeners/PosTweener.java#PosTweener,visual,start,end,updateValues)。

import { Game } from '@platform/Game';
import { PointF } from '@shared/PointF';
import { afterEach, expect, test } from 'vitest';
import { Visual } from '../Visual';
import { PosTweener } from './PosTweener';

afterEach(() => {
  Game.elapsed = 0;
});

test('从建立时的位置匀速移到终点，途中别人改了位置也不影响', () => {
  const v = new Visual(10, 20, 1, 1);
  const t = new PosTweener(v, new PointF(30, 60), 4);
  expect(t.target).toBe(v);
  expect(t.visual).toBe(v);
  expect(t.interval).toBe(4);
  v.x = 1000;

  Game.elapsed = 1;
  t.update();
  expect([v.x, v.y]).toEqual([15, 30]);
  t.update();
  expect([v.x, v.y]).toEqual([20, 40]);
  expect(t.start).toEqual(new PointF(10, 20));
  Game.elapsed = 10;
  t.update();
  expect([v.x, v.y]).toEqual([30, 60]);
});

test('终点就是传进来的对象，途中改它，终点跟着变', () => {
  const v = new Visual(0, 0, 1, 1);
  const end = new PointF(10, 10);
  const t = new PosTweener(v, end, 1);
  expect(t.end).toBe(end);
  end.set(50, 70);
  Game.elapsed = 1;
  t.update();
  expect([v.x, v.y]).toEqual([50, 70]);
});
