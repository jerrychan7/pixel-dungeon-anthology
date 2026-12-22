// 对应 [Utils.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/utils/Utils.java#Utils,capitalize,format,VOWELS,indefinite)。

export type FormatArgument = string | number | null;

// 按一个占位符把参数转成文本。原版用 Java 的 String.format；游戏的字符串里只有 %s、%d、%+d，这里只支持这三种。
function formatArgument(placeholder: string, value: FormatArgument): string {
  if (placeholder === '%s' || value === null) {
    return String(value);
  }
  if (typeof value !== 'number' || !Number.isInteger(value)) {
    throw new TypeError(`Utils.format：${placeholder} 需要整数，收到的是 ${value}。`);
  }
  return placeholder === '%+d' && value >= 0 ? `+${value}` : String(value);
}

export class Utils {
  public static readonly VOWELS = 'aoeiu';

  static capitalize(str: string): string {
    if (str.length === 0) {
      throw new RangeError('Utils.capitalize：字符串是空的，没有第一个字符。');
    }
    const first = str.charAt(0);
    const upper = first.toUpperCase();
    // Java 转换单个字符，结果总是一个字符。JavaScript 可能得到多个，例如 ß 变成 SS，这时保留原字符。
    // 少数希腊字母的结果仍和 Java 不同，游戏文本里没有。
    return (upper.length === 1 ? upper : first) + str.slice(1);
  }

  static format(format: string, ...args: FormatArgument[]): string {
    let used = 0;
    return format.replace(/%(?:s|d|\+d)?/g, (placeholder) => {
      if (placeholder === '%') {
        throw new RangeError(`Utils.format：只支持 %s、%d、%+d，文本是「${format}」。`);
      }
      const value = args[used];
      if (value === undefined) {
        throw new RangeError(`Utils.format：参数不够，文本是「${format}」。`);
      }
      used += 1;
      return formatArgument(placeholder, value);
    });
  }

  static indefinite(noun: string): string {
    if (noun.length === 0) {
      return 'a';
    }
    return (Utils.VOWELS.includes(noun.charAt(0).toLowerCase()) ? 'an ' : 'a ') + noun;
  }
}
