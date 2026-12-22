// 覆盖：[EquipableItem.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/EquipableItem.java#TXT_UNEQUIP_CURSED,AC_EQUIP,AC_UNEQUIP,execute,doDrop,cast,equipCursed,time2equip,doUnequip)。

import type { Hero } from '@logic/actors/hero/Hero';
import type { ItemWorld } from '@logic/testing/item-world';
import { GLog } from '@logic/GLog';
import { EquipableItem } from '@logic/items/EquipableItem';
import { HERO_CELL, newItemWorld } from '@logic/testing/item-world';
import { beforeEach, expect, test, vi } from 'vitest';

class Hat extends EquipableItem {
  worn = false;

  constructor() {
    super();
    this.nameValue = 'hat';
  }

  override isEquipped(): boolean {
    return this.worn;
  }

  override doEquip(hero: Hero): boolean {
    this.worn = true;
    EquipableItem.equipCursed(hero);
    return true;
  }

  override doUnequip(hero: Hero, collect: boolean, single = true): boolean {
    if (super.doUnequip(hero, collect, single)) {
      this.worn = false;
      return true;
    }
    return false;
  }
}

let world: ItemWorld;
let hat: Hat;
beforeEach(() => {
  world = newItemWorld();
  hat = new Hat();
});

test('穿上、脱下两个动作，其余交给父类', () => {
  const equip = vi.spyOn(hat, 'doEquip');
  const unequip = vi.spyOn(hat, 'doUnequip');
  hat.execute(world.hero, 'EQUIP');
  expect(equip).toHaveBeenCalledTimes(1);
  hat.execute(world.hero, 'UNEQUIP');
  expect(unequip.mock.calls).toEqual([[world.hero, true]]);
  hat.execute(world.hero, 'THROW');
  expect(world.view.questions).toHaveLength(1);
});

test('脱下：single 决定花完时间轮不轮到别人', () => {
  const spend = vi.spyOn(world.hero, 'spend');
  const spendAndNext = vi.spyOn(world.hero, 'spendAndNext');
  expect(hat.doUnequip(world.hero, false)).toBe(true);
  expect(spendAndNext.mock.calls).toEqual([[1]]);
  spend.mockClear();
  spendAndNext.mockClear();
  expect(hat.doUnequip(world.hero, false, false)).toBe(true);
  expect(spendAndNext).not.toHaveBeenCalled();
  expect(spend.mock.calls).toEqual([[1]]);
  expect(world.hero.belongings.backpack.items).toEqual([]);
});

test('脱下以后放回背包，放不下就放到脚下', () => {
  hat.doUnequip(world.hero, true);
  expect(world.hero.belongings.backpack.items).toEqual([hat]);
  world.hero.belongings.backpack.size = 1;
  const second = new Hat();
  second.doUnequip(world.hero, true);
  expect(world.level.heaps.get(HERO_CELL)?.items).toEqual([second]);
});

test('有诅咒时脱不下来，不花时间', () => {
  const texts: string[] = [];
  GLog.update.add({
    onSignal: ({ kind, text }) => {
      texts.push(`${kind} ${text}`);
    },
  });
  const spend = vi.spyOn(world.hero, 'spend');
  hat.cursed = true;
  expect(hat.doUnequip(world.hero, true)).toBe(false);
  expect(spend).not.toHaveBeenCalled();
  expect(texts).toEqual(["warning You can't remove cursed hat!"]);
});

test('丢下穿着的：先脱再丢，脱不下来就不丢', () => {
  hat.worn = true;
  hat.cursed = true;
  hat.doDrop(world.hero);
  expect(world.level.heaps.size()).toBe(0);
  hat.cursed = false;
  hat.doDrop(world.hero);
  expect(hat.worn).toBe(false);
  expect(world.level.heaps.get(HERO_CELL)?.items).toEqual([hat]);
  expect(world.hero.belongings.backpack.items).toEqual([]);
});

const thrown = (): boolean => world.view.events.some(({ kind }) => kind === 'missile');

test('投掷穿着的：只剩一个时先脱，脱不下来就不投', () => {
  hat.worn = true;
  hat.cursed = true;
  hat.cast(world.hero, HERO_CELL + 2);
  expect(thrown()).toBe(false);
  hat.cursed = false;
  hat.cast(world.hero, HERO_CELL + 2);
  expect(hat.worn).toBe(false);
  expect(thrown()).toBe(true);
});

test('还有好几个时直接投，不脱', () => {
  hat.worn = true;
  hat.cursed = true;
  hat.setQuantity(2);
  hat.cast(world.hero, HERO_CELL + 2);
  expect(hat.worn).toBe(true);
  expect(thrown()).toBe(true);
});

test('equipCursed 放特效和声音', () => {
  hat.doEquip(world.hero);
  expect(world.view.events).toEqual([
    expect.objectContaining({ kind: 'particles', name: 'shadowCurse', count: 6 }),
    { kind: 'sound', name: 'snd_cursed.mp3' },
  ]);
});
