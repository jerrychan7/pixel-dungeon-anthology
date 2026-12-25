// 升级卷轴、力量药剂这类按配额专门安排的东西，走完前几个区域一共放下几个，按 Dungeon 里的规则精确算。

import { Dungeon } from '@logic/Dungeon';
import { openScene } from './scene';
import type { Outcome } from './types';
import { chanceThat, walk } from './walk';

/** 各区域首领层前的最后一层。首领层不安排。 */
const REGION_ENDS = [4, 9, 14, 19, 24];

export type PlacedQuota = 'strength' | 'upgrade';

export interface PlacedUpTo {
  /** 算到第几层为止；最后一项就是整局。 */
  readonly depth: number;
  /** 一共放下几个和它的概率，按个数从小到大。 */
  readonly outcomes: readonly Outcome<number>[];
}

interface State {
  /** 规则代码的计数器：已经安排了几个，含没有放下的。 */
  readonly counted: number;
  readonly placed: number;
  readonly p: number;
}

const need = (kind: PlacedQuota): boolean =>
  kind === 'strength' ? Dungeon.posNeeded() : Dungeon.souNeeded();

/** discarding 是安排了也不放到地上的层。 */
export function placedUpTo(kind: PlacedQuota, discarding: readonly number[]): PlacedUpTo[] {
  // 只开一次场景：规则只读层数和已经安排的个数，每个分支改这两项就够了。
  openScene();
  // 规则把一个随机小数和「还差几个 / 本区域还剩几层」比较，分母不超过 5。
  const cuts = [
    ...new Set([2, 3, 4, 5].flatMap((d) => Array.from({ length: d - 1 }, (_, i) => (i + 1) / d))),
  ];
  let states: State[] = [{ counted: 0, placed: 0, p: 1 }];
  const found: PlacedUpTo[] = [];
  for (let depth = 1; depth <= (REGION_ENDS.at(-1) ?? 0); depth += 1) {
    if (depth % 5 === 0) {
      continue;
    }
    const next = new Map<string, State>();
    const add = (counted: number, placed: number, p: number): void => {
      const key = `${counted},${placed}`;
      next.set(key, { counted, placed, p: (next.get(key)?.p ?? 0) + p });
    };
    for (const { counted, placed, p } of states) {
      const yes = chanceThat(
        walk(
          () => {
            Dungeon.depth = depth;
            Dungeon.potionOfStrength = counted;
            Dungeon.scrollsOfUpgrade = counted;
          },
          () => need(kind),
          { floatCuts: cuts },
        ),
        (value) => value,
      );
      if (yes > 0) {
        add(counted + 1, discarding.includes(depth) ? placed : placed + 1, p * yes);
      }
      if (yes < 1) {
        add(counted, placed, p * (1 - yes));
      }
    }
    states = [...next.values()];
    if (REGION_ENDS.includes(depth)) {
      const byCount = new Map<number, number>();
      for (const { placed, p } of states) {
        byCount.set(placed, (byCount.get(placed) ?? 0) + p);
      }
      found.push({
        depth,
        outcomes: [...byCount]
          .toSorted(([a], [b]) => a - b)
          .map(([value, p]) => ({ value, p: Math.round(p * 1e6) / 1e6 })),
      });
    }
  }
  return found;
}
