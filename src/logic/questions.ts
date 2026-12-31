// 向玩家提的问题，规则见 [向玩家提问](/docs/architecture/logic-core.md#向玩家提问) 和
// [请玩家选的问题和回答](/docs/research/original/logic-to-view-calls.md#请玩家选的问题和回答)。
// 对应 [WndBag.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndBag.java#Mode)。
// 1.9.2a 的改动见 [WndBag.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/windows/WndBag.java#wandClass)：选法杖时可以只许选一种。

import type { CharLook, ItemLook, ItemRef, QuestionId } from '@logic/GameEvent';
import { cellQuestionReplaced } from '@logic/cell-question-replaced';
import { sendQuestion, sendWithdraw } from '@logic/outside';
import { onReset } from '@logic/reset';

// 选物品时的范围。每种范围能选哪些物品，由 src/logic/items/bag-mode.ts 判断。
export type BagMode =
  | 'all'
  | 'unidentified'
  | 'upgradeable'
  | 'forSale'
  | 'weapon'
  | 'armor'
  | 'enchantable'
  | 'wand'
  | 'seed'
  // 只由界面自己打开的窗口使用，逻辑不拿它提问
  | 'quickslot';

export type Question =
  | { readonly kind: 'cell'; readonly id: QuestionId; readonly prompt: string }
  | {
      readonly kind: 'item';
      readonly id: QuestionId;
      readonly mode: BagMode;
      readonly title: string;
      /** 只在 mode 是 'wand' 时用：只许选这一种法杖和它的子类，值是类的编号（idOfClass）；不写时什么法杖都能选 */
      readonly wandClass?: string;
    }
  | {
      readonly kind: 'dialog';
      readonly id: QuestionId;
      readonly icon: { readonly char: CharLook } | { readonly item: ItemLook } | null;
      readonly title: string;
      /** 不写是普通标题；交易窗口按物品的等级和损坏情况变色 */
      readonly titleTone?: 'degraded' | 'upgraded' | 'broken';
      readonly text: string;
      /** 正文用大两号的字（原版字号 8 而不是 6）。没有图标、有标题的问题不用写，界面本来就用大字 */
      readonly largeText?: boolean;
      readonly options: readonly { readonly label: string; readonly enabled: boolean }[];
      /** 能不能不选就关掉 */
      readonly closable: boolean;
    }
  | { readonly kind: 'reforge'; readonly id: QuestionId; readonly char: CharLook };

/** null 表示没有选就关掉了 */
export type Answer =
  | { readonly cell: number }
  | { readonly option: number }
  | { readonly item: ItemRef }
  | { readonly items: readonly [ItemRef, ItemRef] }
  | null;

// 对联合类型的每一种分别去掉 id。直接写 Omit<Question, 'id'> 只会剩下几种问题共有的字段。
type WithoutId<Q> = Q extends unknown ? Omit<Q, 'id'> : never;
export type QuestionContent = WithoutId<Question>;

interface Open {
  readonly question: Question;
  readonly onAnswer: (answer: Answer) => void;
}

// 还没有回答的问题，按提出的先后排列。
const open = new Map<QuestionId, Open>();
// 只增不减，清空问题表时也不从头数。
let last: QuestionId = 0;

onReset(() => {
  open.clear();
  last = 0;
});

function openCell(): Open | null {
  for (const entry of open.values()) {
    if (entry.question.kind === 'cell') {
      return entry;
    }
  }
  return null;
}

// then 在玩家回答以后执行，没有选就关掉时收到 null。
// 正在请玩家选格子时先结束它：新的问题也是选格子，就只收回旧的，不执行它的后续规则；是别的问题，就取消旧的。
export function ask(content: QuestionContent, then: (answer: Answer) => void): QuestionId {
  if (content.kind === 'cell') {
    withdrawCellQuestion();
  } else if (cancelCellQuestion()) {
    cellQuestionReplaced();
  }
  last += 1;
  const question: Question = { ...content, id: last };
  open.set(question.id, { question, onAnswer: then });
  sendQuestion(question);
  return question.id;
}

// 还没有回答的问题的内容，已经结束的返回 null。
export function questionOf(id: QuestionId): Question | null {
  return open.get(id)?.question ?? null;
}

// 还没有回答的问题，按提出的先后。
export function openQuestions(): Question[] {
  return [...open.values()].map((entry) => entry.question);
}

// 有没有还没回答的问题。
export function hasOpenQuestion(): boolean {
  return open.size > 0;
}

// 收回一个问题，不执行它的后续规则。已经回答过的不做任何事。
export function withdraw(question: QuestionId): void {
  if (open.delete(question)) {
    sendWithdraw(question);
  }
}

// 不是界面回答而结束选格子：先执行它的后续规则，再收回，让界面收起提示。返回原来有没有在选格子。
function endCellQuestion(answer: Answer): boolean {
  const entry = openCell();
  if (entry === null) {
    return false;
  }
  open.delete(entry.question.id);
  entry.onAnswer(answer);
  sendWithdraw(entry.question.id);
  return true;
}

// 取消正在进行的选格子，后续规则收到 null。
export function cancelCellQuestion(): boolean {
  return endCellQuestion(null);
}

// 已经瞄准时再点快捷栏：由逻辑用目标那一格回答正在进行的选格子。
export function answerCellQuestion(cell: number): boolean {
  return endCellQuestion({ cell });
}

// 英雄准备好时调用：只收回正在进行的选格子，不执行它的后续规则。
export function withdrawCellQuestion(): void {
  const entry = openCell();
  if (entry !== null) {
    withdraw(entry.question.id);
  }
}

function fits(question: Question, answer: Answer): boolean {
  if (answer === null) {
    return question.kind !== 'dialog' || question.closable;
  }
  switch (question.kind) {
    case 'cell':
      return 'cell' in answer;
    case 'item':
      return 'item' in answer;
    case 'dialog':
      return 'option' in answer && question.options[answer.option]?.enabled === true;
    case 'reforge':
      return 'items' in answer;
  }
}

// 由 GameInput.answer 调用。编号不在表里时什么也不做，所以回答两次不会出错。
// 回答和问题对不上，说明界面写错了，抛错，问题保留。
export function answerQuestion(question: QuestionId, answer: Answer): void {
  const entry = open.get(question);
  if (entry === undefined) {
    return;
  }
  if (!fits(entry.question, answer)) {
    throw new Error(
      `answerQuestion：${JSON.stringify(answer)} 不能回答 ${JSON.stringify(entry.question)}。`,
    );
  }
  open.delete(question);
  entry.onAnswer(answer);
}

// 离开一层时调用。后续规则不执行，也不通知界面，因为界面这时会拆掉整个画面。
export function clearQuestions(): void {
  open.clear();
}
