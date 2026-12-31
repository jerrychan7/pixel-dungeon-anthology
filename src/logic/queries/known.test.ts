import { beforeEach, expect, test } from 'vitest';
import type { SmallScene } from '@logic/testing/small-level';
import { Actor } from '@logic/actors/Actor';
import { Buff } from '@logic/actors/buffs/Buff';
import { Hunger } from '@logic/actors/buffs/Hunger';
import { Poison } from '@logic/actors/buffs/Poison';
import { Light } from '@logic/actors/buffs/Light';
import { fillClassIds } from '@logic/class-ids';
import { Dungeon } from '@logic/Dungeon';
import { actorsBlobs } from '@logic/register/actors-blobs';
import { actorsBuffs } from '@logic/register/actors-buffs';
import { GameQueries } from '@logic/GameQueries';
import { Heap } from '@logic/items/Heap';
import { HeapType } from '@logic/items/HeapType';
import { GoldenKey } from '@logic/items/keys/GoldenKey';
import { SkeletonKey } from '@logic/items/keys/SkeletonKey';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { Terrain } from '@logic/levels/Terrain';
import { Ballistica } from '@logic/mechanics/Ballistica';
import { Dweller, HERO_POS, place, setScene } from '@logic/testing/small-level';

const W = LevelGrid.WIDTH;
let scene: SmallScene;

beforeEach(() => {
  scene = setScene();
  // 查看角色和状态要用类的编号。
  fillClassIds([
    ...actorsBlobs.stored(),
    ...actorsBuffs.stored(),
    { id: 'test.Dweller', restorable: true, cl: Dweller },
  ]);
});

test('暗门给墙，没发现的陷阱给地面，不知道的格子给 null', () => {
  const { level } = scene;
  level.set(HERO_POS + 1, Terrain.SECRET_DOOR);
  level.set(HERO_POS - 1, Terrain.SECRET_GRIPPING_TRAP);
  level.set(HERO_POS + 2, Terrain.WATER);
  Dungeon.visible.fill(false, 0, HERO_POS - 2);
  level.visited[1] = true;
  level.mapped[2] = true;

  const { cells } = GameQueries.known();

  expect(cells[HERO_POS + 1]).toEqual({ seen: 'visible', tile: Terrain.WALL });
  expect(cells[HERO_POS - 1]).toEqual({ seen: 'visible', tile: Terrain.EMPTY });
  expect(cells[HERO_POS + 2]?.tile).toBe(Terrain.WATER);
  expect(cells[0]).toBeNull();
  expect(cells[1]?.seen).toBe('visited');
  expect(cells[2]?.seen).toBe('mapped');
});

test('敌人只给视野内的和危险提示计数的，挡路的给它的编号', () => {
  const near = place(new Dweller(), HERO_POS + 2);
  const far = place(new Dweller(), HERO_POS + 4);
  const hidden = place(new Dweller(), HERO_POS + 6 * W);
  Dungeon.visible[hidden.pos] = false;

  const { enemies } = GameQueries.known();

  expect(enemies.map((enemy) => [enemy.cell, enemy.state, enemy.shot])).toEqual([
    [near.pos, 'sleeping', 'clear'],
    [far.pos, 'sleeping', { blockedBy: near.sprite.ref }],
  ]);
});

test('视野内的物品堆：宝箱怪看着是箱子，隐藏的和视野外的不给', () => {
  const { level } = scene;
  for (const [offset, type] of [
    [1, HeapType.MIMIC],
    [2, HeapType.HIDDEN],
    [3, HeapType.TOMB],
    [4, HeapType.CHEST],
  ] as const) {
    const heap = new Heap();
    heap.pos = HERO_POS + offset;
    heap.type = type;
    level.heaps.put(heap.pos, heap);
  }
  Dungeon.visible[HERO_POS + 4] = false;

  expect(GameQueries.known().heaps.map((heap) => [heap.cell, heap.kind])).toEqual([
    [HERO_POS + 1, 'chest'],
    [HERO_POS + 3, 'tomb'],
  ]);
});

// 一小块随机的地形和角色，全都看得见。
function scatter(seed: number): void {
  let state = seed;
  const next = (bound: number): number => {
    state = (Math.imul(state, 1_103_515_245) + 12_345) >>> 0;
    return (state >>> 16) % bound;
  };
  const { level } = scene;
  const tiles = [Terrain.WALL, Terrain.DOOR, Terrain.CHASM, Terrain.HIGH_GRASS, Terrain.WATER];
  for (let cell = 0; cell < LevelGrid.LENGTH; cell += 1) {
    const border = cell % W === 0 || cell % W === W - 1 || cell < W || cell >= LevelGrid.LENGTH - W;
    let tile = next(8) === 0 ? (tiles[next(tiles.length)] ?? Terrain.EMPTY) : Terrain.EMPTY;
    if (border) {
      tile = Terrain.WALL;
    }
    level.set(cell, cell === HERO_POS ? Terrain.EMPTY : tile);
  }
  for (let count = 0; count < 25; count += 1) {
    const cell = next(LevelGrid.LENGTH);
    if (LevelGrid.passable[cell] === true && Actor.findChar(cell) === null) {
      place(new Dweller(), cell);
    }
  }
}

test.each([1, 2, 3, 4, 5, 6, 7, 8])(
  'shotAt 和 Ballistica.cast 一致，且不改弹道记录（场面 %i）',
  (seed) => {
    scatter(seed);
    for (let cell = 0; cell < LevelGrid.LENGTH; cell += 1) {
      const hit = Ballistica.cast(HERO_POS, cell, false, true);
      const trace = [...Ballistica.trace];
      const { distance } = Ballistica;
      const shot = GameQueries.shotAt(cell);
      expect([cell, shot === 'clear']).toEqual([cell, hit === cell]);
      expect(Ballistica.trace).toEqual(trace);
      expect(Ballistica.distance).toBe(distance);
    }
  },
);

test('看不见的角色和没去过的格子不影响对别处的 shot', () => {
  const target = HERO_POS + 6;
  const unseen = place(new Dweller(), HERO_POS + 3);
  Dungeon.visible[unseen.pos] = false;
  scene.level.visited[unseen.pos] = true;
  expect(GameQueries.shotAt(target)).toBe('clear');

  Dungeon.visible[target] = false;
  expect(GameQueries.shotAt(target)).toEqual({ blockedBy: null });
  scene.level.visited[target] = true;
  expect(GameQueries.shotAt(target)).toBe('clear');
});

test('查看一格：视野内给角色和说明，视野外只给地形', () => {
  const dweller = place(new Dweller(), HERO_POS + 2);
  const seen = GameQueries.describeKnownCell(dweller.pos);
  expect(seen.things.map((thing) => [thing.kind, thing.name])).toEqual([['enemy', 'dweller']]);
  expect(seen.terrain?.name).toBe('Floor');

  Dungeon.visible.fill(false);
  scene.level.visited[dweller.pos] = true;
  expect(GameQueries.describeKnownCell(dweller.pos)).toMatchObject({ seen: 'visited', things: [] });
  expect(GameQueries.describeKnownCell(0)).toEqual({ seen: null, terrain: null, things: [] });
});

test('状态只列有图标的，标出坏的和会掉血的', () => {
  Buff.affect(scene.hero, Light);
  const hunger = Buff.affect(scene.hero, Hunger);
  expect(GameQueries.known().hero.buffs.map((buff) => buff.name)).toEqual(['Illuminated']);

  hunger.satisfy(-1_000);
  expect(GameQueries.known().hero.buffs.map((buff) => [buff.harmful, buff.damaging])).toEqual([
    [false, false],
    [true, true],
  ]);
});

test('查看敌人时说明里带它身上的状态', () => {
  const dweller = place(new Dweller(), HERO_POS + 2);
  Buff.affect(dweller, Poison);
  expect(GameQueries.describeKnownCell(dweller.pos).things[0]?.desc).toContain('\nPoisoned');
});

test('金钥匙和骷髅钥匙只算本层的', () => {
  const golden = new GoldenKey();
  const skeleton = new SkeletonKey();
  const elsewhere = new GoldenKey();
  elsewhere.depth = Dungeon.depth - 1;
  scene.hero.belongings.backpack.items.push(golden, skeleton, elsewhere);
  expect(GameQueries.known().hero.keys).toMatchObject({ golden: 1, skeleton: 1 });
});
