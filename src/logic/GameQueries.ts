// 给界面查询用，不改变任何东西，不取随机数，返回普通数据。各组查询在 queries/ 下。约定见 [两边各实现什么](/docs/research/original/logic-to-view-calls.md#两边各实现什么)。

import { t } from '@logic/i18n';
import type { Badge } from '@content/Badge';
import type { HeroClass } from '@logic/actors/hero/HeroClass';
import type { CharRef, ItemRef } from '@logic/GameEvent';
import type { BagMode } from '@logic/questions';
import { openQuestions } from './questions';
import type { ItemDetails } from '@logic/queries/item-view';
import { Blacksmith } from '@logic/actors/mobs/npcs/Blacksmith';
import { Dungeon } from '@logic/Dungeon';
import { itemOf, itemRef } from '@logic/item-refs';
import { isSelectable } from '@logic/items/bag-mode';
import * as cells from '@logic/queries/describe-cell';
import * as huds from '@logic/queries/hud';
import * as knowns from '@logic/queries/known';
import { detailsOf } from '@logic/queries/item-view';
import * as records from '@logic/queries/records';
import * as windows from '@logic/queries/windows';
import { hasOpenQuestion } from '@logic/questions';
import { isAnimating } from '@logic/waits';

// 每一项都写成方法，加载这个文件时不取别的文件里的东西。
export const GameQueries = {
  hud(): huds.HudView {
    return huds.hud();
  },
  heroBuffs(): huds.BuffView[] {
    return huds.heroBuffs();
  },
  /** 有没有还没回答的问题 */
  isAsking(): boolean {
    return hasOpenQuestion();
  },
  /** 这个职业有游戏文件，但是读不出摘要；现在读不了文件时也是真 */
  isGameDamaged(heroClass: HeroClass): boolean {
    return records.isGameDamaged(heroClass);
  },
  /** 还有没有没放完的动画 */
  isAnimating(): boolean {
    return isAnimating();
  },
  // 玩家此刻能知道的东西，给 src/agent/ 用，见 queries/known.ts。
  known(): knowns.Known {
    return knowns.known();
  },
  charSeen(ref: CharRef): ReturnType<typeof knowns.charSeen> {
    return knowns.charSeen(ref);
  },
  describeKnownCell(cell: number): knowns.KnownCellInfo {
    return knowns.describeKnownCell(cell);
  },
  shotAt(cell: number): knowns.Shot {
    return knowns.shotAt(cell);
  },
  // 编号已经失效时返回 null。
  itemUse(ref: ItemRef): knowns.ItemUse | null {
    return knowns.itemUse(ref);
  },
  // 看得见又相邻的敌人，次序和 visibleEnemies 一样。
  adjacentEnemies(): huds.EnemyView[] {
    return huds.adjacentEnemies();
  },
  // 第几个看得见的敌人，按个数取余；没有敌人时返回 null。
  visibleEnemy(index: number): CharRef | null {
    return huds.visibleEnemy(index);
  },
  /** 英雄的角色编号，和事件里的编号对得上 */
  heroChar(): CharRef {
    return huds.heroChar();
  },
  quickslots(): ReturnType<typeof huds.quickslots> {
    return huds.quickslots();
  },
  bags(): windows.BagsView {
    return windows.bags();
  },
  describeCell(cell: number): cells.CellView {
    return cells.describeCell(cell);
  },
  heroSheet(): windows.HeroSheetView {
    return windows.heroSheet();
  },
  catalogue(kind: 'potions' | 'scrolls'): windows.CatalogueEntry[] {
    return windows.catalogue(kind);
  },
  journal(): windows.JournalEntry[] {
    return windows.journal();
  },
  /** 还没回答的问题，按提出的先后。中途接上的一方用它补上错过的提问 */
  openQuestions: () => openQuestions(),
  currentGame(): windows.CurrentGameView {
    return windows.currentGame();
  },
  savedGame(heroClass: HeroClass): records.SavedGameView | null {
    return records.savedGame(heroClass);
  },
  classInfo(heroClass: HeroClass): records.ClassInfoView {
    return records.classInfo(heroClass);
  },
  isBadgeUnlocked(badge: Badge): boolean {
    return records.isBadgeUnlocked(badge);
  },
  badges(which: 'global' | 'local'): records.BadgeView[] {
    return records.badges(which);
  },
  rankings(): records.RankingsView {
    return records.rankings();
  },

  // 编号已经失效时返回 null。
  itemDetails(ref: ItemRef): ItemDetails | null {
    const item = itemOf(ref);
    return item === null ? null : detailsOf(item);
  },

  // 这一堆有几个；编号已经失效时返回 0。
  itemQuantity(ref: ItemRef): number {
    return itemOf(ref)?.quantity() ?? 0;
  },

  // 身上所有物品的编号，含穿着的和包里的袋子里的
  carriedItems(): ItemRef[] {
    return [...Dungeon.hero.belongings].map(itemRef);
  },

  // 这件物品在选物品的窗口里能不能选；编号已经失效时返回 false。
  isSelectable(ref: ItemRef, mode: BagMode, wandClass?: string): boolean {
    const item = itemOf(ref);
    return item !== null && isSelectable(item, mode, wandClass);
  },

  // 两件物品能不能重铸：不能时返回原因，能时返回 null。
  verifyReforge(first: ItemRef, second: ItemRef): string | null {
    const item1 = itemOf(first);
    const item2 = itemOf(second);
    if (item1 === null || item2 === null) {
      return t('GameQueries.itemGone');
    }
    return Blacksmith.verify(item1, item2);
  },
};
