// 背包和提问写成普通数据。只经 GameQueries 读。全新编写。

import { GameQueries } from '@logic/GameQueries';
import type { BagMode, Question } from '@logic/questions';
import type { ItemView } from '@logic/queries/item-view';
import type { BagKind } from '@logic/queries/windows';
import type { Memory } from './memory';
import type { BagItem, QuestionView } from './types';

function bagItemOf(memory: Memory, view: ItemView, bag: BagKind | null): BagItem {
  const details = GameQueries.itemDetails(view.ref);
  const defaultAction = details?.defaultAction ?? null;
  const actions = details?.actions ?? [];
  return {
    id: memory.itemNumber(view.ref),
    name: view.name,
    quantity: GameQueries.itemQuantity(view.ref),
    bag,
    // 默认动作排第一，其余保持原次序。
    actions: actions.toSorted((a, b) => Number(b === defaultAction) - Number(a === defaultAction)),
    defaultAction,
    mark: view.mark,
  };
}

/** 身上穿的和各个包里的物品 */
export function bagItems(memory: Memory): BagItem[] {
  const { equipped, bags } = GameQueries.bags();
  return [
    ...equipped.flatMap((view) => (view === null ? [] : [bagItemOf(memory, view, null)])),
    ...bags.flatMap((bag) => bag.items.map((view) => bagItemOf(memory, view, bag.kind))),
  ];
}

/** 编号已经失效时返回 null。info 是物品说明 */
export function bagItem(
  memory: Memory,
  id: number,
): { readonly item: BagItem; readonly info: string } | null {
  const item = bagItems(memory).find((one) => one.id === id);
  const ref = memory.itemOfNumber(id);
  const details = ref === null ? null : GameQueries.itemDetails(ref);
  return item === undefined || details === null ? null : { item, info: details.info };
}

/** 一行列出身上的物品：编号和名字 */
export function carriedList(memory: Memory): string {
  return bagItems(memory)
    .map((item) => `${item.id} ${item.name}`)
    .join('; ');
}

function selectable(memory: Memory, mode: BagMode, wandClass?: string): BagItem[] {
  return bagItems(memory).filter((item) => {
    const ref = memory.itemOfNumber(item.id);
    return ref !== null && GameQueries.isSelectable(ref, mode, wandClass);
  });
}

export function questionView(memory: Memory, question: Question | null): QuestionView | null {
  if (question === null) {
    return null;
  }
  switch (question.kind) {
    case 'cell':
      return { kind: 'cell', prompt: question.prompt };
    case 'item':
      return {
        kind: 'item',
        title: question.title,
        items: selectable(memory, question.mode, question.wandClass),
      };
    case 'reforge':
      // 铁匠的窗口打开背包时只许选能升级的物品，问题本身没有标题。
      return { kind: 'reforge', title: 'reforge', items: selectable(memory, 'upgradeable') };
    case 'dialog':
      return {
        kind: 'dialog',
        text: [question.title, question.text].filter((part) => part !== '').join(' | '),
        options: question.options.map(({ label, enabled }) => ({ label, enabled })),
        closable: question.closable,
      };
  }
}
