// 覆盖：[WndBag.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndBag.java#ALL,UNIDENTIFED,UPGRADEABLE,QUICKSLOT,FOR_SALE,WEAPON,ARMOR,ENCHANTABLE,WAND,SEED,item)。

import type { BagMode } from '@logic/questions';
import { fillClassIds, idOfClass } from '@logic/class-ids';
import { ClothArmor } from '@logic/items/armor/ClothArmor';
import { isSelectable } from '@logic/items/bag-mode';
import { Item } from '@logic/items/Item';
import { Dagger } from '@logic/items/weapon/melee/Dagger';
import { Boomerang } from '@logic/items/weapon/missiles/Boomerang';
import { Dart } from '@logic/items/weapon/missiles/Dart';
import { WandOfFirebolt } from '@logic/items/wands/WandOfFirebolt';
import { WandOfMagicMissile } from '@logic/items/wands/WandOfMagicMissile';
import { newItemWorld } from '@logic/testing/item-world';
import { beforeEach, expect, test, vi } from 'vitest';

beforeEach(() => {
  newItemWorld();
});

function accepted(mode: BagMode, items: Readonly<Record<string, Item>>): string[] {
  return Object.keys(items).filter((name) => isSelectable(items[name] ?? new Item(), mode));
}

test('按种类的范围', () => {
  const items = {
    dagger: new Dagger(),
    boomerang: new Boomerang(),
    dart: new Dart(),
    armor: new ClothArmor(),
    item: new Item(),
  };
  expect(accepted('all', items)).toEqual(Object.keys(items));
  expect(accepted('weapon', items)).toEqual(['dagger', 'boomerang']);
  expect(accepted('armor', items)).toEqual(['armor']);
  expect(accepted('enchantable', items)).toEqual(['dagger', 'boomerang', 'armor']);
  expect(accepted('wand', items)).toEqual([]);
  expect(accepted('seed', items)).toEqual([]);
  expect(accepted('upgradeable', items)).toEqual(['dagger', 'boomerang', 'armor', 'item']);
  expect(accepted('quickslot', items)).toEqual(['boomerang', 'dart']);
});

test('没有完全鉴定', () => {
  const known = new Item().identify();
  expect(accepted('unidentified', { known, unknown: new Item() })).toEqual(['unknown']);
});

test('能卖：要有价格；穿着的并且被诅咒的不行', () => {
  const make = (price: number, equipped: boolean, cursed: boolean): Item => {
    const item = new Item();
    vi.spyOn(item, 'price').mockReturnValue(price);
    vi.spyOn(item, 'isEquipped').mockReturnValue(equipped);
    item.cursed = cursed;
    return item;
  };
  expect(
    accepted('forSale', {
      free: make(0, false, false),
      plain: make(1, false, false),
      cursed: make(1, false, true),
      worn: make(1, true, false),
      stuck: make(1, true, true),
    }),
  ).toEqual(['plain', 'cursed', 'worn']);
});

test('选法杖时可以只许选一种', () => {
  const items = {
    missile: new WandOfMagicMissile(),
    another: new WandOfMagicMissile(),
    firebolt: new WandOfFirebolt(),
    item: new Item(),
  };
  fillClassIds([
    { id: 'items.wands.WandOfMagicMissile', restorable: true, cl: WandOfMagicMissile },
  ]);
  expect(accepted('wand', items)).toEqual(['missile', 'another', 'firebolt']);
  const only = idOfClass(WandOfMagicMissile);
  expect(Object.values(items).map((one) => isSelectable(one, 'wand', only))).toEqual([
    true,
    true,
    false,
    false,
  ]);
});
