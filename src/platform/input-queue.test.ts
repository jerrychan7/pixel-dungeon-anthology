// 覆盖：[Game.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Game.java#motionEvents,keysEvents,onTouch,onKeyDown,onKeyUp,update:292-299)。

import { beforeEach, expect, test } from 'vitest';
import { clearInput, processInput, queueKey, queueTouch } from './input-queue';
import { Key, Keys } from './Keys';
import { Touchscreen } from './Touchscreen';

let log: string[] = [];

beforeEach(() => {
  log = [];
  Touchscreen.pointers.clear();
  Touchscreen.event.replace({
    onSignal(touch) {
      log.push(touch === null ? '移动' : touch.down ? '触摸按下' : '触摸抬起');
    },
  });
  Keys.event.replace({
    onSignal(key) {
      log.push(key.pressed ? '键按下' : '键松开');
    },
  });
});

test('先攒着，处理时先触摸后按键，各自按先后，处理完就清空', () => {
  queueKey(new Key(Keys.BACK, true));
  queueTouch({ kind: 'down', id: 1, x: 1, y: 1 });
  queueKey(new Key(Keys.BACK, false));
  queueTouch({ kind: 'move', id: 1, x: 2, y: 2 });
  queueTouch({ kind: 'up', id: 1 });
  expect(log).toEqual([]);

  processInput();
  expect(log).toEqual(['触摸按下', '移动', '触摸抬起', '键按下', '键松开']);

  processInput();
  expect(log).toHaveLength(5);
});

test('监听者抛错以后，下一帧不会把同一批再处理一遍', () => {
  Touchscreen.event.replace({
    onSignal() {
      log.push('抛错');
      throw new Error('监听者出错');
    },
  });
  queueTouch({ kind: 'down', id: 1, x: 1, y: 1 });
  expect(processInput).toThrow('监听者出错');
  processInput();
  expect(log).toEqual(['抛错']);
});

test('清掉以后什么都不处理，按着的手指也忘掉', () => {
  queueTouch({ kind: 'down', id: 1, x: 1, y: 1 });
  processInput();
  queueTouch({ kind: 'up', id: 1 });
  queueKey(new Key(Keys.BACK, true));
  clearInput();
  processInput();
  expect(log).toEqual(['触摸按下']);
  expect(Touchscreen.pointers.size).toBe(0);
});
