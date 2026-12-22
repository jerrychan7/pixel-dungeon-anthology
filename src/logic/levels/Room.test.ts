// 覆盖：[Room.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Room.java#neigbours,connected,distance,price,Type,NULL,STANDARD,ENTRANCE,EXIT,BOSS_EXIT,TUNNEL,PASSAGE,SHOP,BLACKSMITH,TREASURY,ARMORY,LIBRARY,LABORATORY,VAULT,TRAPS,STORAGE,MAGIC_WELL,GARDEN,CRYPT,STATUE,POOL,RAT_KING,WEAK_FLOOR,PIT,ALTAR,SPECIALS,type,random,addNeigbour,connect,entrance,inside,center,edges,storeInBundle,restoreFromBundle,shuffleTypes,useType,ROOMS,restoreRoomsFromBundle,storeRoomsInBundle,Door,EMPTY,REGULAR,UNLOCKED,HIDDEN,BARRICADE,LOCKED,set)。

import { beforeEach, expect, test, vi } from 'vitest';
import type { RoomDoorType as DoorType } from '@logic/levels/Room';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { Room, RoomDoor, RoomDoorType } from '@logic/levels/Room';
import { RoomType } from '@logic/levels/RoomType';
import { files, Random } from '@logic/outside';
import { FakeView } from '@logic/testing/FakeView';
import { resetLogic } from '@logic/testing/reset-logic';
import { at } from '@shared/at';
import { Point } from '@shared/Point';
import { Rect } from '@shared/Rect';

beforeEach(() => {
  resetLogic({ seed: 1, output: new FakeView() });
});

function room(left: number, top: number, right: number, bottom: number): Room {
  return new Room().set(left, top, right, bottom);
}

const cell = (x: number, y: number): number => x + y * LevelGrid.WIDTH;

const SPECIALS = [
  'ARMORY',
  'WEAK_FLOOR',
  'MAGIC_WELL',
  'CRYPT',
  'POOL',
  'GARDEN',
  'LIBRARY',
  'TREASURY',
  'TRAPS',
  'STORAGE',
  'STATUE',
  'LABORATORY',
  'VAULT',
  'ALTAR',
];

test('房间类型的名字和次序', () => {
  expect(RoomType.values).toEqual([
    'NULL',
    'STANDARD',
    'ENTRANCE',
    'EXIT',
    'BOSS_EXIT',
    'TUNNEL',
    'PASSAGE',
    'SHOP',
    'BLACKSMITH',
    'TREASURY',
    'ARMORY',
    'LIBRARY',
    'LABORATORY',
    'VAULT',
    'TRAPS',
    'STORAGE',
    'MAGIC_WELL',
    'GARDEN',
    'CRYPT',
    'STATUE',
    'POOL',
    'RAT_KING',
    'WEAK_FLOOR',
    'PIT',
    'ALTAR',
  ]);
  expect(new Room().type).toBe('NULL');
});

test('随机的格子在墙以内，先取列再取行', () => {
  const r = room(4, 10, 8, 13);
  const xs = new Set<number>();
  const ys = new Set<number>();
  for (let i = 0; i < 500; i += 1) {
    const pos = r.random();
    xs.add(pos % LevelGrid.WIDTH);
    ys.add(Math.trunc(pos / LevelGrid.WIDTH));
  }
  expect([...xs].toSorted((a, b) => a - b)).toEqual([5, 6, 7]);
  expect([...ys].toSorted((a, b) => a - b)).toEqual([11, 12]);

  const int = vi.spyOn(Random, 'Int');
  r.random(1);
  expect(int.mock.calls).toEqual([
    [6, 7],
    [12, 12],
  ]);
});

test('共用的边长度不小于 3 才算相邻，双方互相加', () => {
  const a = room(0, 0, 5, 5);
  const right = room(5, 2, 9, 9);
  const below = room(2, 5, 8, 9);
  const short = room(5, 3, 9, 9);
  const shortBelow = room(3, 5, 8, 9);
  const apart = room(6, 0, 9, 5);
  for (const other of [right, below, short, shortBelow, apart]) {
    a.addNeigbour(other);
  }
  expect([...a.neigbours]).toEqual([right, below]);
  expect([...right.neigbours]).toEqual([a]);
  expect(a.edges()).toBe(a.neigbours);
});

test('连接是双向的，门先是 null；连过的不会把门清掉', () => {
  const a = room(0, 0, 5, 5);
  const b = room(5, 0, 9, 5);
  a.connect(b);
  expect(a.connected.get(b)).toBeNull();
  expect(b.connected.get(a)).toBeNull();
  expect(() => a.entrance()).toThrow(TypeError);
  expect(() => a.doors()).toThrow(TypeError);

  const door = new RoomDoor(5, 2);
  a.connected.set(b, door);
  a.connect(b);
  expect(a.entrance()).toBe(door);

  const c = room(0, 5, 5, 9);
  const second = new RoomDoor(2, 5);
  a.connect(c);
  a.connected.set(c, second);
  expect(a.doors()).toEqual([door, second]);
  expect(a.entrance()).toBe(door);
  expect(() => new Room().entrance()).toThrow(RangeError);
});

test('containsCell 不算四条边', () => {
  const r = room(4, 10, 8, 13);
  expect(r.containsCell(cell(5, 11))).toBe(true);
  expect(r.containsCell(cell(7, 12))).toBe(true);
  expect(r.containsCell(cell(4, 11))).toBe(false);
  expect(r.containsCell(cell(8, 11))).toBe(false);
  expect(r.containsCell(cell(5, 10))).toBe(false);
  expect(r.containsCell(cell(5, 13))).toBe(false);
});

test('中心：边长是偶数时不取随机数，是奇数时在中间两格里选', () => {
  const int = vi.spyOn(Random, 'Int');
  expect(room(2, 3, 6, 9).center()).toEqual(new Point(4, 6));
  expect(int).not.toHaveBeenCalled();

  int.mockReturnValueOnce(1).mockReturnValueOnce(0);
  expect(room(2, 3, 7, 8).center()).toEqual(new Point(5, 5));
  int.mockReturnValueOnce(0).mockReturnValueOnce(1);
  expect(room(2, 3, 7, 8).center()).toEqual(new Point(4, 6));
  expect(int.mock.calls).toEqual([[2], [2], [2], [2]]);
});

test('寻路用的距离和代价', () => {
  const r = new Room();
  expect(r.distance()).toBe(0);
  expect(r.price()).toBe(1);
  r.distance(7);
  r.price(3);
  expect(r.distance()).toBe(7);
  expect(r.price()).toBe(3);
});

test('存取只有四条边和类型', () => {
  const r = room(1, 2, 6, 9);
  r.type = 'WEAK_FLOOR';
  r.connect(room(6, 2, 9, 9));
  const bundle = files.newBundle();
  r.storeInBundle(bundle);
  expect(bundle.fields().toSorted((a, b) => a.localeCompare(b))).toEqual([
    'bottom',
    'left',
    'right',
    'top',
    'type',
  ]);

  const restored = new Room();
  restored.restoreFromBundle(bundle);
  expect(new Rect(restored)).toEqual(new Rect(1, 2, 6, 9));
  expect(restored.type).toBe('WEAK_FLOOR');
  expect(restored.connected.size).toBe(0);

  bundle.put('type', 'KITCHEN');
  expect(() => {
    restored.restoreFromBundle(bundle);
  }).toThrow(RangeError);
});

test('特殊房间的次序：打乱、用过的移到末尾', () => {
  expect(Room.SPECIALS).toEqual(SPECIALS);

  Room.useType('CRYPT');
  expect(Room.SPECIALS).toEqual([...SPECIALS.filter((type) => type !== 'CRYPT'), 'CRYPT']);
  const before = [...Room.SPECIALS];
  Room.useType('PIT');
  expect(Room.SPECIALS).toEqual(before);

  Room.shuffleTypes();
  expect(Room.SPECIALS).not.toEqual(before);
  expect(new Set(Room.SPECIALS)).toEqual(new Set(SPECIALS));
  expect(Room.SPECIALS).toHaveLength(SPECIALS.length);
});

test('resetLogic 恢复特殊房间最初的次序', () => {
  Room.useType('ARMORY');
  resetLogic({ seed: 1, output: new FakeView() });
  expect(Room.SPECIALS).toEqual(SPECIALS);
});

test('特殊房间的次序存进存档再读回来；没有这个键时打乱', () => {
  Room.useType('ARMORY');
  const saved = [...Room.SPECIALS];
  const bundle = files.newBundle();
  Room.storeRoomsInBundle(bundle);
  expect(bundle.getStringArray('rooms')).toEqual(saved);

  Room.useType('POOL');
  Room.restoreRoomsFromBundle(bundle);
  expect(Room.SPECIALS).toEqual(saved);

  const shuffle = vi.spyOn(Random, 'shuffle');
  Room.restoreRoomsFromBundle(files.newBundle());
  expect(shuffle).toHaveBeenCalledOnce();
  expect(new Set(Room.SPECIALS)).toEqual(new Set(SPECIALS));

  bundle.put('rooms', ['ARMORY', 'KITCHEN']);
  expect(() => {
    Room.restoreRoomsFromBundle(bundle);
  }).toThrow(RangeError);
});

test('门的类型只会往后改', () => {
  const order: readonly DoorType[] = [
    'EMPTY',
    'TUNNEL',
    'REGULAR',
    'UNLOCKED',
    'HIDDEN',
    'BARRICADE',
    'LOCKED',
  ];
  expect(RoomDoorType.values).toEqual(order);
  for (const [i, from] of order.entries()) {
    for (const [j, to] of order.entries()) {
      const door = new RoomDoor(1, 2);
      expect(door.type).toBe('EMPTY');
      door.type = from;
      door.raiseType(to);
      expect(door.type).toBe(at(order, Math.max(i, j)));
    }
  }
});
