// 覆盖：[WandOfBlink.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfBlink.java#onZap)、[WandOfFirebolt.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfFirebolt.java#onZap)、[WandOfFlock.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfFlock.java#onZap,act)、[WandOfMagicMissile.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfMagicMissile.java#onZap)、[WandOfPoison.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfPoison.java#onZap)、[WandOfReach.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfReach.java#onZap,transport)、[WandOfRegrowth.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfRegrowth.java#onZap)。
// 法杖够到多远、伤害和时长随等级怎么变。
// 1.9.2a 的部分对照 [WandOfFirebolt.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/items/wands/WandOfFirebolt.java#onZap)、[WandOfFlock.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/items/wands/WandOfFlock.java#onZap)。

import type { ItemScene } from '@logic/testing/item-scene';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';
import { Fire } from '@logic/actors/blobs/Fire';
import { Regrowth } from '@logic/actors/blobs/Regrowth';
import { Poison } from '@logic/actors/buffs/Poison';
import { Dungeon } from '@logic/Dungeon';
import { Food } from '@logic/items/food/Food';
import { HeapType } from '@logic/items/HeapType';
import type { Item } from '@logic/items/Item';
import { PotionOfStrength } from '@logic/items/potions/PotionOfStrength';
import { WandOfBlink } from '@logic/items/wands/WandOfBlink';
import { WandOfFirebolt } from '@logic/items/wands/WandOfFirebolt';
import { Sheep, WandOfFlock } from '@logic/items/wands/WandOfFlock';
import { WandOfMagicMissile } from '@logic/items/wands/WandOfMagicMissile';
import { WandOfPoison } from '@logic/items/wands/WandOfPoison';
import { WandOfReach } from '@logic/items/wands/WandOfReach';
import { WandOfRegrowth } from '@logic/items/wands/WandOfRegrowth';
import { writableGrid } from '@logic/levels/LevelGrid';
import { Terrain } from '@logic/levels/Terrain';
import { Random } from '@logic/outside';
import { putMob, TestMob } from '@logic/testing/item-scene';
import { openMagicScene, zap } from '@logic/testing/magic-scene';

let scene: ItemScene;

beforeEach(() => {
  scene = openMagicScene();
});

afterEach(() => {
  vi.restoreAllMocks();
});

const at = (offset: number): number => scene.center + offset;
const mob = (offset: number): TestMob => putMob(new TestMob('dummy', 1000), at(offset));
const wallAt = (offset: number): void => {
  scene.level.set(at(offset), Terrain.WALL);
};

function leveled<T extends { setLevel(level: number): void }>(wand: T, level: number): T {
  wand.setLevel(level);
  return wand;
}

describe('闪现', () => {
  test.each([
    ['最多走等级加 3 格', 0, 9, 3],
    ['高一级多走一格', 1, 9, 4],
    ['够得着墙前面时停在墙前', 0, 4, 3],
    ['只远一格时照样停在第 3 格', 0, 5, 3],
  ])('%s', (_name, level, wall, landed) => {
    wallAt(wall);
    zap(scene, leveled(new WandOfBlink(), level), at(wall - 1));
    expect(scene.hero.pos).toBe(at(landed));
  });

  test.each([
    [2, 1],
    [3, 2],
  ])('指着 %i 格外的角色时停在它前面一格', (distance, landed) => {
    mob(distance);
    zap(scene, new WandOfBlink(), at(distance));
    expect(scene.hero.pos).toBe(at(landed));
  });
});

describe('按等级变化的伤害', () => {
  // 掷到的范围：下限固定是 1，上限不含。
  test.each([
    [WandOfFirebolt, -1, 5],
    [WandOfFirebolt, 0, 5],
    [WandOfFirebolt, 3, 15],
    [WandOfMagicMissile, 0, 5],
    [WandOfMagicMissile, 3, 11],
  ])('%o %i 级：1 到 %i', (Kind, level, most) => {
    const rolls = vi.spyOn(Random, 'Int');
    const target = mob(3);
    zap(scene, leveled(new Kind(), level), at(3));
    expect(rolls).toHaveBeenCalledWith(1, most + 1);
    expect(target.hits).toHaveLength(1);
  });

  test('中毒时长是 5 加强度', () => {
    mob(3);
    const set = vi.spyOn(Poison.prototype, 'set');
    zap(scene, leveled(new WandOfPoison(), 2), at(3));
    expect(set).toHaveBeenCalledWith(7);
  });
});

test('火焰点着路上倒数第二格的可燃物', () => {
  scene.level.set(at(2), Terrain.HIGH_GRASS);
  wallAt(4);
  zap(scene, new WandOfFirebolt(), at(3));
  expect(Dungeon.level.blobs.get(Fire)?.cur[at(2)]).toBeGreaterThan(0);
});

describe('羊群', () => {
  test.each([
    [0, 2],
    [2, 3],
    [5, 5],
  ])('%i 级放出 %i 只羊，存在时间是等级加 4', (level, count) => {
    zap(scene, leveled(new WandOfFlock(), level), at(5));
    const flock = [...scene.level.mobs].filter((m) => m instanceof Sheep);
    expect(flock.map((s) => s.lifespan)).toEqual(Array.from({ length: count }, () => level + 4));
  });
});

describe('隔空取物', () => {
  beforeEach(() => {
    wallAt(9);
  });

  function drop(offset: number, type: HeapType, item: Item = new Food()) {
    const heap = scene.level.drop(item, at(offset));
    heap.type = type;
    return heap;
  }

  test.each([
    [0, 3, true],
    [0, 4, false],
    [1, 4, true],
  ])('%i 级够不够得着 %i 格外的东西', (level, offset, reached) => {
    drop(offset, HeapType.HEAP);
    zap(scene, leveled(new WandOfReach(), level), at(8));
    expect(scene.level.heaps.get(at(offset)) === null).toBe(reached);
    expect([...scene.hero.belongings.backpack].some((i) => i instanceof Food)).toBe(reached);
  });

  test.each([HeapType.CHEST, HeapType.TOMB, HeapType.SKELETON])('隔空打开 %s', (type) => {
    const open = vi.spyOn(drop(2, type), 'open');
    zap(scene, new WandOfReach(), at(8));
    expect(open).toHaveBeenCalledWith(scene.hero);
  });

  test.each([HeapType.FOR_SALE, HeapType.LOCKED_CHEST, HeapType.HIDDEN])('%s 不动', (type) => {
    const heap = drop(2, type);
    zap(scene, new WandOfReach(), at(8));
    expect([scene.level.heaps.get(at(2)), heap.type]).toEqual([heap, type]);
  });

  test('取到认得的力量药水时用醒目的颜色报告', () => {
    const potion = new PotionOfStrength();
    potion.setKnown();
    drop(2, HeapType.HEAP, potion);
    scene.logs.length = 0;
    zap(scene, new WandOfReach(), at(8));
    expect(scene.logs.at(-1)).toMatchObject({ kind: 'positive' });
  });
});

describe('再生', () => {
  test.each([Terrain.EMPTY, Terrain.EMBERS, Terrain.EMPTY_DECO])(
    '路上的地形 %i 长出草',
    (terrain) => {
      scene.level.set(at(1), terrain);
      wallAt(4);
      zap(scene, new WandOfRegrowth(), at(3));
      expect(scene.level.map[at(1)]).toBe(Terrain.GRASS);
    },
  );

  test('路上别的地形不变', () => {
    scene.level.set(at(1), Terrain.WATER);
    wallAt(4);
    zap(scene, new WandOfRegrowth(), at(3));
    expect(scene.level.map[at(1)]).toBe(Terrain.WATER);
  });

  test.each([Terrain.EMPTY, Terrain.EMBERS, Terrain.EMPTY_DECO, Terrain.GRASS, Terrain.HIGH_GRASS])(
    '落点是 %i 时种下再生气体，量是（强度 + 2）× 20',
    (terrain) => {
      scene.level.set(at(3), terrain);
      wallAt(4);
      zap(scene, leveled(new WandOfRegrowth(), 1), at(3));
      expect(Dungeon.level.blobs.get(Regrowth)?.cur[at(3)]).toBe(60);
    },
  );

  test('落点是别的地形时说什么也没发生', () => {
    scene.level.set(at(3), Terrain.WATER);
    writableGrid.water[at(3)] = true;
    wallAt(4);
    zap(scene, new WandOfRegrowth(), at(3));
    expect(Dungeon.level.blobs.get(Regrowth)).toBeFalsy();
    expect(scene.logs).toHaveLength(1);
  });
});

test('闪现指着身边的角色时原地不动', () => {
  mob(1);
  zap(scene, new WandOfBlink(), at(1));
  expect(scene.hero.pos).toBe(scene.center);
});

test('羊落地时踩格子', () => {
  const press = vi.spyOn(scene.level, 'mobPress');
  zap(scene, new WandOfFlock(), at(5));
  const flock = [...scene.level.mobs].filter((m) => m instanceof Sheep);
  expect(flock).toHaveLength(2);
  expect(press).toHaveBeenCalledTimes(flock.length);
});

test.each([
  ['火焰点着整条路上的草', () => new WandOfFirebolt()],
  ['再生让整条路长草', () => new WandOfRegrowth()],
])('%s', (_name, make) => {
  const grass = make() instanceof WandOfFirebolt ? Terrain.GRASS : Terrain.EMPTY;
  scene.level.set(at(1), grass);
  scene.level.set(at(2), grass);
  wallAt(4);
  zap(scene, make(), at(3));
  const lit = Dungeon.level.blobs.get(Fire)?.cur;
  if (grass === Terrain.GRASS) {
    expect([lit?.[at(1)], lit?.[at(2)]]).toEqual([1, 1]);
  } else {
    expect([scene.level.map[at(1)], scene.level.map[at(2)]]).toEqual([
      Terrain.GRASS,
      Terrain.GRASS,
    ]);
    expect(scene.view.events).toContainEqual({ kind: 'mapChanged', cell: at(2) });
  }
});

describe('隔空取物路上的地形', () => {
  test('高草被踩倒，开着的门关上', () => {
    scene.level.set(at(1), Terrain.OPEN_DOOR);
    scene.level.set(at(2), Terrain.HIGH_GRASS);
    wallAt(5);
    const observe = vi.spyOn(Dungeon, 'observe');
    zap(scene, new WandOfReach(), at(4));
    expect(scene.level.map[at(1)]).toBe(Terrain.DOOR);
    expect(scene.level.map[at(2)]).toBe(Terrain.GRASS);
    expect(scene.view.events).toContainEqual({ kind: 'mapChanged', cell: at(1) });
    expect(observe).toHaveBeenCalled();
  });

  test('背包放不下时东西落在脚下', () => {
    const food = new Food();
    scene.level.drop(food, at(2));
    vi.spyOn(food, 'doPickUp').mockReturnValue(false);
    wallAt(9);
    zap(scene, new WandOfReach(), at(8));
    expect(scene.level.heaps.get(scene.center)?.peek()).toBe(food);
  });
});
