// 覆盖：[Tweener.java](/pd.ignore/original/PD-classes/com/watabou/noosa/tweeners/Tweener.java#Tweener,target,interval,elapsed,listener,update,updateValues,onComplete:53-57,onComplete:62-62)。

import { Game } from '@platform/Game';
import { afterEach, expect, test } from 'vitest';
import { Gizmo } from '../Gizmo';
import { Group } from '../Group';
import { Tweener } from './Tweener';

afterEach(() => {
  Game.elapsed = 0;
});

class LoggingTweener extends Tweener {
  readonly log: (number | string)[] = [];

  protected override updateValues(progress: number): void {
    this.log.push(progress);
  }
}

function step(tweener: Tweener, elapsed: number): void {
  Game.elapsed = elapsed;
  tweener.update();
}

test('新建时记下目标和总时间，还没有开始走，没有监听', () => {
  const target = new Gizmo();
  const t = new LoggingTweener(target, 2);
  expect(t.target).toBe(target);
  expect([t.interval, t.elapsed, t.listener]).toEqual([2, 0, null]);
  expect(t.log).toEqual([]);
});

test('按进度更新，到时间用进度 1 更新一次，然后通知，最后 kill', () => {
  const t = new LoggingTweener(new Gizmo(), 2);
  t.listener = {
    onTweenComplete(tweener) {
      expect(tweener).toBe(t);
      t.log.push(`通知 ${t.alive} ${t.exists}`);
    },
  };
  step(t, 0.5);
  step(t, 1);
  expect(t.log).toEqual([0.25, 0.75]);
  expect([t.elapsed, t.exists]).toEqual([1.5, true]);
  step(t, 5);
  expect(t.log).toEqual([0.25, 0.75, 1, '通知 true true']);
  expect([t.elapsed, t.alive, t.exists]).toEqual([6.5, false, false]);
});

test('正好到时间就算结束', () => {
  const t = new LoggingTweener(new Gizmo(), 2);
  step(t, 2);
  expect(t.log).toEqual([1]);
  expect(t.exists).toBe(false);
});

test('总时间是 0 时第一次更新就结束，进度是 1 不是 NaN', () => {
  const t = new LoggingTweener(new Gizmo(), 0);
  step(t, 0);
  expect(t.log).toEqual([1]);
  expect(t.exists).toBe(false);
});

test('子类改写 onComplete 就收得到结束，不需要监听', () => {
  class Own extends LoggingTweener {
    protected override onComplete(): void {
      this.log.push('结束');
    }
  }
  const t = new Own(new Gizmo(), 1);
  step(t, 1);
  expect(t.log).toEqual([1, '结束']);
});

test('结束以后仍然留在组里，不再更新', () => {
  const group = new Group();
  const t = group.add(new LoggingTweener(new Gizmo(), 1));
  Game.elapsed = 1;
  group.update();
  group.update();
  expect(t.log).toEqual([1]);
  expect(group.indexOf(t)).toBe(0);
});
