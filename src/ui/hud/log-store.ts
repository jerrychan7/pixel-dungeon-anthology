// 日志的段落。跨楼层保留，开新局和读档时调用 wipe。
// 对应 [GameLog.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/GameLog.java#GameLog,recreateLines,destroy,wipe)。

import { GLog, type LogMessage } from '@logic/GLog';
import type { Listener } from '@shared/Signal';
import { createSignal } from 'solid-js';
import { appendMessage, breakLine, EMPTY_LOG, reopenLine, type LogState } from './log-lines';

let state: LogState = EMPTY_LOG;
const [entries, setEntries] = createSignal(state.entries);
// 界面量好以前按一行算。
let measure: (text: string) => number = () => 1;

export const logEntries = entries;

export function measureLogWith(linesOf: (text: string) => number): void {
  measure = linesOf;
}

const listener: Listener<LogMessage> = {
  onSignal(message) {
    state = appendMessage(state, message, measure);
    setEntries(() => state.entries);
  },
};

/**
 * 在 enterLevel 之前调用。返回撤销登记的函数。换层后第一条同色的消息接在上一段后面；
 * 开新局和读档要先调用 wipeLog。
 */
export function listenToLog(): () => void {
  state = reopenLine(state);
  GLog.update.add(listener);
  return () => {
    GLog.update.remove(listener);
  };
}

export function newLogLine(): void {
  state = breakLine(state);
}

export function wipeLog(): void {
  state = EMPTY_LOG;
  setEntries(() => state.entries);
}
