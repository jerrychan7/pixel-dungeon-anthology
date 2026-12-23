// 覆盖：[MissileWeapon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/missiles/MissileWeapon.java#proc)、[CurareDart.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/missiles/CurareDart.java#proc)、[Javelin.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/missiles/Javelin.java#Javelin,proc)、[Shuriken.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/missiles/Shuriken.java#Shuriken)、[Tamahawk.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/missiles/Tamahawk.java#Tamahawk,proc)、[CurareDart.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/missiles/CurareDart.java#CurareDart)。
// 不指定数量时是一件；拿在手里打中一次用掉一件。

import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import { Buff } from '@logic/actors/buffs/Buff';
import { Paralysis } from '@logic/actors/buffs/Paralysis';
import { fillClasses } from '@logic/classes';
import { Heap } from '@logic/items/Heap';
import { actorsBuffs } from '@logic/register/actors-buffs';
import { openItemScene, putMob, type ItemScene } from '@logic/testing/item-scene';
import { Dweller } from '@logic/testing/small-level';
import { CurareDart } from './CurareDart';
import { Javelin } from './Javelin';
import { Shuriken } from './Shuriken';
import { Tamahawk } from './Tamahawk';

let scene: ItemScene;

beforeEach(() => {
  scene = openItemScene();
  fillClasses({ ...actorsBuffs.classes(), Heap });
});

afterEach(() => {
  vi.restoreAllMocks();
});

test.each([CurareDart, Javelin, Shuriken, Tamahawk])('%o 不指定数量时是一件', (Kind) => {
  expect(new Kind().quantity()).toBe(1);
});

test.each([CurareDart, Javelin, Tamahawk])('%o 拿在手里打中一次少一件', (Kind) => {
  const { hero } = scene;
  const weapon = new Kind(3);
  hero.belongings.weapon = weapon;
  weapon.proc(hero, putMob(new Dweller(), scene.center + 1), 1);
  expect(weapon.quantity()).toBe(2);
});

test('毒镖打中后麻痹 3 回合', () => {
  const prolong = vi.spyOn(Buff, 'prolong');
  const target = putMob(new Dweller(), scene.center + 1);
  new CurareDart().proc(scene.hero, target, 1);
  expect(prolong).toHaveBeenCalledWith(target, Paralysis, 3);
});
