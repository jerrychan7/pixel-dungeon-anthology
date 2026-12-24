// 种子、植物、高草和花圃的取数。
import { HeroSubClass } from '@logic/actors/hero/HeroSubClass';
import { idOfClass } from '@logic/class-ids';
import { HighGrass } from '@logic/levels/features/HighGrass';
import { paint as paintGarden } from '@logic/levels/painters/GardenPainter';
import { Room, RoomDoor } from '@logic/levels/Room';
import { RoomType } from '@logic/levels/RoomType';
import { Terrain } from '@logic/levels/Terrain';
import { Fire } from '@logic/actors/blobs/Fire';
import { ConfusionGas } from '@logic/actors/blobs/ConfusionGas';
import type { PlantSeed } from '@logic/plants/Plant';
import { Random } from '@platform/Random';
import { itemOf } from '../core/game';
import { buffsOn, cellAt, putTarget, type Target } from '../core/measure';
import { withRandom } from '../core/random';
import { openScene, type Scene } from '../core/scene';
import { chanceThat, walk } from '../core/walk';
import { BIG, classId, healthy, one, poisonTotal } from './helpers';

// ---- 植物 ----

/** 把种子种在英雄旁边第二格，让 ch 踩上去。 */
function step(scene: Scene, id: string, ch: Scene['hero'] | Target | null): void {
  const cell = ch === null ? cellAt(scene, 2) : ch.pos;
  // id 是种子的编号，造出来的就是种子。
  // oxlint-disable-next-line typescript/no-unsafe-type-assertion
  scene.level.plant(itemOf(id) as PlantSeed, cell).activate(ch);
}

function firebloom() {
  const scene = openScene();
  const target = putTarget(scene);
  step(scene, 'plants.Firebloom.Seed', target);
  scene.level.blobOf(Fire)?.act();
  return { burnTurns: one(target, 'actors.buffs.Burning').turns };
}

// 冰冠花：周围几格结冰，冰冻时长的两端。
function icecap() {
  const at = (roll: number) => {
    const scene = openScene();
    const center = cellAt(scene, 3);
    const width = cellAt(scene, 0, 1) - cellAt(scene, 0);
    const around = [-1, 0, 1].flatMap((y) =>
      [-1, 0, 1].map((x) => putTarget(scene, 3 + x + y * width)),
    );
    const far = putTarget(scene, 5);
    // id 是种子的编号，造出来的就是种子。
    // oxlint-disable-next-line typescript/no-unsafe-type-assertion
    const plant = scene.level.plant(itemOf('plants.Icecap.Seed') as PlantSeed, center);
    withRandom(new Random(() => roll), () => {
      plant.activate(around[4] ?? null);
    });
    const frozen = [...around, far].filter((target) =>
      buffsOn(target).some((buff) => buff.id === 'actors.buffs.Frost'),
    );
    return { cells: frozen.length, turns: one(around[4] ?? far, 'actors.buffs.Frost').turns ?? 0 };
  };
  const low = at(0);
  const high = at(1 - 1e-9);
  return { cells: low.cells, frostTurns: { min: low.turns, max: high.turns } };
}

export function sorrowmoss(depth: number) {
  const scene = openScene({ depth });
  healthy(scene, BIG);
  step(scene, 'plants.Sorrowmoss.Seed', scene.hero);
  const turns = one(scene.hero, 'actors.buffs.Poison').turns ?? 0;
  return { depth, turns, damage: poisonTotal(turns) };
}

function dreamweed() {
  const scene = openScene();
  const target = putTarget(scene);
  step(scene, 'plants.Dreamweed.Seed', target);
  scene.level.blobOf(ConfusionGas)?.act();
  return { vertigoTurns: one(target, 'actors.buffs.Vertigo').turns };
}

function sungrass() {
  const scene = openScene();
  healthy(scene, 100, 1);
  step(scene, 'plants.Sungrass.Seed', scene.hero);
  const health = [...scene.hero.buffs()].find((buff) => classId(buff) === 'plants.Sungrass.Health');
  if (health === undefined) {
    throw new Error('阳春草没有挂上草药疗养。');
  }
  health.act();
  return { healPercent: scene.hero.HP - 1, every: health.cooldown() };
}

function earthroot() {
  const scene = openScene();
  healthy(scene, 100);
  step(scene, 'plants.Earthroot.Seed', scene.hero);
  return { blockPercent: one(scene.hero, 'plants.Earthroot.Armor').strength };
}

function rotberry() {
  const scene = openScene();
  const target = putTarget(scene);
  step(scene, 'plants.Rotberry.Seed', target);
  return { rootsTurns: one(target, 'actors.buffs.Roots').turns };
}

/** 守望者踩到植物得到的树皮护甲占生命上限的比例。 */
export function wardenBarkskin(): number {
  const scene = openScene();
  healthy(scene, 90);
  scene.hero.subClass = HeroSubClass.WARDEN;
  step(scene, 'plants.Sungrass.Seed', scene.hero);
  return (one(scene.hero, 'actors.buffs.Barkskin').strength ?? 0) / 90;
}

/** 守望者踩倒高草得到的树皮护甲占生命上限的比例。 */
export function wardenGrassBarkskin(): number {
  const scene = openScene();
  healthy(scene, 90);
  scene.hero.subClass = HeroSubClass.WARDEN;
  const cell = cellAt(scene, 2);
  scene.level.set(cell, Terrain.HIGH_GRASS);
  HighGrass.trample(scene.level, cell, scene.hero);
  return (one(scene.hero, 'actors.buffs.Barkskin').strength ?? 0) / 90;
}

/** 守望者开局时，植物枯萎掉出种子和露水的概率。 */
export function wardenFinds() {
  const found = walk(
    () => {
      const scene = openScene();
      scene.hero.subClass = HeroSubClass.WARDEN;
      return scene;
    },
    (scene) => {
      step(scene, 'plants.Fadeleaf.Seed', null);
      const items = scene.level.heaps.get(cellAt(scene, 2))?.items ?? [];
      const ids = items.map(classId);
      return {
        seed: ids.some((id) => id.startsWith('plants.')),
        dew: ids.includes('items.Dewdrop'),
      };
    },
    { maxBranches: 2000 },
  );
  return {
    wardenSeed: chanceThat(found, (value) => value.seed),
    wardenDew: chanceThat(found, (value) => value.dew),
  };
}

/** 踩倒高草掉出种子和露水的概率，没有草药戒指。 */
export function grass() {
  const found = walk(
    () => {
      const scene = openScene();
      const cell = cellAt(scene, 2);
      scene.level.set(cell, Terrain.HIGH_GRASS);
      return { scene, cell };
    },
    ({ scene, cell }) => {
      HighGrass.trample(scene.level, cell, null);
      const ids = (scene.level.heaps.get(cell)?.items ?? []).map(classId);
      return {
        seed: ids.some((id) => id.startsWith('plants.')),
        dew: ids.includes('items.Dewdrop'),
      };
    },
    { maxBranches: 2000 },
  );
  return {
    seed: chanceThat(found, (value) => value.seed),
    dew: chanceThat(found, (value) => value.dew),
  };
}

/**
 * own 颗这种种子加 other 颗别的种子放进炼金釜，得到这种种子对应药剂的概率。
 * other 用的是烈焰花种子，id 是烈焰花种子时只能传 0。
 */
export function alchemy(id: string, own = 3, other = 0) {
  // id 是种子的编号。
  // oxlint-disable-next-line typescript/no-unsafe-type-assertion
  const { alchemyClass } = itemOf(id) as PlantSeed;
  if (alchemyClass === null) {
    throw new Error(`${id} 没有对应的药剂。`);
  }
  const potion = idOfClass(alchemyClass);
  const found = walk(
    () => {
      const scene = openScene();
      const seed = itemOf(id);
      seed.setQuantity(own);
      const heap = scene.level.drop(seed, cellAt(scene, 2));
      if (other > 0) {
        const rest = itemOf('plants.Firebloom.Seed');
        rest.setQuantity(other);
        heap.drop(rest);
      }
      return { heap };
    },
    ({ heap }) => {
      const made = heap.transmute();
      return made === null ? null : classId(made);
    },
  );
  return { potion, chance: chanceThat(found, (made) => made === potion) };
}

export function plantEffects(id: string) {
  switch (id) {
    case 'plants.Firebloom.Seed':
      return firebloom();
    case 'plants.Icecap.Seed':
      return icecap();
    case 'plants.Sorrowmoss.Seed':
      return { poison: [1, 5, 10, 15, 20, 25].map(sorrowmoss) };
    case 'plants.Dreamweed.Seed':
      return dreamweed();
    case 'plants.Sungrass.Seed':
      return { heal: sungrass() };
    case 'plants.Earthroot.Seed':
      return { armor: earthroot() };
    case 'plants.Rotberry.Seed':
      return rotberry();
    default:
      return {};
  }
}

// 花圃里放的是蜂蜜罐而不是阳春草的概率。
export function gardenHoneypot(): number {
  const found = walk(
    () => {
      const scene = openScene();
      const room = new Room();
      [room.left, room.top, room.right, room.bottom] = [3, 3, 7, 7];
      room.type = RoomType.GARDEN;
      room.connected.set(new Room(), new RoomDoor(5, 7));
      return { scene, room };
    },
    ({ scene, room }) => {
      try {
        paintGarden(scene.level, room);
      } catch {
        // 两株阳春草种在同一格时规则代码会抛错，这种分支里没有蜂蜜罐。
        return false;
      }
      return [...scene.level.heaps.values()].some((heap) =>
        heap.items.some((item) => classId(item) === 'items.Honeypot'),
      );
    },
    { maxBranches: 2000 },
  );
  return chanceThat(found, (value) => value);
}
