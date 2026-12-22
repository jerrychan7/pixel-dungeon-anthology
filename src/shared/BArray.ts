// 对应 [BArray.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/utils/BArray.java#BArray,and,or,not,is,isOneOf,isNot,isNotOneOf)。

function newBooleanArray(length: number): boolean[] {
  const result: boolean[] = [];
  for (let i = 0; i < length; i += 1) {
    result.push(false);
  }
  return result;
}

// 原版按 a.length 逐个读 b[i]、写 result[i]，b 或 result 比 a 短时 Java 会越界抛异常。
// JavaScript 里读到 undefined 会静默算下去，写 result 时数组会被自动加长，都不报错，
// 所以运行前先比较长度，不够就抛错。actual 传 undefined 表示没传这个数组（result 为 null），不用检查。
function checkLength(
  method: string,
  array: string,
  required: number,
  actual: number | undefined,
): void {
  if (actual !== undefined && actual < required) {
    throw new RangeError(
      `BArray.${method}：${array} 的长度是 ${actual}，比需要的长度 ${required} 短。`,
    );
  }
}

export class BArray {
  static and(a: readonly boolean[], b: readonly boolean[], result: boolean[] | null): boolean[] {
    const length = a.length;
    checkLength('and', 'b', length, b.length);
    checkLength('and', 'result', length, result?.length);
    const output = result ?? newBooleanArray(length);
    for (let i = 0; i < length; i += 1) {
      output[i] = a[i] === true && b[i] === true;
    }
    return output;
  }

  static or(a: readonly boolean[], b: readonly boolean[], result: boolean[] | null): boolean[] {
    const length = a.length;
    checkLength('or', 'b', length, b.length);
    checkLength('or', 'result', length, result?.length);
    const output = result ?? newBooleanArray(length);
    for (let i = 0; i < length; i += 1) {
      output[i] = a[i] === true || b[i] === true;
    }
    return output;
  }

  static not(a: readonly boolean[], result: boolean[] | null): boolean[] {
    const length = a.length;
    checkLength('not', 'result', length, result?.length);
    const output = result ?? newBooleanArray(length);
    for (let i = 0; i < length; i += 1) {
      output[i] = a[i] !== true;
    }
    return output;
  }

  static is(a: readonly number[], result: boolean[] | null, v1: number): boolean[] {
    const length = a.length;
    checkLength('is', 'result', length, result?.length);
    const output = result ?? newBooleanArray(length);
    for (let i = 0; i < length; i += 1) {
      output[i] = a[i] === v1;
    }
    return output;
  }

  static isOneOf(a: readonly number[], result: boolean[] | null, ...values: number[]): boolean[] {
    const length = a.length;
    checkLength('isOneOf', 'result', length, result?.length);
    const output = result ?? newBooleanArray(length);
    for (let i = 0; i < length; i += 1) {
      output[i] = false;
      for (let j = 0; j < values.length; j += 1) {
        if (a[i] === values[j]) {
          output[i] = true;
          break;
        }
      }
    }
    return output;
  }

  static isNot(a: readonly number[], result: boolean[] | null, v1: number): boolean[] {
    const length = a.length;
    checkLength('isNot', 'result', length, result?.length);
    const output = result ?? newBooleanArray(length);
    for (let i = 0; i < length; i += 1) {
      output[i] = a[i] !== v1;
    }
    return output;
  }

  static isNotOneOf(
    a: readonly number[],
    result: boolean[] | null,
    ...values: number[]
  ): boolean[] {
    const length = a.length;
    checkLength('isNotOneOf', 'result', length, result?.length);
    const output = result ?? newBooleanArray(length);
    for (let i = 0; i < length; i += 1) {
      output[i] = true;
      for (let j = 0; j < values.length; j += 1) {
        if (a[i] === values[j]) {
          output[i] = false;
          break;
        }
      }
    }
    return output;
  }
}
