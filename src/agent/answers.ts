// choose N [M] 换成对当前问题的回答。游戏逻辑默认界面只交来合法的回答，这里把不合法的挡下来。全新编写。

import type { ItemRef } from '@logic/GameEvent';
import { GameQueries } from '@logic/GameQueries';
import type { Answer, Question } from '@logic/questions';

type Reply = { readonly answer: Answer } | string;

function dialogReply(question: Extract<Question, { kind: 'dialog' }>, first: number): Reply {
  const option = question.options[first - 1];
  if (option === undefined) {
    return `no option ${first}`;
  }
  return option.enabled ? { answer: { option: first - 1 } } : `option ${first} is disabled`;
}

/** 把 AI 给的物品编号换成游戏的编号 */
type RefOf = (number: number) => ItemRef | null;

function reforgeReply(first: number, second: number | undefined, refOf: RefOf): Reply {
  if (second === undefined) {
    return 'reforge takes two items: choose N M';
  }
  const one = refOf(first);
  const other = refOf(second);
  if (one === null || other === null) {
    return `no item ${one === null ? first : second}`;
  }
  return GameQueries.verifyReforge(one, other) ?? { answer: { items: [one, other] } };
}

function itemReply(
  question: Extract<Question, { kind: 'item' }>,
  number: number,
  refOf: RefOf,
): Reply {
  const item = refOf(number);
  return item !== null && GameQueries.isSelectable(item, question.mode, question.wandClass)
    ? { answer: { item } }
    : `item ${number} cannot be chosen here`;
}

/** choose N [M] 对应的回答；对不上问题时返回原因。 */
export function answerOf(
  question: Question,
  first: number,
  second: number | undefined,
  refOf: RefOf,
): Reply {
  if (second !== undefined && question.kind !== 'reforge') {
    return 'only reforge takes two numbers';
  }
  if (first === 0) {
    // 不能取消的对话传 null 会让游戏抛错停掉
    return question.kind === 'dialog' && !question.closable
      ? 'this question cannot be dismissed; choose an option'
      : { answer: null };
  }
  switch (question.kind) {
    case 'cell':
      return 'the question asks for a cell; use target X Y';
    case 'dialog':
      return dialogReply(question, first);
    case 'item':
      return itemReply(question, first, refOf);
    case 'reforge':
      return reforgeReply(first, second, refOf);
  }
}
