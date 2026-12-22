// 日志怎样合并和丢掉旧段落。
// 对应 [GameLog.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/GameLog.java#MAX_LINES,PUNCTUATION,recreateLines,lastEntry,lastColor,entries,onSignal,newLine,wipe,Entry,text,color)。

import type { LogKind, LogMessage } from '@logic/GLog';
import { Utils } from '@shared/Utils';

export const MAX_LINES = 3;

export interface LogEntry {
  readonly kind: LogKind;
  readonly text: string;
}

export interface LogState {
  readonly entries: readonly LogEntry[];
  /** 最后一段还能不能接着写 */
  readonly open: boolean;
}

export const EMPTY_LOG: LogState = { entries: [], open: false };

/** 结尾不是标点或空格就补一个句点。 */
export function sentence(text: string): string {
  return Utils.capitalize(text) + (/[.,;?! ]$/.test(text) ? '' : '.');
}

/** linesOf 返回这段文字在现在的宽度下占几行。 */
export function appendMessage(
  state: LogState,
  message: LogMessage,
  linesOf: (text: string) => number,
): LogState {
  const text = sentence(message.text);
  const last = state.entries.at(-1);
  const entries =
    state.open && last !== undefined && last.kind === message.kind && linesOf(last.text) < MAX_LINES
      ? [
          ...state.entries.slice(0, -1),
          { kind: last.kind, text: `${last.text} ${text}`.trimStart() },
        ]
      : [...state.entries, { kind: message.kind, text }];
  let total = entries.reduce((sum, entry) => sum + linesOf(entry.text), 0);
  while (total > MAX_LINES) {
    total -= linesOf(entries.shift()?.text ?? '');
  }
  return { entries, open: entries.length > 0 };
}

export function breakLine(state: LogState): LogState {
  return state.open ? { entries: state.entries, open: false } : state;
}

/** 新画面把留下的段落重新建出来以后，最后一段又能接着写。 */
export function reopenLine(state: LogState): LogState {
  return !state.open && state.entries.length > 0 ? { entries: state.entries, open: true } : state;
}
