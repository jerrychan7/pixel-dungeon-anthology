// use 和 attack 都要用的两件事：按编号找身上的物品、回答提问。全新编写。

import type { ItemRef } from '@logic/GameEvent';
import { GameQueries } from '@logic/GameQueries';
import type { Answer, Question } from '@logic/questions';
import { carriedList } from './bag';
import type { ExecuteContext } from './situation';

export function respond(context: ExecuteContext, question: Question, answer: Answer): void {
  context.port.answer(question.id, answer);
  context.answered(question.id);
}

/** AI 给的物品编号换成身上的那一件；没有时是说明 */
export function numberedItem(
  context: ExecuteContext,
  number: number,
): { readonly ref: ItemRef } | string {
  const ref = context.memory.itemOfNumber(number);
  return ref !== null && carried(ref)
    ? { ref }
    : `no item ${number}; you have: ${carriedList(context.memory)}`;
}

/** 物品还在身上 */
export function carried(item: ItemRef): boolean {
  const { equipped, bags } = GameQueries.bags();
  return [...equipped, ...bags.flatMap((bag) => bag.items)].some((one) => one?.ref === item);
}
