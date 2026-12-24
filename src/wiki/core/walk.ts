// 试调用：准备一个场面，执行一段规则代码，看它怎样取随机数、得到什么。
// prepare 里取的随机数来自场面的固定种子，只有 act 里取的才逐个分支走或者抽样。
// 每个分支都重新 prepare 一次，所以 act 改了状态不会带到下一个分支。
// act 的返回值要能写成 JSON，相同的结果合并。

import type { Distribution, Outcome, Range } from './types';
import { ChoiceRandom, type Probe, type RandomCall, seededRandom, withRandom } from './random';
import { stableText } from './stable';

export class TooManyBranches extends Error {}

/** 走分支算不出精确概率：取了没给分界点的 Float，或者给的分界点不对。 */
export class Inexact extends Error {}

export interface WalkOptions {
  readonly maxBranches?: number;
  /** 一个分支里最多做几次选择。规则代码里「重抽到合适为止」的循环会一直选第一种，靠它停下。 */
  readonly maxChoices?: number;
  /** Float 的分界点，见 ChoiceRandom。 */
  readonly floatCuts?: readonly number[];
}

export interface Walk<T> extends Distribution<T> {
  readonly sampled: false;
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

// 走到同一个位置时，可选的结果和上一次不同，说明分支之间有状态没复原。
const SAME = '分支之间场面不一致：prepare 要把 act 会改的状态全部重新摆好。';

interface Node {
  index: number;
  readonly weights: readonly number[];
}

function sameWeights(a: readonly number[], b: readonly number[]): boolean {
  return a.length === b.length && a.every((w, i) => Math.abs(w - (b[i] ?? 0)) < 1e-12);
}

// 把最后一个没选完的往后挪一个；都选完了返回 false。
function advance(path: Node[]): boolean {
  let last = path.at(-1);
  while (last !== undefined && last.index === last.weights.length - 1) {
    path.pop();
    last = path.at(-1);
  }
  if (last === undefined) {
    return false;
  }
  last.index += 1;
  return true;
}

interface Pass<T> {
  readonly outcomes: Outcome<T>[];
  readonly floated: boolean;
}

function walkOnce<S, T>(
  prepare: () => S,
  act: (scene: S) => T,
  options: WalkOptions,
  probe: Probe,
): Pass<T> {
  const { maxBranches = 500, maxChoices = 200, floatCuts } = options;
  const path: Node[] = [];
  const found: Outcome<T>[] = [];
  let floated = false;
  do {
    if (found.length >= maxBranches) {
      throw new TooManyBranches(`分支超过 ${maxBranches} 个。`);
    }
    let step = 0;
    let p = 1;
    const choose = (weights: readonly number[]): number => {
      if (step >= maxChoices) {
        throw new TooManyBranches(`一个分支里的选择超过 ${maxChoices} 次。`);
      }
      const node = path[step] ?? { index: 0, weights };
      if (!sameWeights(node.weights, weights)) {
        throw new Error(SAME);
      }
      path[step] = node;
      step += 1;
      p *= weights[node.index] ?? 0;
      return node.index;
    };
    const random = new ChoiceRandom(choose, floatCuts, probe);
    const scene = prepare();
    const value = withRandom(random, () => act(scene));
    if (random.floats.length > 0) {
      throw new Inexact('取了没给分界点的 Float，概率算不准。用 floatCuts 或者抽样。');
    }
    if (step < path.length) {
      throw new Error(SAME);
    }
    floated ||= random.calls.some(({ method }) => method === 'Float');
    found.push({ value, p });
  } while (advance(path));
  const total = found.reduce((sum, { p }) => sum + p, 0);
  if (Math.abs(total - 1) > 1e-9) {
    throw new Error(`${SAME}（各分支的概率之和是 ${total}）`);
  }
  return { outcomes: merge(found), floated };
}

const textOf = <T>(outcomes: readonly Outcome<T>[]): string =>
  outcomes
    .map(({ value, p }) => `${value === undefined ? '' : stableText(value)}=${p.toFixed(9)}`)
    .toSorted((a, b) => a.localeCompare(b, 'en'))
    .join(';');

const PROBES: readonly Probe[] = ['low', 'high', 'low-high', 'high-low'];

/**
 * 走完 act 里随机数的每种结果，得到各结果的精确概率。走不完时抛 TooManyBranches，
 * 算不准时抛 Inexact。
 */
export function walk<S, T>(
  prepare: () => S,
  act: (scene: S) => T,
  options: WalkOptions = {},
): Walk<T> {
  const { outcomes, floated } = walkOnce(prepare, act, options, 'mid');
  // 代码里有分界点以外的比较时，Float 在段里取不同的位置会得到不同的结果。
  if (floated) {
    const expected = textOf(outcomes);
    for (const probe of PROBES) {
      if (textOf(walkOnce(prepare, act, options, probe).outcomes) !== expected) {
        throw new Inexact('floatCuts 和代码里实际比较的数对不上。');
      }
    }
  }
  return { outcomes, sampled: false };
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
  const { runs = 500, seed = 1 } = options;
  const found: Outcome<T>[] = [];
  for (let i = 0; i < runs; i += 1) {
    const scene = prepare();
    const value = withRandom(seededRandom(seed * 1_000_003 + i), () => act(scene));
    found.push({ value, p: 1 / runs });
  }
  return { outcomes: merge(found), sampled: true };
}

/** 能走完就给精确概率；分支太多或者算不准时改为抽样。 */
export function walkOrSample<S, T>(
  prepare: () => S,
  act: (scene: S) => T,
  options: WalkOptions & SampleOptions = {},
): Distribution<T> {
  try {
    return walk(prepare, act, options);
  } catch (error) {
    if (!(error instanceof TooManyBranches || error instanceof Inexact)) {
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
  const [a, b] = (['min', 'max'] as const).map((edge) => {
    const { value, calls } = observe(prepare, act, edge);
    if (calls.some(({ method }) => method === 'Float')) {
      throw new Inexact('bounds：结果用了 Float，两次执行取不到两端。用 walk 或 sample。');
    }
    return value;
  });
  if (a === undefined || b === undefined) {
    throw new Error('bounds：没有结果。');
  }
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
