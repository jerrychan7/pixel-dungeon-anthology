// 覆盖：[RegularLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/RegularLevel.java#assignRoomType,paintWater,paintGrass,placeTraps,nTraps,split,paintDoors,joinRooms,nMobs,randomRoom,room,pitCell)。

import { beforeEach, describe, expect, test } from 'vitest';
import type { RoomDoorType as DoorType } from '@logic/levels/Room';
import { Dungeon } from '@logic/Dungeon';
import { Level, LevelFeeling } from '@logic/levels/Level';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { RegularLevel } from '@logic/levels/RegularLevel';
import { Room, RoomDoor, RoomDoorType } from '@logic/levels/Room';
import { RoomType } from '@logic/levels/RoomType';
import { Terrain } from '@logic/levels/Terrain';
import { FakeView } from '@logic/testing/FakeView';
import { resetLogic } from '@logic/testing/reset-logic';
import { pick, useRolls } from '@logic/testing/rolls';
import { at } from '@shared/at';
import { Rect } from '@shared/Rect';

const { WIDTH, LENGTH } = LevelGrid;
const cell = (x: number, y: number): number => x + y * WIDTH;

class Probe extends RegularLevel {
  lake: boolean[] = [];
  lawn: boolean[] = [];

  constructor() {
    super();
    this.map = Array.from({ length: LENGTH }, () => Terrain.EMPTY);
  }

  protected water(): boolean[] {
    return this.lake;
  }
  protected grass(): boolean[] {
    return this.lawn;
  }
  protected override decorate(): void {}

  add(...rooms: Room[]): void {
    for (const room of rooms) {
      this.rooms.add(room);
    }
  }
  splitAll(rect: Rect): Room[] {
    this.split(rect);
    return [...this.rooms];
  }
  assign(specials: RoomType[]): void {
    this.specials = specials;
    this.assignRoomType();
  }
  doors(room: Room): void {
    this.paintDoors(room);
  }
  join(r: Room, n: Room): boolean {
    return this.joinRooms(r, n);
  }
  flood(): void {
    this.paintWater();
    this.paintGrass();
  }
  traps(): void {
    this.placeTraps();
  }
  find(type: RoomType, tries: number): Room | null {
    return this.randomRoom(type, tries);
  }
  static needPit(): void {
    Level.pitRoomNeeded = true;
  }
  static weak(): boolean {
    return Level.weakFloorCreated;
  }
}

let view: FakeView;
let level: Probe;

beforeEach(() => {
  view = new FakeView();
  resetLogic({ seed: 1, output: view });
  Dungeon.depth = 3;
  level = new Probe();
});

function room(left: number, top: number, right: number, bottom: number): Room {
  return new Room().set(left, top, right, bottom);
}

describe('split', () => {
  test('放得下就不再切：先取一个数，它大于 0 时照样收下不小于下限又超过下限乘下限的矩形', () => {
    const rolls = useRolls(view, [0.9, 0.4, pick(0, 2), 0.5, 0.5]);
    // 宽 8 高 8：第一个数 0.9 不小于等于 0，转去切；第二个数决定左右切；切出的两块各取一个数后收下。
    const rooms = level.splitAll(new Rect(0, 0, 8, 8));
    expect(rolls.rest()).toEqual([]);
    expect(rooms.map((r) => [r.left, r.right])).toEqual([
      [0, 3],
      [3, 8],
    ]);
  });

  test('太宽又太矮时直接横着切，不先取判断用的数', () => {
    const rolls = useRolls(view, [pick(1, 4), 0.5, 0.5]);
    const rooms = level.splitAll(new Rect(0, 0, 10, 4));
    expect(rolls.rest()).toEqual([]);
    expect(rooms.map((r) => [r.left, r.right])).toEqual([
      [0, 4],
      [4, 10],
    ]);
  });
});

test('高超过上限时，取到 0 也不收，接着切', () => {
  const rolls = useRolls(view, [0, 0.9, pick(2, 4), 0.5, 0.5]);
  const rooms = level.splitAll(new Rect(0, 0, 8, 10));
  expect(rolls.rest()).toEqual([]);
  expect(rooms.map((r) => [r.top, r.bottom])).toEqual([
    [0, 5],
    [5, 10],
  ]);
});

describe('assignRoomType', () => {
  // 中间一个大房间，周围 count 个只和它相连的房间。
  function star(count: number): Room[] {
    const hub = room(0, 0, 30, 10);
    const leaves = Array.from({ length: count }, (_, i) => room(i * 5, 10, i * 5 + 5, 16));
    for (const leaf of leaves) {
      hub.connect(leaf);
    }
    level.add(hub, ...leaves);
    return [hub, ...leaves];
  }

  test('没有连接的房间不给类型，标准房间至少 4 个', () => {
    const rooms = star(6);
    const lonely = room(0, 10, 5, 16);
    level.add(lonely);
    level.assign([]);
    expect(lonely.type).toBe(RoomType.NULL);
    expect(rooms.filter((r) => r.type === RoomType.STANDARD).length).toBeGreaterThanOrEqual(4);
    expect(rooms.every((r) => r.type === RoomType.STANDARD || r.type === RoomType.TUNNEL)).toBe(
      true,
    );
  });

  test('通道里随机补到正好 4 个标准房间', () => {
    const ring = Array.from({ length: 6 }, (_, i) => room(i * 5, 0, i * 5 + 5, 6));
    ring.forEach((r, i) => {
      r.connect(at(ring, (i + 1) % ring.length));
    });
    level.add(...ring);
    // 六个房间都有两个连接，各取一次 Int(4)，都成通道；再从里面挑 4 个。
    const rolls = useRolls(view, [...ring.map(() => 0.9), ...[0, 1, 2, 3].map((k) => pick(k, 6))]);
    level.assign([]);
    expect(rolls.rest()).toEqual([]);
    expect(ring.filter((r) => r.type === RoomType.STANDARD)).toHaveLength(4);
  });

  test('第 2、7、12、17、22 层的第一个特殊房间是实验室', () => {
    Dungeon.depth = 7;
    const rooms = star(6);
    level.assign([RoomType.ARMORY, RoomType.LABORATORY]);
    expect(rooms.filter((r) => r.type === RoomType.LABORATORY)).toHaveLength(1);
  });

  test('上一层塌了地板时先给接住人的房间', () => {
    Probe.needPit();
    const rooms = star(6);
    level.assign([RoomType.ARMORY, RoomType.POOL]);
    expect(rooms.filter((r) => r.type === RoomType.PIT)).toHaveLength(1);
    expect(rooms.some((r) => r.type === RoomType.ARMORY)).toBe(false);
  });

  test('选中塌地板的房间时记下来', () => {
    const rooms = star(6);
    level.assign([RoomType.WEAK_FLOOR]);
    expect(rooms.some((r) => r.type === RoomType.WEAK_FLOOR)).toBe(true);
    expect(Probe.weak()).toBe(true);
  });
});

describe('门', () => {
  function pair(type: DoorType): { r: Room; n: Room; door: RoomDoor } {
    const r = room(0, 0, 6, 6);
    const n = room(6, 0, 12, 6);
    r.type = RoomType.TUNNEL;
    n.type = RoomType.TUNNEL;
    const door = new RoomDoor(6, 3);
    door.raiseType(type);
    r.connected.set(n, door);
    n.connected.set(r, door);
    return { r, n, door };
  }

  test.each([
    { type: RoomDoorType.EMPTY, terrain: Terrain.EMPTY },
    { type: RoomDoorType.UNLOCKED, terrain: Terrain.DOOR },
    { type: RoomDoorType.LOCKED, terrain: Terrain.LOCKED_DOOR },
    { type: RoomDoorType.HIDDEN, terrain: Terrain.SECRET_DOOR },
  ])('$type', ({ type, terrain }) => {
    const { r } = pair(type);
    level.doors(r);
    expect(level.map[cell(6, 3)]).toBe(terrain);
    expect(level.secretDoors).toBe(terrain === Terrain.SECRET_DOOR ? 1 : 0);
  });

  test('普通门：第 1 层不取随机数', () => {
    Dungeon.depth = 1;
    const { r } = pair(RoomDoorType.REGULAR);
    useRolls(view, []);
    level.doors(r);
    expect(level.map[cell(6, 3)]).toBe(Terrain.DOOR);
  });

  test.each([
    { depth: 2, n: 10 },
    { depth: 5, n: 7 },
    { depth: 6, n: 6 },
  ])('普通门：第 $depth 层有 1/$n 是暗门', ({ depth, n }) => {
    Dungeon.depth = depth;
    const { r } = pair(RoomDoorType.REGULAR);
    useRolls(view, [0.99 / n, 1.01 / n]);
    level.doors(r);
    expect(level.map[cell(6, 3)]).toBe(Terrain.SECRET_DOOR);
    expect(level.secretDoors).toBe(1);
    level.doors(r);
    expect(level.map[cell(6, 3)]).toBe(Terrain.DOOR);
    expect(level.secretDoors).toBe(1);
  });

  test('路障有三分之一是书架', () => {
    const { r } = pair(RoomDoorType.BARRICADE);
    useRolls(view, [pick(0, 3), pick(1, 3)]);
    level.doors(r);
    expect(level.map[cell(6, 3)]).toBe(Terrain.BOOKSHELF);
    level.doors(r);
    expect(level.map[cell(6, 3)]).toBe(Terrain.BARRICADE);
  });
});

describe('joinRooms', () => {
  function standard(left: number, top: number, right: number, bottom: number): Room {
    const r = room(left, top, right, bottom);
    r.type = RoomType.STANDARD;
    return r;
  }

  test('两个标准房间共用的边够长、合起来不太宽时打通', () => {
    const r = standard(0, 0, 4, 4);
    const n = standard(4, 1, 8, 6);
    expect(level.join(r, n)).toBe(true);
    level.map = level.map.map(() => Terrain.WALL);
    level.join(r, n);
    expect(level.map.flatMap((t, i) => (t === Terrain.EMPTY ? [i] : []))).toEqual([
      cell(4, 2),
      cell(4, 3),
    ]);
  });

  test.each([
    ['不都是标准房间', () => [room(0, 0, 4, 4), standard(4, 1, 8, 6)] as const],
    ['共用的边太短', () => [standard(0, 0, 4, 4), standard(4, 2, 8, 6)] as const],
    ['边和较大的房间一样长', () => [standard(0, 0, 4, 4), standard(4, 0, 8, 4)] as const],
    ['合起来超过上限', () => [standard(0, 0, 5, 4), standard(5, 1, 10, 6)] as const],
  ])('%s时不打通', (_, make) => {
    const [r, n] = make();
    expect(level.join(r, n)).toBe(false);
  });
});

test('水只铺在空地上，草按周围的草多少决定高矮', () => {
  level.map[cell(3, 3)] = Terrain.WALL;
  level.lake = level.map.map((_, i) => i === cell(3, 3) || i === cell(4, 3));
  level.lawn = level.map.map((_, i) => i === cell(10, 10));
  // 周围没有草时 count 是 1，高草的机会是 1/12。
  useRolls(view, [0.08]);
  level.flood();
  expect(level.map[cell(3, 3)]).toBe(Terrain.WALL);
  expect(level.map[cell(4, 3)]).toBe(Terrain.WATER);
  expect(level.map[cell(10, 10)]).toBe(Terrain.HIGH_GRASS);
  level.map[cell(10, 10)] = Terrain.EMPTY;
  useRolls(view, [0.09]);
  level.flood();
  expect(level.map[cell(10, 10)]).toBe(Terrain.GRASS);
});

test('草多的层在房间的四个内角种草，通道不种', () => {
  level.feeling = LevelFeeling.GRASS;
  const standard = room(1, 1, 7, 7);
  standard.type = RoomType.STANDARD;
  const tunnel = room(10, 1, 16, 7);
  tunnel.type = RoomType.TUNNEL;
  level.add(standard, tunnel);
  level.lake = level.map.map(() => false);
  level.lawn = level.map.map(() => false);
  useRolls(view, [0.9, 0.9, 0.9, 0.9]);
  level.flood();
  expect(level.map.flatMap((t, i) => (t === Terrain.GRASS ? [i] : []))).toEqual([
    cell(2, 2),
    cell(6, 2),
    cell(2, 6),
    cell(6, 6),
  ]);
});

test('陷阱只放在空地上，没放下的不取种类', () => {
  Dungeon.depth = 3;
  level.add(room(0, 0, 6, 6));
  level.map[100] = Terrain.WALL;
  // Int(1, 房间数 + 层数) 是 Int(1, 4)；得到 2 个。
  const rolls = useRolls(view, [pick(1, 3), pick(100, LENGTH), pick(200, LENGTH), pick(7, 8)]);
  level.traps();
  expect(rolls.rest()).toEqual([]);
  expect(level.map[100]).toBe(Terrain.WALL);
  expect(level.map[200]).toBe(Terrain.SECRET_SUMMONING_TRAP);
});

test('超过第 1 层时陷阱至少一个', () => {
  level.add(room(0, 0, 6, 6));
  useRolls(view, [pick(0, 3), pick(200, LENGTH), pick(0, 8)]);
  level.traps();
  expect(level.map[200]).toBe(Terrain.SECRET_TOXIC_TRAP);
});

test('怪物数每次取一个随机数', () => {
  Dungeon.depth = 7;
  useRolls(view, [pick(2, 3)]);
  expect(level.nMobs()).toBe(6);
});

test('room 不算没有类型的房间和墙', () => {
  const r = room(0, 0, 6, 6);
  level.add(r);
  expect(level.room(cell(2, 2))).toBeNull();
  r.type = RoomType.PIT;
  expect(level.room(cell(2, 2))).toBe(r);
  expect(level.room(cell(0, 2))).toBeNull();
  expect(r.containsCell(level.pitCell())).toBe(true);
  expect(level.find(RoomType.STANDARD, 3)).toBeNull();
});
