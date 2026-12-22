// 整层生成：固定种子的随机数序列，每种普通层生成多次，检查生成结果里总是成立的性质。
// 覆盖：[RegularLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/RegularLevel.java#build,initRooms,assignRoomType,paint,createItems,createMobs)、[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#create)。

import { afterEach, describe, expect, test, vi } from 'vitest';
import type { Item } from '@logic/items/Item';
import { Dungeon } from '@logic/Dungeon';
import { DungeonSetup } from '@logic/DungeonSetup';
import { HeroClass } from '@logic/actors/hero/HeroClass';
import { Generator } from '@logic/items/Generator';
import { IronKey } from '@logic/items/keys/IronKey';
import { PotionOfStrength } from '@logic/items/potions/PotionOfStrength';
import { ScrollOfUpgrade } from '@logic/items/scrolls/ScrollOfUpgrade';
import { CavesLevel } from '@logic/levels/CavesLevel';
import { CityLevel } from '@logic/levels/CityLevel';
import { HallsLevel } from '@logic/levels/HallsLevel';
import { LastLevel } from '@logic/levels/LastLevel';
import { LastShopLevel } from '@logic/levels/LastShopLevel';
import { Level } from '@logic/levels/Level';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { PrisonLevel } from '@logic/levels/PrisonLevel';
import { Room } from '@logic/levels/Room';
import { SewerLevel } from '@logic/levels/SewerLevel';
import { Terrain } from '@logic/levels/Terrain';
import { registerAll } from '@logic/register-all';
import { FakeView } from '@logic/testing/FakeView';
import { resetLogic } from '@logic/testing/reset-logic';
import { at } from '@shared/at';

const { WIDTH, HEIGHT, LENGTH, NEIGHBOURS4 } = LevelGrid;
const RUNS = 12;

afterEach(() => {
  vi.restoreAllMocks();
});

interface Generated {
  level: Level;
  added: Set<Item>;
  errors: unknown[][];
}

function generate(seed: number, depth: number): Generated {
  vi.restoreAllMocks();
  resetLogic({ seed, output: new FakeView() });
  registerAll();
  DungeonSetup.init(HeroClass.WARRIOR, 0);
  Generator.reset();
  Dungeon.depth = depth - 1;

  const added = new Set<Item>();
  // oxlint-disable-next-line typescript/unbound-method -- 下面用 call 传回原来的对象。
  const original = Level.prototype.addItemToSpawn;
  vi.spyOn(Level.prototype, 'addItemToSpawn').mockImplementation(function (this: Level, item) {
    if (item !== null) {
      added.add(item);
    }
    original.call(this, item);
  });
  const errors: unknown[][] = [];
  vi.spyOn(console, 'error').mockImplementation((...args) => {
    errors.push(args);
  });

  const level = DungeonSetup.newLevel();
  return { level, added, errors };
}

// 能走上去的格子：可通行的、看得见的陷阱（可以踩）和暗门（搜出来以后是门）。深坑不算。
function walkable(terrain: number): boolean {
  const flags = Terrain.flags(terrain);
  if ((flags & Terrain.PIT) !== 0) {
    return false;
  }
  return (flags & (Terrain.PASSABLE | Terrain.AVOID)) !== 0 || terrain === Terrain.SECRET_DOOR;
}

function reachable(level: Level, from: number): Set<number> {
  const seen = new Set([from]);
  const queue = [from];
  for (const pos of queue) {
    for (const n of NEIGHBOURS4) {
      const next = pos + n;
      if (next >= 0 && next < LENGTH && !seen.has(next) && walkable(at(level.map, next))) {
        seen.add(next);
        queue.push(next);
      }
    }
  }
  return seen;
}

function roomsOf(level: Level): Room[] {
  const rooms: unknown = Reflect.get(level, 'rooms');
  return rooms instanceof Set ? [...rooms].filter((room) => room instanceof Room) : [];
}

function heapItems(level: Level): Item[] {
  return level.heaps.values().flatMap((heap) => heap.items);
}

function countOf(items: Iterable<Item>, cl: unknown): number {
  let count = 0;
  for (const item of items) {
    if (item.constructor === cl) {
      count += item.quantity();
    }
  }
  return count;
}

function checkRooms(level: Level): void {
  expect(roomsOf(level).length).toBeGreaterThanOrEqual(8);
  for (const room of roomsOf(level)) {
    expect(room.left).toBeGreaterThanOrEqual(0);
    expect(room.top).toBeGreaterThanOrEqual(0);
    expect(room.right).toBeLessThan(WIDTH);
    expect(room.bottom).toBeLessThan(HEIGHT);
    expect(room.right).toBeGreaterThan(room.left);
    expect(room.bottom).toBeGreaterThan(room.top);
  }
}

// 生成时要放下去的物品都在某一堆里。可以叠放的会并成一个，所以按类核对件数。
function checkSpawned(level: Level, added: ReadonlySet<Item>): void {
  const placed = heapItems(level);
  const classes = new Set([...added].map((item) => item.constructor));
  for (const cl of classes) {
    const wanted = [...added].filter((item) => item.constructor === cl).length;
    expect({ cl: cl.name, enough: countOf(placed, cl) >= wanted }).toEqual({
      cl: cl.name,
      enough: true,
    });
  }
}

const KINDS = [
  { name: '下水道', cl: SewerLevel, depths: [1, 2, 3, 4] },
  { name: '监狱', cl: PrisonLevel, depths: [6, 7, 8, 9] },
  { name: '洞穴', cl: CavesLevel, depths: [11, 12, 13, 14] },
  { name: '矮人城', cl: CityLevel, depths: [16, 17, 18, 19] },
  { name: '恶魔大厅', cl: HallsLevel, depths: [22, 23, 24] },
];

describe.each(KINDS)('$name', ({ cl, depths }) => {
  const runs = depths.flatMap((depth) =>
    Array.from({ length: RUNS }, (_, i) => ({ depth, seed: depth * 1000 + i })),
  );

  test.each(runs)('第 $depth 层，种子 $seed', ({ depth, seed }) => {
    const { level, added, errors } = generate(seed, depth);

    expect(level).toBeInstanceOf(cl);
    // 花园里两株植物抽到同一格时，原版也会出错停下。
    expect(errors.filter(([message]) => !String(message).includes('GARDEN'))).toEqual([]);
    expect(at(level.map, level.entrance)).toBe(Terrain.ENTRANCE);
    expect([Terrain.EXIT, Terrain.LOCKED_EXIT]).toContain(at(level.map, level.exit));
    expect(reachable(level, level.entrance).has(level.exit)).toBe(true);

    checkRooms(level);
    checkSpawned(level, added);
    expect(countOf(added, PotionOfStrength)).toBe(Dungeon.potionOfStrength);
    expect(countOf(added, ScrollOfUpgrade)).toBe(Dungeon.scrollsOfUpgrade);
    const lockedDoors = level.map.filter((terrain) => terrain === Terrain.LOCKED_DOOR).length;
    expect(countOf(heapItems(level), IronKey)).toBeGreaterThanOrEqual(lockedDoors);

    for (const mob of level.mobs) {
      expect(walkable(at(level.map, mob.pos))).toBe(true);
    }
  });
});

test('最后的商店层：走得通，房间不越界', () => {
  for (let seed = 0; seed < RUNS; seed += 1) {
    const { level, errors } = generate(seed, 21);
    expect(level).toBeInstanceOf(LastShopLevel);
    expect(errors).toEqual([]);
    expect(reachable(level, level.entrance).has(level.exit)).toBe(true);
    checkRooms(level);
  }
});

test('护身符所在的一层：从入口走得到护身符，护身符放下了', () => {
  const { level } = generate(1, 26);
  expect(level).toBeInstanceOf(LastLevel);
  // 出口在最上一行，是锁着的，走不过去，原版就是这样。
  expect(at(level.map, level.exit)).toBe(Terrain.LOCKED_EXIT);
  const [heap] = level.heaps.values();
  expect(heapItems(level).map((item) => item.constructor.name)).toEqual(['Amulet']);
  expect(reachable(level, level.entrance).has(heap?.pos ?? -1)).toBe(true);
});

test('同样的种子生成同样的一层', () => {
  const first = generate(42, 13).level.map;
  const again = generate(42, 13).level.map;
  expect(again).toEqual(first);
});
