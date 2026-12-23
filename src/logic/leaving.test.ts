// 覆盖：[InterlevelScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/InterlevelScene.java#DESCEND,ASCEND,RESURRECT,RETURN,FALL,mode,returnDepth,returnPos,fallIntoPit)。

import { beforeEach, expect, test } from 'vitest';
import {
  clearChange,
  isLeaving,
  leaveByFall,
  leaveByReturning,
  leaveLevel,
  leaveToAmulet,
  markChanged,
  markEntered,
  markLeft,
  takeArrival,
  takeChange,
} from './leaving';
import { FakeView } from './testing/FakeView';
import { resetLogic } from './testing/reset-logic';

let view: FakeView;

beforeEach(() => {
  view = new FakeView();
  resetLogic({ seed: 1, output: view });
});

test('每种方式记下参数，并且通知界面', () => {
  leaveLevel('descend');
  expect(takeChange()).toEqual({ kind: 'descend' });
  leaveLevel('ascend');
  expect(takeChange()).toEqual({ kind: 'ascend' });
  leaveLevel('resurrect');
  expect(takeChange()).toEqual({ kind: 'resurrect' });
  leaveByReturning(3, 77);
  expect(takeChange()).toEqual({ kind: 'return', depth: 3, pos: 77 });
  leaveByFall(true);
  expect(takeChange()).toEqual({ kind: 'fall', intoPit: true });
  expect(view.events).toEqual([
    { kind: 'leave', to: 'descend' },
    { kind: 'leave', to: 'ascend' },
    { kind: 'leave', to: 'resurrect' },
    { kind: 'leave', to: 'return' },
    { kind: 'leave', to: 'fall' },
  ]);
});

test('连着要求两次，只留后面那次', () => {
  leaveByFall(true);
  leaveByFall(false);
  expect(takeChange()).toEqual({ kind: 'fall', intoPit: false });
});

test('去地面和护身符页不换层，但也算正在离开', () => {
  leaveLevel('surface');
  expect(isLeaving()).toBe(true);
  expect(takeChange).toThrow('没有记下');
  leaveToAmulet(true);
  expect(takeChange).toThrow('没有记下');
  expect(view.events.at(-1)).toEqual({ kind: 'leave', to: 'amulet', noText: true });
});

test('换过以后不能再换，要结算；没有换过不能结算', () => {
  expect(takeChange).toThrow('没有记下');
  expect(takeArrival).toThrow('没有等着结算');
  leaveLevel('descend');
  expect(takeArrival).toThrow('没有等着结算');
  markChanged({ kind: 'descend' });
  expect(takeChange).toThrow('已经换过');
  expect(takeArrival()).toEqual({ kind: 'descend' });
  clearChange();
  expect(takeArrival).toThrow('没有等着结算');
});

test('从要求离开到进入下一层，都算正在离开', () => {
  expect(isLeaving()).toBe(false);
  leaveLevel('descend');
  markChanged({ kind: 'descend' });
  expect(isLeaving()).toBe(true);
  markEntered();
  expect(isLeaving()).toBe(false);
  markChanged({ kind: 'continue' });
  expect(isLeaving()).toBe(true);
});

test.each([
  [
    '用信标返回',
    () => {
      leaveByReturning(3, 77);
    },
  ],
  [
    '坠落',
    () => {
      leaveByFall(false);
    },
  ],
  [
    '去护身符页',
    () => {
      leaveToAmulet(false);
    },
  ],
  [
    '界面拆掉地牢画面',
    () => {
      markLeft();
    },
  ],
])('%s以后算正在离开', (_name, leave) => {
  markEntered();
  leave();
  expect(isLeaving()).toBe(true);
});

test('去护身符页作废之前记下的换层方式', () => {
  leaveLevel('descend');
  leaveToAmulet(false);
  expect(takeChange).toThrow('没有记下');
});
