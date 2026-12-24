import { GLog } from '@logic/GLog';
import { clock, files, Random } from '@logic/outside';
import { Statistics } from '@logic/Statistics';
import { expect, test } from 'vitest';
import { FakeView } from './FakeView';
import { resetLogic } from './reset-logic';

const reset = (seed = 1): void => {
  resetLogic({ seed, output: new FakeView() });
};

test('同一个种子得到同一串随机数，不同的种子不同', () => {
  const roll = (seed: number): number[] => {
    reset(seed);
    return Array.from({ length: 20 }, () => Random.Int(1000));
  };
  const first = roll(1);
  expect(roll(1)).toEqual(first);
  expect(roll(2)).not.toEqual(first);
  expect(new Set(first).size).toBeGreaterThan(15);
});

test('随机数大致均匀，不会越界', () => {
  reset(5);
  const counts = [0, 0, 0, 0];
  for (let i = 0; i < 4000; i += 1) {
    const value = Random.Int(4);
    counts[value] = (counts[value] ?? 0) + 1;
  }
  expect(counts).toHaveLength(4);
  for (const count of counts) {
    expect(count).toBeGreaterThan(850);
    expect(count).toBeLessThan(1150);
  }
});

test('时钟固定，默认是中午', () => {
  reset();
  expect([clock.now(), clock.hour()]).toEqual([0, 12]);
});

test('内存里的存档：写的时候就转成文本，删除返回原来在不在，重置以后全没了', () => {
  reset();
  expect(files.read('game.dat')).toBeNull();
  const bundle = files.newBundle();
  bundle.put('depth', 3);
  files.write('game.dat', bundle);
  bundle.put('depth', 4);
  expect(files.read('game.dat')?.getInt('depth')).toBe(3);
  expect(files.delete('game.dat')).toBe(true);
  expect(files.delete('game.dat')).toBe(false);
  expect(files.read('game.dat')).toBeNull();
  files.write('game.dat', bundle);
  reset();
  expect(files.read('game.dat')).toBeNull();
});

test('另存一份时不盖掉以前另存的，文件不存在时不做事', () => {
  reset();
  for (const depth of [1, 2]) {
    const bundle = files.newBundle();
    bundle.put('depth', depth);
    files.write('a', bundle);
    files.setAside('a');
    expect(files.read('a')).toBeNull();
  }
  files.setAside('a');
  expect(files.read('a.bad')?.getInt('depth')).toBe(1);
  expect(files.read('a.bad.bad')?.getInt('depth')).toBe(2);
});

test('统计和日志的监听者也清掉', () => {
  const lines: string[] = [];
  GLog.update.add({
    onSignal: ({ text }) => {
      lines.push(text);
    },
  });
  Statistics.deepestFloor = 5;
  Statistics.completedWithNoKilling = true;
  reset();
  GLog.i(() => 'x');
  expect(lines).toEqual([]);
  expect(Statistics.deepestFloor).toBe(0);
  expect(Statistics.completedWithNoKilling).toBe(false);
});
