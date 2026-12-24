// 怪物死的时候掉什么。一般的怪试调用 die，走完随机数的每种结果；掉随机武器的两种分支太多，抽样。

import type { Mob } from '@logic/actors/mobs/Mob';
import { GhostQuest } from '@logic/actors/mobs/npcs/Ghost';
import { ImpQuest } from '@logic/actors/mobs/npcs/Imp';
import { Statue } from '@logic/actors/mobs/Statue';
import { idOfClass } from '@logic/class-ids';
import { Dungeon } from '@logic/Dungeon';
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

const SAMPLES = 20_000;

/** 骷髅和雕像掉的武器按生成过几瓶力量药水挑，这里假定的瓶数。 */
export const ASSUMED_STRENGTH_POTIONS = { skeleton: 3, statue: 4 };

function shares(found: ReadonlyMap<string, number>, runs: number): Loot[] {
  return [...found]
    .map(([item, count]) => ({ item, chance: round(count / runs), sampled: true, quantity: null }))
    .toSorted((a, b) => b.chance - a.chance || a.item.localeCompare(b.item, 'en'));
}

/** 掉随机武器：同一个场面里一次次让它掉，记出现的比例。 */
export function weaponLoot(id: string, depth: number): Loot[] {
  const { mob } = placed(id, { depth }, 3);
  Dungeon.potionOfStrength = ASSUMED_STRENGTH_POTIONS.skeleton;
  const drop: unknown = Reflect.get(mob, 'dropLoot');
  if (typeof drop !== 'function') {
    throw new TypeError(`${id} 没有 dropLoot。`);
  }
  const found = new Map<string, number>();
  withRandom(seededRandom(7), () => {
    for (let i = 0; i < SAMPLES; i += 1) {
      Reflect.apply(drop, mob, []);
      for (const { id: item } of takeDrops()) {
        found.set(item, (found.get(item) ?? 0) + 1);
      }
    }
  });
  return shares(found, SAMPLES);
}

/** 雕像拿什么武器：一次次造雕像。它死时掉的就是这件。 */
export function statueWeapons(): Loot[] {
  openScene({ depth: 11 });
  Dungeon.potionOfStrength = ASSUMED_STRENGTH_POTIONS.statue;
  const found = new Map<string, number>();
  withRandom(seededRandom(7), () => {
    for (let i = 0; i < SAMPLES / 4; i += 1) {
      const weapon: unknown = Reflect.get(new Statue(), 'weapon');
      if (typeof weapon !== 'object' || weapon === null) {
        throw new TypeError('雕像没有武器。');
      }
      const item = idOfClass(weapon.constructor);
      found.set(item, (found.get(item) ?? 0) + 1);
    }
  });
  return shares(found, SAMPLES / 4);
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
