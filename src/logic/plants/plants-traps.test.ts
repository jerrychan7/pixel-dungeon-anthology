// 覆盖：[Dreamweed.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/Dreamweed.java#activate)、[Icecap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/Icecap.java#activate)、[Plant.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/Plant.java#execute)、[SummoningTrap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/traps/SummoningTrap.java#trigger)。
// 踩过的植物枯掉，种种子时英雄在忙，召唤陷阱放出几只、各占一格。

import type { ItemScene } from '@logic/testing/item-scene';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';
import { Generator } from '@logic/items/Generator';
import { SummoningTrap } from '@logic/levels/traps/SummoningTrap';
import { Random } from '@logic/outside';
import { DreamweedSeed } from '@logic/plants/Dreamweed';
import { IcecapSeed } from '@logic/plants/Icecap';
import { registerAll } from '@logic/register-all';
import { openMagicScene } from '@logic/testing/magic-scene';

let scene: ItemScene;

beforeEach(() => {
  scene = openMagicScene();
  registerAll();
  Generator.reset();
});

afterEach(() => {
  vi.restoreAllMocks();
});

test.each([DreamweedSeed, IcecapSeed])('%o 长出的植物踩过以后没了', (Seed) => {
  const cell = scene.center + 3;
  scene.level.plant(new Seed(), cell);
  expect(scene.level.plants.get(cell)).toBeTruthy();
  scene.level.plants.get(cell)?.activate(null);
  expect(scene.level.plants.get(cell)).toBeFalsy();
});

test('种种子时英雄在忙', () => {
  const seed = new DreamweedSeed();
  seed.collect(scene.hero.belongings.backpack);
  const busy = vi.spyOn(scene.hero, 'busy');
  seed.execute(scene.hero, 'PLANT');
  expect(busy).toHaveBeenCalled();
});

describe('召唤陷阱', () => {
  // 原版先掷一半的几率放 1 只，否则再掷一半的几率放 3 只还是 2 只。
  test.each([
    [0.51, 0, 1],
    [0.49, 0.49, 3],
    [0.49, 0.51, 2],
    [0.34, 0.34, 3],
  ])('两次掷到 %d、%d 时放出 %i 只', (first, second, count) => {
    const rolls = [first, second];
    vi.spyOn(Random, 'Int').mockImplementation((a: number, b?: number) =>
      b === undefined ? Math.floor((rolls.shift() ?? 0) * a) : a,
    );
    SummoningTrap.trigger(scene.center + 5, null);
    expect(scene.level.mobs.size).toBe(count);
  });

  test('放出的几只各占一格', () => {
    vi.spyOn(Random, 'Int').mockReturnValue(0);
    vi.spyOn(Random, 'index').mockReturnValue(0);
    SummoningTrap.trigger(scene.center + 5, null);
    const cells = [...scene.level.mobs].map((mob) => mob.pos);
    expect(cells).toHaveLength(3);
    expect(new Set(cells).size).toBe(3);
  });
});
