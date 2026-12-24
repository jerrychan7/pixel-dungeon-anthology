// 试调用：准备一个场面，执行一段规则代码，看它怎样取随机数、得到什么。
// prepare 里取的随机数来自场面的固定种子，只有 act 里取的才逐个分支走或者抽样。
// 每个分支都重新 prepare 一次，所以 act 改了状态不会带到下一个分支。
// act 的返回值要能写成 JSON，相同的结果合并。

import type { Distribution, Outcome, Range } from './types';
import { ChoiceRandom, type RandomCall, seededRandom, withRandom } from './random';
import { stableText } from './stable';

export class TooManyBranches extends Error {}

export interface WalkOptions {
  readonly maxBranches?: number;
  /** 一个分支里最多做几次选择。规则代码里「重抽到合适为止」的循环会一直选第一种，靠它停下。 */
  readonly maxChoices?: number;
  /** Float 的分界点，见 ChoiceRandom。 */
  readonly floatCuts?: readonly number[];
}

export interface Walk<T> extends Distribution<T> {
  readonly sampled: false;
  /** 没给分界点的 Float 调用的范围。非空时概率不是精确的。 */
  readonly floats: readonly Range[];
}

function merge<T>(found: readonly Outcome<T>[]): Outcome<T>[] {
  const byText = new Map<string, { value: T; p: number }>();
  for (const { value, p } of found) {
    const key = value === undefined ? '' : stableText(value);
    const same = byText.get(key);
    if (same === undefined) {
      byText.set(key, { value, p });
    } else {
      same.p += p;
    }
  }
  return [...byText.values()];
}

/** 走完 act 里随机数的每种结果，得到各结果的精确概率。走不完时抛 TooManyBranches。 */
export function walk<S, T>(
  prepare: () => S,
  act: (scene: S) => T,
  options: WalkOptions = {},
): Walk<T> {
  const { maxBranches = 5000, maxChoices = 200, floatCuts } = options;
  // 每一次选择记下「选了第几个、一共几个」。下一个分支把最后一个没选完的往后挪。
  const path: { index: number; count: number }[] = [];
  const found: Outcome<T>[] = [];
  const floats: Range[] = [];
  let more = true;
  while (more) {
    if (found.length >= maxBranches) {
      throw new TooManyBranches(`分支超过 ${maxBranches} 个。`);
    }
    let step = 0;
    let p = 1;
    const random = new ChoiceRandom((weights) => {
      if (step >= maxChoices) {
        throw new TooManyBranches(`一个分支里的选择超过 ${maxChoices} 次。`);
      }
      const node = path[step] ?? { index: 0, count: weights.length };
      path[step] = node;
      step += 1;
      p *= weights[node.index] ?? 0;
      return node.index;
    }, floatCuts);
    const scene = prepare();
    const value = withRandom(random, () => act(scene));
    found.push({ value, p });
    floats.push(...random.floats);

    path.length = step;
    let last = path.at(-1);
    while (last !== undefined && last.index === last.count - 1) {
      path.pop();
      last = path.at(-1);
    }
    if (last === undefined) {
      more = false;
    } else {
      last.index += 1;
    }
  }
  return { outcomes: merge(found), sampled: false, floats };
}

export interface SampleOptions {
  readonly runs?: number;
  readonly seed?: number;
}

/** 用固定的一批种子执行 act 很多次，概率是出现的比例。 */
export function sample<S, T>(
  prepare: () => S,
  act: (scene: S) => T,
  options: SampleOptions = {},
): Distribution<T> {
  const { runs = 2000, seed = 1 } = options;
  const found: Outcome<T>[] = [];
  for (let i = 0; i < runs; i += 1) {
    const scene = prepare();
    const value = withRandom(seededRandom(seed * 1_000_003 + i), () => act(scene));
    found.push({ value, p: 1 / runs });
  }
  return { outcomes: merge(found), sampled: true };
}

/** 能走完就给精确概率；分支太多、或者取了没给分界点的 Float 时改为抽样。 */
export function walkOrSample<S, T>(
  prepare: () => S,
  act: (scene: S) => T,
  options: WalkOptions & SampleOptions = {},
): Distribution<T> {
  try {
    const walked = walk(prepare, act, options);
    if (walked.floats.length === 0) {
      return { outcomes: walked.outcomes, sampled: false };
    }
  } catch (error) {
    if (!(error instanceof TooManyBranches)) {
      throw error;
    }
  }
  return sample(prepare, act, options);
}

export interface Observed<T> {
  readonly value: T;
  /** 依次取过哪些随机数。 */
  readonly calls: readonly RandomCall[];
}

/** 执行一次，记下用什么参数取了随机数。edge 决定每次取最小还是最大的结果。 */
export function observe<S, T>(
  prepare: () => S,
  act: (scene: S) => T,
  edge: 'min' | 'max' = 'min',
): Observed<T> {
  const random = new ChoiceRandom((weights) => (edge === 'min' ? 0 : weights.length - 1));
  const scene = prepare();
  const value = withRandom(random, () => act(scene));
  return { value, calls: random.calls };
}

/**
 * 一个数值结果的最小和最大值，只执行两次。前提是结果随每个随机数单调变化（例如 damageRoll）；
 * 不能确定时用 walk。
 */
export function bounds<S>(prepare: () => S, act: (scene: S) => number): Range {
  const a = observe(prepare, act, 'min').value;
  const b = observe(prepare, act, 'max').value;
  return { min: Math.min(a, b), max: Math.max(a, b) };
}

/** 分布里出现过的最小和最大值。 */
export function rangeOf(distribution: Distribution<number>): Range {
  const values = distribution.outcomes.map(({ value }) => value);
  return { min: Math.min(...values), max: Math.max(...values) };
}

/** 满足条件的结果的概率之和。 */
export function chanceThat<T>(distribution: Distribution<T>, test: (value: T) => boolean): number {
  return distribution.outcomes.reduce((sum, { value, p }) => (test(value) ? sum + p : sum), 0);
}
