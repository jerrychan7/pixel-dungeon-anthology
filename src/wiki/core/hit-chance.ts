// 把命中值、闪避值换算成命中率，对照一个固定的参照英雄：战士，没有任何装备和戒指，
// 力量是开局值，等级等于要看的层数。要看的层数是这种怪物最早出现的层数；没有固定出现层数的
// 怪物，用页面上那一行写的层数。

import { mobChances, mobVariants } from '@content/Bestiary';
import type { EntryId } from './types';
import { openScene, type Scene } from './scene';

/**
 * Char.hit 的命中概率：两边各取 0 到自己数值之间的均匀随机数，攻击方的不小于防守方的算命中。
 * magic 时攻击方的随机数乘 2。
 */
export function hitChance(attack: number, defense: number, magic = false): number {
  const a = magic ? attack * 2 : attack;
  if (defense <= 0) {
    return 1;
  }
  if (a <= 0) {
    return 0;
  }
  return a >= defense ? 1 - defense / (2 * a) : a / (2 * defense);
}

// 不在出怪表里、但出现层数固定的怪物。
const OUTSIDE_THE_TABLES: Readonly<Record<string, number>> = {
  // 幽灵的任务从第 2 层起（Ghost.spawn）。
  'actors.mobs.FetidRat': 2,
  // 首领召出的部件，和首领同层。
  'actors.mobs.King.Undead': 20,
  'actors.mobs.Yog.RottingFist': 25,
  'actors.mobs.Yog.BurningFist': 25,
  'actors.mobs.Yog.Larva': 25,
};

// 哪些层都可能出现、数值随层数变的怪物，页面按层列出。
const ANY_DEPTH: ReadonlySet<EntryId> = new Set([
  'actors.mobs.Statue',
  'actors.mobs.Piranha',
  'actors.mobs.Wraith',
  'actors.mobs.Mimic',
  'actors.mobs.CursePersonification',
  'actors.mobs.npcs.Bee',
]);

/** 这种怪物最早出现的层数；没有固定层数的返回 null。两张表里都没有时抛错。 */
export function firstDepth(mob: EntryId): number | null {
  const base = Object.entries(mobVariants).find(([, variant]) => variant === mob)?.[0] ?? mob;
  if (ANY_DEPTH.has(base)) {
    return null;
  }
  const found = Object.entries(mobChances).find(([, list]) => list.some(({ id }) => id === base));
  const depth = found === undefined ? OUTSIDE_THE_TABLES[base] : Number(found[0]);
  if (depth === undefined) {
    throw new Error(`firstDepth：不知道 ${mob} 最早在哪一层出现，报给改 src/wiki/core/ 的代理。`);
  }
  return depth;
}

/**
 * 参照英雄的场面。命中值用 scene.hero.attackSkill(怪物)，闪避值用
 * scene.hero.defenseSkill(怪物)。
 */
export function referenceScene(depth: number): Scene {
  return openScene({ depth, heroLevel: depth });
}
