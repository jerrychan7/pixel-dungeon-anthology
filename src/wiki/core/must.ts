/** 取数结果里按编号、等级取一项，取不到时抛错。 */
export function must<T>(value: T | undefined): T {
  if (value === undefined) {
    throw new Error('取数结果里缺这一项。');
  }
  return value;
}
