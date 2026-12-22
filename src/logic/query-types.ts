// GameQueries 返回给界面的数据形状，只有普通数据。各项的来历见
// [GameQueries 还缺哪些查询](/docs/research/html-ui.md#gamequeries-还缺哪些查询)。

import type { ItemLook, ItemRef } from '@logic/GameEvent';

export interface ItemView {
  readonly ref: ItemRef;
  readonly look: ItemLook;
  /** 带等级和数量 */
  readonly name: string;
  /** status()，例如数量、充能 */
  readonly topLeft: string | null;
  readonly strength: {
    readonly text: string;
    readonly tone: 'normal' | 'degraded' | 'warning';
  } | null;
  readonly level: {
    readonly text: string;
    readonly tone: 'upgraded' | 'warning' | 'degraded';
  } | null;
  readonly equipped: boolean;
  /** 背包格子的底色 */
  readonly mark: 'cursed' | 'unidentified' | null;
  /** 0 到 1，不显示时是 null */
  readonly durability: number | null;
  readonly hasDefaultAction: boolean;
}

export interface ItemDetails {
  readonly item: ItemView;
  readonly titleTone: 'normal' | 'degraded' | 'upgraded' | 'broken';
  readonly info: string;
  /** 英雄死了就是空的 */
  readonly actions: readonly string[];
  readonly defaultAction: string | null;
}
