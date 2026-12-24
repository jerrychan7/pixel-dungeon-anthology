// 取数时换掉规则代码用的随机数来源。场面（scene.ts）连给规则代码的是 switchRandom，
// 取数工具（walk.ts）临时让它转到别的来源。

import type { RandomSource } from '@logic/outside';
import type { Range } from './types';
import { Random } from '@platform/Random';

// mulberry32：同一个种子总是得到同一串大于等于 0、小于 1 的数。
export function seededRandom(seed: number): RandomSource {
  let state = seed;
  return new Random(() => {
    state = (state + 0x6d2b79f5) | 0;
    let mixed = Math.imul(state ^ (state >>> 15), state | 1);
    mixed ^= mixed + Math.imul(mixed ^ (mixed >>> 7), mixed | 61);
    return ((mixed ^ (mixed >>> 14)) >>> 0) / 4294967296;
  });
}

/** 规则代码取过一次随机数：方法名和参数。 */
export interface RandomCall {
  readonly method: string;
  readonly args: readonly number[];
}

/** 从几种结果里选一种。weights 是各结果的概率，和为 1；返回下标。 */
export type Choose = (weights: readonly number[]) => number;

function must<T>(value: T | undefined): T {
  if (value === undefined) {
    throw new RangeError('随机数来源：下标越界。');
  }
  return value;
}

function swap<T>(array: T[], i: number, j: number): void {
  const a = must(array[i]);
  array[i] = must(array[j]);
  array[j] = a;
}

// 两个 [0,1) 均匀随机数之和不超过 s 的概率。
function sumBelow(s: number): number {
  return s <= 1 ? (s * s) / 2 : 1 - ((2 - s) * (2 - s)) / 2;
}

/**
 * 每次取随机数时列出全部结果和概率，交给 choose 选一个。各方法的取值照 platform/Random.ts，
 * 包括上限小于下限时的结果。结果按取值从小到大排（Int 上限小于下限时相反）。
 *
 * Float 的取值是连续的，列不完：给了 cuts 时把范围按这些分界点（0 到 1 之间，相对范围的位置）
 * 切开，每段取中点；没给时取整个范围的中点，并记在 floats 里，这时结果不是精确的。
 */
export class ChoiceRandom implements RandomSource {
  readonly calls: RandomCall[] = [];
  /** 没有按分界点切开的 Float 的范围。 */
  readonly floats: Range[] = [];
  private readonly choose: Choose;
  private readonly cuts: readonly number[];

  constructor(choose: Choose, cuts: readonly number[] = []) {
    this.choose = choose;
    this.cuts = [...new Set(cuts)].filter((c) => c > 0 && c < 1).toSorted((a, b) => a - b);
  }

  private log(method: string, ...args: number[]): void {
    this.calls.push({ method, args });
  }

  private pick(n: number): number {
    return n <= 1 ? 0 : this.choose(Array.from({ length: n }, () => 1 / n));
  }

  Float(): number;
  Float(max: number): number;
  Float(min: number, max: number): number;
  Float(a?: number, b?: number): number {
    const min = b === undefined ? 0 : (a ?? 0);
    const max = b ?? a ?? 1;
    this.log('Float', ...[a, b].filter((v) => v !== undefined));
    if (this.cuts.length === 0) {
      this.floats.push({ min, max });
      return min + (max - min) / 2;
    }
    const edges = [0, ...this.cuts, 1];
    const widths = edges.slice(1).map((edge, i) => edge - (edges[i] ?? 0));
    const i = this.choose(widths);
    return min + (max - min) * (((edges[i] ?? 0) + (edges[i + 1] ?? 1)) / 2);
  }

  // 原版的 a + (int)(u * n)，n 可以是零或负数。
  private span(a: number, n: number): number {
    const i = this.pick(Math.abs(n));
    return n < 0 ? a - i : a + i;
  }

  Int(max: number): number;
  Int(min: number, max: number): number;
  Int(a: number, b?: number): number {
    if (b === undefined) {
      this.log('Int', a);
      return a > 0 ? this.pick(a) : 0;
    }
    this.log('Int', a, b);
    return this.span(a, b - a);
  }

  IntRange(min: number, max: number): number {
    this.log('IntRange', min, max);
    return this.span(min, max - min + 1);
  }

  NormalIntRange(min: number, max: number): number {
    this.log('NormalIntRange', min, max);
    const n = max - min + 1;
    const size = Math.abs(n);
    if (size <= 1) {
      return min;
    }
    const k = this.choose(
      Array.from(
        { length: size },
        (_, i) => sumBelow(((i + 1) * 2) / size) - sumBelow((i * 2) / size),
      ),
    );
    return n < 0 ? min - k : min + k;
  }

  chances(chances: readonly number[]): number;
  chances<K>(chances: ReadonlyMap<K, number>): K;
  chances<K>(chances: readonly number[] | ReadonlyMap<K, number>): number | K {
    const weights = 'length' in chances ? [...chances] : [...chances.values()];
    this.log('chances', ...weights);
    const sum = weights.reduce((total, w) => total + w, 0);
    const live = weights.flatMap((w, i) => (w > 0 ? [i] : []));
    if (live.length === 0) {
      throw new RangeError('ChoiceRandom.chances：没有权重大于 0 的项。');
    }
    const picked = live.length === 1 ? 0 : this.choose(live.map((i) => (weights[i] ?? 0) / sum));
    const index = must(live[picked]);
    return 'length' in chances ? index : must([...chances.keys()][index]);
  }

  index(collection: readonly unknown[] | ReadonlySet<unknown>): number {
    const size = 'size' in collection ? collection.size : collection.length;
    this.log('index', size);
    return this.pick(size);
  }

  oneOf<T>(...array: T[]): T {
    this.log('oneOf', array.length);
    return must(array[this.pick(array.length)]);
  }

  element<T>(array: readonly T[], max = array.length): T {
    this.log('element', max);
    return must(array[this.pick(max)]);
  }

  elementOfCollection<T>(collection: Iterable<T>): T | null {
    const array = [...collection];
    this.log('elementOfCollection', array.length);
    return array.length > 0 ? must(array[this.pick(array.length)]) : null;
  }

  shuffle<T>(array: T[]): void;
  shuffle<U, V>(u: U[], v: V[]): void;
  shuffle<U, V>(u: U[], v?: V[]): void {
    for (let i = 0; i < u.length - 1; i += 1) {
      const j = this.Int(i, u.length);
      if (j !== i) {
        swap(u, i, j);
        if (v !== undefined) {
          swap(v, i, j);
        }
      }
    }
  }
}

/** 把每次调用转给 source。 */
class SwitchRandom implements RandomSource {
  source: RandomSource = seededRandom(1);

  Float(): number;
  Float(max: number): number;
  Float(min: number, max: number): number;
  Float(a?: number, b?: number): number {
    if (a === undefined) {
      return this.source.Float();
    }
    return b === undefined ? this.source.Float(a) : this.source.Float(a, b);
  }

  Int(max: number): number;
  Int(min: number, max: number): number;
  Int(a: number, b?: number): number {
    return b === undefined ? this.source.Int(a) : this.source.Int(a, b);
  }

  IntRange(min: number, max: number): number {
    return this.source.IntRange(min, max);
  }

  NormalIntRange(min: number, max: number): number {
    return this.source.NormalIntRange(min, max);
  }

  chances(chances: readonly number[]): number;
  chances<K>(chances: ReadonlyMap<K, number>): K;
  chances<K>(chances: readonly number[] | ReadonlyMap<K, number>): number | K {
    return 'length' in chances ? this.source.chances(chances) : this.source.chances(chances);
  }

  index(collection: readonly unknown[] | ReadonlySet<unknown>): number {
    return this.source.index(collection);
  }

  oneOf<T>(...array: T[]): T {
    return this.source.oneOf(...array);
  }

  element<T>(array: readonly T[], max?: number): T {
    return this.source.element(array, max);
  }

  elementOfCollection<T>(collection: Iterable<T>): T | null {
    return this.source.elementOfCollection(collection);
  }

  shuffle<T>(array: T[]): void;
  shuffle<U, V>(u: U[], v: V[]): void;
  shuffle<U, V>(u: U[], v?: V[]): void {
    if (v === undefined) {
      this.source.shuffle(u);
    } else {
      this.source.shuffle(u, v);
    }
  }
}

export const switchRandom = new SwitchRandom();

/** run 执行期间规则代码从 source 取随机数。 */
export function withRandom<T>(source: RandomSource, run: () => T): T {
  const previous = switchRandom.source;
  switchRandom.source = source;
  try {
    return run();
  } finally {
    switchRandom.source = previous;
  }
}
