// 墓地房间的布置、恶魔大厅首领层的出口、坑的落点、各层用的图和地块文字，以及几个少走到的分支。预期值从 Java 推出来。
// 覆盖：[StandardPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/StandardPainter.java#paintGraveyard,paintStriped)、[HallsBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/HallsBossLevel.java#build,tilesTex,waterTex,tileName,tileDesc)、[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#pitCell,waterTex,nMobs)、[RegularLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/RegularLevel.java#randomRespawnCell)。
// 覆盖：[SewerBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/SewerBossLevel.java#tilesTex,waterTex,tileName,tileDesc)、[PrisonLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/PrisonLevel.java#tilesTex,waterTex)、[PrisonBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/PrisonBossLevel.java#tilesTex,waterTex,createItems,tileName,tileDesc)、[CavesLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CavesLevel.java#tilesTex,waterTex)、[CavesBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CavesBossLevel.java#tilesTex,waterTex,tileName,tileDesc)。
// 覆盖：[CityLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CityLevel.java#tilesTex,waterTex,water,grass)、[CityBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CityBossLevel.java#tilesTex,waterTex,tileName,tileDesc)、[HallsLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/HallsLevel.java#tilesTex,waterTex)、[LastShopLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/LastShopLevel.java#tilesTex,waterTex,createItems,decorate)、[LastLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/LastLevel.java#tilesTex,waterTex,tileName,tileDesc)、[DeadEndLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/DeadEndLevel.java#tilesTex,waterTex)。
// oxlint-disable typescript/no-unsafe-type-assertion -- 测试调用受保护的方法。

import type { Level } from '@logic/levels/Level';
import type { SmallScene } from '@logic/testing/small-level';
import { Actor } from '@logic/actors/Actor';
import { Bones } from '@logic/Bones';
import { Dungeon } from '@logic/Dungeon';
import { Generator } from '@logic/items/Generator';
import { Gold } from '@logic/items/Gold';
import { HeapType } from '@logic/items/HeapType';
import { ImpQuest } from '@logic/actors/mobs/npcs/Imp';
import { CavesBossLevel } from '@logic/levels/CavesBossLevel';
import { CavesLevel } from '@logic/levels/CavesLevel';
import { CityBossLevel } from '@logic/levels/CityBossLevel';
import { CityLevel } from '@logic/levels/CityLevel';
import { DeadEndLevel } from '@logic/levels/DeadEndLevel';
import { HallsBossLevel } from '@logic/levels/HallsBossLevel';
import { HallsLevel } from '@logic/levels/HallsLevel';
import { LastLevel } from '@logic/levels/LastLevel';
import { LastShopLevel } from '@logic/levels/LastShopLevel';
import { LevelFeeling } from '@logic/levels/Level';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { paint } from '@logic/levels/painters/StandardPainter';
import { Patch } from '@logic/levels/Patch';
import { PrisonBossLevel } from '@logic/levels/PrisonBossLevel';
import { PrisonLevel } from '@logic/levels/PrisonLevel';
import { Room } from '@logic/levels/Room';
import { RoomType } from '@logic/levels/RoomType';
import { SewerBossLevel } from '@logic/levels/SewerBossLevel';
import { SewerLevel } from '@logic/levels/SewerLevel';
import { Terrain } from '@logic/levels/Terrain';
import { setMobScene } from '@logic/testing/mob-scene';
import { pick, useRolls } from '@logic/testing/rolls';
import { Random } from '@logic/outside';
import { present } from '@shared/at';
import { beforeEach, describe, expect, test, vi } from 'vitest';

const { WIDTH } = LevelGrid;
const cell = (x: number, y: number): number => x + y * WIDTH;

let scene: SmallScene;

beforeEach(() => {
  vi.restoreAllMocks();
  scene = setMobScene();
});

function call(level: Level, name: string): unknown {
  const method = Reflect.get(level, name) as () => unknown;
  return Reflect.apply(method, level, []);
}

describe('墓地房间', () => {
  const prize = new Gold(77);

  // 房间左上角在 (4, 4)。取的随机数依次是：要不要特殊布置、哪一种、奖品在第几座坟、错开几格、每座坟的横向或纵向位置。
  function graveyard(right: number, bottom: number, rolls: number[]): Room {
    const room = new Room().set(4, 4, right, bottom);
    room.type = RoomType.STANDARD;
    vi.spyOn(Generator, 'random').mockReturnValue(prize);
    const used = useRolls(scene.view, [pick(0, 5), pick(0, 6), ...rolls]);
    paint(scene.level, room);
    expect(used.rest()).toEqual([]);
    return room;
  }

  function graves(): [number, boolean, HeapType][] {
    return [...scene.level.heaps.values()]
      .map((heap): [number, boolean, HeapType] => [heap.pos, heap.peek() === prize, heap.type])
      .toSorted((a, b) => a[0] - b[0]);
  }

  test('横着的房间：墙里铺草，坟沿横向隔一格排，纵向位置随机', () => {
    // 宽 9 高 5：坟有 4 座，纵向位置是上边加 2 再加 0 到 1。
    graveyard(13, 9, [pick(1, 4), pick(1, 2), pick(0, 2), pick(1, 2), pick(0, 2), pick(1, 2)]);
    expect(graves()).toEqual(
      [
        [cell(6, 6), false],
        [cell(8, 7), true],
        [cell(10, 6), false],
        [cell(12, 7), false],
      ]
        .toSorted((a, b) => Number(a[0]) - Number(b[0]))
        .map(([pos, won]) => [pos, won, HeapType.TOMB]),
    );
    for (let y = 5; y <= 8; y += 1) {
      for (let x = 5; x <= 12; x += 1) {
        expect(scene.level.map[cell(x, y)]).toBe(Terrain.GRASS);
      }
    }
    expect(scene.level.map[cell(4, 5)]).toBe(Terrain.WALL);
    expect(scene.level.map[cell(13, 8)]).toBe(Terrain.WALL);
  });

  test('竖着的和方的房间：坟沿纵向排，横向位置随机', () => {
    // 宽 6 高 6：坟有 6 / 2 = 3 座，横向位置是左边加 2 再加 0 到 2。
    graveyard(11, 11, [pick(0, 3), pick(0, 2), pick(2, 4), pick(0, 4), pick(3, 4)]);
    expect(graves().map(([pos, won]) => [pos, won])).toEqual([
      [cell(8, 5), true],
      [cell(6, 7), false],
      [cell(9, 9), false],
    ]);
  });

  test.each([
    [8, 10, true],
    [10, 8, true],
    [7, 12, false],
    [12, 7, false],
    [8, 9, false],
  ])('右下角在 (%i, %i) 时是不是墓地：%o', (right, bottom, yes) => {
    const room = new Room().set(4, 4, right, bottom);
    room.type = RoomType.STANDARD;
    vi.spyOn(Generator, 'random').mockReturnValue(prize);
    const rolls = [pick(0, 5), pick(0, 6), ...Array.from({ length: 20 }, () => 0)];
    useRolls(scene.view, rolls);
    paint(scene.level, room);
    expect(scene.level.map.includes(Terrain.GRASS)).toBe(yes);
    expect([...scene.level.heaps.values()].length > 0).toBe(yes);
  });
});

test('条纹房间：长边沿哪个方向，高草就隔一格横着排在那个方向上', () => {
  for (const [right, bottom, columns] of [
    [10, 8, true],
    [8, 10, false],
  ] as const) {
    const room = new Room().set(4, 4, right, bottom);
    room.type = RoomType.STANDARD;
    useRolls(scene.view, [pick(0, 5), pick(2, 6)]);
    paint(scene.level, room);
    for (let y = 5; y < bottom; y += 1) {
      for (let x = 5; x < right; x += 1) {
        const tall = columns ? x % 2 === 0 : y % 2 === 0;
        expect(scene.level.map[cell(x, y)]).toBe(tall ? Terrain.HIGH_GRASS : Terrain.EMPTY_SP);
      }
    }
  }
});

// 中间那条通道占第 10 到 13 列，出口在它上面一行的第 11 列。
test.each([1, 2, 3, 4, 5, 6])('恶魔大厅首领层第 %i 次生成：出口贴在中间通道的上沿', (seed) => {
  for (let i = 0; i < seed; i += 1) {
    Actor.clear();
    Dungeon.depth = 25;
    Dungeon.level = new HallsBossLevel();
    Dungeon.level.create();
  }
  const level = Dungeon.level;
  expect(level.exit % WIDTH).toBe(11);
  expect(level.map[level.exit]).toBe(Terrain.LOCKED_EXIT);
  // 出口在通道上面一行的墙里。原版的墙饰写在第 i*4+j 列（j 从 0 到 3），行取自第 i 条通道的内部：
  // i = 2 时不会落到出口这一行；i = 3 时从第 12 列起，它的通道顶端比中间的高时，可能落在出口右边。
  for (const around of [-WIDTH, -1]) {
    expect(level.map[level.exit + around]).toBe(Terrain.WALL);
  }
  expect([Terrain.WALL, Terrain.WALL_DECO]).toContain(level.map[level.exit + 1]);
  expect(level.map[level.exit + WIDTH]).not.toBe(Terrain.WALL);
});

test('恶魔大厅的墙有四分之一的机会变成墙饰，左边和上边是墙饰时不取随机数', () => {
  const level = new HallsLevel();
  level.map = Array.from({ length: LevelGrid.LENGTH }, () => Terrain.WALL);
  Reflect.set(level, 'roomEntrance', { random: () => cell(3, 2) });
  const int = vi.spyOn(Random, 'Int').mockReturnValue(0);
  call(level, 'decorate');
  expect(new Set(int.mock.calls.map((args) => args.join()))).toEqual(new Set(['4']));
  // 每次都取到 0：墙饰和普通墙交错排开，只有变成墙饰的格子取过随机数。
  const first = cell(1, 1);
  expect([level.map[first], level.map[first + 1], level.map[first + 2]]).toEqual([
    Terrain.WALL_DECO,
    Terrain.WALL,
    Terrain.WALL_DECO,
  ]);
  expect(int).toHaveBeenCalledTimes(level.map.filter((t) => t === Terrain.WALL_DECO).length);
});

test('没有坑房间的层，掉下去落在重新取的刷新格上', () => {
  vi.spyOn(scene.level, 'randomRespawnCell').mockReturnValue(77);
  expect(scene.level.pitCell()).toBe(77);
  expect(new HallsBossLevel().pitCell()).toBe(-1);
});

test('基类没有水的图，也不要怪物', () => {
  expect([scene.level.waterTex(), scene.level.nMobs()]).toEqual([null, 0]);
});

test('刷新怪物试 10 个格子都看得见时返回 -1', () => {
  const level = new SewerLevel();
  const room = new Room().set(4, 4, 10, 10);
  const random = vi.spyOn(level, 'randomRoom').mockReturnValue(room);
  Dungeon.visible.fill(true);
  expect(level.randomRespawnCell()).toBe(-1);
  expect(random).toHaveBeenCalledTimes(10);
});

test.each([
  [LevelFeeling.NONE, 0.45, 0.4],
  [LevelFeeling.WATER, 0.65, 0.4],
  [LevelFeeling.GRASS, 0.45, 0.6],
])('矮人城的水和草的比例（%s）', (feeling, water, grass) => {
  const level = new CityLevel();
  level.feeling = feeling;
  const patch = vi.spyOn(Patch, 'generate').mockReturnValue([]);
  call(level, 'water');
  call(level, 'grass');
  expect(patch.mock.calls).toEqual([
    [water, 4],
    [grass, 3],
  ]);
});

test.each([LastShopLevel, PrisonBossLevel])(
  '%o 把上一个角色的遗物放成骸骨堆，避开入口和告示牌',
  (cl) => {
    const level = new cl();
    level.map = [...scene.level.map];
    level.entrance = cell(5, 5);
    level.map[cell(6, 5)] = Terrain.SIGN;
    Dungeon.level = level;
    const relic = new Gold(9);
    vi.spyOn(Bones, 'get').mockReturnValue(relic);
    const at = [cell(5, 5), cell(6, 5), cell(7, 5)];
    const room = { random: () => present(at.shift(), '格子') };
    Reflect.set(level, 'roomEntrance', room);
    Reflect.set(level, 'anteroom', { random: () => cell(12, 12) });
    Reflect.set(level, 'roomExit', new Room());
    call(level, 'createItems');
    const heap = level.heaps.get(cell(7, 5));
    expect([heap?.peek(), heap?.type]).toEqual([relic, HeapType.SKELETON]);
  },
);

// 图的文件名照原版 Assets。
test.each([
  [SewerLevel, 0, 0],
  [SewerBossLevel, 0, 0],
  [PrisonLevel, 1, 1],
  [PrisonBossLevel, 1, 1],
  [CavesLevel, 2, 2],
  [CavesBossLevel, 2, 2],
  [CityLevel, 3, 3],
  [CityBossLevel, 3, 3],
  [LastShopLevel, 3, 3],
  [HallsLevel, 4, 4],
  [HallsBossLevel, 4, 4],
  [LastLevel, 4, 4],
  [DeadEndLevel, 2, 4],
])('%o 用的地块图和水面图', (cl, tiles, water) => {
  const level = new cl();
  expect([level.tilesTex(), level.waterTex()]).toEqual([`tiles${tiles}.png`, `water${water}.png`]);
});

// 首领层没有另写文字的地块用基类的文字。
test.each([SewerBossLevel, PrisonBossLevel, CavesBossLevel, CityBossLevel, HallsBossLevel])(
  '%o 没改写的地块用基类的名字和说明',
  (cl) => {
    const level = new cl();
    expect([level.tileName(Terrain.WALL), level.tileDesc(Terrain.DOOR)]).toEqual([
      scene.level.tileName(Terrain.WALL),
      scene.level.tileDesc(Terrain.DOOR),
    ]);
  },
);

test.each([
  [Terrain.WATER, 'Cold lava', "It looks like lava, but it's cold and probably safe to touch."],
  [Terrain.GRASS, 'Embermoss', null],
  [Terrain.HIGH_GRASS, 'Emberfungi', null],
  [Terrain.STATUE, 'Pillar', 'The pillar is made of real humanoid skulls. Awesome.'],
  [Terrain.STATUE_SP, 'Pillar', 'The pillar is made of real humanoid skulls. Awesome.'],
])('最后一层的地块 %i', (terrain, name, desc) => {
  const level = new LastLevel();
  expect(level.tileName(terrain)).toBe(name);
  expect(level.tileDesc(terrain)).toBe(desc ?? scene.level.tileDesc(terrain));
});

test.each([false, true])('小恶魔的任务做完（%o）以后，商店层的入口房间才立告示牌', (done) => {
  if (done) {
    ImpQuest.complete();
  }
  const level = new LastShopLevel();
  level.map = [...scene.level.map];
  level.entrance = cell(5, 5);
  const spots = [cell(5, 5), cell(6, 5)];
  Reflect.set(level, 'roomEntrance', { random: () => present(spots.shift(), '格子') });
  call(level, 'decorate');
  expect(level.map[cell(5, 5)]).not.toBe(Terrain.SIGN);
  expect(level.map[cell(6, 5)] === Terrain.SIGN).toBe(done);
});
