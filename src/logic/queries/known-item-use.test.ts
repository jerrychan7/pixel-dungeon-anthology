import { beforeEach, expect, test } from 'vitest';
import type { Item } from '@logic/items/Item';
import { Dungeon } from '@logic/Dungeon';
import { GameQueries } from '@logic/GameQueries';
import { itemRef } from '@logic/item-refs';
import { PotionOfToxicGas } from '@logic/items/potions/PotionOfToxicGas';
import { WandOfBlink } from '@logic/items/wands/WandOfBlink';
import { WandOfMagicMissile } from '@logic/items/wands/WandOfMagicMissile';
import { Dart } from '@logic/items/weapon/missiles/Dart';
import { Play } from '@logic/testing/play';

beforeEach(() => {
  new Play(1).start();
});

function use(item: Item): ReturnType<typeof GameQueries.itemUse> {
  Dungeon.hero.belongings.backpack.items.push(item);
  return GameQueries.itemUse(itemRef(item));
}

test('投掷武器按个数，药水默认是喝', () => {
  const dart = new Dart();
  dart.setQuantity(3);
  expect(use(dart)).toEqual({ attack: 'ok', action: 'THROW', charges: 3 });

  const potion = new PotionOfToxicGas().identify();
  expect(use(potion)).toMatchObject({ attack: 'use', action: 'DRINK' });
});

test('法杖：认出了才知道是不是用来打怪的，看得见次数才给次数', () => {
  const unknown = new WandOfBlink();
  expect(use(unknown)).toEqual({ attack: 'ok', action: 'ZAP', charges: null });
  unknown.identify();
  expect(GameQueries.itemUse(itemRef(unknown))).toEqual({
    attack: 'utility',
    action: 'ZAP',
    charges: unknown.curCharges,
  });

  const missile = new WandOfMagicMissile().identify();
  expect(use(missile)).toEqual({ attack: 'ok', action: 'ZAP', charges: 3 });
});

test('编号已经失效时是 null', () => {
  const dart = new Dart();
  expect(GameQueries.itemUse(itemRef(dart))).toBeNull();
});

test('等级知道、剩余次数不知道的法杖，次数是 null', () => {
  const missile = new WandOfMagicMissile();
  missile.levelKnown = true;
  missile.curCharges = 1;
  expect(missile.status()).toBe('?/3');
  expect(use(missile)?.charges).toBeNull();
});
