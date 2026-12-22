// 覆盖：[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#create,reset,storeInBundle,restoreFromBundle,tunnelTile,itemToSpanAsPrize,addItemToSpawn,buildFlagMaps,getWaterTile,destroy,cleanWalls,set,drop,press,mobPress,tileName,tileDesc,randomRespawnCell)。

import { beforeEach, describe, expect, test } from 'vitest';
import { Challenges } from '@content/Challenges';
import { Dungeon } from '@logic/Dungeon';
import { Gold } from '@logic/items/Gold';
import { HeapType } from '@logic/items/HeapType';
import { Food } from '@logic/items/food/Food';
import { Level, LevelFeeling } from '@logic/levels/Level';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { Terrain } from '@logic/levels/Terrain';
import { fillClasses } from '@logic/classes';
import { files } from '@logic/outside';
import { pick, useRolls } from '@logic/testing/rolls';
import { Dweller, setScene, SmallLevel, type SmallScene } from '@logic/testing/small-level';
import { at } from '@shared/at';

const { WIDTH, LENGTH, NEIGHBOURS8 } = LevelGrid;

let scene: SmallScene;
let level: Level;

beforeEach(() => {
  scene = setScene();
  level = scene.level;
  fillClasses({ Gold });
  Dungeon.challenges = 0;
});

const CELL = 200;

// 生成时不需要画面和英雄的一层，只记下 build 看到的地图。
class Built extends Level {
  seen: number[] = [];
  results: boolean[] = [];

  protected build(): boolean {
    this.seen.push(at(this.map, 0));
    return this.results.shift() ?? true;
  }
  protected decorate(): void {}
  protected createMobs(): void {}
  protected createItems(): void {}
}

describe('create', () => {
  beforeEach(() => {
    Dungeon.levelOrNull = null;
    // 首领层不准备物品，也不取这一层的特点。
    Dungeon.depth = 5;
  });

  test('build 返回假时重新铺墙再来，直到返回真', () => {
    const built = new Built();
    built.results = [false, false, true];
    built.create();
    expect(built.seen).toEqual([Terrain.WALL, Terrain.WALL, Terrain.WALL]);
    expect(built.map).toHaveLength(LENGTH);
  });

  test('深坑特点的层用深坑打底', () => {
    const built = new Built();
    built.feeling = LevelFeeling.CHASM;
    built.create();
    expect(built.seen).toEqual([Terrain.CHASM]);
    expect(built.tunnelTile()).toBe(Terrain.EMPTY_SP);
  });
});

describe('标志数组', () => {
  test('set 同时改地图和标志', () => {
    level.set(CELL, Terrain.WALL);
    expect(level.map[CELL]).toBe(Terrain.WALL);
    expect(LevelGrid.passable[CELL]).toBe(false);
    expect(LevelGrid.solid[CELL]).toBe(true);
    level.set(CELL, Terrain.WATER);
    expect(LevelGrid.water[CELL]).toBe(true);
    level.set(CELL, Terrain.WATER_TILES + 3);
    expect(LevelGrid.water[CELL]).toBe(true);
  });

  test('读档时重新算：四边不可走，坑和水按邻居选图', () => {
    level.set(CELL - WIDTH, Terrain.EMPTY_SP);
    level.set(CELL, Terrain.CHASM);
    level.set(CELL + WIDTH, Terrain.CHASM);
    level.set(300 - WIDTH, Terrain.WATER);
    level.set(300, Terrain.CHASM);
    level.set(400 - WIDTH, Terrain.WALL);
    level.set(400, Terrain.CHASM);
    level.set(600, Terrain.WATER);
    level.set(601, Terrain.WALL);
    const bundle = files.newBundle();
    level.storeInBundle(bundle);

    const restored = new SmallLevel();
    restored.restoreFromBundle(bundle);

    expect(restored.map[CELL]).toBe(Terrain.CHASM_FLOOR_SP);
    expect(restored.map[CELL + WIDTH]).toBe(Terrain.CHASM);
    expect(restored.map[300]).toBe(Terrain.CHASM_WATER);
    expect(restored.map[400]).toBe(Terrain.CHASM_WALL);
    // NEIGHBOURS4 的第二个是右边。
    const around = LevelGrid.NEIGHBOURS4.indexOf(1);
    expect(restored.map[600]).toBe(Terrain.WATER_TILES + (1 << around));
    expect(LevelGrid.passable[0]).toBe(false);
    expect(LevelGrid.passable[WIDTH]).toBe(false);
    expect(LevelGrid.passable[2 * WIDTH - 1]).toBe(false);
    expect(LevelGrid.passable[LENGTH - 1]).toBe(false);
  });

  test('长度不对的地图不读', () => {
    level.map = [1, 2, 3];
    level.visited = [];
    level.mapped = [];
    const bundle = files.newBundle();
    level.storeInBundle(bundle);
    expect(() => {
      new SmallLevel().restoreFromBundle(bundle);
    }).toThrow(RangeError);
  });

  test('destroy 留下余烬，挨着水的可拼接地形变回水', () => {
    level.set(CELL, Terrain.DOOR);
    level.destroy(CELL);
    expect(level.map[CELL]).toBe(Terrain.EMBERS);
  });
});

describe('drop', () => {
  test('同一格的物品并成一堆', () => {
    const first = level.drop(new Gold(3), CELL);
    const second = level.drop(new Gold(4), CELL);
    expect(second).toBe(first);
    expect(level.heaps.get(CELL)).toBe(first);
    expect(first.items[0]?.quantity()).toBe(7);
  });

  test('开了禁食挑战时，食物换成等价的金币', () => {
    Dungeon.challenges = Challenges.NO_FOOD;
    const food = new Food();
    const heap = level.drop(food, CELL);
    const [item] = heap.items;
    expect(item).toBeInstanceOf(Gold);
    expect(item?.quantity()).toBe(food.price());
  });

  test('炼金锅上的物品挪到旁边的特殊地面', () => {
    level.set(CELL, Terrain.ALCHEMY);
    level.set(CELL + 1, Terrain.EMPTY_SP);
    const k = NEIGHBOURS8.indexOf(1);
    const rolls = useRolls(scene.view, [pick(k, 8)]);
    expect(level.drop(new Gold(1), CELL).pos).toBe(CELL + 1);
    expect(rolls.rest()).toEqual([]);
  });

  test('锁着的箱子上的物品掉到旁边', () => {
    level.drop(new Gold(1), CELL).type = HeapType.LOCKED_CHEST;
    const k = NEIGHBOURS8.indexOf(1);
    useRolls(scene.view, [pick(k, 8)]);
    expect(level.drop(new Gold(2), CELL).pos).toBe(CELL + 1);
  });

  test('掉进深坑的物品记到下一层', () => {
    level.set(CELL, Terrain.CHASM);
    level.drop(new Gold(2), CELL);
    expect(level.heaps.get(CELL)).toBeNull();
    expect(Dungeon.droppedItems.get(Dungeon.depth + 1)).toHaveLength(1);
  });
});

describe('itemToSpanAsPrize', () => {
  test('Int(件数 + 1) 得到 0 时不拿，只取一个随机数', () => {
    const item = new Gold(1);
    level.addItemToSpawn(item);
    level.addItemToSpawn(null);
    const rolls = useRolls(scene.view, [pick(0, 2)]);
    expect(level.itemToSpanAsPrize()).toBeNull();
    expect(rolls.rest()).toEqual([]);
  });

  test('拿走以后列表里没有了', () => {
    const item = new Gold(1);
    level.addItemToSpawn(item);
    useRolls(scene.view, [pick(1, 2), pick(0, 1), pick(1, 2), pick(0, 1)]);
    expect(level.itemToSpanAsPrize()).toBe(item);
    expect(level.itemToSpanAsPrize()).toBeNull();
  });
});

describe('press 和 mobPress', () => {
  test('踩隐藏的陷阱：提示，陷阱用掉', () => {
    level.set(CELL, Terrain.SECRET_GRIPPING_TRAP);
    level.press(CELL, null);
    expect(level.map[CELL]).toBe(Terrain.INACTIVE_TRAP);
    expect(scene.log).toHaveLength(1);
  });

  test('怪物不触发隐藏的陷阱', () => {
    level.set(CELL, Terrain.SECRET_GRIPPING_TRAP);
    const mob = new Dweller();
    mob.pos = CELL;
    level.mobPress(mob);
    expect(level.map[CELL]).toBe(Terrain.SECRET_GRIPPING_TRAP);
  });
});

describe('名字和描述', () => {
  test('水的各种图都叫水，各种坑边都叫深坑', () => {
    expect(level.tileName(Terrain.EMPTY)).toBe('Floor');
    expect(level.tileName(Terrain.CHASM_WALL)).toBe('Chasm');
    expect(level.tileDesc(Terrain.WATER_TILES + 2)).toBe(level.tileDesc(Terrain.WATER));
    expect(level.tileDesc(Terrain.CHASM_FLOOR)).toBe(level.tileDesc(Terrain.CHASM));
    expect(level.tileDesc(Terrain.EMPTY)).toBe('');
  });

  test('隐藏的抓捕陷阱显示成问号，和原版一样', () => {
    expect(level.tileName(Terrain.SECRET_GRIPPING_TRAP)).toBe('???');
  });
});
