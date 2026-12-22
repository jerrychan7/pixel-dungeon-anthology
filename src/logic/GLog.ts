// 对应 [GLog.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/utils/GLog.java#GLog,POSITIVE,NEGATIVE,WARNING,HIGHLIGHT,update,i,p,n,w,h)。
// 原版把消息种类写成文本前面的前缀，由日志窗口拆出来；这里种类和文本分开放。

import { onReset } from '@logic/reset';
import { Signal } from '@shared/Signal';
import { Utils, type FormatArgument } from '@shared/Utils';

export type LogKind = 'info' | 'positive' | 'negative' | 'warning' | 'highlight';

export interface LogMessage {
  readonly kind: LogKind;
  readonly text: string;
}

function send(kind: LogKind, text: string, args: FormatArgument[]): void {
  // 没有参数时不格式化，文本里的百分号原样保留。
  GLog.update.dispatch({ kind, text: args.length > 0 ? Utils.format(text, ...args) : text });
}

export class GLog {
  public static readonly POSITIVE = 'positive';
  public static readonly NEGATIVE = 'negative';
  public static readonly WARNING = 'warning';
  public static readonly HIGHLIGHT = 'highlight';

  // 界面的日志窗口在这里登记监听者。没有监听者时，发出的消息直接丢掉。
  public static readonly update = new Signal<LogMessage>();

  static i(text: string, ...args: FormatArgument[]): void {
    send('info', text, args);
  }

  static p(text: string, ...args: FormatArgument[]): void {
    send(GLog.POSITIVE, text, args);
  }

  static n(text: string, ...args: FormatArgument[]): void {
    send(GLog.NEGATIVE, text, args);
  }

  static w(text: string, ...args: FormatArgument[]): void {
    send(GLog.WARNING, text, args);
  }

  static h(text: string, ...args: FormatArgument[]): void {
    send(GLog.HIGHLIGHT, text, args);
  }
}

onReset(() => {
  GLog.update.removeAll();
});
