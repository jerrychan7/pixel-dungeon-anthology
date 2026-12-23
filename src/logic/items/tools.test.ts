// 覆盖：[Pickaxe.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/quest/Pickaxe.java#execute)、[ArmorKit.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/ArmorKit.java#upgrade)、[Weightstone.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Weightstone.java#apply)、[Ankh.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Ankh.java#Ankh)、[KindOfWeapon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/KindOfWeapon.java#doEquip)、[EquipableItem.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/EquipableItem.java#doDrop,cast)。
// 用鹤嘴锄挖矿、用护甲工具包改护甲、用磨刀石、穿脱和丢掉手里的武器以后，地图、背包、饥饿和时间的变化。

import type { ItemScene } from '@logic/testing/item-scene';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';
import { Buff } from '@logic/actors/buffs/Buff';
import { Hunger } from '@logic/actors/buffs/Hunger';
import { Dungeon } from '@logic/Dungeon';
import { answerQuestion } from '@logic/questions';
import { ClassArmor } from '@logic/items/armor/ClassArmor';
import { ClothArmor } from '@logic/items/armor/ClothArmor';
import { ArmorKit } from '@logic/items/ArmorKit';
import { itemRef } from '@logic/item-refs';
import { DarkGold } from '@logic/items/quest/DarkGold';
import { Pickaxe } from '@logic/items/quest/Pickaxe';
import { Terrain } from '@logic/levels/Terrain';
import { registerAll } from '@logic/register-all';
import { openMagicScene, finishWaits } from '@logic/testing/magic-scene';
import { present } from '@shared/at';
import { Ankh } from '@logic/items/Ankh';
import { Weightstone } from '@logic/items/Weightstone';
import { Dagger } from '@logic/items/weapon/melee/Dagger';

let scene: ItemScene;

beforeEach(() => {
  scene = openMagicScene();
  registerAll();
  Buff.affect(scene.hero, Hunger);
});

afterEach(() => {
  vi.restoreAllMocks();
});

describe('挖矿', () => {
  test.each([11, 15])('%i 层挖掉矿脉，得到一块暗金矿，更饿了', (depth) => {
    Dungeon.depth = depth;
    const vein = scene.center + 1;
    scene.level.set(vein, Terrain.WALL_DECO);
    const axe = new Pickaxe();
    axe.collect(scene.hero.belongings.backpack);
    const hunger = present(scene.hero.buff(Hunger), '英雄的饥饿状态');
    const satisfy = vi.spyOn(hunger, 'satisfy');

    axe.execute(scene.hero, 'MINE');
    finishWaits(scene.view.events);

    expect(scene.level.map[vein]).toBe(Terrain.WALL);
    expect(scene.view.events).toContainEqual({ kind: 'mapChanged', cell: vein });
    expect(scene.hero.belongings.backpack.items.some((i) => i instanceof DarkGold)).toBe(true);
    expect(satisfy).toHaveBeenCalledWith(-Hunger.STARVING / 10);
  });

  test.each([10, 16])('%i 层没有矿脉可挖', (depth) => {
    Dungeon.depth = depth;
    scene.level.set(scene.center + 1, Terrain.WALL_DECO);
    new Pickaxe().execute(scene.hero, 'MINE');
    finishWaits(scene.view.events);
    expect(scene.level.map[scene.center + 1]).toBe(Terrain.WALL_DECO);
  });
});

test('改背包里的护甲：工具包用掉，花 2 回合', () => {
  const kit = new ArmorKit();
  kit.collect(scene.hero.belongings.backpack);
  const armor = new ClothArmor();
  armor.collect(scene.hero.belongings.backpack);
  const spend = vi.spyOn(scene.hero, 'spend');

  kit.execute(scene.hero, 'APPLY');
  const question = present(scene.view.questions.at(-1), '问题');
  answerQuestion(question.id, { item: itemRef(armor) });

  const items = scene.hero.belongings.backpack.items;
  expect(items).toHaveLength(1);
  expect(items[0]).toBeInstanceOf(ClassArmor);
  expect(spend).toHaveBeenCalledWith(2);
});

test.each([
  ['鹤嘴锄', new Pickaxe(), false],
  ['护甲工具包', new ArmorKit(), false],
  ['磨刀石', new Weightstone(), true],
  ['十字章', new Ankh(), true],
])('%s不能升级，不用鉴定', (_name, item, stackable) => {
  expect([item.isUpgradable(), item.isIdentified(), item.stackable]).toEqual([
    false,
    true,
    stackable,
  ]);
});

test('鹤嘴锄是独一件的，需要 14 点力量，默认动作是挖', () => {
  const axe = new Pickaxe();
  expect([axe.unique, axe.STR, axe.defaultAction]).toEqual([true, 14, 'MINE']);
});

test('已经饿死线上时挖矿不再加饥饿', () => {
  Dungeon.depth = 11;
  scene.level.set(scene.center + 1, Terrain.WALL_DECO);
  const hunger = present(scene.hero.buff(Hunger), '英雄的饥饿状态');
  vi.spyOn(hunger, 'isStarving').mockReturnValue(true);
  const satisfy = vi.spyOn(hunger, 'satisfy');
  new Pickaxe().execute(scene.hero, 'MINE');
  finishWaits(scene.view.events);
  expect(satisfy).not.toHaveBeenCalled();
});

test('磨刀石磨过的武器耐久补满，花 2 回合', () => {
  const stone = new Weightstone();
  stone.collect(scene.hero.belongings.backpack);
  const dagger = new Dagger();
  dagger.collect(scene.hero.belongings.backpack);
  const fix = vi.spyOn(dagger, 'fix');
  const spend = vi.spyOn(scene.hero, 'spend');
  stone.execute(scene.hero, 'APPLY');
  const question = present(scene.view.questions.at(-1), '问题');
  answerQuestion(question.id, { item: itemRef(dagger) });
  answerQuestion(present(scene.view.questions.at(-1), '问题').id, { option: 0 });
  expect(fix).toHaveBeenCalled();
  expect(spend).toHaveBeenCalledWith(2);
});

describe('手里的武器', () => {
  function wield(cursed = false): Dagger {
    const dagger = new Dagger();
    dagger.cursed = cursed;
    dagger.collect(scene.hero.belongings.backpack);
    dagger.doEquip(scene.hero);
    return dagger;
  }

  test('拿起被诅咒的武器时说一声', () => {
    scene.logs.length = 0;
    wield(true);
    expect(scene.logs.map((log) => log.kind)).toContain('negative');
  });

  test('丢下时直接落到地上，只轮到别人一次', () => {
    const dagger = wield();
    const next = vi.spyOn(scene.hero, 'next');
    dagger.doDrop(scene.hero);
    expect(scene.hero.belongings.weapon).toBeNull();
    expect(scene.hero.belongings.backpack.items).not.toContain(dagger);
    expect(next).toHaveBeenCalledTimes(1);
  });

  test('扔出去以后背包里没有它', () => {
    const dagger = wield();
    dagger.cast(scene.hero, scene.center + 3);
    finishWaits(scene.view.events);
    expect(scene.hero.belongings.weapon).toBeNull();
    expect(scene.hero.belongings.backpack.items).not.toContain(dagger);
  });
});
