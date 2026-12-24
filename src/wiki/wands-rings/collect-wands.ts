// 法杖的取数。伤害、时长、范围都走完整的施放流程，只量目标身上发生了什么。

import { itemChances } from '@content/item-chances';
import { Actor } from '@logic/actors/Actor';
import { Slow } from '@logic/actors/buffs/Slow';
import { Regrowth } from '@logic/actors/blobs/Regrowth';
import { HeroClass } from '@logic/actors/hero/HeroClass';
import { HeroSubClass } from '@logic/actors/hero/HeroSubClass';
import { Dungeon } from '@logic/Dungeon';
import { DungeonSetup } from '@logic/DungeonSetup';
import { GameScene } from '@logic/GameScene';
import { itemRef } from '@logic/item-refs';
import { Gold } from '@logic/items/Gold';
import { Charger, type Wand } from '@logic/items/wands/Wand';
import { WandOfAmok } from '@logic/items/wands/WandOfAmok';
import { WandOfAvalanche } from '@logic/items/wands/WandOfAvalanche';
import { WandOfBlink } from '@logic/items/wands/WandOfBlink';
import { WandOfDisintegration } from '@logic/items/wands/WandOfDisintegration';
import { WandOfFirebolt } from '@logic/items/wands/WandOfFirebolt';
import { Sheep, WandOfFlock } from '@logic/items/wands/WandOfFlock';
import { WandOfLightning } from '@logic/items/wands/WandOfLightning';
import { WandOfMagicMissile } from '@logic/items/wands/WandOfMagicMissile';
import { WandOfPoison } from '@logic/items/wands/WandOfPoison';
import { WandOfReach } from '@logic/items/wands/WandOfReach';
import { WandOfRegrowth } from '@logic/items/wands/WandOfRegrowth';
import { WandOfSlowness } from '@logic/items/wands/WandOfSlowness';
import { WandOfTeleportation } from '@logic/items/wands/WandOfTeleportation';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { Terrain } from '@logic/levels/Terrain';
import { answerQuestion } from '@logic/questions';
import { present } from '@shared/at';
import {
  buffsOn,
  castWand,
  cellAt,
  putTarget,
  Target,
  UPGRADE_LEVELS,
  upgradeTo,
} from '../core/measure';
import { ChoiceRandom, seededRandom, withRandom } from '../core/random';
import { openScene, place, type Scene, settle } from '../core/scene';
import type { Range } from '../core/types';
import { bounds, observe, walk } from '../core/walk';

type WandClass = new () => Wand;

export const WANDS = {
  'items.wands.WandOfMagicMissile': WandOfMagicMissile,
  'items.wands.WandOfLightning': WandOfLightning,
  'items.wands.WandOfDisintegration': WandOfDisintegration,
  'items.wands.WandOfFirebolt': WandOfFirebolt,
  'items.wands.WandOfAvalanche': WandOfAvalanche,
  'items.wands.WandOfPoison': WandOfPoison,
  'items.wands.WandOfSlowness': WandOfSlowness,
  'items.wands.WandOfAmok': WandOfAmok,
  'items.wands.WandOfRegrowth': WandOfRegrowth,
  'items.wands.WandOfFlock': WandOfFlock,
  'items.wands.WandOfBlink': WandOfBlink,
  'items.wands.WandOfReach': WandOfReach,
  'items.wands.WandOfTeleportation': WandOfTeleportation,
} satisfies Record<string, WandClass>;

export type WandId = keyof typeof WANDS;

/** 站着一根强化好的法杖和几个靶子的场面。 */
function setup(cl: WandClass, level: number, distances: readonly number[] = [3]) {
  const scene = openScene();
  return {
    scene,
    targets: distances.map((d) => putTarget(scene, d)),
    wand: upgradeTo(new cl(), level),
  };
}

/** 对第一个靶子施放以后，取 read 的最小和最大值。结果要随每个随机数单调变化。 */
function zapRange(
  cl: WandClass,
  level: number,
  read: (targets: readonly Target[], scene: Scene) => number,
  distances?: readonly number[],
  prepare: (targets: readonly Target[]) => void = () => {},
): Range {
  return bounds(
    () => {
      const made = setup(cl, level, distances);
      prepare(made.targets);
      return made;
    },
    ({ scene, targets, wand }) => {
      castWand(scene, wand, present(targets[0], '靶子').pos);
      return read(targets, scene);
    },
  );
}

const first = (targets: readonly Target[]): Target => present(targets[0], '靶子');
const taken = (targets: readonly Target[]): number => first(targets).taken();
const second = (targets: readonly Target[]): number => present(targets[1], '第二个靶子').taken();

/** 施放一次以后目标身上一种状态还剩几回合。 */
function buffTurns(cl: WandClass, level: number, id: string): number {
  const { scene, targets, wand } = setup(cl, level);
  castWand(scene, wand, first(targets).pos);
  const found = buffsOn(first(targets)).find((buff) => buff.id === id);
  return present(found?.turns, `${id} 的时长`);
}

function lightning(level: number) {
  return {
    level,
    damage: zapRange(WandOfLightning, level, taken),
    // 第二个靶子紧挨着第一个，闪电只能跳到它身上。
    jump: zapRange(WandOfLightning, level, second, [3, 4]),
    water: zapRange(WandOfLightning, level, taken, [3], (targets) => {
      Dungeon.level.set(first(targets).pos, Terrain.WATER);
    }),
  };
}

// 排成一条直线的几个靶子里，第一个受到的伤害。
function lineDamage(level: number, count: number): Range {
  const distances = Array.from({ length: count }, (_, i) => 1 + i);
  return zapRange(WandOfDisintegration, level, taken, distances);
}

/** 解离射线打得到的最远格数：把靶子摆在越来越远的地方试。 */
function disintegrationReach(level: number): number {
  let reach = 0;
  for (let distance = 1; distance < 15; distance += 1) {
    const { scene, targets, wand } = setup(WandOfDisintegration, level, [distance]);
    castWand(scene, wand, cellAt(scene, 15));
    if (taken(targets) > 0) {
      reach = distance;
    }
  }
  return reach;
}

// 飞弹飞过空地不停，要有墙才停。在英雄右边第 7 格放一块墙，让它停在第 6 格。
const IMPACT = 6;

function walledScene(): Scene {
  const scene = openScene();
  scene.level.set(cellAt(scene, IMPACT + 1), Terrain.WALL);
  return scene;
}

// 雪崩落在第 6 格，靶子在落点往下 away 格。
function avalancheAt(level: number, away: number) {
  const prepare = () => {
    const scene = walledScene();
    return {
      scene,
      target: place(new Target(), cellAt(scene, IMPACT, away)),
      wand: upgradeTo(new WandOfAvalanche(), level),
    };
  };
  const zap = ({ scene, target, wand }: ReturnType<typeof prepare>): number => {
    castWand(scene, wand, cellAt(scene, IMPACT));
    return target.taken();
  };
  return { prepare, zap };
}

function avalanche(level: number) {
  let radius = 0;
  for (let away = 1; away < 8; away += 1) {
    const { prepare, zap } = avalancheAt(level, away);
    if (zap(prepare()) > 0) {
      radius = away;
    }
  }
  const at = (away: number) => {
    const { prepare, zap } = avalancheAt(level, away);
    const damage = bounds(prepare, zap);
    // 伤害之后那次 Int(n) 决定麻痹不麻痹，小于「威力加一」时麻痹。
    const { calls } = observe(prepare, zap, 'max');
    const roll = calls.filter(({ method }) => method === 'Int')[1];
    const sides = present(roll?.args[0], '决定麻痹的随机数');
    return { damage, chance: Math.min(1, (level + 1) / sides) };
  };
  // 一回合里依次取三个随机数：伤害、麻痹不麻痹、麻痹几回合。
  const paralysis = (longest: boolean): number => {
    const { prepare, zap } = avalancheAt(level, 0);
    const made = prepare();
    let call = 0;
    const choose = (weights: readonly number[]): number => {
      call += 1;
      return call === 3 && longest ? weights.length - 1 : 0;
    };
    withRandom(new ChoiceRandom(choose), () => zap(made));
    const found = buffsOn(made.target).find(({ id }) => id === 'actors.buffs.Paralysis');
    return present(found?.turns, '麻痹的时长');
  };
  const turns = { min: paralysis(false), max: paralysis(true) };
  return { level, radius, center: at(0), edge: at(radius), turns };
}

// 毒从挂上到结束一共扣多少生命：反复让状态行动。
function poison(level: number) {
  const { scene, targets, wand } = setup(WandOfPoison, level);
  const target = first(targets);
  castWand(scene, wand, target.pos);
  const turns = present(
    buffsOn(target).find(({ id }) => id === 'actors.buffs.Poison')?.turns,
    '中毒的时长',
  );
  for (let i = 0; i < 100; i += 1) {
    const [buff] = [...target.buffs()];
    if (buff === undefined) {
      break;
    }
    buff.act();
  }
  return { level, turns, total: target.taken() };
}

function slowness(level: number) {
  const { scene, targets, wand } = setup(WandOfSlowness, level);
  const target = first(targets);
  castWand(scene, wand, target.pos);
  const slow = present(target.buff(Slow), '减速');
  const turns = slow.cooldown();
  // 刚中时做一个本来花一回合的动作要花多久。
  target.spend(1);
  return { level, turns, actionTime: Math.round(target.cooldown() * 100) / 100 };
}

// 再生气体散完以后的高草格数。prepare 摆好落点，返回施放时瞄准的格子。
function grownGrass(level: number, prepare: (scene: Scene) => number): number {
  const scene = openScene();
  const cell = prepare(scene);
  castWand(scene, upgradeTo(new WandOfRegrowth(), level), cell);
  const blob = present(
    [...Actor.all()].find((actor) => actor instanceof Regrowth),
    '再生气体',
  );
  for (let i = 0; i < 500 && blob.volume > 0; i += 1) {
    blob.act();
  }
  return scene.level.map.filter((tile) => tile === Terrain.HIGH_GRASS).length;
}

function regrowth(level: number) {
  return {
    level,
    // 一整面竖着的墙，飞弹停在它前面。
    wall: grownGrass(level, (scene) => {
      for (let dy = 1 - LevelGrid.HEIGHT / 2; dy < LevelGrid.HEIGHT / 2 - 1; dy += 1) {
        scene.level.set(cellAt(scene, IMPACT + 1, dy), Terrain.WALL);
      }
      return cellAt(scene, IMPACT);
    }),
    // 四周没有墙，飞弹停在角色身上。
    target: grownGrass(level, (scene) => putTarget(scene, IMPACT).pos),
  };
}

function sheepOf(level: number) {
  const scene = walledScene();
  const wand = upgradeTo(new WandOfFlock(), level);
  castWand(scene, wand, cellAt(scene, IMPACT));
  return [...scene.level.mobs].filter((mob) => mob instanceof Sheep);
}

function flock(level: number) {
  const count = sheepOf(level).length;
  // 羊第一次行动时决定存在多久：固定的部分加一个连续的随机数。
  const [min, max] = (['low', 'high'] as const).map((edge) => {
    const sheep = present(sheepOf(level)[0], '羊');
    const before = sheep.cooldown();
    withRandom(new ChoiceRandom((w) => (edge === 'low' ? 0 : w.length - 1), [0.5], edge), () =>
      sheep.act(),
    );
    return Math.round((sheep.cooldown() - before) * 100) / 100;
  });
  return { level, count, lifespan: { min: present(min, '最短'), max: present(max, '最长') } };
}

// 对远处的空地闪现，量英雄移动了几格。
function blink(level: number) {
  const { scene, wand } = setup(WandOfBlink, level, []);
  castWand(scene, wand, cellAt(scene, 15));
  return { level, distance: scene.hero.pos - scene.center };
}

/** 取物法杖够得到的最远格数：在各个距离放一堆金币，看拿没拿到。 */
function reach(level: number) {
  let distance = 0;
  for (let d = 1; d < 15; d += 1) {
    const { scene, wand } = setup(WandOfReach, level, []);
    scene.level.drop(new Gold(1), cellAt(scene, d));
    castWand(scene, wand, cellAt(scene, 15));
    if (scene.level.heaps.get(cellAt(scene, d)) === null) {
      distance = d;
    }
  }
  return { level, distance };
}

const levels = <T>(take: (level: number) => T): T[] => UPGRADE_LEVELS.map(take);

const EFFECTS: Record<WandId, () => readonly object[]> = {
  'items.wands.WandOfMagicMissile': () =>
    levels((level) => ({ level, damage: zapRange(WandOfMagicMissile, level, taken) })),
  'items.wands.WandOfLightning': () => levels(lightning),
  'items.wands.WandOfDisintegration': () =>
    levels((level) => ({
      level,
      reach: disintegrationReach(level),
      one: lineDamage(level, 1),
      two: lineDamage(level, 2),
      three: lineDamage(level, 3),
    })),
  'items.wands.WandOfFirebolt': () =>
    levels((level) => ({
      level,
      damage: zapRange(WandOfFirebolt, level, taken),
      burning: buffTurns(WandOfFirebolt, level, 'actors.buffs.Burning'),
    })),
  'items.wands.WandOfAvalanche': () => levels(avalanche),
  'items.wands.WandOfPoison': () => levels(poison),
  'items.wands.WandOfSlowness': () => levels(slowness),
  'items.wands.WandOfAmok': () =>
    levels((level) => ({ level, turns: buffTurns(WandOfAmok, level, 'actors.buffs.Amok') })),
  'items.wands.WandOfRegrowth': () => levels(regrowth),
  'items.wands.WandOfFlock': () => levels(flock),
  'items.wands.WandOfBlink': () => levels(blink),
  'items.wands.WandOfReach': () => levels(reach),
  'items.wands.WandOfTeleportation': () => [],
};

/** 随机生成的法杖各强化等级的概率。 */
function generatedLevels() {
  return walk(
    () => {
      openScene();
      return new WandOfLightning();
    },
    (wand) => wand.random().level(),
    { floatCuts: [0.15, 0.5] },
  ).outcomes.map(({ value, p }) => ({ level: value, chance: p }));
}

// 法杖放进背包以后，多少回合回一次充能。
function recharge(heroClass: HeroClass, level: number): number {
  const scene = openScene({ heroClass });
  upgradeTo(new WandOfLightning(), level).collect(scene.hero.belongings.backpack);
  const charger = present(
    [...scene.hero.buffs()].find((buff) => buff instanceof Charger),
    '充能',
  );
  return Math.round(charger.cooldown() * 10) / 10;
}

/** 战斗法师拿着法杖打中一下，额外加多少伤害。charges 是打中以前的充能。 */
function battlemageBonus(level: number, charges: 'empty' | 'full'): number {
  const scene = openScene({ heroClass: HeroClass.MAGE });
  const target = putTarget(scene, 1);
  const wand = upgradeTo(new WandOfLightning(), level);
  scene.hero.subClass = HeroSubClass.BATTLEMAGE;
  scene.hero.belongings.weapon = wand;
  wand.curCharges = charges === 'empty' ? 0 : wand.maxCharges;
  return scene.hero.attackProc(target, 10) - 10;
}

// 所有法杖都一样的数。
function common(level: number) {
  openScene();
  const wand = upgradeTo(new WandOfLightning(), level).identify();
  const missile = upgradeTo(new WandOfMagicMissile(), level).identify();
  const melee = bounds(
    () => {
      const scene = openScene({ heroClass: HeroClass.MAGE });
      scene.hero.belongings.weapon = upgradeTo(new WandOfLightning(), level);
      return scene;
    },
    ({ hero }) => hero.damageRoll(),
  );
  return {
    level,
    charges: wand.maxCharges,
    missileCharges: missile.maxCharges,
    price: wand.price(),
    // 0 级不磨损。
    uses: level > 0 ? wand.maxDurability() : null,
    recharge: recharge(HeroClass.WARRIOR, level),
    mageRecharge: recharge(HeroClass.MAGE, level),
    melee,
    battlemage: {
      min: battlemageBonus(level, 'empty'),
      max: battlemageBonus(level, 'full'),
    },
  };
}

/** 施放一次花几回合。 */
function zapTime(): number {
  const { scene, targets, wand } = setup(WandOfMagicMissile, 0);
  castWand(scene, wand, first(targets).pos);
  return scene.hero.cooldown();
}

// 把 source 合并进 target（disenchant 时是分解魔弹法杖给 target 升级）。
function combine(action: 'MERGE' | 'DISENCHANT', sourceLevel: number, targetLevel: number) {
  const scene = openScene({ heroClass: HeroClass.MAGE });
  const { backpack } = scene.hero.belongings;
  const cl = action === 'MERGE' ? WandOfLightning : WandOfMagicMissile;
  const source = upgradeTo(new cl(), sourceLevel);
  const target = upgradeTo(new WandOfLightning(), targetLevel);
  source.collect(backpack);
  target.collect(backpack);
  source.execute(scene.hero, action);
  const question = present(scene.questions.at(-1), '选法杖的提问');
  answerQuestion(question.id, { item: itemRef(target) });
  settle(scene);
  return {
    source: sourceLevel,
    target: targetLevel,
    result: target.level(),
    turns: scene.hero.cooldown(),
    consumed: !backpack.items.includes(source),
  };
}

export function collectWands() {
  const total = itemChances.WAND.reduce((sum, { chance }) => sum + chance, 0);
  const generated = generatedLevels();
  const entries = Object.fromEntries(
    Object.entries(EFFECTS).map(([id, take]) => [
      id,
      {
        share: (itemChances.WAND.find((row) => row.id === id)?.chance ?? 0) / total,
        generated,
        levels: take(),
        ...(id === 'items.wands.WandOfAmok' ? { selfTurns: selfVertigo() } : {}),
        ...(id === 'items.wands.WandOfTeleportation' ? { noTeleport: noTeleport() } : {}),
      },
    ]),
  );
  return {
    entries,
    common: {
      id: 'items.wands.WandOfMagicMissile',
      zapTime: zapTime(),
      levels: UPGRADE_LEVELS.map(common),
      merge: [combine('MERGE', 0, 0), combine('MERGE', 3, 1), combine('MERGE', 1, 3)],
      disenchant: combine('DISENCHANT', 1, 0),
      brokenLevel: brokenLevel(),
    },
  };
}

// 用坏以后按几级起作用。
function brokenLevel(): number {
  openScene();
  const wand = upgradeTo(new WandOfLightning(), 1);
  for (let i = 0; i < 1000 && !wand.isBroken(); i += 1) {
    wand.use();
  }
  return wand.effectiveLevel();
}

// 朝紧挨着自己的墙施放狂乱法杖，自己眩晕几回合。
function selfVertigo(): number {
  const scene = openScene();
  scene.level.set(cellAt(scene, 1), Terrain.WALL);
  castWand(scene, new WandOfAmok(), cellAt(scene, 1));
  return present(
    buffsOn(scene.hero).find(({ id }) => id === 'actors.buffs.Vertigo')?.turns,
    '眩晕的时长',
  );
}

/** 传送法杖取落脚点的次数，原版 onZap 和 teleportHero 最多都取这么多次。 */
const TELEPORT_TRIES = 11;
const LAST_DEPTH = 26;

// 把每一层生成一遍，记下一个落脚点也取不到的层。
function noTeleport(): number[] {
  openScene();
  return withRandom(seededRandom(1), () => {
    DungeonSetup.init(HeroClass.WARRIOR, 0);
    // 生成时不通知画面：这时还没有当前关卡。
    GameScene.isOpen = false;
    return Array.from({ length: LAST_DEPTH }, (_, i) => i + 1).filter((depth) => {
      Dungeon.depth = depth - 1;
      const level = DungeonSetup.newLevel();
      DungeonSetup.switchLevel(level, level.entrance);
      const cells = Array.from({ length: TELEPORT_TRIES }, () => level.randomRespawnCell());
      return cells.every((cell) => cell === -1);
    });
  });
}
