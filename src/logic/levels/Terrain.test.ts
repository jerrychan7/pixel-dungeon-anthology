// 覆盖：[Terrain.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Terrain.java#CHASM,EMPTY,GRASS,EMPTY_WELL,WALL,DOOR,OPEN_DOOR,ENTRANCE,EXIT,EMBERS,LOCKED_DOOR,PEDESTAL,WALL_DECO,BARRICADE,EMPTY_SP,HIGH_GRASS,EMPTY_DECO,LOCKED_EXIT,UNLOCKED_EXIT,SIGN,WELL,STATUE,STATUE_SP,BOOKSHELF,ALCHEMY,CHASM_FLOOR,CHASM_FLOOR_SP,CHASM_WALL,CHASM_WATER,SECRET_DOOR,TOXIC_TRAP,SECRET_TOXIC_TRAP,FIRE_TRAP,SECRET_FIRE_TRAP,PARALYTIC_TRAP,SECRET_PARALYTIC_TRAP,INACTIVE_TRAP,POISON_TRAP,SECRET_POISON_TRAP,ALARM_TRAP,SECRET_ALARM_TRAP,LIGHTNING_TRAP,SECRET_LIGHTNING_TRAP,GRIPPING_TRAP,SECRET_GRIPPING_TRAP,SUMMONING_TRAP,SECRET_SUMMONING_TRAP,WATER_TILES,WATER,PASSABLE,LOS_BLOCKING,FLAMABLE,SECRET,SOLID,AVOID,LIQUID,PIT,UNSTITCHABLE,flags,discover)。

import { describe, expect, test } from 'vitest';
import { Terrain } from '@logic/levels/Terrain';

// 标志位的数值直接写出来，不取 Terrain 里的常量，这样常量写错也能发现。
const PASSABLE = 1;
const LOS_BLOCKING = 2;
const FLAMABLE = 4;
const SECRET = 8;
const SOLID = 16;
const AVOID = 32;
const LIQUID = 64;
const PIT = 128;
const UNSTITCHABLE = 256;

// 每行是名字、编号、标志位，由 Terrain.java 的常量和静态初始化块推出来。
const TERRAINS: readonly (readonly [keyof typeof Terrain, number, number])[] = [
  ['CHASM', 0, AVOID | PIT | UNSTITCHABLE],
  ['EMPTY', 1, PASSABLE],
  ['GRASS', 2, PASSABLE | FLAMABLE],
  ['EMPTY_WELL', 3, PASSABLE],
  ['WALL', 4, LOS_BLOCKING | SOLID | UNSTITCHABLE],
  ['DOOR', 5, PASSABLE | LOS_BLOCKING | FLAMABLE | SOLID | UNSTITCHABLE],
  ['OPEN_DOOR', 6, PASSABLE | FLAMABLE | UNSTITCHABLE],
  ['ENTRANCE', 7, PASSABLE],
  ['EXIT', 8, PASSABLE],
  ['EMBERS', 9, PASSABLE],
  ['LOCKED_DOOR', 10, LOS_BLOCKING | SOLID | UNSTITCHABLE],
  ['PEDESTAL', 11, PASSABLE | UNSTITCHABLE],
  ['WALL_DECO', 12, LOS_BLOCKING | SOLID | UNSTITCHABLE],
  ['BARRICADE', 13, LOS_BLOCKING | FLAMABLE | SOLID],
  ['EMPTY_SP', 14, PASSABLE | UNSTITCHABLE],
  ['HIGH_GRASS', 15, PASSABLE | LOS_BLOCKING | FLAMABLE],
  ['SECRET_DOOR', 16, LOS_BLOCKING | SECRET | SOLID | UNSTITCHABLE],
  ['TOXIC_TRAP', 17, AVOID],
  ['SECRET_TOXIC_TRAP', 18, PASSABLE | SECRET],
  ['FIRE_TRAP', 19, AVOID],
  ['SECRET_FIRE_TRAP', 20, PASSABLE | SECRET],
  ['PARALYTIC_TRAP', 21, AVOID],
  ['SECRET_PARALYTIC_TRAP', 22, PASSABLE | SECRET],
  ['INACTIVE_TRAP', 23, PASSABLE],
  ['EMPTY_DECO', 24, PASSABLE],
  ['LOCKED_EXIT', 25, SOLID],
  ['UNLOCKED_EXIT', 26, PASSABLE],
  ['POISON_TRAP', 27, AVOID],
  ['SECRET_POISON_TRAP', 28, PASSABLE | SECRET],
  ['SIGN', 29, PASSABLE | FLAMABLE],
  ['ALARM_TRAP', 30, AVOID],
  ['SECRET_ALARM_TRAP', 31, PASSABLE | SECRET],
  ['LIGHTNING_TRAP', 32, AVOID],
  ['SECRET_LIGHTNING_TRAP', 33, PASSABLE | SECRET],
  ['WELL', 34, AVOID],
  ['STATUE', 35, SOLID],
  ['STATUE_SP', 36, SOLID | UNSTITCHABLE],
  ['GRIPPING_TRAP', 37, AVOID],
  ['SECRET_GRIPPING_TRAP', 38, PASSABLE | SECRET],
  ['SUMMONING_TRAP', 39, AVOID],
  ['SECRET_SUMMONING_TRAP', 40, PASSABLE | SECRET],
  ['BOOKSHELF', 41, LOS_BLOCKING | FLAMABLE | SOLID | UNSTITCHABLE],
  ['ALCHEMY', 42, PASSABLE],
  ['CHASM_FLOOR', 43, AVOID | PIT | UNSTITCHABLE],
  ['CHASM_FLOOR_SP', 44, AVOID | PIT | UNSTITCHABLE],
  ['CHASM_WALL', 45, AVOID | PIT | UNSTITCHABLE],
  ['CHASM_WATER', 46, AVOID | PIT | UNSTITCHABLE],
  ['WATER', 63, PASSABLE | LIQUID | UNSTITCHABLE],
];

test.each(TERRAINS)('%s 的编号和标志位与原版一致', (name, id, flags) => {
  expect(Terrain[name]).toBe(id);
  expect(Terrain.flags(id)).toBe(flags);
});

test('标志位的数值与原版一致', () => {
  expect({
    PASSABLE: Terrain.PASSABLE,
    LOS_BLOCKING: Terrain.LOS_BLOCKING,
    FLAMABLE: Terrain.FLAMABLE,
    SECRET: Terrain.SECRET,
    SOLID: Terrain.SOLID,
    AVOID: Terrain.AVOID,
    LIQUID: Terrain.LIQUID,
    PIT: Terrain.PIT,
    UNSTITCHABLE: Terrain.UNSTITCHABLE,
  }).toEqual({
    PASSABLE,
    LOS_BLOCKING,
    FLAMABLE,
    SECRET,
    SOLID,
    AVOID,
    LIQUID,
    PIT,
    UNSTITCHABLE,
  });
});

describe('flags', () => {
  test('16 种水面的标志位都和 WATER 相同', () => {
    expect(Terrain.WATER_TILES).toBe(48);
    for (let id = 48; id < 64; id += 1) {
      expect(Terrain.flags(id)).toBe(PASSABLE | LIQUID | UNSTITCHABLE);
    }
  });

  test('没有用到的编号是 0，一直到 255', () => {
    expect(Terrain.flags(47)).toBe(0);
    for (let id = 64; id < 256; id += 1) {
      expect(Terrain.flags(id)).toBe(0);
    }
  });

  test('编号超出 0 到 255 时抛错', () => {
    expect(() => Terrain.flags(-1)).toThrow(RangeError);
    expect(() => Terrain.flags(256)).toThrow(RangeError);
  });
});

test('discover 只改隐藏的门和陷阱，别的编号原样返回', () => {
  const discovered = new Map([
    [16, 5],
    [18, 17],
    [20, 19],
    [22, 21],
    [28, 27],
    [31, 30],
    [33, 32],
    [38, 37],
    [40, 39],
  ]);
  for (let id = 0; id < 256; id += 1) {
    expect(Terrain.discover(id)).toBe(discovered.get(id) ?? id);
  }
});
