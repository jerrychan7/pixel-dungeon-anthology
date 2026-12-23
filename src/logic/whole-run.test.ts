// 跑一整局：开新局、走动、打怪、捡东西、下几层、存档、读档。它依赖全部单元，查的是各部分接得上。

import { expect, test } from 'vitest';
import { Actor } from './actors/Actor';
import { Dungeon } from './Dungeon';
import { GameInput } from './GameInput';
import { isLeaving } from './leaving';
import { LevelGrid } from './levels/LevelGrid';
import { Terrain } from './levels/Terrain';
import { Statistics } from './Statistics';
import { Play } from './testing/play';

// 让英雄打不死，并且整张地图都认得路，这样走得到任何地方。
function prepare(): void {
  const { hero, level } = Dungeon;
  hero.HP = hero.HT = 100_000;
  hero.STRValue = 30;
  level.mapped.fill(true);
}

function goTo(play: Play, cell: number): void {
  // 走得到的目标几次就到。睡着的怪堵住路时，英雄点一次会来回走上几十个回合也到不了，
  // 点多了只是让这个测试变慢，所以最多点 10 次。
  for (let i = 0; i < 10 && !isLeaving() && Dungeon.hero.pos !== cell; i += 1) {
    GameInput.tapCell(cell);
    play.settle();
  }
}

function fightOne(play: Play): boolean {
  const mob = [...Dungeon.level.mobs].find((one) => one.hostile);
  if (mob === undefined) {
    return false;
  }
  // 挨着英雄放一只，保证打得到。
  const cell = LevelGrid.NEIGHBOURS8.map((ofs) => Dungeon.hero.pos + ofs).find(
    (pos) => LevelGrid.passable[pos] === true,
  );
  if (cell === undefined) {
    return false;
  }
  Actor.freeCell(mob.pos);
  mob.pos = cell;
  Actor.occupyCell(mob);
  mob.sprite.place(cell);
  Dungeon.observe();
  for (let i = 0; i < 200 && mob.isAlive(); i += 1) {
    GameInput.tapCell(mob.pos);
    play.settle();
  }
  return !mob.isAlive();
}

test.each([
  ['WARRIOR', 1],
  ['MAGE', 2],
  ['ROGUE', 3],
  ['HUNTRESS', 4],
] as const)('%s 跑一局，种子 %i', (heroClass, seed) => {
  const play = new Play(seed);
  play.start(heroClass);
  expect(Dungeon.depth).toBe(1);

  let killed = 0;
  let picked = 0;
  for (let depth = 1; depth <= 6; depth += 1) {
    expect(Dungeon.depth).toBe(depth);
    prepare();

    for (let i = 0; i < 20; i += 1) {
      GameInput.search();
      play.settle();
      GameInput.rest(false);
      play.settle();
    }

    if (fightOne(play)) {
      killed += 1;
    }

    const heap = [...Dungeon.level.heaps.values()].find((one) => one.type === 'HEAP');
    if (heap !== undefined) {
      const before = Dungeon.level.heaps.get(heap.pos);
      goTo(play, heap.pos);
      GameInput.tapCell(heap.pos);
      play.settle();
      if (Dungeon.level.heaps.get(heap.pos) !== before) {
        picked += 1;
      }
    }

    // 头目层的出口锁着，不打首领，直接换成能走的出口。
    if (Dungeon.bossLevel()) {
      Dungeon.level.set(Dungeon.level.exit, Terrain.EXIT);
    }
    if (!isLeaving()) {
      prepare();
      Dungeon.hero.pos = Dungeon.level.exit;
      Dungeon.hero.sprite.place(Dungeon.hero.pos);
      Dungeon.observe();
      for (let i = 0; i < 5 && !isLeaving(); i += 1) {
        GameInput.tapCell(Dungeon.level.exit);
        play.settle();
      }
    }
    expect(isLeaving()).toBe(true);
    play.change();
  }
  expect(killed).toBeGreaterThan(0);
  expect(picked).toBeGreaterThan(0);
  expect(Statistics.deepestFloor).toBe(7);

  GameInput.save();
  const before = {
    depth: Dungeon.depth,
    pos: Dungeon.hero.pos,
    map: [...Dungeon.level.map],
    items: Dungeon.hero.belongings.backpack.items.map((item) => item.toString()),
    gold: Dungeon.gold,
  };
  GameInput.closeLevel();
  GameInput.loadGame(heroClass);
  play.enter();
  expect({
    depth: Dungeon.depth,
    pos: Dungeon.hero.pos,
    map: [...Dungeon.level.map],
    items: Dungeon.hero.belongings.backpack.items.map((item) => item.toString()),
    gold: Dungeon.gold,
  }).toEqual(before);
});
