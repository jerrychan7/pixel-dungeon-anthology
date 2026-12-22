// 覆盖：[Touchscreen.java](/pd.ignore/original/PD-classes/com/watabou/input/Touchscreen.java#Touchscreen,event,pointers,processTouchEvents,Touch,start,current,down,update,up)。

import { beforeEach, expect, test } from 'vitest';
import { type Touch, Touchscreen } from './Touchscreen';

interface Received {
  touch: Touch | null;
  down?: boolean;
  canceled?: boolean;
  // 通知发出时还按着几根手指。
  pointers: number;
}

let received: Received[] = [];

beforeEach(() => {
  received = [];
  Touchscreen.pointers.clear();
  Touchscreen.event.replace({
    onSignal(touch) {
      const pointers = Touchscreen.pointers.size;
      received.push(
        touch === null
          ? { touch, pointers }
          : { touch, down: touch.down, canceled: touch.canceled, pointers },
      );
    },
  });
});

test('按下时记下手指，并把它发出去', () => {
  Touchscreen.processTouchEvents([{ kind: 'down', id: 7, x: 10.5, y: 20 }]);
  const touch = Touchscreen.pointers.get(7);
  expect(touch).toMatchObject({ start: { x: 10.5, y: 20 }, current: { x: 10.5, y: 20 } });
  expect(received).toEqual([{ touch, down: true, canceled: false, pointers: 1 }]);
  expect(received[0]?.touch).toBe(touch);
});

test('移动只改现在的位置，发出 null', () => {
  Touchscreen.processTouchEvents([
    { kind: 'down', id: 1, x: 10, y: 20 },
    { kind: 'move', id: 1, x: 30, y: 45 },
  ]);
  expect(Touchscreen.pointers.get(1)).toMatchObject({
    start: { x: 10, y: 20 },
    current: { x: 30, y: 45 },
  });
  expect(received[1]).toEqual({ touch: null, pointers: 1 });
});

test('抬起时先忘掉手指再发出同一个对象，位置停在最后一次移动', () => {
  Touchscreen.processTouchEvents([
    { kind: 'down', id: 1, x: 10, y: 20 },
    { kind: 'move', id: 1, x: 30, y: 45 },
    { kind: 'up', id: 1 },
  ]);
  expect(received).toHaveLength(3);
  expect(received[2]).toMatchObject({ down: false, canceled: false, pointers: 0 });
  expect(received[2]?.touch).toBe(received[0]?.touch);
  expect(received[2]?.touch?.current).toMatchObject({ x: 30, y: 45 });
});

test('几根手指各记各的', () => {
  Touchscreen.processTouchEvents([
    { kind: 'down', id: 1, x: 1, y: 1 },
    { kind: 'down', id: 2, x: 2, y: 2 },
    { kind: 'move', id: 2, x: 5, y: 6 },
    { kind: 'up', id: 1 },
  ]);
  expect([...Touchscreen.pointers.keys()]).toEqual([2]);
  expect(Touchscreen.pointers.get(2)?.current).toMatchObject({ x: 5, y: 6 });
  expect(received[3]?.touch).toBe(received[0]?.touch);
  expect(received[3]?.touch?.current).toMatchObject({ x: 1, y: 1 });
});

test('取消照抬起处理，带上标记', () => {
  Touchscreen.processTouchEvents([
    { kind: 'down', id: 1, x: 1, y: 1 },
    { kind: 'cancel', id: 1 },
  ]);
  expect(received[1]).toMatchObject({ down: false, canceled: true, pointers: 0 });
  expect(received[1]?.touch).toBe(received[0]?.touch);
});

test('没有按下过的移动、抬起、取消都忽略', () => {
  Touchscreen.processTouchEvents([
    { kind: 'move', id: 1, x: 1, y: 1 },
    { kind: 'up', id: 1 },
    { kind: 'cancel', id: 1 },
  ]);
  expect(received).toEqual([]);
  expect(Touchscreen.pointers.size).toBe(0);

  // 忽略的只是那一个动作，同一批里后面的照常处理。
  Touchscreen.processTouchEvents([
    { kind: 'move', id: 1, x: 1, y: 1 },
    { kind: 'down', id: 2, x: 2, y: 2 },
  ]);
  expect(received).toHaveLength(1);
});

test('后登记的监听者先收到，取消以后先登记的收不到', () => {
  Touchscreen.event.add({
    onSignal(touch) {
      if (touch !== null) {
        Touchscreen.event.cancel();
      }
    },
  });
  Touchscreen.processTouchEvents([
    { kind: 'down', id: 1, x: 1, y: 1 },
    { kind: 'move', id: 1, x: 2, y: 2 },
  ]);
  expect(received.map(({ touch }) => touch)).toEqual([null]);
});
