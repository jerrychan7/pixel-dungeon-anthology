import type { GameEvent, WaitId } from '@logic/GameEvent';
import { beforeEach, expect, test } from 'vitest';
import { WaitReturns } from './wait-returns';

let returned: WaitId[];
let waits: WaitReturns;

beforeEach(() => {
  returned = [];
  waits = new WaitReturns((wait) => {
    returned.push(wait);
  });
});

function move(wait: WaitId): GameEvent {
  return { kind: 'move', char: 1, from: 10, to: 11, wait };
}

function receive(wait: WaitId): void {
  waits.handle(move(wait), () => {});
}

test('process 返回以后放完的，马上交还', () => {
  receive(1);
  waits.afterProcess();

  waits.finish(1);

  expect(returned).toEqual([1]);
});

test('process 返回以前放完的，等 process 返回以后的下一次 flush 才交还', () => {
  receive(1);

  waits.finish(1);
  expect(returned).toEqual([]);

  // 例如玩家点了一下发出的编号：这一帧开头的 flush 之后才有第一次 process()。
  waits.flush();
  expect(returned).toEqual([]);

  waits.afterProcess();
  expect(returned).toEqual([]);

  waits.flush();
  expect(returned).toEqual([1]);

  waits.flush();
  expect(returned).toEqual([1]);
});

test('处理别的事件途中顶掉的旧动画，排队等下一次 flush', () => {
  receive(1);
  waits.afterProcess();

  waits.handle({ kind: 'place', char: 1, cell: 12 }, () => {
    waits.finish(1);
    expect(returned).toEqual([]);
  });
  expect(returned).toEqual([]);

  waits.flush();
  expect(returned).toEqual([1]);
});

test('处理事件时抛了错，之后放完的仍然马上交还', () => {
  receive(1);
  waits.afterProcess();

  expect(() => {
    waits.handle({ kind: 'observed' }, () => {
      throw new Error('画不出来');
    });
  }).toThrow('画不出来');

  waits.finish(1);
  expect(returned).toEqual([1]);
});

test('排队的按放完的先后交还', () => {
  receive(1);
  receive(2);
  receive(3);
  waits.finish(3);
  waits.finish(1);
  waits.finish(2);
  waits.afterProcess();

  waits.flush();

  expect(returned).toEqual([3, 1, 2]);
});

test('还不能交还的留在队里，不挡住后面的', () => {
  receive(1);
  waits.afterProcess();
  receive(2);
  waits.finish(2);
  waits.handle({ kind: 'observed' }, () => {
    waits.finish(1);
  });

  waits.flush();
  expect(returned).toEqual([1]);

  waits.afterProcess();
  waits.flush();
  expect(returned).toEqual([1, 2]);
});

test('交还的途中逻辑又发出、画面又马上放完的编号，不在同一次 flush 里交还', () => {
  waits = new WaitReturns((wait) => {
    returned.push(wait);
    if (wait === 1) {
      waits.handle(move(2), () => {
        waits.finish(2);
      });
    }
  });
  receive(1);
  waits.finish(1);
  waits.afterProcess();

  waits.flush();
  expect(returned).toEqual([1]);

  waits.afterProcess();
  waits.flush();
  expect(returned).toEqual([1, 2]);
});

test('同一个编号放完几次，只交还一次', () => {
  receive(1);
  waits.finish(1);
  waits.finish(1);
  waits.afterProcess();
  waits.flush();
  waits.finish(1);

  expect(returned).toEqual([1]);
});

test('没有收到过的编号不交还', () => {
  waits.finish(7);
  waits.afterProcess();
  waits.flush();

  expect(returned).toEqual([]);
});

test('不带编号的动作不登记', () => {
  waits.handle({ kind: 'act', char: 1, pose: 'zap', cell: 12 }, () => {});
  waits.afterProcess();
  waits.finish(0);

  expect(returned).toEqual([]);
});

test('离开以后，排队的和没有放完的都不再交还', () => {
  receive(1);
  receive(2);
  waits.finish(1);
  waits.afterProcess();

  waits.clear();
  waits.flush();
  waits.finish(2);

  expect(returned).toEqual([]);
});

test('离开以后可以接着用，新的编号重新算', () => {
  receive(1);
  waits.clear();
  receive(1);
  waits.afterProcess();
  waits.finish(1);

  expect(returned).toEqual([1]);
});

test('finish 途中又发出新编号并当场放完，要等下一次 process 返回以后', () => {
  // 交还 1 的途中逻辑发出 2，画面处理完这条事件马上发现不用放，这时已经不在处理事件里。
  waits = new WaitReturns((wait) => {
    returned.push(wait);
    if (wait === 1) {
      receive(2);
      waits.finish(2);
    }
  });
  receive(1);
  waits.afterProcess();

  waits.finish(1);
  expect(returned).toEqual([1]);
  waits.flush();
  expect(returned).toEqual([1]);

  waits.afterProcess();
  waits.flush();
  expect(returned).toEqual([1, 2]);
});
