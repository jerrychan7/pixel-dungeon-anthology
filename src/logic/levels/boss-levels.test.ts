// 五个首领关卡：生成、首领登场、封门、掉钥匙开门、存档、地形的名字。预期值从 Java 推出来。
// oxlint-disable typescript/no-unsafe-type-assertion -- 测试读私有成员、取刚造出来的对象，取错时断言会失败。

import type { Level } from '@logic/levels/Level';
import type { SmallScene } from '@logic/testing/small-level';
import { Actor } from '@logic/actors/Actor';
import { DM300 } from '@logic/actors/mobs/DM300';
import { Goo } from '@logic/actors/mobs/Goo';
import { King } from '@logic/actors/mobs/King';
import { Tengu } from '@logic/actors/mobs/Tengu';
import { BurningFist, RottingFist, Yog } from '@logic/actors/mobs/Yog';
import { Bones } from '@logic/Bones';
import { Dungeon } from '@logic/Dungeon';
import { HeapType } from '@logic/items/HeapType';
import { IronKey } from '@logic/items/keys/IronKey';
import { SkeletonKey } from '@logic/items/keys/SkeletonKey';
import { MysteryMeat } from '@logic/items/food/MysteryMeat';
import { CavesBossLevel } from '@logic/levels/CavesBossLevel';
import { CityBossLevel } from '@logic/levels/CityBossLevel';
import { HallsBossLevel } from '@logic/levels/HallsBossLevel';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { PrisonBossLevel } from '@logic/levels/PrisonBossLevel';
import { SewerBossLevel } from '@logic/levels/SewerBossLevel';
import { Terrain } from '@logic/levels/Terrain';
import { Random } from '@logic/outside';
import { setMobScene } from '@logic/testing/mob-scene';
import { Bundle } from '@platform/Bundle';
import { at, present } from '@shared/at';
import { beforeEach, describe, expect, test, vi } from 'vitest';

const { WIDTH } = LevelGrid;
const SEEDS = [1, 2, 3, 4, 5, 6];

let scene: SmallScene;

beforeEach(() => {
  vi.restoreAllMocks();
  scene = setMobScene();
});

// 生成一层并把它换成当前的关卡，英雄站在入口上。
function enter<T extends Level>(level: T, depth: number): T {
  Actor.clear();
  Dungeon.depth = depth;
  Dungeon.level = level;
  level.create();
  Dungeon.visible.fill(false);
  scene.hero.pos = level.entrance;
  Actor.add(scene.hero);
  Actor.occupyCell(scene.hero);
  return level;
}

function cellsOf(level: Level, terrain: number): number[] {
  return level.map.flatMap((one, cell) => (one === terrain ? [cell] : []));
}

function copyOf<T extends Level>(level: T, fresh: T): T {
  const bundle = new Bundle();
  level.storeInBundle(bundle);
  fresh.restoreFromBundle(present(Bundle.read(Bundle.write(bundle)), '存档'));
  return fresh;
}

const KINDS = [
  { cl: SewerBossLevel, depth: 5 },
  { cl: PrisonBossLevel, depth: 10 },
  { cl: CavesBossLevel, depth: 15 },
  { cl: CityBossLevel, depth: 20 },
  { cl: HallsBossLevel, depth: 25 },
] as const;

describe.each(KINDS)('第 $depth 层', ({ cl, depth }) => {
  test.each(SEEDS)('生成第 %i 次：有入口和锁着的出口，不刷新怪物', () => {
    const level = enter(new cl(), depth);
    expect(level.map[level.entrance]).toBe(Terrain.ENTRANCE);
    expect(level.map[level.exit]).toBe(Terrain.LOCKED_EXIT);
    expect(level.respawner()).toBeNull();
    if (cl !== SewerBossLevel) {
      expect(level.mobs.size).toBe(0);
      expect(level.randomRespawnCell()).toBe(-1);
    }
  });

  test('有上一局的遗骨时放下一堆骨头，不放在入口和告示上', () => {
    const item = new MysteryMeat();
    vi.spyOn(Bones, 'get').mockReturnValue(item);
    const level = enter(new cl(), depth);
    const heap = present(
      level.heaps.values().find((one) => one.items.includes(item)),
      '遗骨',
    );
    expect(heap.type).toBe(HeapType.SKELETON);
    expect(heap.pos).not.toBe(level.entrance);
    expect(level.map[heap.pos]).not.toBe(Terrain.SIGN);
  });
});

// 遗骨不能放在入口和告示上：先让房间给出这两格，再给出别的格子。
test.each([SewerBossLevel, PrisonBossLevel])('%o 的遗骨避开入口和告示', (cl) => {
  const level = enter(new cl(), cl === SewerBossLevel ? 5 : 10);
  const sign = at(cellsOf(level, Terrain.SIGN), 0);
  const free = level.entrance + 1;
  level.set(free, Terrain.EMPTY);
  const cells = [level.entrance, sign, free];
  const item = new MysteryMeat();
  vi.spyOn(Bones, 'get').mockReturnValue(item);
  const room = present(Reflect.get(level, 'roomEntrance') as { random(): number } | null, '入口');
  vi.spyOn(room, 'random').mockImplementation(() => present(cells.shift(), '格子'));
  if (cl === PrisonBossLevel) {
    const anteroom = present(Reflect.get(level, 'anteroom') as { random(): number } | null, '前室');
    vi.spyOn(anteroom, 'random').mockReturnValue(free + 1);
    level.set(free + 1, Terrain.EMPTY);
  }
  Reflect.apply(Reflect.get(level, 'createItems') as () => void, level, []);
  expect(level.heaps.get(free)?.items).toContain(item);
});

describe('下水道首领层', () => {
  test('生成时放一只软泥怪，入口房间里有一个告示', () => {
    const level = enter(new SewerBossLevel(), 5);
    // 鼠王房间还会放一只鼠王。
    expect([...level.mobs].filter((mob) => mob instanceof Goo)).toHaveLength(1);
    expect(cellsOf(level, Terrain.SIGN)).toHaveLength(1);
  });

  test('封住入口只有第一次有作用，解封后还原，封住的状态存档', () => {
    const level = enter(new SewerBossLevel(), 5);
    const entrance = level.entrance;
    level.unseal();
    expect(level.entrance).toBe(entrance);
    level.seal();
    level.seal();
    expect([level.entrance, level.map[entrance]]).toEqual([0, Terrain.WATER_TILES]);
    const again = copyOf(level, new SewerBossLevel());
    again.map = [...level.map];
    Dungeon.level = again;
    again.unseal();
    expect([again.entrance, again.map[entrance]]).toEqual([entrance, Terrain.ENTRANCE]);
  });
});

describe('监狱首领层', () => {
  test('竞技场的门锁着，钥匙在外面的箱子里', () => {
    const level = enter(new PrisonBossLevel(), 10);
    expect(cellsOf(level, Terrain.LOCKED_DOOR)).toHaveLength(1);
    const chest = present(
      level.heaps.values().find((heap) => heap.peek() instanceof IronKey),
      '铁钥匙',
    );
    expect(chest.type).toBe(HeapType.CHEST);
  });

  test('英雄走进竞技场时天狗出现，锁门；钥匙掉下时开门', () => {
    const level = enter(new PrisonBossLevel(), 10);
    const door = at(cellsOf(level, Terrain.LOCKED_DOOR), 0);
    const arena = present(Reflect.get(level, 'roomExit') as { random(): number } | null, '竞技场');
    level.set(door, Terrain.DOOR);
    const cell = arena.random();
    const notice = vi.spyOn(Tengu.prototype, 'notice');
    level.press(cell, null);
    expect(level.mobs.size).toBe(0);
    level.press(cell, scene.hero);
    level.press(cell, scene.hero);
    const boss = at([...level.mobs], 0);
    expect([level.mobs.size, boss.constructor]).toEqual([1, Tengu]);
    expect(boss.state).toBe(boss.HUNTING);
    expect(boss.pos).not.toBe(cell);
    expect(notice).toHaveBeenCalledTimes(1);
    expect(level.map[door]).toBe(Terrain.LOCKED_DOOR);

    const again = copyOf(level, new PrisonBossLevel());
    expect(Reflect.get(again, 'enteredArena')).toBe(true);
    expect(Reflect.get(again, 'arenaDoor')).toBe(door);

    level.drop(new SkeletonKey(), boss.pos);
    expect(level.map[door]).toBe(Terrain.DOOR);
    level.set(door, Terrain.LOCKED_DOOR);
    level.drop(new SkeletonKey(), boss.pos);
    expect(level.map[door]).toBe(Terrain.LOCKED_DOOR);
  });
});

describe('洞穴首领层', () => {
  test('走出小屋时 DM-300 出现在小屋外面，门变成墙；钥匙掉下时开门', () => {
    const level = enter(new CavesBossLevel(), 15);
    const door = at(cellsOf(level, Terrain.DOOR), 0);
    level.press(level.entrance, scene.hero);
    expect(level.mobs.size).toBe(0);
    const outside = 1 + WIDTH;
    level.press(outside, scene.hero);
    level.press(outside, scene.hero);
    const boss = at([...level.mobs], 0);
    expect([level.mobs.size, boss.constructor]).toEqual([1, DM300]);
    expect(boss.state).toBe(boss.HUNTING);
    expect(level.map[door]).toBe(Terrain.WALL);
    expect(Reflect.get(copyOf(level, new CavesBossLevel()), 'arenaDoor')).toBe(door);
    level.drop(new SkeletonKey(), boss.pos);
    expect(level.map[door]).toBe(Terrain.EMPTY_DECO);
  });
});

test('DM-300 不会出现在小屋里', () => {
  const level = enter(new CavesBossLevel(), 15);
  vi.spyOn(Dungeon, 'observe').mockImplementation(() => {});
  const outside = 1 + WIDTH;
  level.set(outside, Terrain.EMPTY);
  // 第一次取到小屋里的入口格子，要重取。
  const cells = [level.entrance, outside];
  vi.spyOn(Random, 'Int').mockImplementation(() => present(cells.shift(), '格子'));
  level.press(outside, scene.hero);
  expect(at([...level.mobs], 0).pos).toBe(outside);
});

describe('矮人城首领层', () => {
  test('走进大厅时国王出现在大厅里，门锁上；钥匙掉下时开门', () => {
    const level = enter(new CityBossLevel(), 20);
    const door = at(cellsOf(level, Terrain.DOOR), 0);
    const hall = door - WIDTH;
    level.press(level.entrance, scene.hero);
    expect(level.mobs.size).toBe(0);
    level.press(hall, scene.hero);
    level.press(hall, scene.hero);
    const boss = at([...level.mobs], 0);
    expect([level.mobs.size, boss.constructor]).toEqual([1, King]);
    expect(boss.state).toBe(boss.HUNTING);
    expect(boss.pos).toBeLessThan(door);
    expect(level.map[door]).toBe(Terrain.LOCKED_DOOR);
    expect(Reflect.get(copyOf(level, new CityBossLevel()), 'arenaDoor')).toBe(door);
    level.drop(new SkeletonKey(), boss.pos);
    expect(level.map[door]).toBe(Terrain.DOOR);
  });

  test('两个基座在同一行，相隔四格', () => {
    expect(CityBossLevel.pedestal(false) - CityBossLevel.pedestal(true)).toBe(4);
    const level = enter(new CityBossLevel(), 20);
    expect(level.map[CityBossLevel.pedestal(true)]).toBe(Terrain.PEDESTAL);
    expect(level.map[CityBossLevel.pedestal(false)]).toBe(Terrain.PEDESTAL);
  });

  test('看得见的落点被放弃满 20 次以后也接受', () => {
    const level = enter(new CityBossLevel(), 20);
    Dungeon.visible.fill(true);
    vi.spyOn(Dungeon, 'observe').mockImplementation(() => {});
    const hall = at(cellsOf(level, Terrain.DOOR), 0) - WIDTH;
    const tries = vi.spyOn(Random, 'Int').mockReturnValue(hall);
    level.press(hall, scene.hero);
    expect(at([...level.mobs], 0).pos).toBe(hall);
    expect(tries).toHaveBeenCalledTimes(21);
  });
});

describe('恶魔大厅首领层', () => {
  test('离开入口时小屋的墙消失，尤格带着拳头出现，入口消失；钥匙掉下时回来', () => {
    const level = enter(new HallsBossLevel(), 25);
    const entrance = level.entrance;
    level.press(entrance, scene.hero);
    expect(level.mobs.size).toBe(0);
    level.press(entrance + 1, scene.hero);
    level.press(entrance + 1, scene.hero);
    expect([...level.mobs].map((mob) => mob.constructor)).toEqual([Yog, RottingFist, BurningFist]);
    expect([level.entrance, level.map[entrance]]).toEqual([-1, Terrain.EMPTY_SP]);

    const again = copyOf(level, new HallsBossLevel());
    expect(Reflect.get(again, 'stairs')).toBe(entrance);
    level.drop(new SkeletonKey(), entrance + 1);
    expect([level.entrance, level.map[entrance]]).toEqual([entrance, Terrain.ENTRANCE]);
  });
});

test.each([
  [SewerBossLevel, Terrain.WATER, 'Murky water', Terrain.EMPTY_DECO, 'yellowish moss'],
  [PrisonBossLevel, Terrain.WATER, 'Dark cold water.', Terrain.EMPTY_DECO, 'blood stains'],
  [CavesBossLevel, Terrain.GRASS, 'Fluorescent moss', Terrain.WALL_DECO, 'vein of some ore'],
  [CavesBossLevel, Terrain.HIGH_GRASS, 'Fluorescent mushrooms', Terrain.EXIT, 'ladder leads down'],
  [CavesBossLevel, Terrain.WATER, 'Freezing cold water.', Terrain.ENTRANCE, 'ladder leads up'],
  [CavesBossLevel, Terrain.WATER, 'Freezing cold water.', Terrain.HIGH_GRASS, 'Huge mushrooms'],
  [CityBossLevel, Terrain.WATER, 'Suspiciously colored water', Terrain.ENTRANCE, 'ramp leads up'],
  [CityBossLevel, Terrain.HIGH_GRASS, 'High blooming flowers', Terrain.EXIT, 'ramp leads down'],
  [CityBossLevel, Terrain.HIGH_GRASS, 'High blooming flowers', Terrain.EMPTY_DECO, 'missing'],
  [CityBossLevel, Terrain.HIGH_GRASS, 'High blooming flowers', Terrain.EMPTY_SP, 'carpet'],
  [CityBossLevel, Terrain.HIGH_GRASS, 'High blooming flowers', Terrain.STATUE_SP, 'some dwarf'],
  [CityBossLevel, Terrain.HIGH_GRASS, 'High blooming flowers', Terrain.BOOKSHELF, 'rows of books'],
  [HallsBossLevel, Terrain.WATER, 'Cold lava', Terrain.WATER, 'looks like lava'],
  [HallsBossLevel, Terrain.GRASS, 'Embermoss', Terrain.STATUE, 'humanoid skulls'],
  [HallsBossLevel, Terrain.HIGH_GRASS, 'Emberfungi', Terrain.STATUE_SP, 'humanoid skulls'],
  [HallsBossLevel, Terrain.STATUE, 'Pillar', Terrain.STATUE, 'humanoid skulls'],
])('%o 的地形名字和说明', (cl, named, name, described, desc) => {
  const level = new cl();
  expect(level.tileName(named)).toBe(name);
  expect(level.tileDesc(described)).toContain(desc);
});
