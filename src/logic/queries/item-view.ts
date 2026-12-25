// 把一件物品换成界面要的普通数据。
// 对应 [ItemSlot.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/ItemSlot.java#item,TXT_STRENGTH,TXT_TYPICAL_STR,TXT_LEVEL,TXT_CURSED)、[WndBag.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndBag.java#item:313-313,item:354-400) 和 [WndItem.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndItem.java#WndItem)。

import { Wand } from '@logic/items/wands/Wand';
import { capitalizeShown } from '@shared/i18n';
import type { ItemLook, ItemRef } from '@logic/GameEvent';
import type { Item } from '@logic/items/Item';
import { Dungeon } from '@logic/Dungeon';
import { itemRef } from '@logic/item-refs';
import { itemSubject } from '@logic/queries/subject';
import { Armor } from '@logic/items/armor/Armor';
import { MeleeWeapon } from '@logic/items/weapon/melee/MeleeWeapon';
import { Weapon } from '@logic/items/weapon/Weapon';

export interface ItemView {
  readonly ref: ItemRef;
  readonly look: ItemLook;
  /** toString()，带等级和数量 */
  readonly name: string;
  /** 不带等级和数量的名字：name()。排行榜的装备页用 */
  readonly plainName: string;
  /** 左上角的字：status() */
  readonly topLeft: string | null;
  /** 右上角的力量要求 */
  readonly strength: {
    readonly text: string;
    readonly tone: 'normal' | 'degraded' | 'warning';
  } | null;
  /** 右下角的等级 */
  readonly level: {
    readonly text: string;
    readonly tone: 'upgraded' | 'warning' | 'degraded';
  } | null;
  readonly equipped: boolean;
  /** 玩家看得出它坏了：和 toString() 写「损坏」的条件一样 */
  readonly broken: boolean;
  /** 背包格子的底色 */
  readonly mark: 'cursed' | 'unidentified' | null;
  /** 0 到 1，不能升级或者等级未知时是 null。背包格子另外还要主人活着才画，见 BagsView.ownerAlive */
  readonly durability: number | null;
  readonly hasDefaultAction: boolean;
}

export type TitleTone = 'normal' | 'degraded' | 'upgraded' | 'broken';

export interface ItemDetails {
  readonly item: ItemView;
  readonly title: string;
  readonly titleTone: TitleTone;
  readonly info: string;
  /** 英雄死了就是空的 */
  readonly actions: readonly string[];
  readonly defaultAction: string | null;
  /** wiki 链接指到什么，见 subject.ts */
  readonly subject: string;
}

function strengthOf(item: Item): ItemView['strength'] {
  if (!(item instanceof Armor) && !(item instanceof Weapon)) {
    return null;
  }
  // 投掷武器不用鉴定就写实际的力量要求。
  if (item.levelKnown || (item instanceof Weapon && !(item instanceof MeleeWeapon))) {
    return { text: `:${item.STR}`, tone: item.STR > Dungeon.hero.STR() ? 'degraded' : 'normal' };
  }
  if (item instanceof Armor || item instanceof MeleeWeapon) {
    return { text: `${item.typicalSTR()}?`, tone: 'warning' };
  }
  return null;
}

function levelOf(item: Item): ItemView['level'] {
  const level = item.visiblyUpgraded();
  // 没鉴定等级而知道有诅咒时，原版写的是空字符串。
  if (!item.levelKnown || (level === 0 && !item.visiblyCursed())) {
    return null;
  }
  let tone: 'upgraded' | 'warning' | 'degraded' = 'degraded';
  if (level > 0) {
    tone = item.isBroken() ? 'warning' : 'upgraded';
  }
  return { text: level < 0 ? String(level) : `+${level}`, tone };
}

function markOf(item: Item): ItemView['mark'] {
  if (item.visiblyCursed()) {
    return 'cursed';
  }
  return item.isIdentified() ? null : 'unidentified';
}

function durabilityOf(item: Item): number | null {
  if (!item.isUpgradable() || !item.levelKnown) {
    return null;
  }
  return Math.min(Math.max(item.durability() / item.maxDurability(), 0), 1);
}

export function viewOf(item: Item): ItemView {
  return {
    ref: itemRef(item),
    look: item.look(),
    name: item.toString(),
    plainName: item.name(),
    topLeft: item.status(),
    strength: strengthOf(item),
    level: levelOf(item),
    equipped: item.isEquipped(Dungeon.hero),
    // 法杖没鉴定等级时名字里也写损坏（Wand.toString）。
    broken: item instanceof Wand ? item.isBroken() : item.visiblyBroken(),
    mark: markOf(item),
    durability: durabilityOf(item),
    hasDefaultAction: item.defaultAction !== null,
  };
}

// 物品窗口、卖的东西、查看物品堆时标题的颜色。
export function titleToneOf(item: Item): TitleTone {
  if (!item.levelKnown || item.level() === 0) {
    return 'normal';
  }
  if (item.level() < 0) {
    return 'degraded';
  }
  return item.isBroken() ? 'broken' : 'upgraded';
}

export function detailsOf(item: Item): ItemDetails {
  return {
    item: viewOf(item),
    title: capitalizeShown(item.toString()),
    titleTone: titleToneOf(item),
    info: item.info(),
    actions: Dungeon.hero.isAlive() ? item.actions(Dungeon.hero) : [],
    defaultAction: item.defaultAction,
    subject: itemSubject(item),
  };
}
