// 对应 [GLog.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/utils/GLog.java#GLog,POSITIVE,NEGATIVE,WARNING,HIGHLIGHT,update,i,p,n,w,h)。
// 原版把消息种类写成文本前面的前缀，由日志窗口拆出来；这里种类和文本分开放。

import { onReset } from '@logic/reset';
import { recordText } from '@shared/i18n';
import { Signal } from '@shared/Signal';
import { Utils, type FormatArgument } from '@shared/Utils';

export type LogKind = 'info' | 'positive' | 'negative' | 'warning' | 'highlight';

export interface LogMessage {
  readonly kind: LogKind;
  readonly text: string;
  /** 按调用时的语言重新拼这句话；名字和数字是发消息那一刻的。记不下来时没有这一项。 */
  readonly rewrite?: () => string;
}

// write 在这里执行两次：一次得到现在要显示的文字，一次记下用了哪些词条（见 recordText）。所以
// write 只能取词和拼字符串。随机挑台词、改状态、发别的日志这些事要在调用 GLog 之前做完。
let writing = false;

function send(kind: LogKind, write: () => string, args: FormatArgument[]): void {
  // 没有参数时不格式化，文本里的百分号原样保留。
  const filled = (source: () => string): string =>
    args.length > 0 ? Utils.format(source(), ...args) : source();
  // write 里再发日志时，里面那条会在记拼法的途中执行，界面收到的是记号。
  if (writing) {
    throw new Error('写日志的函数里不能再调用 GLog。');
  }
  writing = true;
  let text: string;
  let recorded: () => string;
  try {
    text = filled(write);
    recorded = recordText(write);
  } finally {
    writing = false;
  }
  const rewrite = (): string => filled(recorded);
  // 按记下的拼法在当前语言里拼不回原句时不记，日志里一直留着原句。
  GLog.update.dispatch(rewrite() === text ? { kind, text, rewrite } : { kind, text });
}

export class GLog {
  public static readonly POSITIVE = 'positive';
  public static readonly NEGATIVE = 'negative';
  public static readonly WARNING = 'warning';
  public static readonly HIGHLIGHT = 'highlight';

  // 界面的日志窗口在这里登记监听者。没有监听者时，发出的消息直接丢掉。
  public static readonly update = new Signal<LogMessage>();

  static i(write: () => string, ...args: FormatArgument[]): void {
    send('info', write, args);
  }

  static p(write: () => string, ...args: FormatArgument[]): void {
    send(GLog.POSITIVE, write, args);
  }

  static n(write: () => string, ...args: FormatArgument[]): void {
    send(GLog.NEGATIVE, write, args);
  }

  static w(write: () => string, ...args: FormatArgument[]): void {
    send(GLog.WARNING, write, args);
  }

  static h(write: () => string, ...args: FormatArgument[]): void {
    send(GLog.HIGHLIGHT, write, args);
  }
}

onReset(() => {
  GLog.update.removeAll();
});
