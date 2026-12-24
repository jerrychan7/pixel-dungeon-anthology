// 怪物死的时候掉什么。走完随机数的每种结果。掉随机武器的两种怪分支太多，
// 先算一件武器的每种结果，再按挑选的规则合起来。

import { itemChances } from '@content/item-chances';
import type { Mob } from '@logic/actors/mobs/Mob';
import { GhostQuest } from '@logic/actors/mobs/npcs/Ghost';
import { ImpQuest } from '@logic/actors/mobs/npcs/Imp';
import { classOfId, idOfClass } from '@logic/class-ids';
import { classOf } from '@logic/classes';
import { Dungeon } from '@logic/Dungeon';
import { Generator } from '@logic/items/Generator';
import { MeleeWeapon } from '@logic/items/weapon/melee/MeleeWeapon';
import { Weapon } from '@logic/items/weapon/Weapon';
import { seededRandom, withRandom } from '../core/random';
import { openScene } from '../core/scene';
import type { Range } from '../core/types';
import { walk } from '../core/walk';
import { numberOf, placed, round } from './probe';

export interface Loot {
  readonly item: string;
  readonly chance: number;
  readonly sampled: boolean;
  /** 一次给几个，只有一个时是 null。 */
  readonly quantity: Range | null;
}

interface Dropped {
  readonly id: string;
  readonly count: number;
}

// 把地上的东西取走，记下是什么。
function takeDrops(): Dropped[] {
  const found: Dropped[] = [];
  for (const heap of Dungeon.level.heaps.values()) {
    // 拿走最后一件时物品堆自己销毁，之后不能再问它有几件。
    for (let left = heap.size(); left > 0; left -= 1) {
      const item = heap.pickUp();
      found.push({ id: idOfClass(item.constructor), count: item.quantity() });
    }
  }
  return found;
}

// 这两种怪的掉落写在 die 里；别的怪写在 dropLoot 里，die 在英雄等级够低时调用它。
const DROPS_IN_DIE: ReadonlySet<string> = new Set(['actors.mobs.Piranha', 'actors.mobs.FetidRat']);

function dying(id: string, depth: number, change: (mob: Mob) => void = () => {}): Loot[] {
  // 掉落只往地上放东西，各分支用同一个场面，每次把地上的东西取走。
  const { mob } = placed(id, { depth }, 3);
  change(mob);
  const chance = numberOf(mob, 'lootChance');
  const drop: unknown = Reflect.get(mob, DROPS_IN_DIE.has(id) ? 'die' : 'dropLoot');
  if (typeof drop !== 'function') {
    throw new TypeError(`${id} 没有掉落的方法。`);
  }
  return outcomesOf(
    () => mob,
    () => {
      Reflect.apply(drop, mob, [null]);
    },
    // Mob.dropLoot 拿 Float() 和 lootChance 比。
    chance > 0 ? [chance] : [],
  );
}

function outcomesOf<S>(
  prepare: () => S,
  act: (scene: S) => void,
  floatCuts: number[] = [],
): Loot[] {
  const result = walk(
    prepare,
    (scene) => {
      act(scene);
      return takeDrops();
    },
    { maxBranches: 2000, floatCuts },
  );
  const ids = new Set(result.outcomes.flatMap(({ value }) => value.map(({ id }) => id)));
  return [...ids].map((item) => {
    let p = 0;
    const counts: number[] = [];
    for (const { value, p: one } of result.outcomes) {
      const own = value.filter(({ id }) => id === item);
      if (own.length > 0) {
        p += one;
        counts.push(...own.map(({ count }) => count));
      }
    }
    const min = Math.min(...counts);
    const max = Math.max(...counts);
    return {
      item,
      chance: round(p),
      sampled: false,
      quantity: max === 1 ? null : { min, max },
    };
  });
}

/** depths 是它常出现的层，金币数量随层数变。 */
export function lootOf(id: string, depths: readonly number[]): Loot[] {
  const ends = [...new Set([Math.min(...depths), Math.max(...depths)])];
  const merged = new Map<string, Loot>();
  for (const depth of ends) {
    for (const loot of dying(id, depth)) {
      const known = merged.get(loot.item);
      const quantity =
        known?.quantity && loot.quantity
          ? {
              min: Math.min(known.quantity.min, loot.quantity.min),
              max: Math.max(known.quantity.max, loot.quantity.max),
            }
          : loot.quantity;
      merged.set(loot.item, { ...loot, quantity });
    }
  }
  return [...merged.values()];
}

/** 蝇群每分裂一代，掉落概率就低一些。 */
export function lootByGeneration(id: string, depth: number) {
  return [0, 1, 2, 3, 4].map((generation) => {
    const loot = dying(id, depth, (mob) => {
      Reflect.set(mob, 'generation', generation);
    });
    const [only] = loot;
    if (only === undefined || loot.length !== 1) {
      throw new Error(`${id} 的掉落不是一种。`);
    }
    return { generation, chance: only.chance };
  });
}

/** 骷髅和雕像掉的武器按生成过几瓶力量药剂挑，这里假定的瓶数。 */
export const ASSUMED_STRENGTH_POTIONS = { skeleton: 3, statue: 4 };

/** 随机生成一件武器的一种结果。 */
interface Rolled {
  readonly item: string;
  readonly level: number;
  readonly str: number;
  readonly count: Range;
  readonly p: number;
}

// 每一类武器造出来、随机强化以后有哪几种结果。附魔不改强化等级和力量需求，这里不走它的分支。
function singleRolls(): Rolled[] {
  openScene({ depth: 11 });
  const listed = itemChances.WEAPON.filter(({ chance }) => chance > 0);
  const total = listed.reduce((sum, { chance }) => sum + chance, 0);
  return listed.flatMap(({ id, chance }) => {
    const result = walk(
      () => {
        const weapon = newWeapon(id);
        Reflect.set(weapon, 'enchant', () => weapon);
        return weapon;
      },
      (weapon) => {
        weapon.random();
        return { level: weapon.level(), str: weapon.STR, count: weapon.quantity() };
      },
      { floatCuts: [0.4] },
    );
    const merged = new Map<string, Rolled>();
    for (const { value, p } of result.outcomes) {
      const key = `${value.level} ${value.str}`;
      const known = merged.get(key);
      merged.set(key, {
        item: id,
        level: value.level,
        str: value.str,
        count: {
          min: Math.min(value.count, known?.count.min ?? value.count),
          max: Math.max(value.count, known?.count.max ?? value.count),
        },
        p: (known?.p ?? 0) + (p * chance) / total,
      });
    }
    return [...merged.values()];
  });
}

export function newWeapon(id: string): Weapon {
  const cl = classOfId(id);
  const made: unknown = cl === null ? null : Reflect.construct(cl, []);
  if (!(made instanceof Weapon)) {
    throw new TypeError(`${id} 不是武器。`);
  }
  return made;
}

// Generator.randomWeapon：生成两件，留下力量需求更接近的那件，一样近时要第二件。
function generated(potions: number): Rolled[] {
  openScene();
  const strength = classOf('Hero').STARTING_STR + potions;
  const single = singleRolls();
  const kept = single.map(() => 0);
  for (const [i, first] of single.entries()) {
    for (const [j, second] of single.entries()) {
      const winner = Math.abs(strength - first.str) < Math.abs(strength - second.str) ? i : j;
      kept[winner] = (kept[winner] ?? 0) + first.p * second.p;
    }
  }
  return single.map((one, i) => ({ ...one, p: kept[i] ?? 0 }));
}

function byItem(rolls: readonly Rolled[], times: number): Loot[] {
  return [...new Set(rolls.map(({ item }) => item))]
    .map((item) => {
      const own = rolls.filter((one) => one.item === item);
      const min = Math.min(...own.map(({ count }) => count.min));
      const max = Math.max(...own.map(({ count }) => count.max));
      return {
        item,
        chance: round(own.reduce((sum, one) => sum + one.p, 0) * times),
        sampled: false,
        quantity: max === 1 ? null : { min, max },
      };
    })
    .toSorted((a, b) => b.chance - a.chance || a.item.localeCompare(b.item, 'en'));
}

// 骷髅掉不掉武器：把造武器换成固定的一件，走完 dropLoot 的随机数。
function dropsAnything(id: string, depth: number): number {
  const real: unknown = Reflect.get(Generator, 'randomOf');
  Reflect.set(Generator, 'randomOf', () => newWeapon('items.weapon.melee.Dagger'));
  try {
    return dying(id, depth).reduce((sum, { chance }) => sum + chance, 0);
  } finally {
    Reflect.set(Generator, 'randomOf', real);
  }
}

/** 骷髅：掉的话抽三件，留下强化等级最低的，一样低时留先抽到的。 */
export function skeletonLoot(id: string, depth: number): Loot[] {
  const times = dropsAnything(id, depth);
  const rolls = generated(ASSUMED_STRENGTH_POTIONS.skeleton);
  const share = (keep: (level: number) => boolean): number =>
    rolls.filter((one) => keep(one.level)).reduce((sum, one) => sum + one.p, 0);
  const kept = rolls.map((one) => {
    const atLeast = share((level) => level >= one.level);
    const above = share((level) => level > one.level);
    // 第一、二、三次抽到它并被留下的概率相加。
    return { ...one, p: one.p * (atLeast ** 2 + above * atLeast + above ** 2) };
  });
  return byItem(kept, times);
}

/** 雕像拿什么武器：一直重抽到强化不为负的近战武器。它死时掉的就是这件。 */
export function statueWeapons(): { loot: Loot[]; upgraded: number } {
  const rolls = generated(ASSUMED_STRENGTH_POTIONS.statue).filter(
    (one) => one.level >= 0 && newWeapon(one.item) instanceof MeleeWeapon,
  );
  const total = rolls.reduce((sum, one) => sum + one.p, 0);
  const upgraded = rolls.filter((one) => one.level > 0).reduce((sum, one) => sum + one.p, 0);
  return { loot: byItem(rolls, 1 / total), upgraded: round(upgraded / total) };
}

// 任务进行中时多掉的东西。怪物的 die 调用任务的这两个函数，这里直接调用它们。
/** 幽灵要枯萎玫瑰时，接任务后第一次击杀掉出它的概率。 */
export function roseLoot(): Loot[] {
  return outcomesOf(
    () => {
      // 第 4 层一定出现幽灵。
      const both = placed('actors.mobs.Rat', { depth: 4 }, 3);
      // 幽灵只出现在英雄看不见的格子上。
      Dungeon.visible.fill(false);
      // 一个个换种子生成任务，直到抽中玫瑰任务（只有它记还要杀几只）。
      const spawn: unknown = Reflect.get(GhostQuest, 'spawn');
      if (typeof spawn !== 'function') {
        throw new TypeError('幽灵的任务没有 spawn。');
      }
      for (let seed = 1; Reflect.get(GhostQuest, 'left2kill') === 0; seed += 1) {
        GhostQuest.reset();
        withRandom(seededRandom(seed), () => {
          // 类型上要的是随机生成的楼层；用到的只有空地图上也有的几样，所以绕开类型交进去。
          Reflect.apply(spawn, GhostQuest, [Dungeon.level]);
        });
      }
      GhostQuest.given = true;
      return both;
    },
    ({ mob }) => {
      GhostQuest.processSewersKill(mob.pos);
    },
  );
}

/** 小恶魔任务进行中时掉的矮人徽记。alternative 是要杀武僧。 */
export function tokenLoot(id: string, alternative: boolean): Loot[] {
  return outcomesOf(
    () => {
      const both = placed(id, { depth: 18 }, 3);
      Reflect.set(ImpQuest, 'spawned', true);
      ImpQuest.given = true;
      ImpQuest.alternative = alternative;
      return both;
    },
    ({ mob }) => {
      ImpQuest.process(mob);
    },
  );
}

/** 雕像换上指定的武器。 */
export function arm(mob: Mob, weapon: object): void {
  Reflect.set(mob, 'weapon', weapon);
}
