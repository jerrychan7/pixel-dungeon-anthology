// 覆盖：[EquipableItem.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/EquipableItem.java#execute,doDrop,cast,doUnequip)、[KindOfWeapon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/KindOfWeapon.java#doEquip,doUnequip)。
// 脱下、丢掉、投出手里的武器时轮到别人几次，背包满时不会多出一件。

import type { ItemScene } from '@logic/testing/item-scene';
import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import { Dagger } from '@logic/items/weapon/melee/Dagger';
import { QuickSlot } from '@logic/QuickSlot';
import { finishWaits, openMagicScene } from '@logic/testing/magic-scene';

let scene: ItemScene;

beforeEach(() => {
  scene = openMagicScene();
});

afterEach(() => {
  vi.restoreAllMocks();
});

function wield(): Dagger {
  const dagger = new Dagger();
  dagger.collect(scene.hero.belongings.backpack);
  dagger.doEquip(scene.hero);
  return dagger;
}

function fillBackpack(): void {
  const { backpack } = scene.hero.belongings;
  while (backpack.items.length < backpack.size) {
    new Dagger().collect(backpack);
  }
}

const copies = (dagger: Dagger): number =>
  [...scene.level.heaps.values()].flatMap((heap) => [...heap.items]).filter((i) => i === dagger)
    .length;

test('脱下花时间并轮到别人', () => {
  const dagger = wield();
  const next = vi.spyOn(scene.hero, 'next');
  const spend = vi.spyOn(scene.hero, 'spend');
  dagger.execute(scene.hero, 'UNEQUIP');
  expect(spend).toHaveBeenCalledWith(1);
  expect(next).toHaveBeenCalledTimes(1);
  expect(scene.hero.belongings.backpack.items).toContain(dagger);
});

test('背包满时丢下手里的武器，地上只有一件', () => {
  const dagger = wield();
  fillBackpack();
  dagger.doDrop(scene.hero);
  expect(copies(dagger)).toBe(1);
});

test('背包满时投出手里的武器，只落在目标处，只轮到别人一次', () => {
  const dagger = wield();
  fillBackpack();
  const next = vi.spyOn(scene.hero, 'next');
  dagger.cast(scene.hero, scene.center + 3);
  finishWaits(scene.view.events);
  expect(copies(dagger)).toBe(1);
  expect(scene.level.heaps.get(scene.center + 3)?.peek()).toBe(dagger);
  expect(next).toHaveBeenCalledTimes(1);
});

test('拿起武器时刷新快捷栏', () => {
  const refresh = vi.spyOn(QuickSlot, 'refresh');
  wield();
  expect(refresh).toHaveBeenCalled();
});
