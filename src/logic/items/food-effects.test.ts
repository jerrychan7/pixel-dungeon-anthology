// 覆盖：[FrozenCarpaccio.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/food/FrozenCarpaccio.java#FrozenCarpaccio,execute)、[MysteryMeat.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/food/MysteryMeat.java#MysteryMeat,execute)、[ChargrilledMeat.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/food/ChargrilledMeat.java#ChargrilledMeat)。
// 三种肉顶多少饿，吃下去以后的几种结果。

import type { ItemScene } from '@logic/testing/item-scene';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';
import { Barkskin } from '@logic/actors/buffs/Barkskin';
import { Bleeding } from '@logic/actors/buffs/Bleeding';
import { Buff } from '@logic/actors/buffs/Buff';
import { Cripple } from '@logic/actors/buffs/Cripple';
import { Hunger } from '@logic/actors/buffs/Hunger';
import { Invisibility } from '@logic/actors/buffs/Invisibility';
import { Poison } from '@logic/actors/buffs/Poison';
import { Weakness } from '@logic/actors/buffs/Weakness';
import { ChargrilledMeat } from '@logic/items/food/ChargrilledMeat';
import { FrozenCarpaccio } from '@logic/items/food/FrozenCarpaccio';
import { MysteryMeat } from '@logic/items/food/MysteryMeat';
import { Random } from '@logic/outside';
import { openMagicScene } from '@logic/testing/magic-scene';
import { present } from '@shared/at';

let scene: ItemScene;

beforeEach(() => {
  scene = openMagicScene();
  Buff.affect(scene.hero, Hunger);
  scene.hero.HT = 40;
  scene.hero.HP = 20;
});

afterEach(() => {
  vi.restoreAllMocks();
});

test.each([FrozenCarpaccio, MysteryMeat, ChargrilledMeat])('%o 顶的饿是饿死线减饥饿线', (Kind) => {
  expect(new Kind().energy).toBe(Hunger.STARVING - Hunger.HUNGRY);
});

function eat(Kind: typeof FrozenCarpaccio | typeof MysteryMeat, outcome: number): void {
  vi.spyOn(Random, 'Int').mockReturnValue(outcome);
  const food = new Kind();
  food.collect(scene.hero.belongings.backpack);
  scene.logs.length = 0;
  food.execute(scene.hero, 'EAT');
}

describe('冻肉片', () => {
  test('隐身', () => {
    eat(FrozenCarpaccio, 0);
    expect(scene.hero.buff(Invisibility)).not.toBeNull();
  });

  test('树肤的层数是生命上限的四分之一', () => {
    eat(FrozenCarpaccio, 1);
    expect(scene.hero.buff(Barkskin)?.level()).toBe(10);
  });

  test('解掉中毒、残废、虚弱和流血', () => {
    const debuffs = [Poison, Cripple, Weakness, Bleeding] as const;
    for (const debuff of debuffs) {
      Buff.affect(scene.hero, debuff);
    }
    eat(FrozenCarpaccio, 2);
    expect(debuffs.map((debuff) => scene.hero.buff(debuff))).toEqual([null, null, null, null]);
  });

  test('回复生命上限的四分之一', () => {
    eat(FrozenCarpaccio, 3);
    expect(scene.hero.HP).toBe(30);
    expect(scene.view.events.map((e) => e.kind)).toContain('particles');
  });

  test('满血时不回复也不冒光', () => {
    scene.hero.HP = scene.hero.HT;
    eat(FrozenCarpaccio, 3);
    expect(scene.view.events.map((e) => e.kind)).not.toContain('particles');
  });
});

describe('神秘的肉', () => {
  test('中毒时长是生命上限的五分之一', () => {
    const set = vi.spyOn(Poison.prototype, 'set');
    eat(MysteryMeat, 2);
    expect(set).toHaveBeenCalledWith(8);
  });

  test.each([
    [0, 'warning'],
    [1, 'warning'],
    [2, 'warning'],
    [3, 'warning'],
  ])('结果 %i 有提示', (outcome, kind) => {
    eat(MysteryMeat, outcome);
    expect(scene.logs.map((log) => log.kind)).toContain(kind);
  });
});

test.each([FrozenCarpaccio, MysteryMeat])('%o 吃掉一块并顶饿', (Kind) => {
  const satisfy = vi.spyOn(present(scene.hero.buff(Hunger), '英雄的饥饿状态'), 'satisfy');
  eat(Kind, 4);
  expect(satisfy).toHaveBeenCalledWith(Hunger.STARVING - Hunger.HUNGRY);
  expect(scene.hero.belongings.backpack.items).toEqual([]);
});
