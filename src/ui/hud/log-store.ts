// 日志的段落。跨楼层保留，开新局和读档时调用 wipe。
// 对应 [GameLog.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/GameLog.java#GameLog,recreateLines,destroy,wipe)。

import { GLog, type LogMessage } from '@logic/GLog';
import type { Listener } from '@shared/Signal';
import { createSignal } from 'solid-js';
import {
  appendLine,
  breakLine,
  EMPTY_LOG,
  reopenLine,
  retell,
  written,
  type LogState,
  type Received,
} from './log-lines';

/**
 * 换语言时重写日志用的消息最多留这么多条。日志最多显示 3 行，一行放不下几条，留下的比显示着的多：
 * 换成文字短的语言以后，原来挤出去的句子还能重新排进 3 行。
 */
export const MAX_RECEIVED = 40;

let state: LogState = EMPTY_LOG;
let received: readonly Received[] = [];
// 上一条消息以后有没有换段。不用 state.open 代替：段落全被挤掉时它也是 false，换一种语言重写时
// 那些段落可能还在。
let broken = false;
// 画面上现在有没有量行数用的日志元素。
let onScreen = false;
// 换语言时画面上没有日志元素，行数还没量过。
let unmeasured = false;
const [entries, setEntries] = createSignal(state.entries);
// 界面量好以前按一行算。
let measure: (text: string) => number = () => 1;

export const logEntries = entries;

function rewriteAll(): void {
  const rewritten = retell(received, measure);
  state = { entries: rewritten.entries, open: !broken && rewritten.entries.length > 0 };
  setEntries(() => state.entries);
}

/** 换了语言以后调用：已经写着的句子按新语言重写，行数重新算。 */
export function retellLog(): void {
  unmeasured = !onScreen;
  rewriteAll();
}

/** 画面上的日志元素建好时登记怎样量行数。返回元素拆掉时调用的函数。 */
export function measureLogOnScreen(linesOf: (text: string) => number): () => void {
  measure = linesOf;
  onScreen = true;
  if (unmeasured) {
    unmeasured = false;
    rewriteAll();
  }
  return () => {
    // 新的元素已经登记过时不动它的。
    if (measure === linesOf) {
      measure = () => 1;
      onScreen = false;
    }
  };
}

const listener: Listener<LogMessage> = {
  onSignal(message) {
    const line = written(message);
    received = [...received, { line, rewrite: message.rewrite, joins: !broken }].slice(
      -MAX_RECEIVED,
    );
    broken = false;
    state = appendLine(state, line, measure);
    setEntries(() => state.entries);
  },
};

/**
 * 在 enterLevel 之前调用。返回撤销登记的函数。换层后第一条同色的消息接在上一段后面；
 * 开新局和读档要先调用 wipeLog。
 */
export function listenToLog(): () => void {
  state = reopenLine(state);
  broken = false;
  GLog.update.add(listener);
  return () => {
    GLog.update.remove(listener);
  };
}

export function newLogLine(): void {
  state = breakLine(state);
  broken = true;
}

export function wipeLog(): void {
  state = EMPTY_LOG;
  received = [];
  broken = false;
  unmeasured = false;
  setEntries(() => state.entries);
}
