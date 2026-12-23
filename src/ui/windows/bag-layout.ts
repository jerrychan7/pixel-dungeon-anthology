// 对应 [WndBag.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndBag.java#COLS_P,COLS_L,placeItems,Placeholder,icon:271-283) 里格子的排法和标签的图标。
// 对应 [WndBag.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndBag.java#nCols,placeItem,BagTab,icon,bag)。

import { t } from '@ui/windows/i18n';
import { Icons } from '@content/Icons';
import { ItemSpriteSheet } from '@content/ItemSpriteSheet';
import type { ItemView } from '@logic/queries/item-view';
import type { BagKind, BagsView, BagView } from '@logic/queries/windows';

export const bagColumns = (wide: boolean): 4 | 6 => (wide ? 6 : 4);

/** 窗口外框的宽度，单位是原版像素，给 WindowSpec.width。 */
export const bagWindowWidth = (wide: boolean): number => (wide ? 187 : 130);

export type BagSlot =
  | {
      readonly type: 'item';
      readonly item: ItemView | null;
      /** 空格子上画的占位图 */
      readonly placeholder?: number;
      readonly label?: string;
      /** 小包里装备自己占一行，第一个不是装备的格子从行首开始 */
      readonly newRow?: boolean;
    }
  | { readonly type: 'gold'; readonly item: ItemView };

const EQUIPMENT: readonly (readonly [number, () => string])[] = [
  [ItemSpriteSheet.WEAPON, () => t('WndBag.noWeapon')],
  [ItemSpriteSheet.ARMOR, () => t('WndBag.noArmor')],
  [ItemSpriteSheet.RING, () => t('WndBag.noRing')],
  [ItemSpriteSheet.RING, () => t('WndBag.noRing')],
];

/** 要看的包不在身上时看背包。 */
export function shownBag(view: BagsView, kind: BagKind): BagView {
  const bag = view.bags.find((one) => one.kind === kind) ?? view.bags[0];
  if (bag === undefined) {
    throw new Error('shownBag：身上至少有背包。');
  }
  return bag;
}

/** 四件装备、包里的物品、补满容量的空格；背包最后是金币。 */
export function bagSlots(view: BagsView, kind: BagKind): BagSlot[] {
  const bag = shownBag(view, kind);
  const backpack = bag.kind === 'backpack';
  const slots: BagSlot[] = EQUIPMENT.map(([placeholder, label], index) => {
    const item = view.equipped[index] ?? null;
    return item === null
      ? { type: 'item', item, placeholder, label: label() }
      : { type: 'item', item };
  });
  const count = Math.max(bag.size, bag.items.length);
  for (let index = 0; index < count; index += 1) {
    const item = bag.items[index] ?? null;
    slots.push({ type: 'item', item, ...(!backpack && index === 0 ? { newRow: true } : {}) });
  }
  if (backpack) {
    slots.push({ type: 'gold', item: view.goldDetails.item });
  }
  return slots;
}

const TAB_ICONS = {
  backpack: Icons.BACKPACK,
  seedPouch: Icons.SEED_POUCH,
  scrollHolder: Icons.SCROLL_HOLDER,
  wandHolster: Icons.WAND_HOLSTER,
  keyring: Icons.KEYRING,
} as const;

export const bagTabs = (view: BagsView) =>
  view.bags.map((bag) => ({ label: bag.title, icon: TAB_ICONS[bag.kind] }));

/** 背包格子只在主人活着时画耐久。 */
export const inBag = (item: ItemView, ownerAlive: boolean): ItemView =>
  ownerAlive ? item : { ...item, durability: null };
