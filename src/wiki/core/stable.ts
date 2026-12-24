// 把取数结果写成文字，用来存进版本库比较，也用来判断两个结果是否相同。

/** 缩进两格的 JSON。写不进 JSON 的值（NaN、Set、类的对象等）会悄悄丢失，所以遇到就抛错。 */
export function stableText(data: unknown): string {
  return JSON.stringify(
    data,
    (key, value: unknown) => {
      const proto: unknown =
        typeof value === 'object' && value !== null ? Object.getPrototypeOf(value) : null;
      const lost =
        value === undefined ||
        typeof value === 'function' ||
        (typeof value === 'number' && !Number.isFinite(value)) ||
        (proto !== null && proto !== Object.prototype && proto !== Array.prototype);
      if (lost) {
        throw new TypeError(`取数结果里的 ${key === '' ? '整个值' : key} 写不进 JSON。`);
      }
      return value;
    },
    2,
  );
}
