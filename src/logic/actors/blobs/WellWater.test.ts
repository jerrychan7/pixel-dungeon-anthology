// 覆盖：[WellWater.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/WellWater.java#pos,restoreFromBundle,evolve,affect,affectHero,affectItem,seed,affectCell)。

import { beforeEach, expect, test, vi } from 'vitest';
import type { SmallScene } from '@logic/testing/small-level';
import { WaterOfAwareness } from '@logic/actors/blobs/WaterOfAwareness';
import { WaterOfHealth } from '@logic/actors/blobs/WaterOfHealth';
import { WaterOfTransmutation } from '@logic/actors/blobs/WaterOfTransmutation';
import { WellWater } from '@logic/actors/blobs/WellWater';
import { Dungeon } from '@logic/Dungeon';
import { GameScene } from '@logic/GameScene';
import { Heap } from '@logic/items/Heap';
import { Item } from '@logic/items/Item';
import { Journal } from '@logic/Journal';
import { LevelGrid, writableGrid } from '@logic/levels/LevelGrid';
import { Terrain } from '@logic/levels/Terrain';
import { files } from '@logic/outside';
import { eventsOf, HERO_POS, setScene } from '@logic/testing/small-level';

const { WIDTH } = LevelGrid;
const WELL = 10 * WIDTH + 10;

let scene: SmallScene;

beforeEach(() => {
  scene = setScene();
});

class Stone extends Item {
  constructor() {
    super();
    this.stackable = true;
  }
}
class Pebble extends Item {}

// 三种都继承真的井水，只把作用换成由测试决定的。
let heroResult = false;
let itemResult: (item: Item) => Item | null = () => null;
const asked: string[] = [];

class Health extends WaterOfHealth {
  protected override affectHero(): boolean {
    asked.push('health');
    return heroResult;
  }
  protected override affectItem(item: Item): Item | null {
    return itemResult(item);
  }
  run(): boolean {
    return this.affect();
  }
}

class Plain extends WellWater {
  run(): boolean {
    return this.affect();
  }
}

beforeEach(() => {
  heroResult = false;
  itemResult = () => null;
  asked.length = 0;
});

function water<T extends WellWater>(well: T, cell = WELL): T {
  well.seed(cell, 1);
  return well;
}

function drop(item: Item): void {
  scene.level.drop(item, WELL);
}

test('放水时搬到新的格子，原来的格子清空', () => {
  const well = water(new Plain());
  well.seed(WELL + 5, 3);
  expect(well.cur[WELL]).toBe(0);
  expect(well.cur[WELL + 5]).toBe(3);
  expect(well.volume).toBe(3);
});

test('不扩散，也不减少', () => {
  const well = water(new WaterOfHealth());
  well.act();
  well.act();
  expect(well.volume).toBe(1);
  expect(well.cur.filter((value) => value > 0)).toEqual([1]);
  expect(well.cur[WELL]).toBe(1);
});

test('看得见时按种类记进日志，看不见时不记', () => {
  Dungeon.visible.fill(false);
  water(new WaterOfHealth()).act();
  expect(Journal.records).toEqual([]);
  Dungeon.visible[WELL] = true;
  water(new WaterOfHealth()).act();
  water(new WaterOfAwareness()).act();
  water(new WaterOfTransmutation()).act();
  expect(Journal.records.map((record) => record.feature)).toEqual([
    'WELL_OF_HEALTH',
    'WELL_OF_AWARENESS',
    'WELL_OF_TRANSMUTATION',
  ]);
});

test('恢复以后找得到有水的格子', () => {
  const bundle = files.newBundle();
  water(new Health()).storeInBundle(bundle);
  const restored = new Health();
  restored.restoreFromBundle(bundle);
  scene.hero.pos = WELL;
  heroResult = true;
  expect(restored.run()).toBe(true);
});

test('英雄站在上面并且起作用：水用完', () => {
  scene.hero.pos = WELL;
  heroResult = true;
  const well = water(new Health());
  expect(well.run()).toBe(true);
  expect(well.volume).toBe(0);
  expect(well.cur[WELL]).toBe(0);
});

test('英雄不在上面时不问他；默认对谁都没有作用', () => {
  heroResult = true;
  expect(water(new Health()).run()).toBe(false);
  expect(asked).toEqual([]);
  scene.hero.pos = WELL;
  expect(water(new Plain()).run()).toBe(false);
});

test('英雄没有起作用时，接着看物品', () => {
  const pebble = new Pebble();
  drop(pebble);
  scene.hero.pos = WELL;
  itemResult = (item) => item;
  const well = water(new Health());
  expect(well.run()).toBe(true);
  expect(asked).toEqual(['health']);
  expect(well.volume).toBe(0);
  expect(scene.level.heaps.get(WELL)?.items).toEqual([pebble]);
});

test('只改了原来那件时，数量不变，也不多出一件', () => {
  const stones = new Stone();
  stones.setQuantity(3);
  drop(stones);
  itemResult = (item) => item;
  expect(water(new Health()).run()).toBe(true);
  expect(stones.quantity()).toBe(3);
  expect(scene.level.heaps.get(WELL)?.items).toEqual([stones]);
});

test('换成新的一件：只有一件时替换', () => {
  drop(new Stone());
  const pebble = new Pebble();
  itemResult = () => pebble;
  expect(water(new Health()).run()).toBe(true);
  expect(scene.level.heaps.get(WELL)?.items).toEqual([pebble]);
});

test('换成新的一件：多于一件时减一，新的放在上面', () => {
  const stones = new Stone();
  stones.setQuantity(3);
  drop(stones);
  const pebble = new Pebble();
  itemResult = () => pebble;
  expect(water(new Health()).run()).toBe(true);
  expect(stones.quantity()).toBe(2);
  expect(scene.level.heaps.get(WELL)?.items).toEqual([pebble, stones]);
});

test('对物品没有作用：弹到旁边唯一能去的格子，水还在', () => {
  writableGrid.passable.fill(false);
  writableGrid.avoid[WELL + WIDTH] = true;
  const pebble = new Pebble();
  drop(pebble);
  const well = water(new Health());
  expect(well.run()).toBe(false);
  expect(well.volume).toBe(1);
  expect(scene.level.heaps.get(WELL)).toBeNull();
  expect(scene.level.heaps.get(WELL + WIDTH)?.items).toEqual([pebble]);
});

test('弹开时可以落在能走的格子上，画面从井里跳过去', () => {
  GameScene.isOpen = true;
  writableGrid.passable.fill(false);
  writableGrid.avoid.fill(false);
  writableGrid.passable[WELL - WIDTH] = true;
  drop(new Pebble());
  const dropped = vi.spyOn(Heap.prototype, 'dropped');
  expect(water(new Health()).run()).toBe(false);
  expect(scene.level.heaps.get(WELL - WIDTH)).not.toBeNull();
  expect(dropped).toHaveBeenCalledWith(WELL);
});

test('踩到井上：起作用的那种让井变成空井，并通知画面', () => {
  GameScene.isOpen = true;
  heroResult = true;
  scene.hero.pos = WELL;
  scene.level.set(WELL, Terrain.WELL);
  scene.level.blobs.set(WaterOfHealth, water(new Health()));
  const events = eventsOf(scene.view, () => {
    WellWater.affectCell(WELL);
  });
  expect(scene.level.map[WELL]).toBe(Terrain.EMPTY_WELL);
  expect(events).toEqual([{ kind: 'mapChanged', cell: WELL }]);
});

test('格子不对、水用完了、没有起作用时，井不变', () => {
  scene.level.set(WELL, Terrain.WELL);
  WellWater.affectCell(WELL);
  scene.hero.pos = WELL;
  heroResult = true;
  // 英雄站在井上，踩的却是另一格。
  scene.hero.pos = WELL + 5;
  scene.level.blobs.set(WaterOfHealth, water(new Health(), WELL + 5));
  WellWater.affectCell(WELL);
  scene.hero.pos = WELL;
  const empty = water(new Health());
  empty.volume = 0;
  scene.level.blobs.set(WaterOfHealth, empty);
  WellWater.affectCell(WELL);
  expect(asked).toEqual([]);
  heroResult = false;
  scene.level.blobs.set(WaterOfHealth, water(new Health()));
  WellWater.affectCell(WELL);
  expect(asked).toEqual(['health']);
  expect(scene.level.map[WELL]).toBe(Terrain.WELL);
  expect(scene.hero.pos).not.toBe(HERO_POS);
});
