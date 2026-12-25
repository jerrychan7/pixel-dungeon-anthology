/** 取数结果里该有的一项。没有取到时抛错，不拿 0 之类的值代替：那样页面会静静地写错。 */
export function must<T>(value: T | null | undefined): T {
  if (value === undefined || value === null) {
    throw new Error('取数结果里缺这一项。');
  }
  return value;
}
