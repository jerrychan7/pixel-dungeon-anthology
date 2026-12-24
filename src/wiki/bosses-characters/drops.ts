// 首领掉什么：让首领真的死一次，走完随机数的每种结果，看地上多了什么。

import { itemChances } from '@content/item-chances';
import { RingOfThorns } from '@logic/items/rings/RingOfThorns';
import type { Drop } from '../core/types';
import { openScene, place } from '../core/scene';
import { cellAt } from '../core/measure';
import { chanceThat, walk } from '../core/walk';
import { bossFloor, BOSSES } from './bosses';
import { itemId, round } from './tools';

const KILLABLE = [
  ['actors.mobs.Goo', 5],
  ['actors.mobs.Tengu', 10],
  ['actors.mobs.DM300', 15],
  ['actors.mobs.King', 20],
  ['actors.mobs.Yog', 25],
] as const;

function killed(id: (typeof KILLABLE)[number][0], depth: number) {
  return walk(
    () => {
      const scene = openScene({ depth });
      bossFloor(scene, depth);
      return scene;
    },
    (scene) => {
      // 首领在这里造：DM-300 掉的戒指是造它的时候随机出来的。
      const boss = place(BOSSES[id](), cellAt(scene, 2));
      boss.die({});
      return [...scene.level.heaps.values()]
        .flatMap((heap) => heap.items)
        .map((item) => itemId(item))
        .toSorted((a, b) => a.localeCompare(b, 'en'));
    },
    { floatCuts: [0.333] },
  );
}

function conditionOf(item: string): Drop['condition'] {
  const draft = 'bosses-characters';
  if (item === 'items.TomeOfMastery') {
    return { draft, key: 'tomeCondition' };
  }
  return item === 'items.rings.RingOfThorns'
    ? { draft, key: 'thornsCondition', params: { level: thornsLevel() } }
    : null;
}

export function bossDrops(): Drop[] {
  return KILLABLE.flatMap(([source, depth]) => {
    const result = killed(source, depth);
    const items = [...new Set(result.outcomes.flatMap(({ value }) => value))];
    return items.map((item): Drop => ({
      source,
      item,
      how: 'kill',
      chance: round(chanceThat(result, (dropped) => dropped.includes(item))),
      sampled: false,
      viaCategory: null,
      quantity: null,
      condition: conditionOf(item),
    }));
  });
}

/** DM-300 掉的荆棘戒指是什么强化等级。 */
export function thornsLevel(): number {
  openScene({ depth: 15 });
  return new RingOfThorns().random().level();
}

export interface Weighted {
  readonly id: string;
  readonly chance: number;
}

/** 一个大类里按权重表抽到每一种的概率。 */
export function categoryShares(category: keyof typeof itemChances): Weighted[] {
  const list: readonly Weighted[] = itemChances[category];
  const total = list.reduce((sum, { chance }) => sum + chance, 0);
  return list
    .filter(({ chance }) => chance > 0)
    .map(({ id, chance }) => ({ id, chance: round(chance / total) }));
}
