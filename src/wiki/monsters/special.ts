// 各种怪物自己的招式：远程攻击、挂什么状态、残血发怒、分裂、死亡爆炸等。每一项都试调用规则代码。

import { Frost } from '@logic/actors/buffs/Frost';
import { Buff } from '@logic/actors/buffs/Buff';
import { Burning } from '@logic/actors/buffs/Burning';
import { HeapType } from '@logic/items/HeapType';
import { RegularLevel } from '@logic/levels/RegularLevel';
import { Dungeon } from '@logic/Dungeon';
import { Food } from '@logic/items/food/Food';
import { ShortSword } from '@logic/items/weapon/melee/ShortSword';
import { Terrain } from '@logic/levels/Terrain';
import { buffsOn, putTarget, type Target } from '../core/measure';
import { openScene, settle } from '../core/scene';
import type { Range } from '../core/types';
import { bounds, chanceThat, observe, rangeOf, walk } from '../core/walk';
import { numberOf, placed, type Placed, round } from './probe';
import { attackTime, hitRates } from './stats';

/** 攻击打中时挂给英雄的状态。 */
export interface Inflicted {
  readonly buff: string;
  readonly chance: number;
  /** 持续几回合；时长不由这次攻击决定时是 null。 */
  readonly turns: Range | null;
  /** 强度等于这一下打掉的生命。 */
  readonly asStrongAsHit: boolean;
}

// 流血的强度是这一下的伤害，试的时候给一个认得出的数。
const HIT = 17;

function seen(values: readonly (number | null)[]): Range | null {
  const numbers = values.filter((value) => value !== null);
  return numbers.length === 0 ? null : { min: Math.min(...numbers), max: Math.max(...numbers) };
}

/** 试 attackProc：英雄身上多出哪种状态、多大概率、几回合。 */
export function inflicted(id: string, depth: number): Inflicted[] {
  const result = walk(
    () => {
      const both = placed(id, { depth });
      // 小偷和强盗要偷得到东西。
      new Food().collect(both.scene.hero.belongings.backpack);
      return both;
    },
    ({ scene, mob }) => {
      mob.attackProc(scene.hero, HIT);
      return buffsOn(scene.hero);
    },
  );
  const ids = new Set(result.outcomes.flatMap(({ value }) => value.map((one) => one.id)));
  return [...ids].map((buff) => {
    const found = result.outcomes.flatMap(({ value }) => value.filter((one) => one.id === buff));
    const asStrongAsHit = found.every((one) => one.strength === HIT);
    return {
      buff,
      chance: round(chanceThat(result, (value) => value.some((one) => one.id === buff))),
      turns: asStrongAsHit ? null : seen(found.map((one) => one.turns)),
      asStrongAsHit,
    };
  });
}

export interface Ranged {
  readonly damage: Range;
  /** 目标站在水里（不飞）时的伤害；和平时一样时是 null。 */
  readonly wetDamage: Range | null;
  readonly attackTime: number;
  readonly hitsYou: number;
}

// 怪隔几格放一个靶子，只记靶子受到的那一份。靶子不会躲，远程攻击总能打中。
function shot(id: string, depth: number, water: boolean): Placed & { target: Target } {
  const { scene, mob } = placed(id, { depth }, 5);
  const target = putTarget(scene, 2);
  if (water) {
    scene.level.set(target.pos, Terrain.WATER);
  }
  mob.enemy = target;
  // 邪眼的光束穿过靶子打到后面的英雄。
  scene.hero.HP = scene.hero.HT = 100_000;
  return { scene, mob, target };
}

export function ranged(id: string, depth: number): Ranged {
  const take = (water: boolean): Range => {
    const [a, b] = (['min', 'max'] as const).map(
      (edge) =>
        observe(
          () => shot(id, depth, water),
          ({ scene, mob, target }) => {
            if (!mob.canAttack(target)) {
              throw new Error(`${id} 打不到靶子。`);
            }
            mob.doAttack(target);
            settle(scene);
            return target.taken();
          },
          edge,
        ).value,
    );
    if (a === undefined || b === undefined || a === 0) {
      throw new Error(`${id} 的远程攻击没有量到伤害。`);
    }
    return { min: a, max: b };
  };
  const damage = take(false);
  const wet = take(true);
  return {
    damage,
    wetDamage: wet.min === damage.min && wet.max === damage.max ? null : wet,
    attackTime: attackTime(id, depth, 4),
    hitsYou: hitRates(id, depth, true).hitsYou,
  };
}

/** 蛮兵：生命低于多少时发怒，发怒以后的伤害。 */
export function enraged(id: string, depth: number) {
  const hurt = (health: number) => () => {
    const both = placed(id, { depth });
    both.mob.damage(both.mob.HT - health, both.scene.hero);
    return both;
  };
  const full = placed(id).mob.HT;
  const calm = rangeAfter(hurt(full));
  // 二分找出不发怒的最少生命。
  let low = 1;
  let below = full;
  while (low < below) {
    const middle = Math.trunc((low + below) / 2);
    if (rangeAfter(hurt(middle)).max === calm.max) {
      below = middle;
    } else {
      low = middle + 1;
    }
  }
  return { below, damage: rangeAfter(hurt(below - 1)) };
}

function rangeAfter(prepare: () => Placed): Range {
  return bounds(prepare, ({ mob }) => mob.damageRoll());
}

/** 小偷逃跑时每挨一下掉的金币。 */
export function goldWhenHit(id: string, depth: number): number {
  const { scene, mob } = placed(id, { depth });
  mob.state = mob.FLEEING;
  mob.defenseProc(scene.hero, 1);
  return scene.level.heaps.get(mob.pos)?.peek()?.quantity() ?? 0;
}

/** 宝箱怪打中时掏走的金币占身上金币的几成，和概率。 */
export function goldStolen(id: string, depth: number) {
  const gold = 1000;
  // 金币的取值很多，各分支用同一个场面，每次只把金币放回去。
  const { scene, mob } = placed(id, { depth });
  const result = walk(
    () => {
      Dungeon.gold = gold;
    },
    () => {
      mob.attackProc(scene.hero, 1);
      return (gold - Dungeon.gold) / gold;
    },
  );
  const taken = result.outcomes.map(({ value }) => value).filter((value) => value > 0);
  return {
    chance: round(chanceThat(result, (value) => value > 0)),
    // 百分数。
    share: { min: Math.round(Math.min(...taken) * 100), max: Math.round(Math.max(...taken) * 100) },
  };
}

/** 武僧打掉英雄手里武器的概率。 */
export function disarm(id: string, depth: number): number {
  const result = walk(
    () => {
      const both = placed(id, { depth });
      both.scene.hero.belongings.weapon = new ShortSword();
      return both;
    },
    ({ scene, mob }) => {
      mob.attackProc(scene.hero, 1);
      return scene.hero.belongings.weapon === null;
    },
  );
  return round(chanceThat(result, (dropped) => dropped));
}

/** 骷髅死时炸到旁边角色的伤害（目标没有护甲时）。 */
export function explosion(id: string, depth: number): Range {
  const [a, b] = (['min', 'max'] as const).map(
    (edge) =>
      observe(
        () => {
          const both = placed(id, { depth }, 2);
          return { ...both, target: putTarget(both.scene, 3) };
        },
        ({ mob, target }) => {
          mob.die(null);
          return target.taken();
        },
        edge,
      ).value,
  );
  return { min: a ?? 0, max: b ?? 0 };
}

/** 蝇群挨一下以后分成几只。 */
export function splitsInto(id: string, depth: number): number {
  const { scene, mob } = placed(id, { depth }, 3);
  mob.defenseProc(scene.hero, 1);
  return [...scene.level.mobs].filter((one) => one.constructor === mob.constructor).length;
}

/** 元素挨到冰冻时掉的生命。 */
export function frostDamage(id: string, depth: number): Range {
  const [a, b] = (['min', 'max'] as const).map(
    (edge) =>
      observe(
        () => placed(id, { depth }),
        ({ mob }) => {
          Buff.affect(mob, Frost);
          return mob.HT - mob.HP;
        },
        edge,
      ).value,
  );
  return { min: a ?? 0, max: b ?? 0 };
}

/** 酸液巨蝎挨打时反给攻击者的伤害，按打它的伤害的百分之几算。 */
export function splash(id: string, depth: number): Range {
  const hit = 20;
  const result = walk(
    () => {
      const both = placed(id, { depth });
      return { ...both, target: putTarget(both.scene, 2) };
    },
    ({ mob, target }) => {
      mob.defenseProc(target, hit);
      return target.taken();
    },
  );
  const taken = rangeOf(result);
  return { min: (taken.min * 100) / hit, max: (taken.max * 100) / hit };
}

/** 每回合自己回多少生命。 */
export function regeneration(id: string, depth: number): number {
  const { mob } = placed(id, { depth }, 3);
  mob.HP = 1;
  mob.state = mob.PASSIVE;
  mob.act();
  return mob.HP - 1;
}

/** 术士的暗影弹打中时让英雄虚弱：挂在 zap 里，不走 attackProc。 */
export function shadowBoltWeakness(depth: number): Inflicted {
  const result = walk(
    () => {
      const both = placed('actors.mobs.Warlock', { depth }, 4);
      const { hero } = both.scene;
      // 闪避值是 0 时总能打中；Float 在哪一段都一样。
      hero.defenseSkill = () => 0;
      both.mob.enemy = hero;
      return both;
    },
    ({ scene, mob }) => {
      mob.doAttack(scene.hero);
      settle(scene);
      return buffsOn(scene.hero);
    },
    { floatCuts: [0.5] },
  );
  const found = result.outcomes.flatMap(({ value }) => value);
  const [first] = found;
  if (first === undefined) {
    throw new Error('术士的暗影弹没有让英雄虚弱。');
  }
  return {
    buff: first.id,
    chance: round(chanceThat(result, (value) => value.length > 0)),
    turns: seen(found.map((one) => one.turns)),
    asStrongAsHit: false,
  };
}

/** 火焰烧几回合（没戴元素戒指时）。 */
export function burnTurns(): number {
  return Burning.duration(openScene().hero);
}

/** 魅魔瞬移：距离超过几格才瞬移，之后要正常走几步才能再瞬移。 */
export function blink(id: string, depth: number): { over: number; steps: number } {
  for (let distance = 2; distance < 10; distance += 1) {
    const { scene, mob } = placed(id, { depth }, distance);
    mob.getCloser(scene.hero.pos);
    // 瞬移后记下还要走几步；普通的一步只会让它减小。
    const steps = numberOf(mob, 'delay');
    if (steps > 0) {
      return { over: distance - 1, steps };
    }
  }
  throw new Error('没有试出瞬移。');
}

/** 普通箱子从第几层起可能是宝箱怪。 */
export function mimicChestDepth(): number {
  const roll: unknown = Reflect.get(RegularLevel, 'randomHeapType');
  if (typeof roll !== 'function') {
    throw new TypeError('RegularLevel 没有 randomHeapType。');
  }
  for (let depth = 1; depth < 26; depth += 1) {
    const result = walk(
      () => openScene({ depth }),
      () => String(Reflect.apply(roll, RegularLevel, [])),
    );
    if (result.outcomes.some(({ value }) => value === HeapType.MIMIC)) {
      return depth;
    }
  }
  throw new Error('没有哪一层的箱子会是宝箱怪。');
}
