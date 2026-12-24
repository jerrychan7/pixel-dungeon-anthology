// 戒指的取数：戴上以后调用用到它的规则代码，和不戴比较。基础值取得很大，取整不影响倍率。

import { itemChances } from '@content/item-chances';
import { Burning } from '@logic/actors/buffs/Burning';
import { Buff } from '@logic/actors/buffs/Buff';
import { Hunger } from '@logic/actors/buffs/Hunger';
import { Regeneration } from '@logic/actors/buffs/Regeneration';
import { Rat } from '@logic/actors/mobs/Rat';
import { Dungeon } from '@logic/Dungeon';
import { buyPrice } from '@logic/items/trade';
import type { Ring } from '@logic/items/rings/Ring';
import { RingOfAccuracy } from '@logic/items/rings/RingOfAccuracy';
import { RingOfDetection } from '@logic/items/rings/RingOfDetection';
import { RingOfElements } from '@logic/items/rings/RingOfElements';
import { RingOfEvasion } from '@logic/items/rings/RingOfEvasion';
import { RingOfHaggler } from '@logic/items/rings/RingOfHaggler';
import { RingOfHaste } from '@logic/items/rings/RingOfHaste';
import { RingOfHerbalism } from '@logic/items/rings/RingOfHerbalism';
import { RingOfMending } from '@logic/items/rings/RingOfMending';
import { RingOfPower } from '@logic/items/rings/RingOfPower';
import { RingOfSatiety } from '@logic/items/rings/RingOfSatiety';
import { RingOfShadows } from '@logic/items/rings/RingOfShadows';
import { RingOfThorns } from '@logic/items/rings/RingOfThorns';
import { WandOfMagicMissile } from '@logic/items/wands/WandOfMagicMissile';
import { HighGrass } from '@logic/levels/features/HighGrass';
import { Terrain } from '@logic/levels/Terrain';
import { present } from '@shared/at';
import { buffState, castWand, cellAt, putTarget, upgradeTo } from '../core/measure';
import { ChoiceRandom, withRandom } from '../core/random';
import { openScene, place, type Scene } from '../core/scene';
import type { Range } from '../core/types';
import { bounds, chanceThat, observe, walk } from '../core/walk';

/** 戒指表里列的等级：诅咒的戒指自然生成时是 -1、-2。 */
export const RING_LEVELS: readonly number[] = [-2, -1, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

type RingClass = new () => Ring;

export function ringAt(cl: RingClass, level: number): Ring {
  const ring = new cl();
  if (level < 0) {
    ring.degradeBy(-level);
    ring.cursed = true;
  } else {
    ring.setLevel(0);
    upgradeTo(ring, level);
  }
  return ring;
}

/** 戴着这些戒指的英雄。 */
export function wearing(cl: RingClass, levels: readonly number[]): Scene {
  const scene = openScene();
  const [a, b] = levels.map((level) => ringAt(cl, level));
  if (a !== undefined) {
    scene.hero.belongings.ring1 = a;
    a.activate(scene.hero);
  }
  if (b !== undefined) {
    scene.hero.belongings.ring2 = b;
    b.activate(scene.hero);
  }
  return scene;
}

const round = (value: number): number => Math.round(value * 1000) / 1000;

const BIG = 10_000_000;

function accuracy(levels: readonly number[]): number {
  const scene = wearing(RingOfAccuracy, levels);
  // 基础命中值是私有字段。
  Reflect.set(scene.hero, 'attackSkillValue', BIG);
  return round(scene.hero.attackSkill(putTarget(scene, 1)) / BIG);
}

function evasion(levels: readonly number[]): number {
  const scene = wearing(RingOfEvasion, levels);
  Reflect.set(scene.hero, 'defenseSkillValue', BIG);
  return round(scene.hero.defenseSkill(putTarget(scene, 1)) / BIG);
}

// 本来花一回合的动作现在花多久。
function actionTime(levels: readonly number[]): number {
  const { hero } = wearing(RingOfHaste, levels);
  const before = hero.cooldown();
  hero.spend(1);
  return round(hero.cooldown() - before);
}

// 饥饿每次行动涨多少，和不戴时比。
function hungerRate(levels: readonly number[]): number {
  const grow = (worn: readonly number[]): number => {
    const { hero } = wearing(RingOfSatiety, worn);
    const hunger = new Hunger();
    hunger.attachTo(hero);
    // 先涨一段，戒指让它往回减时看得出来。
    for (let i = 0; i < 10; i += 1) {
      hunger.act();
    }
    const before = buffState(hunger).strength ?? 0;
    hunger.act();
    return (buffState(hunger).strength ?? 0) - before;
  };
  return round(grow(levels) / grow([]));
}

// 自然恢复一点生命要几回合。
function regenTurns(levels: readonly number[]): number {
  const { hero } = wearing(RingOfMending, levels);
  const regeneration = new Regeneration();
  regeneration.attachTo(hero);
  const before = regeneration.cooldown();
  regeneration.act();
  return round(regeneration.cooldown() - before);
}

// 主动搜索能看到几格远。
function searchRadius(levels: readonly number[]): number {
  const scene = wearing(RingOfDetection, levels);
  scene.events.length = 0;
  scene.hero.search(true);
  const cells = scene.events.flatMap((event) => (event.kind === 'searched' ? [event.cell] : []));
  return Math.max(...cells.map((cell) => cell - scene.center).filter((d) => d > 0 && d < 16));
}

// 顺路发现身边暗门的概率相对不戴时是几倍。
function noticeFactor(levels: readonly number[]): number {
  const noticeAt = (worn: readonly number[]): number => {
    const scene = wearing(RingOfDetection, worn);
    scene.hero.awareness = 0.6;
    // 二分找出 Float 小于多少时能发现。
    let low = 0;
    let high = 1;
    for (let i = 0; i < 20; i += 1) {
      const mid = (low + high) / 2;
      scene.level.set(cellAt(scene, 1), Terrain.SECRET_DOOR);
      // 让 Float 取刚过分界点的值。
      const above = new ChoiceRandom(() => 1, [mid], 'low');
      if (withRandom(above, () => scene.hero.search(false))) {
        low = mid;
      } else {
        high = mid;
      }
    }
    return low;
  };
  return round(noticeAt(levels) / noticeAt([]));
}

/** 潜行的例子里怪物离英雄几格。 */
export const STEALTH_DISTANCE = 4;

// 睡着的怪物每回合醒来、游荡的怪物每回合发现英雄的概率。
function noticed(levels: readonly number[], state: 'SLEEPEING' | 'WANDERING'): number {
  return chanceThat(
    walk(
      () => {
        const scene = wearing(RingOfShadows, levels);
        const mob = place(new Rat(), cellAt(scene, STEALTH_DISTANCE));
        mob.state = mob[state];
        // 游荡的怪物没发现英雄时往目的地走；不给目的地它会一直随机挑。
        mob.target = cellAt(scene, STEALTH_DISTANCE, 3);
        return mob;
      },
      (mob) => {
        mob.act();
        return mob.enemySeen;
      },
    ),
    Boolean,
  );
}

// 法杖威力：+0 魔弹法杖打出来的伤害。
function missileDamage(levels: readonly number[]): Range {
  return bounds(
    () => {
      const scene = wearing(RingOfPower, levels);
      return { scene, target: putTarget(scene, 3), wand: new WandOfMagicMissile() };
    },
    ({ scene, target, wand }) => {
      castWand(scene, wand, target.pos);
      return target.taken();
    },
  );
}

function powerOf(levels: readonly number[]): number {
  const { hero } = wearing(RingOfPower, levels);
  const wand = upgradeTo(new WandOfMagicMissile(), 5);
  wand.collect(hero.belongings.backpack);
  return wand.power() - 5;
}

// 元素戒指：一次攻击被抵抗的概率，和负面状态时长的倍率。
function elements(levels: readonly number[]) {
  const scene = wearing(RingOfElements, levels);
  const resisted = walk(
    () => scene,
    ({ hero }) => hero.resistances().has(Burning),
  );
  return {
    resist: chanceThat(resisted, Boolean),
    duration: round(Buff.durationFactor(scene.hero)),
  };
}

// 抵抗成功时，原本 amount 点的伤害变成多少。
function resistedDamage(amount: number): Range {
  const level = 10;
  const [min, max] = (['min', 'max'] as const).map((edge) => {
    const { hero } = wearing(RingOfElements, [level]);
    hero.HP = hero.HT = 1000;
    // 决定抵不抵抗的那次是 Int(等级 + 3)，取最大值就抵抗；别的随机数取两端。
    const choose = (weights: readonly number[]): number =>
      weights.length === level + 3 || edge === 'max' ? weights.length - 1 : 0;
    withRandom(new ChoiceRandom(choose), () => {
      hero.damage(amount, new Burning());
    });
    return 1000 - hero.HP;
  });
  return { min: present(min, '最少'), max: present(max, '最多') };
}

// 荆棘戒指：受到 amount 点时反弹给攻击者多少。
function thorns(amount: number): Range {
  return bounds(
    () => {
      const scene = wearing(RingOfThorns, [1]);
      return { scene, target: putTarget(scene, 1) };
    },
    ({ scene, target }) => {
      scene.hero.defenseProc(target, amount);
      return target.taken();
    },
  );
}

// 踩倒一格高草掉种子、掉露水的概率。规则是两次 Int(n)、Int(m) 比大小，从实际的参数算。
function grass(levels: readonly number[]) {
  const scene = wearing(RingOfHerbalism, levels);
  const cell = cellAt(scene, 1);
  const { calls } = observe(
    () => {
      scene.level.set(cell, Terrain.HIGH_GRASS);
      return scene;
    },
    ({ level }) => {
      HighGrass.trample(level, cell, scene.hero);
    },
    'max',
  );
  const sides = calls.filter(({ method }) => method === 'Int').map(({ args }) => args[0] ?? 0);
  const atMost = (n: number, m: number): number => {
    let hits = 0;
    for (let a = 0; a < n; a += 1) {
      for (let b = 0; b < m; b += 1) {
        hits += a <= b ? 1 : 0;
      }
    }
    return hits / (n * m);
  };
  // 负等级时一次都不取，两样都不掉。
  const [seedA = 0, seedB = 0, dewA = 0, dewB = 0] = sides;
  return {
    seed: sides.length === 0 ? 0 : atMost(seedA, seedB),
    dew: sides.length === 0 ? 0 : atMost(dewA, dewB),
  };
}

// 戴上还价戒指以后商店价是原来的几倍。
function shopFactor(): number {
  const price = (levels: readonly number[]): number => {
    wearing(RingOfHaggler, levels);
    Dungeon.depth = 21;
    return buyPrice(upgradeTo(new RingOfAccuracy(), 3).identify());
  };
  return price([1]) / price([]);
}

function liftedPrice(level: number): number {
  const ring = ringAt(RingOfAccuracy, level).identify();
  ring.cursed = false;
  return ring.price();
}

// 戒指都一样的数。
function common(level: number) {
  openScene();
  const ring = ringAt(RingOfAccuracy, level).identify();
  return {
    level,
    price: ring.price(),
    // 负等级的戒指解除诅咒以后的卖价。
    liftedPrice: level < 0 ? liftedPrice(level) : null,
    // 1 级以下不磨损。
    wornTurns: level > 1 ? ring.maxDurability() : null,
  };
}

// 用坏以后按几级起作用。
function brokenLevel(): number {
  openScene();
  const ring = ringAt(RingOfAccuracy, 3);
  for (let i = 0; i < 10_000 && !ring.isBroken(); i += 1) {
    ring.use();
  }
  return ring.effectiveLevel();
}

// 戴上一枚戒指花几回合。
function equipTime(): number {
  const { hero } = openScene();
  const ring = new RingOfAccuracy();
  ring.collect(hero.belongings.backpack);
  ring.doEquip(hero);
  return hero.cooldown();
}

function generated(cl: RingClass) {
  return walk(
    () => {
      openScene();
      return new cl();
    },
    (ring) => ring.random().level(),
    { floatCuts: [0.3] },
  ).outcomes.map(({ value, p }) => ({ level: value, chance: p }));
}

const levelsOf = <T>(take: (worn: readonly number[]) => T) =>
  RING_LEVELS.map((level) => ({ level, ...take([level]) }));

const EFFECTS: Record<string, { cl: RingClass; effect: () => object }> = {
  'items.rings.RingOfAccuracy': {
    cl: RingOfAccuracy,
    effect: () => ({
      levels: levelsOf((worn) => ({ factor: accuracy(worn) })),
      pair: accuracy([1, 1]),
    }),
  },
  'items.rings.RingOfEvasion': {
    cl: RingOfEvasion,
    effect: () => ({
      levels: levelsOf((worn) => ({ factor: evasion(worn) })),
      pair: evasion([1, 1]),
    }),
  },
  'items.rings.RingOfHaste': {
    cl: RingOfHaste,
    effect: () => ({
      levels: levelsOf((worn) => ({ time: actionTime(worn) })),
      pair: actionTime([1, 1]),
    }),
  },
  'items.rings.RingOfMending': {
    cl: RingOfMending,
    effect: () => ({
      levels: levelsOf((worn) => ({ turns: regenTurns(worn) })),
      base: regenTurns([]),
      pair: regenTurns([1, 1]),
    }),
  },
  'items.rings.RingOfSatiety': {
    cl: RingOfSatiety,
    effect: () => ({
      levels: levelsOf((worn) => ({ rate: hungerRate(worn) })),
      pair: hungerRate([1, 1]),
    }),
  },
  'items.rings.RingOfShadows': {
    cl: RingOfShadows,
    effect: () => ({
      levels: levelsOf((worn) => ({
        wake: noticed(worn, 'SLEEPEING'),
        spot: noticed(worn, 'WANDERING'),
      })),
      distance: STEALTH_DISTANCE,
      base: { wake: noticed([], 'SLEEPEING'), spot: noticed([], 'WANDERING') },
      pair: noticed([1, 1], 'SLEEPEING'),
    }),
  },
  'items.rings.RingOfDetection': {
    cl: RingOfDetection,
    effect: () => ({
      levels: levelsOf((worn) => ({ radius: searchRadius(worn), factor: noticeFactor(worn) })),
      base: searchRadius([]),
      pair: searchRadius([1, 2]),
    }),
  },
  'items.rings.RingOfPower': {
    cl: RingOfPower,
    effect: () => ({
      levels: levelsOf((worn) => ({ bonus: powerOf(worn), missile: missileDamage(worn) })),
      base: missileDamage([]),
      pair: [powerOf([1, 3]), powerOf([3, 1])],
    }),
  },
  'items.rings.RingOfElements': {
    cl: RingOfElements,
    effect: () => ({
      levels: levelsOf(elements),
      example: 10,
      resisted: resistedDamage(10),
      pair: [elements([1, 3]).resist, elements([3, 1]).resist],
    }),
  },
  'items.rings.RingOfHerbalism': {
    cl: RingOfHerbalism,
    effect: () => ({ levels: levelsOf(grass), base: grass([]), pair: grass([1, 3]) }),
  },
  'items.rings.RingOfHaggler': { cl: RingOfHaggler, effect: () => ({ factor: shopFactor() }) },
  'items.rings.RingOfThorns': {
    cl: RingOfThorns,
    effect: () => ({ example: 10, reflected: thorns(10) }),
  },
};

export function collectRings() {
  const total = itemChances.RING.reduce((sum, { chance }) => sum + chance, 0);
  return {
    entries: Object.fromEntries(
      Object.entries(EFFECTS).map(([id, { cl, effect }]) => [
        id,
        {
          share: (itemChances.RING.find((row) => row.id === id)?.chance ?? 0) / total,
          generated: generated(cl),
          ...effect(),
        },
      ]),
    ),
    common: {
      id: 'items.rings.RingOfAccuracy',
      levels: RING_LEVELS.map(common),
      brokenLevel: brokenLevel(),
      // 「戴两枚」的例子里每枚的等级。
      pairLevel: 1,
      equipTime: equipTime(),
    },
  };
}
