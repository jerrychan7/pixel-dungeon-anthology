// 每种怪物都有的数值：生命、护甲、伤害、攻击耗时、命中率、抗性和免疫。

import { ANCHORS } from '../core/anchors';
import { hitChance, referenceScene } from '../core/hit-chance';
import { cellAt } from '../core/measure';
import { place, type Scene, settle } from '../core/scene';
import type { Range } from '../core/types';
import { bounds } from '../core/walk';
import { idOfClass } from '@logic/class-ids';
import type { Mob } from '@logic/actors/mobs/Mob';
import { newMob, numberOf, placed, round, setUp } from './probe';

/** 有远程攻击的怪不走 damageRoll 打人的部分另取；邪眼只有光束，没有 damageRoll。 */
const NO_MELEE: ReadonlySet<string> = new Set(['actors.mobs.Eye']);

/** 攻击一次花几回合。distance 是怪和英雄隔几格。 */
export function attackTime(id: string, depth: number, distance = 1): number {
  const { scene, mob } = placed(id, { depth }, distance);
  // 邪眼的光束当场结算，英雄不能被打死。
  scene.hero.HP = scene.hero.HT = 100_000;
  mob.enemy = scene.hero;
  mob.canAttack(scene.hero);
  mob.doAttack(scene.hero);
  // 术士的暗影弹飞到以后才花掉时间。
  settle(scene);
  return round(mob.cooldown());
}

export function meleeDamage(id: string, depth: number): Range | null {
  if (NO_MELEE.has(id)) {
    return null;
  }
  return bounds(
    () => placed(id, { depth }),
    ({ mob }) => mob.damageRoll(),
  );
}

// 对照英雄：战士，没有装备和戒指，等级等于层数。
function against(id: string, depth: number): { scene: Scene; mob: Mob } {
  const scene = referenceScene(depth);
  const mob = newMob(id);
  setUp(mob);
  return { scene, mob: place(mob, cellAt(scene, 1)) };
}

/** 命中率。magic 是远程法术和光束，命中值按两倍算。 */
export function hitRates(
  id: string,
  depth: number,
  magic = false,
): { hitsYou: number; youHit: number } {
  const { scene, mob } = against(id, depth);
  const { hero } = scene;
  return {
    hitsYou: round(hitChance(mob.attackSkill(hero), hero.defenseSkill(mob), magic)),
    youHit: round(hitChance(hero.attackSkill(mob), mob.defenseSkill(hero))),
  };
}

// 列在抗性和免疫里、实际什么也不改的类：这两项只在受到伤害和挂状态时查，
// 血饮附魔只给攻击者回血，既不以它自己的名义造成伤害，也不是状态。
const NO_EFFECT: ReadonlySet<string> = new Set(['items.weapon.enchantments.Leech']);

// 抗性和免疫记的是伤害来源的类。有条目的写条目编号，没有条目的写类名，页面用词条里的叫法。
function sourceName(source: unknown): string {
  if (typeof source !== 'function') {
    throw new TypeError('抗性或免疫里有一项不是类。');
  }
  let id: string | null = null;
  try {
    id = idOfClass(source);
  } catch {
    // 闪电（Electricity）这样只当伤害来源用的类没有登记编号。
  }
  return id !== null && ANCHORS[id] !== undefined ? id : source.name;
}

export function basics(id: string, depth: number) {
  const { mob } = placed(id, { depth });
  return {
    health: mob.HT,
    // 护甲每次在 0 到 dr() 之间取。
    armor: mob.dr(),
    experience: numberOf(mob, 'EXP'),
    speed: mob.speed(),
    flying: mob.flying,
    resistances: [...mob.resistances()].map(sourceName).filter((id) => !NO_EFFECT.has(id)),
    immunities: [...mob.immunities()].map(sourceName).filter((id) => !NO_EFFECT.has(id)),
  };
}

export function maxLevel(id: string): number {
  return numberOf(placed(id).mob, 'maxLvl');
}
