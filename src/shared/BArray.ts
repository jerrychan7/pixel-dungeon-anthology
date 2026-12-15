// 对应 [BArray.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/utils/BArray.java#BArray,and,or,not,is,isOneOf,isNot,isNotOneOf)。

function newBooleanArray(length: number): boolean[] {
  const result: boolean[] = [];
  for (let i = 0; i < length; i += 1) {
    result.push(false);
  }
  return result;
}

export class BArray {
  static and(a: boolean[], b: boolean[], result: boolean[] | null): boolean[] {
    const length = a.length;
    const output = result ?? newBooleanArray(length);
    for (let i = 0; i < length; i += 1) {
      output[i] = a[i] === true && b[i] === true;
    }
    return output;
  }

  static or(a: boolean[], b: boolean[], result: boolean[] | null): boolean[] {
    const length = a.length;
    const output = result ?? newBooleanArray(length);
    for (let i = 0; i < length; i += 1) {
      output[i] = a[i] === true || b[i] === true;
    }
    return output;
  }

  static not(a: boolean[], result: boolean[] | null): boolean[] {
    const length = a.length;
    const output = result ?? newBooleanArray(length);
    for (let i = 0; i < length; i += 1) {
      output[i] = a[i] !== true;
    }
    return output;
  }

  static is(a: number[], result: boolean[] | null, v1: number): boolean[] {
    const length = a.length;
    const output = result ?? newBooleanArray(length);
    for (let i = 0; i < length; i += 1) {
      output[i] = a[i] === v1;
    }
    return output;
  }

  static isOneOf(a: number[], result: boolean[] | null, ...values: number[]): boolean[] {
    const length = a.length;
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

  static isNot(a: number[], result: boolean[] | null, v1: number): boolean[] {
    const length = a.length;
    const output = result ?? newBooleanArray(length);
    for (let i = 0; i < length; i += 1) {
      output[i] = a[i] !== v1;
    }
    return output;
  }

  static isNotOneOf(a: number[], result: boolean[] | null, ...values: number[]): boolean[] {
    const length = a.length;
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
