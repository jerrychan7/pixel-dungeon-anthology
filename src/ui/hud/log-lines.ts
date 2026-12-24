// 日志怎样合并和丢掉旧段落。
// 对应 [GameLog.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/GameLog.java#MAX_LINES,PUNCTUATION,recreateLines,lastEntry,lastColor,entries,onSignal,newLine,wipe,Entry,text,color)。

import { language, capitalizeShown, textDirection } from '@shared/i18n';
import type { LogKind, LogMessage } from '@logic/GLog';

export const MAX_LINES = 3;

export interface LogEntry {
  readonly kind: LogKind;
  readonly text: string;
  /** 这段文字的语言和书写方向。换了语言以后记不下拼法的段落还是原来的字，照原来的显示。 */
  readonly lang: string;
  readonly dir: 'ltr' | 'rtl';
}

export interface LogState {
  readonly entries: readonly LogEntry[];
  /** 最后一段还能不能接着写 */
  readonly open: boolean;
}

export const EMPTY_LOG: LogState = { entries: [], open: false };

// 希伯来语用直引号。引号前面已经有句末标点才算收尾；别的语言不认直引号。
const HEBREW_QUOTE_END = /[.?!…]\u2069*"\u2069*$/;

// 阿拉伯语、希伯来语的字母。
const OWN_LETTER = /[\p{Script=Arabic}\p{Script=Hebrew}]/u;

/** 结尾不是标点或空格就补一个句点。 */
export function sentence(text: string): string {
  // 中文、日文界面里还没迁的英文句子仍用英文句号。
  const stop =
    /^(zh|ja)/.test(language()) &&
    /\p{Script=Han}|\p{Script=Hiragana}|\p{Script=Katakana}/u.test(text)
      ? '。'
      : '.';
  // ؟ ، ؛ ۔ 是阿拉伯语的问号、逗号、分号、句号。从右往左的语言里标点后面可能还有隔离符。
  const ended =
    /[.,;?! 。，！？；…”“»」』؟،؛۔]\u2069*$/.test(text) ||
    (language() === 'he' && HEBREW_QUOTE_END.test(text));
  const shown = capitalizeShown(text) + (ended ? '' : stop);
  // 从右往左时整句是英文的，两边加隔离符，句末标点才在英文的右端。
  return textDirection() === 'rtl' && !OWN_LETTER.test(shown) && !shown.startsWith('\u2068')
    ? `\u2068${shown}\u2069`
    : shown;
}

// ” 和 … 别的语言也用来收尾，只有跟在中文、日文的字和标点后面时才不加空格。
const NO_SPACE_AFTER =
  /(?:[。！？」』]|……|[\p{scx=Han}\p{scx=Hiragana}\p{scx=Katakana}]…|(?:[。！？…]|\p{Script=Han})”)$/u;

/** 中文句子之间不加空格。 */
function join(before: string, after: string): string {
  return `${before}${NO_SPACE_AFTER.test(before) ? '' : ' '}${after}`.trimStart();
}

/** 一句按某种语言写好、还没接到段落里的话。 */
export type LogLine = LogEntry;

/** 按当前语言把一条消息写成一句话。 */
export function written({ kind, text }: LogMessage): LogLine {
  return { kind, text: sentence(text), lang: language(), dir: textDirection() };
}

/** linesOf 返回这段文字在现在的宽度下占几行。 */
export function appendLine(
  state: LogState,
  line: LogLine,
  linesOf: (text: string) => number,
): LogState {
  const last = state.entries.at(-1);
  // 两种语言的句子不接在一段里。
  const entries =
    state.open &&
    last !== undefined &&
    last.kind === line.kind &&
    last.lang === line.lang &&
    linesOf(last.text) < MAX_LINES
      ? [...state.entries.slice(0, -1), { ...last, text: join(last.text, line.text) }]
      : [...state.entries, line];
  let total = entries.reduce((sum, entry) => sum + linesOf(entry.text), 0);
  while (total > MAX_LINES) {
    total -= linesOf(entries.shift()?.text ?? '');
  }
  return { entries, open: entries.length > 0 };
}

export function appendMessage(
  state: LogState,
  message: LogMessage,
  linesOf: (text: string) => number,
): LogState {
  return appendLine(state, written(message), linesOf);
}

/** 收到过的一条消息。 */
export interface Received {
  /** 收到时按那时的语言写好的话。记不下拼法的消息换语言以后仍用它。 */
  readonly line: LogLine;
  readonly rewrite: LogMessage['rewrite'];
  /** 它和上一条消息之间没有换段。 */
  readonly joins: boolean;
}

/** 按当前语言和现在的宽度，把收到过的消息依次重新写一遍。 */
export function retell(received: readonly Received[], linesOf: (text: string) => number): LogState {
  return received.reduce<LogState>((state, { line, rewrite, joins }) => {
    const retold = rewrite === undefined ? line : written({ kind: line.kind, text: rewrite() });
    const before = { entries: state.entries, open: joins && state.entries.length > 0 };
    return appendLine(before, retold, linesOf);
  }, EMPTY_LOG);
}

export function breakLine(state: LogState): LogState {
  return state.open ? { entries: state.entries, open: false } : state;
}

/** 新画面把留下的段落重新建出来以后，最后一段又能接着写。 */
export function reopenLine(state: LogState): LogState {
  return !state.open && state.entries.length > 0 ? { entries: state.entries, open: true } : state;
}
