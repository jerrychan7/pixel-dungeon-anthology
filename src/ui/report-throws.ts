// 界面调规则代码的地方抛错时报告出去。窗口和按钮的点击不在游戏帧里，不这样做错误只出现在控制台。新写的。

/** 返回 target 的替身：方法抛错时先调用 report，错误照样抛给调用的地方。 */
export function reportThrows<T extends object>(target: T, report: (error: unknown) => void): T {
  return new Proxy(target, {
    get(object, key) {
      const value: unknown = Reflect.get(object, key);
      if (typeof value !== 'function') {
        return value;
      }
      return (...args: unknown[]): unknown => {
        try {
          return Reflect.apply(value, object, args);
        } catch (error) {
          report(error);
          throw error;
        }
      };
    },
  });
}
