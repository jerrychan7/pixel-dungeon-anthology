// 成对测试：同一个种子开两局，一局只改玩家不知道的东西，known.ts 的全部返回必须逐字相同。

import { expect, test } from 'vitest';
import type { HeroClass } from '@logic/actors/hero/HeroClass';
import type { Mob } from '@logic/actors/mobs/Mob';
import type { Item } from '@logic/items/Item';
import { Actor } from '@logic/actors/Actor';
import { Blob } from '@logic/actors/blobs/Blob';
import { Fire } from '@logic/actors/blobs/Fire';
import { ToxicGas } from '@logic/actors/blobs/ToxicGas';
import { Rat } from '@logic/actors/mobs/Rat';
import { Dungeon } from '@logic/Dungeon';
import { GameQueries } from '@logic/GameQueries';
import { GameScene } from '@logic/GameScene';
import { itemRef } from '@logic/item-refs';
import { Gold } from '@logic/items/Gold';
import { Heap } from '@logic/items/Heap';
import { HeapType } from '@logic/items/HeapType';
import { leaveLevel } from '@logic/leaving';
import { PotionOfHealing } from '@logic/items/potions/PotionOfHealing';
import { PotionOfToxicGas } from '@logic/items/potions/PotionOfToxicGas';
import { WandOfBlink } from '@logic/items/wands/WandOfBlink';
import { WandOfSlowness } from '@logic/items/wands/WandOfSlowness';
import { ShortSword } from '@logic/items/weapon/melee/ShortSword';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { Terrain } from '@logic/levels/Terrain';
import { Ballistica } from '@logic/mechanics/Ballistica';
import { Play } from '@logic/testing/play';

const { LENGTH, NEIGHBOURS8 } = LevelGrid;

function cellsWhere(test_: (cell: number) => boolean): number[] {
  return Array.from({ length: LENGTH }, (_, cell) => cell).filter((cell) => test_(cell));
}

function isVisible(cell: number): boolean {
  return Dungeon.visible[cell] === true;
}

function isUnknown(cell: number): boolean {
  const { visited, mapped } = Dungeon.level;
  return !isVisible(cell) && visited[cell] !== true && mapped[cell] !== true;
}

function addRat(cell: number): void {
  const rat = new Rat();
  rat.pos = cell;
  GameScene.addMob(rat, 0);
  Actor.occupyCell(rat);
}

// 直接放进关卡。level.drop 会踩倒高草、触发陷阱，两局就不只差看不到的东西了。
function drop(item: Item, cell: number, type: HeapType = HeapType.HEAP): void {
  let heap = Dungeon.level.heaps.get(cell);
  if (heap === null) {
    heap = new Heap();
    heap.pos = cell;
    Dungeon.level.heaps.put(cell, heap);
  }
  heap.drop(item);
  heap.type = type;
}

// 两局都做的布置：换到第 depth 层，记下周围的地图，在视野里放敌人、箱子、没认出的药水和法杖。
// wand、potion 是这两样的真实种类，look 是它们要装成的那一种。
function setUp(seed: number, depth: number, twin: boolean, heroClass: HeroClass = 'WARRIOR'): void {
  const play = new Play(seed);
  play.start(heroClass);
  Dungeon.depth = depth - 1;
  leaveLevel('descend');
  play.change();
  const { level } = Dungeon;

  const { hero } = Dungeon;
  for (const cell of cellsWhere((at_) => LevelGrid.distance(hero.pos, at_) <= 9)) {
    level.visited[cell] = true;
  }

  const free = cellsWhere(
    (cell) =>
      isVisible(cell) &&
      LevelGrid.passable[cell] === true &&
      cell !== hero.pos &&
      Actor.findChar(cell) === null &&
      level.heaps.get(cell) === null,
  );
  const [ratCell, chestCell, potionCell, swordCell] = free.toSorted(
    (a, b) => LevelGrid.distance(hero.pos, b) - LevelGrid.distance(hero.pos, a),
  );
  expect(swordCell).toBeDefined();
  addRat(ratCell ?? 0);
  drop(new Gold(10), chestCell ?? 0, HeapType.CHEST);

  // 两局造对象的次数一样，只是最后拿哪一个不同。
  const healing = new PotionOfHealing();
  const toxic = new PotionOfToxicGas();
  Reflect.set(toxic, 'appearance', Reflect.get(healing, 'appearance'));
  Reflect.set(toxic, 'imageValue', Reflect.get(healing, 'imageValue'));
  const slowness = new WandOfSlowness();
  const blink = new WandOfBlink();
  Reflect.set(blink, 'wood', Reflect.get(slowness, 'wood'));
  Reflect.set(blink, 'imageValue', Reflect.get(slowness, 'imageValue'));
  const sword = new ShortSword();
  if (twin) {
    sword.cursed = true;
    sword.upgrade().upgrade();
    sword.levelKnown = false;
    sword.cursedKnown = false;
  }
  drop(twin ? toxic : healing, potionCell ?? 0);
  drop(sword, swordCell ?? 0);
  hero.belongings.backpack.items.push(twin ? toxic : healing, twin ? blink : slowness);
}

function inside(cell: number): boolean {
  const x = cell % LevelGrid.WIDTH;
  return (
    x > 0 && x < LevelGrid.WIDTH - 1 && cell >= LevelGrid.WIDTH && cell < LENGTH - LevelGrid.WIDTH
  );
}

// 到已知敌人的弹道经过的格子。那里的角色按快捷栏的判断本来就会挡住，改了返回应该变，所以不动。
function linesToEnemies(): Set<number> {
  const cells = new Set<number>();
  for (const enemy of GameQueries.known().enemies) {
    Ballistica.cast(Dungeon.hero.pos, enemy.cell, true, false);
    for (const cell of Ballistica.trace.slice(0, Ballistica.distance)) {
      cells.add(cell);
    }
  }
  return cells;
}

// 没去过的格子：换地形，挪下楼口。
function changeUnknown(skip: ReadonlySet<number>): void {
  const { level } = Dungeon;
  const unknown = cellsWhere((cell) => isUnknown(cell) && inside(cell) && !skip.has(cell));
  const tiles = [
    Terrain.WALL,
    Terrain.EMPTY,
    Terrain.EXIT,
    Terrain.SECRET_DOOR,
    Terrain.HIGH_GRASS,
    Terrain.SECRET_FIRE_TRAP,
  ];
  for (const [i, cell] of unknown.entries()) {
    level.set(cell, tiles[i % tiles.length] ?? Terrain.EMPTY);
  }
  level.exit = unknown.at(-1) ?? level.exit;
}

// 视野外的怪挪走或拿掉、多加两只；视野外添物品和气体。
function changeUnseen(skip: ReadonlySet<number>): void {
  const { level } = Dungeon;
  const away = cellsWhere(
    (cell) => !isVisible(cell) && LevelGrid.passable[cell] === true && !skip.has(cell),
  );
  const spare = (): number => {
    const found = away.findIndex(
      (cell) => Actor.findChar(cell) === null && level.heaps.get(cell) === null,
    );
    expect(found).toBeGreaterThanOrEqual(0);
    return away.splice(found, 1)[0] ?? 0;
  };
  const sensed = new Set(GameQueries.known().enemies.map((enemy) => enemy.cell));
  const hiddenMobs = [...level.mobs].filter((mob) => !isVisible(mob.pos) && !sensed.has(mob.pos));
  for (const [i, mob] of hiddenMobs.entries()) {
    Actor.freeCell(mob.pos);
    if (i % 2 === 0) {
      level.mobs.delete(mob);
      Actor.remove(mob);
    } else {
      mob.pos = spare();
      Actor.occupyCell(mob);
    }
  }
  addRat(spare());
  addRat(spare());

  for (const heap of level.heaps.values()) {
    if (!isVisible(heap.pos)) {
      level.heaps.remove(heap.pos);
    }
  }
  drop(new Gold(99), spare());
  Blob.seed(spare(), 60, ToxicGas);
  Blob.seed(spare(), 4, Fire);
}

// 视野内看不出来的东西：箱子其实是宝箱怪、里面多一件，地面下藏着一堆。
function changeContainers(): void {
  const { level, hero } = Dungeon;
  for (const heap of level.heaps.values()) {
    if (heap.type === HeapType.CHEST) {
      heap.drop(new PotionOfHealing());
      heap.type = HeapType.MIMIC;
    }
  }
  const covered = NEIGHBOURS8.map((offset) => hero.pos + offset).find(
    (cell) => isVisible(cell) && level.heaps.get(cell) === null,
  );
  expect(covered).toBeDefined();
  drop(new Gold(5), covered ?? 0, HeapType.HIDDEN);
}

// 记得或看得见的墙和地面里换进暗门和陷阱，原有的暗门和陷阱换回来。
function changeSecrets(): void {
  const { level } = Dungeon;
  const known = cellsWhere((cell) => !isUnknown(cell) && inside(cell));
  for (const [i, cell] of known.entries()) {
    const tile = level.map[cell];
    if (tile === Terrain.SECRET_DOOR) {
      level.set(cell, Terrain.WALL);
    } else if (LevelGrid.secret[cell] === true) {
      level.set(cell, Terrain.EMPTY);
    } else if (tile === Terrain.WALL && i % 2 === 0) {
      level.set(cell, Terrain.SECRET_DOOR);
    } else if (tile === Terrain.EMPTY && i % 2 === 0) {
      level.set(cell, Terrain.SECRET_POISON_TRAP);
    }
  }
}

// 只改玩家不知道的东西。改地形放最后，免得放东西和怪时碰上新陷阱。
function changeHidden(): void {
  const skip = linesToEnemies();
  changeUnknown(skip);
  changeUnseen(skip);
  changeContainers();
  changeSecrets();
}

function everything(): string {
  const cells = Array.from({ length: LENGTH }, (_, cell) => cell);
  return JSON.stringify(
    {
      known: GameQueries.known(),
      looks: cells.map((cell) => GameQueries.describeKnownCell(cell)),
      shots: cells.map((cell) => GameQueries.shotAt(cell)),
      uses: [...Dungeon.hero.belongings].map((item) => GameQueries.itemUse(itemRef(item))),
    },
    null,
    1,
  );
}

// 下水道、下水道首领、监狱首领、洞穴、洞穴首领、城市、大厅。
test.each(
  [1, 2, 3].flatMap((seed) => [2, 5, 10, 12, 15, 17, 22].map((depth) => [seed, depth] as const)),
)('种子 %i 第 %i 层：只改看不到的东西，返回不变', (seed, depth) => {
  setUp(seed, depth, false);
  expect(Dungeon.depth).toBe(depth);
  expect(GameQueries.known().enemies.length).toBeGreaterThan(0);
  const before = everything();
  setUp(seed, depth, true);
  changeHidden();
  const after = everything();
  expect(after).toBe(before);
});

test('女猎手第 12 层：只改看不到的东西，返回不变', () => {
  setUp(1, 12, false, 'HUNTRESS');
  const before = everything();
  setUp(1, 12, true, 'HUNTRESS');
  changeHidden();
  expect(everything()).toBe(before);
});

// 英雄行动一次，把视野里的怪记进危险提示的名单；然后把最后放的那只挪到视野外的第 index 个空地。
function leaveListed(index: number): { rat: Mob; listed: number } {
  const { hero, level } = Dungeon;
  hero.act();
  const listed = hero.visibleEnemies();
  const rat = [...level.mobs].at(-1);
  const away = cellsWhere(
    (cell) =>
      !isVisible(cell) && LevelGrid.passable[cell] === true && Actor.findChar(cell) === null,
  )[index];
  if (rat === undefined || away === undefined) {
    throw new Error('场面里没有怪或者没有视野外的空地。');
  }
  Actor.freeCell(rat.pos);
  rat.pos = away;
  Actor.occupyCell(rat);
  return { rat, listed };
}

test.each([
  ['WARRIOR', false],
  ['WARRIOR', true],
  ['HUNTRESS', false],
] as const)(
  '%s（麻痹 %s）：名单里的怪走出视野、英雄还没轮到操作时，它在哪里都不影响返回',
  (heroClass, paralysed) => {
    const run = (index: number): string => {
      setUp(1, 2, false, heroClass);
      const { rat, listed } = leaveListed(index);
      expect(listed).toBeGreaterThan(0);
      Dungeon.hero.busy();
      Dungeon.hero.paralysed = paralysed;
      expect(GameQueries.known().enemies.map((enemy) => enemy.cell)).not.toContain(rat.pos);
      return everything();
    };
    expect(run(40)).toBe(run(0));
  },
);

test('轮到玩家操作时，名单里画面上看不见的怪给位置，不给血量', () => {
  setUp(1, 2, false, 'HUNTRESS');
  const { rat } = leaveListed(0);
  const enemy = GameQueries.known().enemies.find((one) => one.cell === rat.pos);
  expect(enemy).toMatchObject({ seenNow: false, hp: null, state: null });
});
