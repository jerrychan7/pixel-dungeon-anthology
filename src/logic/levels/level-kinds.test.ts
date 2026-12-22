// 覆盖：[SewerLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/SewerLevel.java#tilesTex,waterTex,decorate,createItems,tileName,tileDesc)、[PrisonLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/PrisonLevel.java#assignRoomType,tileName,tileDesc)、[CavesLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CavesLevel.java#CavesLevel,tileName,tileDesc)、[CityLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CityLevel.java#tileName,tileDesc)、[HallsLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/HallsLevel.java#HallsLevel,tileName,tileDesc)、[LastShopLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/LastShopLevel.java#createMobs,respawner,randomRespawnCell,tileDesc)、[LastLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/LastLevel.java#build,randomRespawnCell)、[DeadEndLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/DeadEndLevel.java#build,decorate,randomRespawnCell)。

import { beforeEach, expect, test } from 'vitest';
import { Dungeon } from '@logic/Dungeon';
import { CavesLevel } from '@logic/levels/CavesLevel';
import { CityLevel } from '@logic/levels/CityLevel';
import { DeadEndLevel } from '@logic/levels/DeadEndLevel';
import { HallsLevel } from '@logic/levels/HallsLevel';
import { LastLevel } from '@logic/levels/LastLevel';
import { LastShopLevel } from '@logic/levels/LastShopLevel';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { PrisonLevel } from '@logic/levels/PrisonLevel';
import { SewerLevel } from '@logic/levels/SewerLevel';
import { Terrain } from '@logic/levels/Terrain';
import { FakeView } from '@logic/testing/FakeView';
import { resetLogic } from '@logic/testing/reset-logic';

const { WIDTH } = LevelGrid;

beforeEach(() => {
  resetLogic({ seed: 1, output: new FakeView() });
  Dungeon.depth = 7;
});

test.each([
  { cl: SewerLevel, tile: Terrain.WATER, name: 'Murky water' },
  { cl: PrisonLevel, tile: Terrain.WATER, name: 'Dark cold water.' },
  { cl: CavesLevel, tile: Terrain.GRASS, name: 'Fluorescent moss' },
  { cl: CityLevel, tile: Terrain.HIGH_GRASS, name: 'High blooming flowers' },
  { cl: HallsLevel, tile: Terrain.STATUE_SP, name: 'Pillar' },
  { cl: LastShopLevel, tile: Terrain.WATER, name: 'Suspiciously colored water' },
  { cl: LastLevel, tile: Terrain.WATER, name: 'Cold lava' },
])('$name', ({ cl, tile, name }) => {
  const level = new cl();
  expect(level.tileName(tile)).toBe(name);
  expect(level.tileName(Terrain.WALL)).toBe('Wall');
});

test.each([
  { cl: SewerLevel, tile: Terrain.EMPTY_DECO, part: 'moss' },
  { cl: PrisonLevel, tile: Terrain.EMPTY_DECO, part: 'blood' },
  { cl: CavesLevel, tile: Terrain.EXIT, part: 'ladder' },
  { cl: CityLevel, tile: Terrain.EXIT, part: 'ramp' },
  { cl: LastShopLevel, tile: Terrain.EXIT, part: 'Inferno' },
  { cl: HallsLevel, tile: Terrain.STATUE, part: 'skulls' },
])('描述：$part', ({ cl, tile, part }) => {
  expect(new cl().tileDesc(tile)).toContain(part);
});

test('视野：默认 8，洞穴 6，恶魔大厅越深越近', () => {
  expect(new SewerLevel().viewDistance).toBe(8);
  expect(new CavesLevel().viewDistance).toBe(6);
  Dungeon.depth = 22;
  expect(new HallsLevel().viewDistance).toBe(3);
  Dungeon.depth = 26;
  expect(new HallsLevel().viewDistance).toBe(1);
});

test('没有怪物的层不补怪，也给不出重生点', () => {
  expect(new LastShopLevel().respawner()).toBeNull();
  for (const cl of [LastShopLevel, LastLevel, DeadEndLevel]) {
    expect(new cl().randomRespawnCell()).toBe(-1);
  }
});

test('死路层是固定的形状', () => {
  // 按首领层的深度生成，不用准备物品。
  Dungeon.depth = 5;
  const level = new DeadEndLevel();
  Dungeon.levelOrNull = null;
  level.create();
  expect(level.entrance).toBe(5 * WIDTH + 3);
  expect(level.exit).toBe(-1);
  expect(level.map[3 * WIDTH + 3]).toBe(Terrain.SIGN);
});
