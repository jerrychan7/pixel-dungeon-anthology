// 覆盖：[AltarPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/AltarPainter.java#paint)、[ArmoryPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/ArmoryPainter.java#paint)、[BlacksmithPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/BlacksmithPainter.java#paint)、[BossExitPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/BossExitPainter.java#paint)、[CryptPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/CryptPainter.java#paint)、[EntrancePainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/EntrancePainter.java#paint)、[ExitPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/ExitPainter.java#paint)、[GardenPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/GardenPainter.java#paint)、[LaboratoryPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/LaboratoryPainter.java#paint,prize)、[LibraryPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/LibraryPainter.java#paint)、[MagicWellPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/MagicWellPainter.java#paint)、[PassagePainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/PassagePainter.java#paint,xy2p,p2xy)、[PitPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/PitPainter.java#paint)、[PoolPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/PoolPainter.java#paint)、[RatKingPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/RatKingPainter.java#paint,addChest)、[ShopPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/ShopPainter.java#paint,range,placeShopkeeper)、[StandardPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/StandardPainter.java#paint,paintBridge,paintFissure)、[StatuePainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/StatuePainter.java#paint)、[StoragePainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/StoragePainter.java#paint)、[TrapsPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/TrapsPainter.java#paint)、[TreasuryPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/TreasuryPainter.java#paint)、[TunnelPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/TunnelPainter.java#paint)、[VaultPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/VaultPainter.java#paint)、[WeakFloorPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/WeakFloorPainter.java#paint)。

import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';
import type { Item } from '@logic/items/Item';
import { ItemCategory } from '@content/ItemCategory';
import { Dungeon } from '@logic/Dungeon';
import { DungeonSetup } from '@logic/DungeonSetup';
import { HeroClass } from '@logic/actors/hero/HeroClass';
import { Generator } from '@logic/items/Generator';
import { HeapType } from '@logic/items/HeapType';
import type { Level } from '@logic/levels/Level';
import { LastShopLevel } from '@logic/levels/LastShopLevel';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { perimeterOf, p2xy, xy2p } from '@logic/levels/painters/perimeter';
import { paintRoom } from '@logic/levels/painters/room-painters';
import { Room, RoomDoor, RoomDoorType } from '@logic/levels/Room';
import { RoomType } from '@logic/levels/RoomType';
import { Terrain } from '@logic/levels/Terrain';
import { registerAll } from '@logic/register-all';
import { FakeView } from '@logic/testing/FakeView';
import { resetLogic } from '@logic/testing/reset-logic';
import { useRolls } from '@logic/testing/rolls';
import { SmallLevel } from '@logic/testing/small-level';
import { at } from '@shared/at';

const { WIDTH, LENGTH } = LevelGrid;
// 画师不该写到的格子。
const UNTOUCHED = -1;

let level: Level;
let errors: unknown[][];

function setUp(depth: number, seed = 1): void {
  resetLogic({ seed, output: new FakeView() });
  registerAll();
  DungeonSetup.init(HeroClass.WARRIOR, 0);
  Generator.reset();
  Dungeon.depth = depth;
  level = new SmallLevel();
  level.map = Array.from({ length: LENGTH }, () => UNTOUCHED);
}

beforeEach(() => {
  errors = [];
  vi.spyOn(console, 'error').mockImplementation((...args) => {
    errors.push(args);
  });
  setUp(7);
});

afterEach(() => {
  vi.restoreAllMocks();
});

const cell = (x: number, y: number): number => x + y * WIDTH;

// 一个房间和门另一边的房间。doors 是这个房间墙上的门。
function roomWith(
  type: RoomType,
  doors: readonly (readonly [number, number])[],
  right = 12,
  bottom = 12,
): { room: Room; doors: RoomDoor[] } {
  const room = new Room().set(4, 4, right, bottom);
  room.type = type;
  const made = doors.map(([x, y]) => {
    const door = new RoomDoor(x, y);
    room.connected.set(new Room(), door);
    return door;
  });
  return { room, doors: made };
}

function paint(room: Room): void {
  paintRoom(level, room);
}

function where(terrain: number): number[] {
  return level.map.flatMap((t, i) => (t === terrain ? [i] : []));
}

function itemsOnFloor(): Item[] {
  return level.heaps.values().flatMap((heap) => heap.items);
}

// 把要放下的物品全部拿出来看。每次拿不拿是随机的，多试几次就能拿光。
function spawnNames(): string[] {
  const names = Array.from({ length: 200 }, () => level.itemToSpanAsPrize()).flatMap((item) =>
    item === null ? [] : [item.constructor.name],
  );
  return names.toSorted((a, b) => a.localeCompare(b));
}

const ALL_TYPES = RoomType.values.filter((type) => type !== RoomType.NULL);

describe.each(ALL_TYPES)('%s', (type) => {
  test.each([
    { name: '门在左边', door: [4, 8] as const },
    { name: '门在右边', door: [12, 7] as const },
    { name: '门在上边', door: [7, 4] as const },
    { name: '门在下边', door: [9, 12] as const },
  ])('$name：不出错，不写到房间外面', ({ door }) => {
    for (const depth of [6, 7, 9, 11, 16, 21]) {
      for (let seed = 0; seed < 5; seed += 1) {
        setUp(depth, seed);
        const { room } = roomWith(type, [door]);
        paint(room);
        // 花园的两株植物抽到同一格时原版也会停在半路。
        if (type !== RoomType.GARDEN) {
          expect(errors).toEqual([]);
        }
        const outside = level.map.flatMap((t, i) =>
          t !== UNTOUCHED &&
          (i % WIDTH < 4 ||
            i % WIDTH > 12 ||
            Math.trunc(i / WIDTH) < 4 ||
            Math.trunc(i / WIDTH) > 12)
            ? [i]
            : [],
        );
        expect(outside).toEqual([]);
      }
    }
  });
});

test.each([
  { type: RoomType.STANDARD, door: RoomDoorType.REGULAR },
  { type: RoomType.ENTRANCE, door: RoomDoorType.REGULAR },
  { type: RoomType.EXIT, door: RoomDoorType.REGULAR },
  { type: RoomType.BOSS_EXIT, door: RoomDoorType.REGULAR },
  { type: RoomType.TUNNEL, door: RoomDoorType.TUNNEL },
  { type: RoomType.PASSAGE, door: RoomDoorType.TUNNEL },
  { type: RoomType.SHOP, door: RoomDoorType.REGULAR },
  { type: RoomType.BLACKSMITH, door: RoomDoorType.UNLOCKED },
  { type: RoomType.TREASURY, door: RoomDoorType.LOCKED },
  { type: RoomType.ARMORY, door: RoomDoorType.LOCKED },
  { type: RoomType.LIBRARY, door: RoomDoorType.LOCKED },
  { type: RoomType.LABORATORY, door: RoomDoorType.LOCKED },
  { type: RoomType.VAULT, door: RoomDoorType.LOCKED },
  { type: RoomType.TRAPS, door: RoomDoorType.REGULAR },
  { type: RoomType.STORAGE, door: RoomDoorType.BARRICADE },
  { type: RoomType.MAGIC_WELL, door: RoomDoorType.REGULAR },
  { type: RoomType.GARDEN, door: RoomDoorType.REGULAR },
  { type: RoomType.CRYPT, door: RoomDoorType.LOCKED },
  { type: RoomType.STATUE, door: RoomDoorType.LOCKED },
  { type: RoomType.POOL, door: RoomDoorType.REGULAR },
  { type: RoomType.RAT_KING, door: RoomDoorType.HIDDEN },
  { type: RoomType.WEAK_FLOOR, door: RoomDoorType.REGULAR },
  { type: RoomType.PIT, door: RoomDoorType.LOCKED },
  { type: RoomType.ALTAR, door: RoomDoorType.EMPTY },
])('$type 把门定成 $door', ({ type, door }) => {
  const { room, doors } = roomWith(type, [[4, 8]]);
  paint(room);
  expect(at(doors, 0).type).toBe(door);
});

test.each([
  { type: RoomType.TREASURY, spawn: ['IronKey'] },
  { type: RoomType.STORAGE, spawn: ['PotionOfLiquidFlame'] },
  { type: RoomType.TRAPS, spawn: ['PotionOfLevitation'] },
  { type: RoomType.POOL, spawn: ['PotionOfInvisibility'] },
  { type: RoomType.STATUE, spawn: ['IronKey'] },
  { type: RoomType.CRYPT, spawn: ['IronKey'] },
  { type: RoomType.ARMORY, spawn: ['IronKey'] },
])('$type 要另外放下 $spawn', ({ type, spawn }) => {
  const { room } = roomWith(type, [[4, 8]]);
  paint(room);
  expect(spawnNames()).toEqual(spawn);
});

describe('通道', () => {
  test('环形通道只有一个门时铺满墙里面一圈', () => {
    const { room } = roomWith(RoomType.PASSAGE, [[7, 4]]);
    paint(room);
    expect(where(Terrain.EMPTY)).toHaveLength(perimeterOf(room));
  });

  test('环形通道空着最长的那一段', () => {
    const { room } = roomWith(RoomType.PASSAGE, [
      [6, 4],
      [9, 4],
    ]);
    paint(room);
    expect(where(Terrain.EMPTY)).toEqual([cell(6, 5), cell(7, 5), cell(8, 5), cell(9, 5)]);
  });

  test('一圈的编号和坐标互相对得上', () => {
    const room = new Room().set(4, 4, 11, 9);
    for (let p = 0; p < perimeterOf(room); p += 1) {
      const xy = p2xy(room, p);
      const wall = { x: xy.x, y: xy.y };
      if (xy.y === 5) {
        wall.y = 4;
      } else if (xy.x === 10) {
        wall.x = 11;
      } else if (xy.y === 8) {
        wall.y = 9;
      } else {
        wall.x = 4;
      }
      // oxlint-disable-next-line typescript/no-unsafe-type-assertion -- xy2p 只用到坐标。
      expect(xy2p(room, wall as Parameters<typeof xy2p>[1])).toBe(p);
    }
  });

  test('直通道从两边的门拐到中间', () => {
    const { room } = roomWith(RoomType.TUNNEL, [
      [4, 6],
      [12, 9],
    ]);
    room.right = 12;
    room.bottom = 10;
    paint(room);
    expect(where(Terrain.EMPTY)).toEqual(
      [
        cell(5, 6),
        cell(5, 7),
        cell(6, 7),
        cell(7, 7),
        cell(8, 7),
        cell(9, 7),
        cell(10, 7),
        cell(11, 7),
        cell(11, 8),
        cell(11, 9),
      ].toSorted((a, b) => a - b),
    );
  });
});

test('出口和首领层的锁门出口', () => {
  const { room } = roomWith(RoomType.EXIT, [[4, 8]]);
  paint(room);
  expect(where(Terrain.EXIT)).toEqual([level.exit]);
  const boss = roomWith(RoomType.BOSS_EXIT, [[4, 8]]).room;
  paint(boss);
  expect(level.exit).toBe(cell(8, 4));
  expect(level.map[level.exit]).toBe(Terrain.LOCKED_EXIT);
});

test('塌地板的房间从门那一边伸出长短不一的地板', () => {
  const { room } = roomWith(RoomType.WEAK_FLOOR, [[4, 8]]);
  paint(room);
  for (let y = 5; y < 12; y += 1) {
    expect(level.map[cell(5, y)]).toBe(Terrain.EMPTY_SP);
    expect(level.map[cell(11, y)]).toBe(Terrain.CHASM);
  }
});

describe('宝库', () => {
  test('三种摆法里第一、二种要金钥匙', () => {
    const seen = new Set<string>();
    for (let seed = 0; seed < 40; seed += 1) {
      setUp(7, seed);
      paint(roomWith(RoomType.VAULT, [[4, 8]]).room);
      const types = level.heaps
        .values()
        .map((heap) => heap.type)
        .join();
      seen.add(`${types}|${spawnNames().join()}`);
      // 两个水晶箱里的东西不同类。
      if (types.startsWith('CRYSTAL_CHEST')) {
        expect(new Set(itemsOnFloor().map((item) => item.constructor)).size).toBe(2);
      }
    }
    expect(seen).toEqual(
      new Set([
        'CRYSTAL_CHEST,CRYSTAL_CHEST|GoldenKey,IronKey',
        'HEAP|IronKey',
        'LOCKED_CHEST|GoldenKey,IronKey',
      ]),
    );
  });
});

test('墓室放一座坟，藏宝室的箱子里第一个是宝箱怪', () => {
  paint(roomWith(RoomType.CRYPT, [[4, 8]]).room);
  expect(level.heaps.values().map((heap) => heap.type)).toEqual([HeapType.TOMB]);
  const seen = new Set<number>();
  for (let seed = 0; seed < 20; seed += 1) {
    setUp(7, seed);
    paint(roomWith(RoomType.TREASURY, [[4, 8]]).room);
    seen.add(level.heaps.values().filter((heap) => heap.type === HeapType.MIMIC).length);
  }
  expect([...seen].toSorted((a, b) => a - b)).toEqual([0, 1]);
});

test('实验室拿到的不是药水就放回去', () => {
  const kept = Generator.randomOf(ItemCategory.ARMOR);
  level.addItemToSpawn(kept);
  paint(roomWith(RoomType.LABORATORY, [[4, 8]]).room);
  expect(itemsOnFloor().every((item) => item !== kept)).toBe(true);
  expect(spawnNames()).toContain(kept.constructor.name);
  expect(where(Terrain.ALCHEMY)).toHaveLength(1);
});

test('池子里三条食人鱼', () => {
  paint(roomWith(RoomType.POOL, [[4, 8]]).room);
  const fish = [...level.mobs];
  expect(fish.map((mob) => mob.constructor.name)).toEqual(['Piranha', 'Piranha', 'Piranha']);
  expect(new Set(fish.map((mob) => mob.pos)).size).toBe(3);
});

test('鼠王的房间里门口不放箱子，有一个是宝箱怪', () => {
  paint(roomWith(RoomType.RAT_KING, [[4, 8]]).room);
  expect(level.heaps.get(cell(5, 8))).toBeNull();
  const heaps = level.heaps.values();
  // 墙里面一圈 24 格，少门口一格。
  expect(heaps).toHaveLength(23);
  expect(heaps.filter((heap) => heap.type === HeapType.MIMIC)).toHaveLength(1);
});

describe('商店', () => {
  test.each([
    { depth: 6, count: 15 },
    { depth: 11, count: 15 },
    { depth: 16, count: 15 },
    { depth: 21, count: 14 },
  ])('第 $depth 层卖 $count 件', ({ depth, count }) => {
    setUp(depth);
    paint(roomWith(RoomType.SHOP, [[4, 8]]).room);
    expect(itemsOnFloor()).toHaveLength(count);
    expect(level.heaps.values().every((heap) => heap.type === HeapType.FOR_SALE)).toBe(true);
    expect([...level.mobs].map((mob) => mob.constructor.name)).toEqual(['Shopkeeper']);
    // 货物沿墙里面一圈居中摆，离门最远的两头空着，门里面那一格没有货物。
    expect(level.heaps.get(cell(5, 8))).toBeNull();
    const [keeper] = level.mobs;
    const { room } = roomWith(RoomType.SHOP, [[4, 8]]);
    expect(room.containsCell(keeper?.pos ?? -1)).toBe(true);
    expect(level.heaps.get(keeper?.pos ?? -1)).toBeNull();
  });

  test('最后的商店里是小恶魔，身边的地面变成水', () => {
    setUp(21);
    const shop = new LastShopLevel();
    shop.map = level.map;
    level = shop;
    paint(roomWith(RoomType.SHOP, [[4, 8]]).room);
    const [keeper] = level.mobs;
    expect(keeper?.constructor.name).toBe('ImpShopkeeper');
    expect(level.map[keeper?.pos ?? -1]).toBe(Terrain.WATER);
  });
});

test('普通房间在首领层不取随机数，整块空地', () => {
  setUp(5);
  const { room } = roomWith(RoomType.STANDARD, [[4, 8]]);
  useRolls(new FakeView(), []);
  paint(room);
  expect(errors).toEqual([]);
  expect(where(Terrain.EMPTY)).toHaveLength(49);
});
