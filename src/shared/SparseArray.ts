// 对应 [SparseArray.java](/pd.ignore/original/PD-classes/com/watabou/utils/SparseArray.java#SparseArray,keyArray,values)。
// 原版继承 android.util.SparseArray。这里没有那个父类，游戏用到的继承方法 get、put、remove、delete、clear、size、valueAt 直接写在类里。

export class SparseArray<T> {
  // 两个数组下标对应，键按升序排列。
  private readonly sortedKeys: number[] = [];
  private readonly sortedValues: T[] = [];

  // 返回第一个大于等于 key 的键的下标，没有时返回键的个数。
  private lowerBound(key: number): number {
    let low = 0;
    let high = this.sortedKeys.length;
    while (low < high) {
      const middle = (low + high) >>> 1;
      if ((this.sortedKeys[middle] ?? Infinity) < key) {
        low = middle + 1;
      } else {
        high = middle;
      }
    }
    return low;
  }

  get(key: number): T | null {
    const i = this.lowerBound(key);
    return this.sortedKeys[i] === key ? (this.sortedValues[i] ?? null) : null;
  }

  put(key: number, value: T): void {
    const i = this.lowerBound(key);
    if (this.sortedKeys[i] === key) {
      this.sortedValues[i] = value;
    } else {
      this.sortedKeys.splice(i, 0, key);
      this.sortedValues.splice(i, 0, value);
    }
  }

  delete(key: number): void {
    const i = this.lowerBound(key);
    if (this.sortedKeys[i] === key) {
      this.sortedKeys.splice(i, 1);
      this.sortedValues.splice(i, 1);
    }
  }

  remove(key: number): void {
    this.delete(key);
  }

  clear(): void {
    this.sortedKeys.length = 0;
    this.sortedValues.length = 0;
  }

  size(): number {
    return this.sortedKeys.length;
  }

  valueAt(index: number): T {
    const value = this.sortedValues[index];
    if (value === undefined) {
      throw new RangeError(`SparseArray：下标 ${index} 越界，元素个数是 ${this.size()}。`);
    }
    return value;
  }

  keyArray(): number[] {
    return [...this.sortedKeys];
  }

  values(): T[] {
    return [...this.sortedValues];
  }
}
