// 每种怪物在哪些层出现、占几成，和稀有变种替换的概率。试调用 Bestiary.mob 和 Bestiary.mutable。

import { mobChances, mobVariants } from '@content/Bestiary';
import { Bestiary } from '@logic/actors/mobs/Bestiary';
import { idOfClass } from '@logic/class-ids';
import { openScene } from '../core/scene';
import type { Distribution } from '../core/types';
import { walk } from '../core/walk';
import { round } from './probe';

export interface Floor {
  readonly depth: number;
  readonly chance: number;
}

/** 有普通怪物的层：表里首领层只有首领，没列出的层不出怪。 */
export const REGULAR_DEPTHS: readonly number[] = Object.entries(mobChances)
  .filter(([, list]) => !list.some(({ id }) => isBoss(id)))
  .map(([depth]) => Number(depth));

function isBoss(id: string): boolean {
  return ['Goo', 'Tengu', 'DM300', 'King', 'Yog'].some((name) => id === `actors.mobs.${name}`);
}

function classAt(depth: number, take: (depth: number) => object): Distribution<string> {
  // 造怪不改场面里的东西，各分支用同一个场面，不必每次重开。
  const scene = openScene({ depth });
  return walk(
    () => scene,
    () => idOfClass(take(depth).constructor),
  );
}

const base = (depth: number) => Bestiary.mob(depth);
const later = (depth: number) => Bestiary.mutable(depth);

/**
 * 一种怪物的出现层数。普通怪物的概率是它在开层时的怪里占几成；变种只出现在开层以后陆续来的怪里。
 */
export function floorsOf(): ReadonlyMap<string, Floor[]> {
  const found = new Map<string, Floor[]>();
  const rare = new Set<string>(Object.values(mobVariants));
  for (const depth of REGULAR_DEPTHS) {
    const add = (from: Distribution<string>, keep: (id: string) => boolean): void => {
      for (const { value, p } of from.outcomes) {
        if (keep(value)) {
          const list = found.get(value) ?? [];
          list.push({ depth, chance: round(p) });
          found.set(value, list);
        }
      }
    };
    add(classAt(depth, base), () => true);
    add(classAt(depth, later), (id) => rare.has(id));
  }
  return found;
}

/** 陆续来的怪里，本该是 common 的那一只换成 variant 的概率。 */
export function variantChance(common: string, variant: string, depth: number): number {
  const chanceOf = (from: Distribution<string>, id: string): number =>
    from.outcomes.find(({ value }) => value === id)?.p ?? 0;
  return round(chanceOf(classAt(depth, later), variant) / chanceOf(classAt(depth, base), common));
}
