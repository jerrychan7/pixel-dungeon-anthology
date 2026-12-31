// 对应 [Random.java](/pd.ignore/original/PD-classes/com/watabou/utils/Random.java#Random,Float,Int,IntRange,NormalIntRange,chances,index,oneOf,element,shuffle)。
// 原版的 element(Collection) 在这里叫 elementOfCollection：Java 的数组和列表在 TypeScript 里都是数组，
// 只看参数分不出要哪一种，而两者在空的时候行为不同。

// 原版读数组越界时 Java 会抛异常，JavaScript 只会得到 undefined，所以读之前自己检查。
function elementAt<T>(array: readonly T[], index: number): T {
  const value = array[index];
  if (value === undefined) {
    throw new RangeError(`Random：下标 ${index} 越界，数组长度是 ${array.length}。`);
  }
  return value;
}

function swap<T>(array: T[], i: number, j: number): void {
  const a = elementAt(array, i);
  const b = elementAt(array, j);
  array[i] = b;
  array[j] = a;
}

// 原版的参数是 int，整数除法由编译器保证。TypeScript 里漏写 Math.trunc 时，不检查就会悄悄得到小数或者超出上限。
function checkIntegers(method: string, ...values: number[]): void {
  for (const value of values) {
    if (!Number.isInteger(value)) {
      throw new TypeError(`Random.${method}：参数要是整数，收到的是 ${value}。`);
    }
  }
}

// mulberry32：同一个种子总是得到同一串大于等于 0、小于 1 的数。测试和测试局用它复现一局。
export function seeded(seed: number): () => number {
  let state = seed;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let mixed = Math.imul(state ^ (state >>> 15), state | 1);
    mixed ^= mixed + Math.imul(mixed ^ (mixed >>> 7), mixed | 61);
    return ((mixed ^ (mixed >>> 14)) >>> 0) / 4294967296;
  };
}

export class Random {
  private readonly next: () => number;

  // next 返回大于等于 0、小于 1 的随机数。原版固定用 Math.random()；由外面传入，逻辑和画面才能各用一个实例，逻辑才能用固定的种子。
  constructor(next: () => number = Math.random) {
    this.next = next;
  }

  Float(): number;
  Float(max: number): number;
  Float(min: number, max: number): number;
  Float(a?: number, b?: number): number {
    if (a === undefined) {
      return this.next();
    }
    if (b === undefined) {
      return this.next() * a;
    }
    return a + this.next() * (b - a);
  }

  Int(max: number): number;
  Int(min: number, max: number): number;
  Int(a: number, b?: number): number {
    checkIntegers('Int', a, b ?? 0);
    if (b === undefined) {
      return a > 0 ? Math.trunc(this.next() * a) : 0;
    }
    return a + Math.trunc(this.next() * (b - a));
  }

  IntRange(min: number, max: number): number {
    checkIntegers('IntRange', min, max);
    return min + Math.trunc(this.next() * (max - min + 1));
  }

  NormalIntRange(min: number, max: number): number {
    checkIntegers('NormalIntRange', min, max);
    return min + Math.trunc(((this.next() + this.next()) * (max - min + 1)) / 2);
  }

  chances(chances: readonly number[]): number;
  chances<K>(chances: ReadonlyMap<K, number>): K;
  chances<K>(chances: readonly number[] | ReadonlyMap<K, number>): number | K {
    if ('length' in chances) {
      return this.chanceIndex(chances);
    }
    return elementAt([...chances.keys()], this.chanceIndex([...chances.values()]));
  }

  // 两个 chances 共用的部分。没有命中时原版会读到数组外面而抛异常，这里由 elementAt 抛错。
  // 条件不能写成 value >= sum：权重里有 NaN 时，原版一直不命中，最后抛异常。
  // 空的映射在原版里先取一个随机数再抛异常，这里不取就抛错。
  private chanceIndex(chances: readonly number[]): number {
    let sum = elementAt(chances, 0);
    for (let i = 1; i < chances.length; i += 1) {
      sum += elementAt(chances, i);
    }

    const value = this.Float(sum);
    sum = elementAt(chances, 0);
    let i = 0;
    while (!(value < sum)) {
      i += 1;
      sum += elementAt(chances, i);
    }
    return i;
  }

  index(collection: readonly unknown[] | ReadonlySet<unknown>): number {
    const size = 'size' in collection ? collection.size : collection.length;
    return Math.trunc(this.next() * size);
  }

  oneOf<T>(...array: T[]): T {
    return elementAt(array, Math.trunc(this.next() * array.length));
  }

  // 只对应原版参数是数组的调用。原版传 ArrayList、HashSet 的要用 elementOfCollection，否则空的时候会抛错而不是返回 null。
  element<T>(array: readonly T[], max = array.length): T {
    return elementAt(array, Math.trunc(this.next() * max));
  }

  elementOfCollection<T>(collection: Iterable<T>): T | null {
    const array = [...collection];
    return array.length > 0 ? elementAt(array, this.Int(array.length)) : null;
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
