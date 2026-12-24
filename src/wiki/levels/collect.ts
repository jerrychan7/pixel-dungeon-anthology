// 楼层和房间页上的数：能直接读的直接读，写在方法里的试调用。整局的比例在 statistics.txt 里。

import { mobChances, mobVariants } from '@content/Bestiary';
import { Light } from '@logic/actors/buffs/Light';
import { Disguise } from '@logic/actors/buffs/Disguise';
import { Awareness } from '@logic/actors/buffs/Awareness';
import { Burning } from '@logic/actors/buffs/Burning';
import { Cripple } from '@logic/actors/buffs/Cripple';
import { Frost } from '@logic/actors/buffs/Frost';
import { ConfusionGas } from '@logic/actors/blobs/ConfusionGas';
import { ParalyticGas } from '@logic/actors/blobs/ParalyticGas';
import { Regrowth } from '@logic/actors/blobs/Regrowth';
import { Marked, SacrificialFire } from '@logic/actors/blobs/SacrificialFire';
import { ToxicGas } from '@logic/actors/blobs/ToxicGas';
import { Web } from '@logic/actors/blobs/Web';
import { WellWater } from '@logic/actors/blobs/WellWater';
import { WaterOfTransmutation } from '@logic/actors/blobs/WaterOfTransmutation';
import { Bestiary } from '@logic/actors/mobs/Bestiary';
import { Albino } from '@logic/actors/mobs/Albino';
import { Rat } from '@logic/actors/mobs/Rat';
import { classOfId, idOfClass } from '@logic/class-ids';
import { Dungeon } from '@logic/Dungeon';
import { DungeonSetup } from '@logic/DungeonSetup';
import { GameScene } from '@logic/GameScene';
import { Generator } from '@logic/items/Generator';
import { Item } from '@logic/items/Item';
import { HighGrass } from '@logic/levels/features/HighGrass';
import { Chasm } from '@logic/levels/features/Chasm';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { paintRoom } from '@logic/levels/painters/room-painters';
import { Room, RoomDoor, RoomDoorType } from '@logic/levels/Room';
import { SewerLevel } from '@logic/levels/SewerLevel';
import { Terrain } from '@logic/levels/Terrain';
import { GrippingTrap } from '@logic/levels/traps/GrippingTrap';
import { LightningTrap } from '@logic/levels/traps/LightningTrap';
import { PoisonTrap } from '@logic/levels/traps/PoisonTrap';
import { SummoningTrap } from '@logic/levels/traps/SummoningTrap';
import { Rect } from '@shared/Rect';
import { ANCHORS } from '../core/anchors';
import { buffsOn } from '../core/measure';
import { openScene, type Scene } from '../core/scene';
import type { BuffSource, EntryId, Range } from '../core/types';
import { bounds, chanceThat, rangeOf, walk } from '../core/walk';

export const DEPTH_LIST: readonly number[] = Array.from({ length: 26 }, (_, i) => i + 1);
/** 陷阱效果随层数变的表列这几层：各区域第一个有陷阱的层和最后一层。 */
export const TRAP_DEPTHS: readonly number[] = [2, 6, 11, 16, 22, 24];
// 用来把受到的伤害换成百分比的生命值。
const PERCENT_HP = 300;

const BOSSES: ReadonlySet<string> = new Set([
  'actors.mobs.Goo',
  'actors.mobs.Tengu',
  'actors.mobs.DM300',
  'actors.mobs.King',
  'actors.mobs.Yog',
]);

function generated(depth: number) {
  openScene({ depth: depth - 1 });
  // 画面开着时，放物品会去读当前层，生成期间还没有当前层。
  GameScene.isOpen = false;
  Generator.reset();
  return DungeonSetup.newLevel();
}

function floor(depth: number) {
  const level = generated(depth);
  Dungeon.level = level;
  const viewDistance = level.viewDistance;
  // 首领层、商店层和最后一层开局不按这个数放怪物。
  const count = bounds(
    () => null,
    () => level.nMobs(),
  );
  const table = Object.entries(mobChances).find(([key]) => Number(key) === depth)?.[1] ?? [];
  const total = table.reduce((sum, { chance }) => sum + chance, 0);
  const mobs = table.map(({ id, chance }) => ({ id, share: chance / total }));
  const boss = mobs.find(({ id }) => BOSSES.has(id))?.id ?? null;
  return {
    depth,
    viewDistance,
    boss,
    mobs: boss === null ? mobs : [],
    variants:
      boss === null
        ? Object.entries(mobVariants)
            .filter(([common]) => table.some(({ id }) => id === common))
            .map(([, rare]) => rare)
        : [],
    feelings: feelings(depth),
    mobCount: boss !== null || depth === 21 || depth === 26 ? null : count,
  };
}

// 首领层不取特点。chooseFeeling 是关卡类内部的方法，用 Reflect 调用。
function feelings(depth: number): { feeling: string; chance: number }[] {
  if (depth === 1 || depth % 5 === 0 || depth > 24) {
    return [];
  }
  const found = walk(
    () => {
      openScene({ depth });
      return new SewerLevel();
    },
    (level) => {
      const choose: unknown = Reflect.get(level, 'chooseFeeling');
      if (typeof choose !== 'function') {
        throw new TypeError('关卡类没有 chooseFeeling。');
      }
      Reflect.apply(choose, level, []);
      return level.feeling;
    },
  );
  return found.outcomes
    .filter(({ value }) => value !== 'NONE')
    .map(({ value, p }) => ({ feeling: value, chance: p }));
}

/** 画一扇普通的门，是暗门的概率。 */
function secretDoorChance(depth: number): number {
  class Painted extends SewerLevel {
    door(): number {
      const room = new Room().set(new Rect(10, 10, 18, 18));
      const door = new RoomDoor(10, 14);
      door.type = RoomDoorType.REGULAR;
      room.connected.set(new Room(), door);
      this.paintDoors(room);
      return this.map[door.x + door.y * LevelGrid.WIDTH] ?? 0;
    }
  }
  const found = walk(
    () => {
      openScene({ depth });
      const level = new Painted();
      level.map = Array.from({ length: LevelGrid.LENGTH }, () => 0);
      return level;
    },
    (level) => level.door(),
  );
  return chanceThat(found, (terrain) => terrain === Terrain.SECRET_DOOR);
}

/** 定时刷新的怪物换成变种的概率。 */
function variantChance(): number {
  return chanceThat(
    walk(
      () => openScene({ depth: 1 }),
      () => Bestiary.mutable(1) instanceof Albino,
    ),
    (rare) => rare,
  );
}

/** 一个固定大小、只有左边一扇门的房间，用画师画出来。 */
function paintedRoom(scene: Scene, type: 'ALTAR'): void {
  const room = new Room().set(new Rect(10, 10, 18, 18));
  room.type = type;
  room.connected.set(new Room(), new RoomDoor(10, 14));
  paintRoom(scene.level, room);
}

function altar(depth: number) {
  const scene = openScene({ depth });
  Generator.reset();
  paintedRoom(scene, 'ALTAR');
  const fire = scene.level.blobOf(SacrificialFire);
  if (fire === null) {
    throw new Error('献祭室里没有献祭之火。');
  }
  return { depth, experience: fire.volume };
}

/** 献祭一只怪物扣掉的量是它经验的几倍。 */
function altarWorth(): Range {
  return rangeOf(
    walk(
      () => {
        const scene = openScene();
        const fire = new SacrificialFire();
        fire.seed(scene.center + 1, 1000);
        scene.level.blobs.set(SacrificialFire, fire);
        return { fire, rat: new Rat() };
      },
      ({ fire, rat }) => {
        SacrificialFire.sacrifice(rat);
        return (1000 - fire.volume) / rat.exp();
      },
    ),
  );
}

function hero(depth: number): Scene {
  return openScene({ depth, heroLevel: depth });
}

function turnsOf(scene: Scene, buff: EntryId): { turns: Range; strength: Range | null } {
  const found = buffsOn(scene.hero).find((one) => idOfClass(classOfId(buff)) === one.id);
  if (found === undefined) {
    throw new Error(`没有挂上 ${buff}。`);
  }
  const single = (n: number): Range => ({ min: n, max: n });
  return {
    turns: single(found.turns ?? 0),
    strength: found.strength === null ? null : single(found.strength),
  };
}

function toxicGas(depth: number) {
  const damage = rangeOf(
    walk(
      () => {
        const scene = hero(depth);
        const gas = new ToxicGas();
        gas.seed(scene.center, 100);
        scene.level.blobs.set(ToxicGas, gas);
        return { scene, gas };
      },
      ({ scene, gas }) => {
        gas.act();
        return scene.hero.HT - scene.hero.HP;
      },
    ),
  );
  return { depth, health: hero(depth).hero.HT, damage };
}

function poison(depth: number) {
  const scene = hero(depth);
  PoisonTrap.trigger(scene.center, scene.hero);
  return { depth, turns: turnsOf(scene, 'actors.buffs.Poison').turns };
}

function gripping(depth: number) {
  const scene = hero(depth);
  GrippingTrap.trigger(scene.center, scene.hero);
  return {
    depth,
    bleeding: turnsOf(scene, 'actors.buffs.Bleeding').strength ?? { min: 0, max: 0 },
  };
}

/** 占当前生命的比例。 */
function lightning(): Range {
  const damage = rangeOf(
    walk(
      () => {
        const scene = openScene();
        scene.hero.HT = PERCENT_HP;
        scene.hero.HP = PERCENT_HP;
        return scene;
      },
      (scene) => {
        LightningTrap.trigger(scene.center, scene.hero);
        return PERCENT_HP - scene.hero.HP;
      },
    ),
  );
  return { min: damage.min / PERCENT_HP, max: damage.max / PERCENT_HP };
}

function summoning() {
  const found = walk(
    () => openScene(),
    (scene) => {
      SummoningTrap.trigger(scene.center + 1, null);
      return scene.level.mobs.size;
    },
    { maxBranches: 1000 },
  );
  return found.outcomes.map(({ value, p }) => ({ count: value, chance: p }));
}

/** 摔进深渊落地时扣掉的生命占生命上限的比例。 */
function fall(): Range {
  const damage = rangeOf(
    walk(
      () => {
        const scene = openScene();
        scene.hero.HT = PERCENT_HP;
        scene.hero.HP = PERCENT_HP;
        return scene;
      },
      (scene) => {
        Chasm.heroLand();
        return PERCENT_HP - scene.hero.HP;
      },
    ),
  );
  return { min: damage.min / PERCENT_HP, max: damage.max / PERCENT_HP };
}

function highGrass() {
  const found = walk(
    () => openScene(),
    (scene) => {
      Generator.reset();
      scene.level.set(scene.center + 1, Terrain.HIGH_GRASS);
      HighGrass.trample(scene.level, scene.center + 1, null);
      const items = scene.level.heaps.get(scene.center + 1)?.items ?? [];
      const ids = items.map((item) => idOfClass(item.constructor));
      return {
        seed: ids.some((id) => id.startsWith('plants.')),
        dew: ids.includes('items.Dewdrop'),
      };
    },
  );
  return {
    seed: chanceThat(found, (one) => one.seed),
    dew: chanceThat(found, (one) => one.dew),
  };
}

// 能放进蜕变之泉的近战武器换成哪一种。
function weaponPairs(): { from: EntryId; to: EntryId }[] {
  return Object.keys(ANCHORS)
    .filter((id) => id.startsWith('items.weapon.melee.'))
    .flatMap((from) => {
      const scene = openScene();
      Generator.reset();
      const cell = scene.center + 1;
      scene.level.set(cell, Terrain.WELL);
      const water = new WaterOfTransmutation();
      water.seed(cell, 1);
      scene.level.blobs.set(WaterOfTransmutation, water);
      const cl = classOfId(from);
      const made: unknown = cl === null ? null : Reflect.construct(cl, []);
      if (!(made instanceof Item)) {
        throw new TypeError(`${from} 造不出物品。`);
      }
      // drop 落在井上时自己会踩一次格子。
      scene.level.drop(made, cell);
      WellWater.affectCell(cell);
      const [result] = scene.level.heaps.get(cell)?.items ?? [];
      const to = result === undefined ? from : idOfClass(result.constructor);
      return to === from ? [] : [{ from, to }];
    });
}

/** 气体、火和地物挂上的状态持续几回合。 */
function statusTurns() {
  const scene = openScene();
  const { hero: target } = scene;
  return {
    burning: Burning.duration(target),
    cripple: Cripple.DURATION,
    marked: Marked.DURATION,
    awareness: Awareness.DURATION,
    disguise: Disguise.DURATION,
    paralysis: gasTurns(ParalyticGas, 'actors.buffs.Paralysis'),
    vertigo: gasTurns(ConfusionGas, 'actors.buffs.Vertigo'),
    roots: gasTurns(Web, 'actors.buffs.Roots'),
    rootsRegrowth: gasTurns(Regrowth, 'actors.buffs.Roots'),
    frost: { min: Frost.duration(target), max: Frost.duration(target) * 1.5 },
  };
}

function gasTurns(Gas: new () => ParalyticGas | ConfusionGas | Web | Regrowth, buff: EntryId) {
  const scene = openScene();
  const gas = new Gas();
  gas.seed(scene.center, 100);
  scene.level.blobs.set(Gas, gas);
  gas.act();
  return turnsOf(scene, buff).turns.min;
}

function source(
  buff: EntryId,
  key: string,
  turns: Range | null,
  extra: Partial<BuffSource> = {},
): BuffSource {
  return {
    buff,
    from: { draft: 'levels', key },
    turns,
    chance: 1,
    sampled: false,
    condition: null,
    strength: null,
    byLevel: null,
    ...extra,
  };
}

const single = (n: number): Range => ({ min: n, max: n });

function span(values: readonly Range[]): Range {
  return {
    min: Math.min(...values.map((one) => one.min)),
    max: Math.max(...values.map((one) => one.max)),
  };
}

export function collectLevels() {
  const turns = statusTurns();
  const floors = Object.fromEntries(DEPTH_LIST.map((depth) => [`floors.${depth}`, floor(depth)]));
  const poisons = TRAP_DEPTHS.map(poison);
  const grips = TRAP_DEPTHS.map(gripping);
  const lightningShare = lightning();
  const fallShare = fall();
  const grass = highGrass();
  const gas = TRAP_DEPTHS.map(toxicGas);
  const traps = {
    'traps.ToxicTrap': { id: 'traps.ToxicTrap', byDepth: gas, gas: true },
    'traps.FireTrap': { id: 'traps.FireTrap', turns: turns.burning },
    'traps.ParalyticTrap': { id: 'traps.ParalyticTrap', turns: turns.paralysis },
    'traps.PoisonTrap': { id: 'traps.PoisonTrap', byDepth: poisons },
    'traps.AlarmTrap': { id: 'traps.AlarmTrap' },
    'traps.LightningTrap': { id: 'traps.LightningTrap', share: lightningShare },
    'traps.GrippingTrap': { id: 'traps.GrippingTrap', byDepth: grips, cripple: turns.cripple },
    'traps.SummoningTrap': { id: 'traps.SummoningTrap', counts: summoning() },
  };
  const buffSources: BuffSource[] = [
    source('actors.buffs.Burning', 'from.fire', single(turns.burning)),
    source('actors.buffs.Paralysis', 'from.paralyticGas', single(turns.paralysis)),
    source('actors.buffs.Vertigo', 'from.confusionGas', single(turns.vertigo)),
    source('actors.buffs.Frost', 'from.freezing', turns.frost),
    source('actors.buffs.Roots', 'from.web', single(turns.roots)),
    source('actors.buffs.Roots', 'from.regrowth', single(turns.rootsRegrowth)),
    source('actors.buffs.Shadows', 'from.foliage', null),
    source('actors.blobs.SacrificialFire.Marked', 'from.sacrificialFire', single(turns.marked)),
    source('actors.buffs.Poison', 'from.poisonTrap', span(poisons.map((one) => one.turns))),
    source('actors.buffs.Bleeding', 'from.grippingTrap', null, {
      strength: span(grips.map((one) => one.bleeding)),
    }),
    source('actors.buffs.Cripple', 'from.grippingTrap', single(turns.cripple)),
    source('actors.buffs.Cripple', 'from.chasm', single(turns.cripple)),
    source('actors.buffs.Barkskin', 'from.highGrass', null, {
      condition: { draft: 'levels', key: 'from.wardenOnly' },
    }),
    source('actors.buffs.Disguise', 'from.transmutationWell', single(turns.disguise)),
  ];
  return {
    floors,
    variantChance: variantChance(),
    secretDoor: span(
      DEPTH_LIST.filter((depth) => depth > 1).map((depth) => single(secretDoorChance(depth))),
    ),
    torchView: Light.DISTANCE,
    traps,
    turns,
    rooms: {
      'rooms.ALTAR': {
        experience: DEPTH_LIST.filter((depth) => depth % 5 !== 0 && depth !== 21 && depth < 26).map(
          altar,
        ),
        worth: altarWorth(),
        marked: turns.marked,
      },
      'rooms.MAGIC_WELL': { weaponPairs: weaponPairs(), disguise: turns.disguise },
    },
    features: {
      'features.chasm': { share: fallShare, cripple: turns.cripple },
      'features.highGrass': grass,
    },
    blobs: {
      'blobs.ConfusionGas': { turns: turns.vertigo },
      'blobs.Fire': { turns: turns.burning },
      'blobs.Foliage': { turns: null },
      'blobs.Freezing': { turns: turns.frost },
      'blobs.Regrowth': { turns: turns.rootsRegrowth },
      'blobs.Web': { turns: turns.roots },
    },
    buffSources,
  };
}

export type LevelsData = ReturnType<typeof collectLevels>;
