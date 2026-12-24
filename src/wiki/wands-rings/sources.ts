// 法杖给角色挂上的状态，从取数结果整理成状态页反查用的样子。

import type { BuffSource, EntryId, Range, TextRef } from '../core/types';
import type { collectWands } from './collect-wands';

interface Row {
  readonly level: number;
  readonly turns: Range;
  readonly chance: number;
}

function source(
  buff: EntryId,
  from: EntryId,
  rows: readonly Row[],
  condition: TextRef | null = null,
): BuffSource {
  const [first] = rows;
  if (first === undefined) {
    throw new Error(`${from} 没有取到 ${buff} 的时长。`);
  }
  const same = rows.every(
    (row) =>
      row.turns.min === first.turns.min &&
      row.turns.max === first.turns.max &&
      row.chance === first.chance,
  );
  return {
    buff,
    from,
    turns: first.turns,
    chance: first.chance,
    sampled: false,
    condition,
    strength: null,
    byLevel: same ? null : rows.map((row) => ({ ...row, strength: null })),
  };
}

const exact = (value: number): Range => ({ min: value, max: value });

export function buffSources(wands: ReturnType<typeof collectWands>): BuffSource[] {
  const levelsOf = (id: string): readonly object[] => wands.entries[id]?.levels ?? [];
  const rows = (id: string, field: string): Row[] =>
    levelsOf(id).map((row) => ({
      level: Number(Reflect.get(row, 'level')),
      turns: exact(Number(Reflect.get(row, field))),
      chance: 1,
    }));
  const avalanche = levelsOf('items.wands.WandOfAvalanche').map((row) => {
    const center: unknown = Reflect.get(row, 'center');
    const turns: unknown = Reflect.get(row, 'turns');
    // 这两项由 collect-wands.ts 的 avalanche 写出。
    // oxlint-disable-next-line typescript/no-unsafe-type-assertion
    const { chance } = center as { chance: number };
    // oxlint-disable-next-line typescript/no-unsafe-type-assertion
    return { level: Number(Reflect.get(row, 'level')), turns: turns as Range, chance };
  });
  const selfTurns = (): number =>
    Number(Reflect.get(wands.entries['items.wands.WandOfAmok'] ?? {}, 'selfTurns'));
  return [
    source('actors.buffs.Amok', 'items.wands.WandOfAmok', rows('items.wands.WandOfAmok', 'turns')),
    source(
      'actors.buffs.Poison',
      'items.wands.WandOfPoison',
      rows('items.wands.WandOfPoison', 'turns'),
    ),
    source(
      'actors.buffs.Slow',
      'items.wands.WandOfSlowness',
      rows('items.wands.WandOfSlowness', 'turns'),
    ),
    source(
      'actors.buffs.Burning',
      'items.wands.WandOfFirebolt',
      rows('items.wands.WandOfFirebolt', 'burning'),
    ),
    source('actors.buffs.Paralysis', 'items.wands.WandOfAvalanche', avalanche, {
      draft: 'wands-rings',
      key: 'fromAvalanche',
    }),
    source(
      'actors.buffs.Vertigo',
      'items.wands.WandOfAmok',
      [{ level: 0, turns: exact(selfTurns()), chance: 1 }],
      { draft: 'wands-rings', key: 'selfCondition' },
    ),
  ];
}
