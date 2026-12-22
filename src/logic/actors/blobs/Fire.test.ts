// 覆盖：[Fire.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/Fire.java#evolve,burn,seed,tileDesc)。

import { beforeEach, expect, test } from 'vitest';
import type { SmallScene } from '@logic/testing/small-level';
import { Fire } from '@logic/actors/blobs/Fire';
import { Burning } from '@logic/actors/buffs/Burning';
import { GameScene } from '@logic/GameScene';
import { Heap } from '@logic/items/Heap';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { Terrain } from '@logic/levels/Terrain';
import { Dungeon } from '@logic/Dungeon';
import { Dweller, eventsOf, HERO_POS, place, setScene } from '@logic/testing/small-level';

const { WIDTH, LENGTH } = LevelGrid;
const CELL = 10 * WIDTH + 10;

let scene: SmallScene;

beforeEach(() => {
  scene = setScene();
});

function filled(fire: Fire): Record<number, number> {
  return Object.fromEntries([...fire.cur.entries()].filter(([, value]) => value !== 0));
}

function fireAt(cell: number, amount: number): Fire {
  const fire = new Fire();
  fire.seed(cell, amount);
  return fire;
}

test('不能烧的地方：每回合减一，烧完就灭，不改地形', () => {
  const fire = fireAt(CELL, 2);
  fire.act();
  expect(filled(fire)).toEqual({ [CELL]: 1 });
  expect(fire.volume).toBe(1);
  fire.act();
  expect(filled(fire)).toEqual({});
  expect(fire.volume).toBe(0);
  expect(scene.level.map[CELL]).toBe(Terrain.EMPTY);
});

test('向四邻能烧的格子蔓延，斜着不蔓延；新着火的浓度是 4', () => {
  for (const cell of [CELL + 1, CELL - 1, CELL + WIDTH, CELL - WIDTH, CELL + WIDTH + 1]) {
    scene.level.set(cell, Terrain.GRASS);
  }
  const fire = fireAt(CELL, 3);
  fire.act();
  expect(filled(fire)).toEqual({
    [CELL]: 2,
    [CELL + 1]: 4,
    [CELL - 1]: 4,
    [CELL + WIDTH]: 4,
    [CELL - WIDTH]: 4,
  });
  expect(fire.volume).toBe(18);
});

test('烧到最后一回合时毁掉地形，通知画面，更新一次视野', () => {
  GameScene.isOpen = true;
  scene.level.set(CELL, Terrain.GRASS);
  const fire = fireAt(CELL, 1);
  const events = eventsOf(scene.view, () => {
    fire.act();
  });
  expect(scene.level.map[CELL]).toBe(Terrain.EMBERS);
  expect(filled(fire)).toEqual({});
  expect(events).toEqual([
    { kind: 'mapChanged', cell: CELL },
    { kind: 'tileDiscovered', cell: CELL, oldTile: Terrain.GRASS },
    { kind: 'observed' },
  ]);
});

test('看不见的格子不淡出旧地形；没有毁掉地形时不更新视野', () => {
  GameScene.isOpen = true;
  scene.level.set(CELL, Terrain.GRASS);
  Dungeon.visible.fill(false);
  const fire = fireAt(CELL, 2);
  expect(
    eventsOf(scene.view, () => {
      fire.act();
    }),
  ).toEqual([]);
  const kinds = eventsOf(scene.view, () => {
    fire.act();
  }).map((event) => event.kind);
  expect(kinds).toEqual(['mapChanged', 'observed']);
});

test('刚烧毁的格子不会马上又被旁边的火点着', () => {
  scene.level.set(CELL, Terrain.GRASS);
  scene.level.set(CELL + 1, Terrain.GRASS);
  const fire = fireAt(CELL, 1);
  fire.act();
  expect(filled(fire)).toEqual({ [CELL + 1]: 4 });
  fire.act();
  expect(filled(fire)).toEqual({ [CELL + 1]: 3 });
});

test('中间各行最左、最右的格子也会烧', () => {
  const left = 5 * WIDTH;
  const right = 6 * WIDTH - 1;
  const fire = fireAt(left, 3);
  fire.seed(right, 3);
  fire.act();
  expect(filled(fire)).toEqual({ [left]: 2, [right]: 2 });
});

test('第一行、最后一行，和第二行第一格、倒数第二行最后一格不算', () => {
  const skipped = [5, WIDTH, LENGTH - WIDTH - 1, LENGTH - 5];
  const fire = new Fire();
  for (const cell of skipped) {
    fire.seed(cell, 3);
  }
  fire.act();
  expect(fire.volume).toBe(0);
  const inside = fireAt(WIDTH + 1, 3);
  inside.seed(LENGTH - WIDTH - 2, 3);
  inside.act();
  expect(inside.volume).toBe(4);
});

test('正在烧的和刚着火的格子，都点着上面的角色', () => {
  const inside = place(new Dweller(), CELL);
  const beside = place(new Dweller(), CELL + 1);
  const away = place(new Dweller(), CELL + 2);
  scene.level.set(CELL + 1, Terrain.GRASS);
  fireAt(CELL, 3).act();
  expect(inside.buff(Burning)).not.toBeNull();
  expect(beside.buff(Burning)).not.toBeNull();
  expect(away.buff(Burning)).toBeNull();
  expect(scene.hero.pos).toBe(HERO_POS);
});

test('烧到格子上的物品堆', () => {
  class Burned extends Heap {
    times = 0;
    override burn(): void {
      this.times += 1;
    }
  }
  const heap = new Burned();
  heap.pos = CELL;
  scene.level.heaps.put(CELL, heap);
  fireAt(CELL, 2).act();
  expect(heap.times).toBe(1);
});

test('已经在烧的格子再放火没有作用', () => {
  const fire = fireAt(CELL, 2);
  fire.seed(CELL, 9);
  expect(filled(fire)).toEqual({ [CELL]: 2 });
  expect(fire.volume).toBe(2);
});

test('有说明', () => {
  expect(new Fire().tileDesc()).toBe('A fire is raging here.');
});
