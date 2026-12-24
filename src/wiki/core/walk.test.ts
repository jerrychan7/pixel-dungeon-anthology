import { beforeEach, describe, expect, it } from 'vitest';
import { Random as GameRandom } from '@platform/Random';
import { type RandomSource, Random } from '@logic/outside';
import { openScene } from './scene';
import { seededRandom, switchRandom } from './random';
import { bounds, Inexact, observe, sample, TooManyBranches, walk, walkOrSample } from './walk';

// act 里取的随机数走分支，prepare 不需要场面时给空函数。
const none = (): null => null;

function probabilities(act: () => number): Record<number, number> {
  return Object.fromEntries(walk(none, act).outcomes.map(({ value, p }) => [value, p]));
}

// 用真的随机数来源跑很多次，看出现过哪些值、各占多少。
function measured(act: (random: RandomSource) => number): Record<number, number> {
  const random = seededRandom(7);
  const counts: Record<number, number> = {};
  for (let i = 0; i < 40_000; i += 1) {
    const value = act(random);
    counts[value] = (counts[value] ?? 0) + 1 / 40_000;
  }
  return counts;
}

beforeEach(() => {
  openScene();
});

describe('走分支的概率和 platform/Random 真的取出来的一致', () => {
  const cases: readonly [string, (random: RandomSource) => number][] = [
    ['Int(n)', (r) => r.Int(4)],
    ['Int(0)', (r) => r.Int(0)],
    ['Int(a, b) 不含 b', (r) => r.Int(1, 8)],
    ['Int 上限比下限小 1', (r) => r.Int(1, 0)],
    ['Int 上限比下限小 3', (r) => r.Int(5, 2)],
    ['IntRange', (r) => r.IntRange(2, 5)],
    ['NormalIntRange', (r) => r.NormalIntRange(1, 6)],
    ['NormalIntRange 只有一个值', (r) => r.NormalIntRange(3, 3)],
    ['chances 跳过权重 0', (r) => r.chances([1, 0, 3])],
    ['element', (r) => r.element([5, 6, 7], 2)],
  ];
  it.each(cases)('%s', (_name, act) => {
    const walked = probabilities(() => act(Random));
    const real = measured(act);
    expect(Object.keys(walked).toSorted((a, b) => a.localeCompare(b, 'en'))).toEqual(
      Object.keys(real).toSorted((a, b) => a.localeCompare(b, 'en')),
    );
    for (const [value, p] of Object.entries(walked)) {
      expect(Math.abs(p - (real[Number(value)] ?? 0))).toBeLessThan(0.01);
    }
  });
});

describe('walk', () => {
  it('相同的结果合并，几次取随机数时概率相乘', () => {
    const { outcomes } = walk(none, () => Random.Int(2) + Random.Int(2));
    expect(outcomes).toEqual([
      { value: 0, p: 0.25 },
      { value: 1, p: 0.5 },
      { value: 2, p: 0.25 },
    ]);
  });

  it('按分界点切开 Float 时概率等于各段的宽度', () => {
    const walked = walk(none, () => (Random.Float() < 0.15 ? 1 : 0), { floatCuts: [0.15] });
    expect(walked.outcomes).toEqual([
      { value: 1, p: 0.15 },
      { value: 0, p: 0.85 },
    ]);
  });

  it('Float 没给分界点时 walk 抛错，walkOrSample 改为抽样', () => {
    const act = (): number => (Random.Float(2) < 0.5 ? 1 : 0);
    expect(() => walk(none, act)).toThrow(Inexact);
    const found = walkOrSample(none, act);
    expect(found.sampled).toBe(true);
    expect(found.outcomes.find(({ value }) => value === 1)?.p).toBeCloseTo(0.25, 1);
  });

  it.each([
    ['分界点给错', (): number => (Random.Float() < 0.15 ? 1 : 0), [0.5]],
    ['两个 Float 相比', (): number => (Random.Float() < Random.Float() ? 1 : 0), [0.5]],
  ])('%s时抛错', (_name, act, floatCuts) => {
    expect(() => walk(none, act, { floatCuts })).toThrow(Inexact);
    expect(walkOrSample(none, act, { floatCuts }).sampled).toBe(true);
  });

  it('分支之间漏了状态时抛错', () => {
    let calls = 0;
    expect(() =>
      walk(none, () => {
        calls += 1;
        return Random.Int(calls + 1) + Random.Int(2);
      }),
    ).toThrow('场面不一致');
  });

  it('act 里换场面时抛错', () => {
    expect(() => walk(none, () => openScene().center)).toThrow('openScene');
    expect(() => walk(none, () => Random.Int(2))).not.toThrow();
  });

  it('和 Random 一样不接受小数参数', () => {
    expect(() => walk(none, () => Random.Int(1.5))).toThrow(TypeError);
    expect(() => walk(none, () => Random.NormalIntRange(1, 2.5))).toThrow(TypeError);
  });

  it('bounds 遇到 Float 时抛错', () => {
    expect(() => bounds(none, () => Random.Float(10))).toThrow(Inexact);
  });

  it('分支太多、或者重抽的循环停不下来时抛错', () => {
    expect(() => walk(none, () => Random.Int(100), { maxBranches: 10 })).toThrow(TooManyBranches);
    expect(() =>
      walk(none, () => {
        let value = 0;
        while (value === 0) {
          value = Random.Int(2);
        }
        return value;
      }),
    ).toThrow(TooManyBranches);
  });

  it('act 抛错以后随机数来源换回原来的', () => {
    const before = switchRandom.source;
    expect(() =>
      walk(none, () => {
        throw new Error('x');
      }),
    ).toThrow('x');
    expect(switchRandom.source).toBe(before);
    expect(before).toBeInstanceOf(GameRandom);
  });
});

describe('observe、bounds、sample', () => {
  it('observe 记下参数，bounds 用最小和最大各走一次', () => {
    const act = (): number => Random.NormalIntRange(2, 9) + Random.Int(3);
    expect(observe(none, act).calls).toEqual([
      { method: 'NormalIntRange', args: [2, 9] },
      { method: 'Int', args: [3] },
    ]);
    expect(bounds(none, act)).toEqual({ min: 2, max: 11 });
  });

  it('同样的种子抽出同样的结果', () => {
    const act = (): number => Random.Int(1000);
    expect(sample(none, act, { runs: 20 })).toEqual(sample(none, act, { runs: 20 }));
  });
});
