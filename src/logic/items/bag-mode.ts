// 对应 [WndBag.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndBag.java#ALL,UNIDENTIFED,UPGRADEABLE,QUICKSLOT,FOR_SALE,WEAPON,ARMOR,ENCHANTABLE,WAND,SEED,item:384-395)：背包窗口里哪些物品能选。

import type { Item } from '@logic/items/Item';
import type { BagMode } from '@logic/questions';
import { Dungeon } from '@logic/Dungeon';
import { Armor } from '@logic/items/armor/Armor';
import { Wand } from '@logic/items/wands/Wand';
import { MeleeWeapon } from '@logic/items/weapon/melee/MeleeWeapon';
import { Boomerang } from '@logic/items/weapon/missiles/Boomerang';
import { PlantSeed } from '@logic/plants/Plant';

function isWeapon(item: Item): boolean {
  return item instanceof MeleeWeapon || item instanceof Boomerang;
}

export function isSelectable(item: Item, mode: BagMode): boolean {
  switch (mode) {
    case 'all':
      return true;
    case 'quickslot':
      return item.defaultAction !== null;
    case 'forSale':
      // 看的是真实的诅咒，不管玩家知不知道。
      return item.price() > 0 && (!item.isEquipped(Dungeon.hero) || !item.cursed);
    case 'upgradeable':
      return item.isUpgradable();
    case 'unidentified':
      return !item.isIdentified();
    case 'weapon':
      return isWeapon(item);
    case 'armor':
      return item instanceof Armor;
    case 'enchantable':
      return isWeapon(item) || item instanceof Armor;
    case 'wand':
      return item instanceof Wand;
    case 'seed':
      return item instanceof PlantSeed;
  }
}
