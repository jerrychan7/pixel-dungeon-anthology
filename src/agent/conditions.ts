// 停下条件：默认值，以及「由不成立变成成立」的判断。全新编写。
// 开始时已经成立的条件不停；变成不成立以后又成立，才停。

import type { CharRef } from '@logic/GameEvent';
import type { Known } from '@logic/queries/known';
import { LevelGrid } from '@logic/levels/LevelGrid';
import type { Command, Condition } from './parse';
import { badBuffs, newcomer, woken } from './situation';
import type { ConditionName } from './types';

const WALKING: readonly Condition[] = [
  { name: 'hp', value: 30, percent: true },
  { name: 'new' },
  { name: 'hurt' },
  { name: 'status' },
];
const ATTACKING: readonly Condition[] = [
  ...WALKING.slice(0, 2),
  { name: 'lost', value: 50, percent: true },
];

export function defaultConditions(verb: Command['verb']): readonly Condition[] {
  switch (verb) {
    case 'go':
    case 'explore':
    case 'rest':
    case 'wait':
    case 'searchWalls':
      return WALKING;
    case 'attack':
      return ATTACKING;
    case 'search':
    case 'use':
    case 'choose':
    case 'target':
    case 'new':
    case 'continue':
      return [];
  }
}

const harmful = (k: Known): string[] => badBuffs(k).map((buff) => buff.id);

/** 脚下是掉血的气体或火 */
const inHarmfulGas = (k: Known): boolean =>
  k.gases.some((gas) => /(?:Fire|ToxicGas)$/.test(gas.id) && gas.cells.includes(k.hero.cell));

/** 返回一个判断：传入现在的局面，回答这个条件是不是刚刚变成成立。 */
function edge(
  condition: Condition,
  start: Known,
  { target, engaged = target, present: known, hits = () => 0 }: Watched,
): (now: Known) => boolean {
  const value = condition.value ?? 0;
  // 返回「现在成立吗」，只在由假变真时回答真。sticky 时英雄没就绪不把成立改回不成立
  const rising = (holds: (k: Known) => boolean, sticky = false): ((now: Known) => boolean) => {
    let held = holds(start);
    return (now) => {
      const before = held;
      held = holds(now) || (sticky && !now.hero.ready && held);
      return held && !before;
    };
  };
  switch (condition.name) {
    case 'hp':
      return rising((k) =>
        condition.percent === true ? k.hero.hp * 100 < value * k.hero.maxHp : k.hero.hp < value,
      );
    case 'dist': {
      const width = LevelGrid.WIDTH;
      const near = (k: Known): boolean =>
        k.enemies.some(
          (enemy) =>
            (target === undefined || enemy.ref === target) &&
            Math.max(
              Math.abs((enemy.cell % width) - (k.hero.cell % width)),
              Math.abs(Math.floor(enemy.cell / width) - Math.floor(k.hero.cell / width)),
            ) < value,
        );
      // 英雄没就绪时敌人列表只有看得见的，只是感知到的要等就绪才有，途中不见了不算离开
      return rising(near, true);
    }
    case 'new': {
      // 新来的敌人由游戏打断走路和休息，等轮到玩家再看。醒来游戏不管，所以每帧看
      const present = new Set([...start.enemies.map((enemy) => enemy.ref), ...(known ?? [])]);
      return (now) =>
        (now.hero.ready && newcomer(now, present)) || woken(start, now, engaged).length > 0;
    }
    case 'status': {
      let had = new Set(harmful(start));
      return (now) => {
        // 挨打到一半的状态可能马上就没了，轮到玩家时再看
        if (!now.hero.ready) {
          return false;
        }
        const has = harmful(now);
        const fresh = has.some((buff) => !had.has(buff));
        had = new Set(has);
        return fresh;
      };
    }
    case 'lost': {
      // 这条命令里累计掉的生命，不抵掉回的
      let previous = start.hero.hp;
      let total = 0;
      const limit = condition.percent === true ? (value * start.hero.hp) / 100 : value;
      return (now) => {
        total += Math.max(previous - now.hero.hp, 0);
        previous = now.hero.hp;
        return total > limit;
      };
    }
    case 'hurt': {
      // 被打中就停。毒气、闪电这类不算打中，所以开始时没有在持续掉血时，掉了血也停
      const before = hits();
      const quiet = !start.hero.buffs.some((buff) => buff.damaging) && !inHarmfulGas(start);
      return (now) => hits() > before || (quiet && now.hero.hp < start.hero.hp);
    }
  }
}

/** 条件盯着谁 */
export interface Watched {
  /** attack 盯住的敌人，dist 条件指它 */
  readonly target?: CharRef | undefined;
  /** 要打的敌人（默认就是 target），它从睡着到醒来不算 new */
  readonly engaged?: CharRef | undefined;
  /** 不在场也不算新的敌人 */
  readonly present?: Iterable<CharRef>;
  /** 英雄到现在被打中（伤害大于 0）过几次 */
  readonly hits?: () => number;
}

/**
 * 记下命令开始时的局面，返回每帧调用的判断：哪个条件刚由不成立变成成立，没有时是 null。
 */
export function watch(
  conditions: readonly Condition[],
  start: Known,
  watched: Watched = {},
): (now: Known) => ConditionName | null {
  const edges = conditions.map((condition) => ({
    name: condition.name,
    became: edge(condition, start, watched),
  }));
  return (now) => {
    // 每个条件都要看到每一帧，所以先全部算完
    const fired = edges.filter((one) => one.became(now));
    return fired[0]?.name ?? null;
  };
}
