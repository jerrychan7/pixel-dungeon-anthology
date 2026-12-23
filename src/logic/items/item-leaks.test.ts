// 查漏：让 t 返回两边带记号的英文，走一遍这个目录的物品，没带记号的文字就是没迁的。新写的。

import type { ItemWorld } from '@logic/testing/item-world';
import type { LogMessage } from '@logic/GLog';
import { afterEach, beforeEach, expect, test } from 'vitest';
import { HeroClass } from '@logic/actors/hero/HeroClass';
import { Badges } from '@logic/Badges';
import { fillClassIds } from '@logic/class-ids';
import { GLog } from '@logic/GLog';
import { Item } from '@logic/items/Item';
import { Bag } from '@logic/items/bags/Bag';
import { askToSell } from '@logic/items/trade';
import { Ring } from '@logic/items/rings/Ring';
import { Wand } from '@logic/items/wands/Wand';
import { WeaponImbue, Weapon } from '@logic/items/weapon/Weapon';
import { Armor } from '@logic/items/armor/Armor';
import { itemsArmor } from '@logic/register/items-armor';
import { itemsArmorGlyphs } from '@logic/register/items-armor-glyphs';
import { itemsBags } from '@logic/register/items-bags';
import { itemsFood } from '@logic/register/items-food';
import { items } from '@logic/register/items';
import { itemsKeys } from '@logic/register/items-keys';
import { itemsQuest } from '@logic/register/items-quest';
import { itemsRings } from '@logic/register/items-rings';
import { itemsScrolls } from '@logic/register/items-scrolls';
import { itemsWands } from '@logic/register/items-wands';
import { itemsWeaponEnchantments } from '@logic/register/items-weapon-enchantments';
import { itemsWeaponMelee } from '@logic/register/items-weapon-melee';
import { itemsWeaponMissiles } from '@logic/register/items-weapon-missiles';
import { newItemWorld } from '@logic/testing/item-world';
import { setLanguage } from '@shared/i18n';

let world: ItemWorld;
let logs: LogMessage[];

beforeEach(() => {
  world = newItemWorld();
  logs = [];
  Badges.loadGlobal();
  GLog.update.add({
    onSignal: (message) => {
      logs.push(message);
    },
  });
  setLanguage('test');
});

afterEach(() => {
  setLanguage('en');
});

/** 去掉记号里面的部分以后还剩字母，就是漏了。数量前面的 x 在各种语言里都一样。 */
function leaked(text: string): boolean {
  let rest = text;
  let before = '';
  while (rest !== before) {
    before = rest;
    rest = rest.replaceAll(/\[\[[^[\]]*\]\]/g, '');
  }
  return /[A-Za-z]/.test(rest.replaceAll(/ x\d+/g, ''));
}

/** 这个目录里能直接造出来的全部物品。 */
function everyItem(): Item[] {
  const made: Item[] = [];
  for (const one of [
    items,
    itemsArmor,
    itemsBags,
    itemsFood,
    itemsKeys,
    itemsQuest,
    itemsRings,
    itemsScrolls,
    itemsWands,
    itemsWeaponMelee,
    itemsWeaponMissiles,
  ]) {
    for (const stored of one.stored()) {
      if (!stored.restorable) {
        continue;
      }
      const object = new stored.cl();
      // Bag 本身不给玩家看，原版也没有给它起名字。
      if (object instanceof Item && object.constructor !== Bag) {
        made.push(object);
      }
    }
  }
  return made;
}

test('物品的名字、说明和常见的几句话里没有漏迁的文字', () => {
  fillClassIds([...itemsArmorGlyphs.stored(), ...itemsWeaponEnchantments.stored()]);
  const seen: string[] = [];
  const all = everyItem();
  expect(all.length).toBeGreaterThan(60);
  for (const heroClass of [HeroClass.MAGE, HeroClass.WARRIOR]) {
    world.hero.heroClass = heroClass;
    for (const item of all) {
      seen.push(item.name(), item.info(), item.toString());
      item.identify();
      seen.push(item.name(), item.info(), item.toString());
      if (item instanceof Ring || item instanceof Wand) {
        item.setKnown();
        seen.push(item.name(), item.info());
      }
      if (item instanceof Weapon) {
        item.enchant();
        item.imbue = WeaponImbue.SPEED;
        seen.push(item.name(), item.info());
        world.hero.belongings.weapon = item;
        world.hero.belongings.backpack.items.push(item);
        seen.push(item.info());
        item.cursed = true;
        seen.push(item.info());
        world.hero.belongings.weapon = null;
        world.hero.belongings.backpack.items.length = 0;
        item.cursed = false;
      }
      if (item instanceof Armor) {
        item.inscribe();
        world.hero.belongings.armor = item;
        seen.push(item.name(), item.info());
        world.hero.belongings.armor = null;
      }
    }
  }
  seen.push(...logs.map((log) => log.text).filter((text) => !/badge/i.test(text)));
  askToSell();
  for (const question of world.view.questions) {
    if (question.kind === 'item') {
      seen.push(question.title);
    }
  }
  expect([...new Set(seen.filter(leaked))]).toEqual([]);
});
