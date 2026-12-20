// 覆盖： [Signal.java](/pd.ignore/original/PD-classes/com/watabou/utils/Signal.java#Signal,listeners,canceled,stackMode,add,remove,removeAll,replace,numListeners,dispatch,cancel,Listener,onSignal)。

import { expect, test } from 'vitest';
import { Signal, type Listener } from './Signal';

function record<T>(received: T[]): Listener<T> {
  return {
    onSignal(t: T): void {
      received.push(t);
    },
  };
}

test('默认构造按添加顺序通知监听器', () => {
  const signal = new Signal<string>();
  const received: string[] = [];
  signal.add(record(received));
  signal.add(record(received));
  expect(signal.numListeners()).toBe(2);
  signal.dispatch('value');
  expect(received).toEqual(['value', 'value']);
});

test('栈模式让后添加的监听器先收到通知', () => {
  const signal = new Signal<string>(true);
  const order: string[] = [];
  const first: Listener<string> = { onSignal: () => order.push('first') };
  const second: Listener<string> = { onSignal: () => order.push('second') };
  signal.add(first);
  signal.add(second);
  signal.dispatch('x');
  expect(order).toEqual(['second', 'first']);
});

test('add 忽略重复监听器并且不会重新排序', () => {
  const signal = new Signal<string>(true);
  const order: string[] = [];
  const first: Listener<string> = { onSignal: () => order.push('first') };
  const second: Listener<string> = { onSignal: () => order.push('second') };
  signal.add(first);
  signal.add(second);
  signal.add(first);
  expect(signal.numListeners()).toBe(2);
  signal.dispatch('x');
  expect(order).toEqual(['second', 'first']);
});

test('remove 移除一个监听器且对不存在的监听器无操作', () => {
  const signal = new Signal<number>();
  const received: number[] = [];
  const listener = record(received);
  signal.add(listener);
  signal.remove(listener);
  expect(signal.numListeners()).toBe(0);
  signal.dispatch(1);
  expect(received).toEqual([]);
  signal.remove(listener);
  expect(signal.numListeners()).toBe(0);
});

test('removeAll 清空所有监听器', () => {
  const signal = new Signal<number>();
  const received: number[] = [];
  signal.add(record(received));
  signal.add(record(received));
  signal.removeAll();
  expect(signal.numListeners()).toBe(0);
  signal.dispatch(1);
  expect(received).toEqual([]);
});

test('replace 替换为单个监听器', () => {
  const signal = new Signal<string>();
  const oldReceived: string[] = [];
  const newReceived: string[] = [];
  signal.add(record(oldReceived));
  signal.replace(record(newReceived));
  expect(signal.numListeners()).toBe(1);
  signal.dispatch('x');
  expect(oldReceived).toEqual([]);
  expect(newReceived).toEqual(['x']);
});

test('dispatch 把同一个参数依次传给所有监听器', () => {
  const signal = new Signal<{ id: number }>();
  const received: { id: number }[] = [];
  const value = { id: 7 };
  signal.add(record(received));
  signal.add(record(received));
  signal.dispatch(value);
  expect(received).toHaveLength(2);
  expect(received[0]).toBe(value);
  expect(received[1]).toBe(value);
});

test('dispatch 使用快照，分发期间新增的监听器下一轮才收到通知', () => {
  const signal = new Signal<number>();
  const received: number[] = [];
  const added = record(received);
  const first: Listener<number> = {
    onSignal(): void {
      signal.add(added);
    },
  };
  signal.add(first);
  signal.dispatch(1);
  expect(received).toEqual([]);
  expect(signal.numListeners()).toBe(2);
  signal.dispatch(2);
  expect(received).toEqual([2]);
});

test('dispatch 跳过分发期间被移除的监听器', () => {
  const signal = new Signal<number>();
  const received: number[] = [];
  const second = record(received);
  const first: Listener<number> = {
    onSignal(): void {
      signal.remove(second);
    },
  };
  signal.add(first);
  signal.add(second);
  signal.dispatch(1);
  expect(received).toEqual([]);
  expect(signal.numListeners()).toBe(1);
});

test('cancel 在当前通知后停止分发，但保留剩余监听器', () => {
  const signal = new Signal<string>();
  const received: string[] = [];
  let cancelNext = true;
  const first: Listener<string> = {
    onSignal(): void {
      if (cancelNext) {
        cancelNext = false;
        signal.cancel();
      }
    },
  };
  signal.add(first);
  signal.add(record(received));
  signal.dispatch('a');
  expect(received).toEqual([]);
  expect(signal.numListeners()).toBe(2);
  signal.dispatch('b');
  expect(received).toEqual(['b']);
});

test('分派前调用 cancel 对下一次分派无效，因为分派开始时会重置标记', () => {
  const signal = new Signal<number>();
  const received: number[] = [];
  signal.add(record(received));
  signal.add(record(received));
  signal.cancel();
  signal.dispatch(5);
  expect(received).toEqual([5, 5]);
});
