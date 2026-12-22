import type { GameOutput } from './outside';
import { expect, test, vi } from 'vitest';
import { assertNotSending, clock, files, notify, Random, setEventsOn } from './outside';
import { ask, withdraw } from './questions';
import { FakeView } from './testing/FakeView';
import { resetLogic } from './testing/reset-logic';

test('没有交进来就用时抛错', async () => {
  vi.resetModules();
  const fresh = await import('./outside');
  expect(() => fresh.Random.Int(8)).toThrow(TypeError);
  expect(() => fresh.clock.now()).toThrow(TypeError);
  expect(() => fresh.files.newBundle()).toThrow(TypeError);
  expect(() => {
    fresh.notify({ kind: 'observed' });
  }).toThrow('还没有调用 connect');
});

test('事件交给最近一次交进来的画面，Random、clock、files 也换成新的', () => {
  const first = new FakeView();
  resetLogic({ seed: 1, output: first, hour: 3 });
  const before = [Random, files];
  expect(clock.hour()).toBe(3);
  notify({ kind: 'observed' });

  const second = new FakeView();
  resetLogic({ seed: 1, output: second, hour: 23 });
  expect(Random).not.toBe(before[0]);
  expect(files).not.toBe(before[1]);
  expect(clock.hour()).toBe(23);
  notify({ kind: 'heroTurn' });

  expect(first.events).toEqual([{ kind: 'observed' }]);
  expect(second.events).toEqual([{ kind: 'heroTurn' }]);
});

test('关掉以后不发事件，也不补发，打开以后照常；测试的重置会打开', () => {
  const view = new FakeView();
  resetLogic({ seed: 1, output: view });
  setEventsOn(false);
  notify({ kind: 'observed' });
  expect(view.events).toEqual([]);
  setEventsOn(true);
  notify({ kind: 'heroTurn' });
  expect(view.events).toEqual([{ kind: 'heroTurn' }]);

  setEventsOn(false);
  resetLogic({ seed: 1, output: view });
  notify({ kind: 'observed' });
  expect(view.events).toHaveLength(2);
});

test('notify、ask、withdraw 执行期间 assertNotSending 抛错，执行完以后不抛', () => {
  let armed = false;
  const run = (): void => {
    if (armed) {
      assertNotSending();
    }
  };
  const output: GameOutput = { notify: run, ask: run, withdraw: run };
  resetLogic({ seed: 1, output });
  const question = ask({ kind: 'item', mode: 'all', title: '' }, () => {});
  armed = true;
  const calls = [
    () => {
      notify({ kind: 'observed' });
    },
    () => {
      ask({ kind: 'reforge', char: { kind: 'blacksmith' } }, () => {});
    },
    () => {
      withdraw(question);
    },
  ];
  for (const call of calls) {
    expect(call).toThrow('notify、ask、withdraw 执行期间不能调用 GameInput');
    // 画面抛了错，标记也要放下来。
    expect(assertNotSending).not.toThrow();
  }
});
