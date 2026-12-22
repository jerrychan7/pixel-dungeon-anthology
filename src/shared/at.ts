function outOfRange(array: readonly unknown[], index: number): RangeError {
  return new RangeError(`下标 ${index} 越界，数组长度是 ${array.length}。`);
}

// 读数组的一项。越界时 Java 抛异常，JavaScript 得到 undefined，所以在这里抛错。
export function at<T>(array: readonly T[], index: number): T {
  const value = array[index];
  if (value === undefined) {
    throw outOfRange(array, index);
  }
  return value;
}

// 写数组的一项。越界时 Java 抛异常，JavaScript 会把数组加长，所以在这里抛错。
export function setAt<T>(array: T[], index: number, value: T): void {
  if (!Number.isInteger(index) || index < 0 || index >= array.length) {
    throw outOfRange(array, index);
  }
  array[index] = value;
}

// 原版紧接着会抛空指针的地方用它：没有值时抛错，有值时原样返回。
export function present<T>(value: T | null | undefined, what: string): T {
  if (value === null || value === undefined) {
    throw new TypeError(`${what}：没有值。`);
  }
  return value;
}
