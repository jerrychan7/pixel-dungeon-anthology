import { expect, test } from 'vitest';
import type { KnownEnemy } from '@logic/queries/known';
import { Memory } from './memory';
import { cellAt, knownFrom } from './testing/known-fixture';

const ROOM = ['#####', '#@..#', '#..>#', '#####'];

function enemy(ref: number, cell: number, more: Partial<KnownEnemy> = {}): KnownEnemy {
  return {
    ref,
    name: 'rat',
    cell,
    hp: 4,
    maxHp: 8,
    seenNow: true,
    aquatic: false,
    state: null,
    shot: 'clear',
    ...more,
  };
}

test('同一只怪的字母不变，挡路的怪换成字母', () => {
  const memory = new Memory(7);
  const first = memory.enemies(knownFrom(ROOM, { enemies: [enemy(10, cellAt(3, 1))] }));
  expect(first.map((one) => [one.id, one.hpPct, one.dist])).toEqual([['a', 50, 2]]);
  const second = memory.enemies(
    knownFrom(ROOM, {
      enemies: [
        enemy(10, cellAt(3, 2), { shot: { blockedBy: 11 }, state: 'sleeping' }),
        enemy(11, cellAt(2, 1)),
      ],
    }),
  );
  expect(second.map((one) => one.id)).toEqual(['b', 'a']);
  expect(second[1]).toMatchObject({ shot: { blockedBy: 'b' }, state: 'sleeping' });
  expect(memory.enemyRef('b')).toBe(11);
  expect(memory.enemyRef('c')).toBeNull();
  expect(memory.status(knownFrom(ROOM)).rev).toBe(7);
});

test('视野外的物品和 NPC 记住上次看见时的样子，看见没有了才忘', () => {
  const memory = new Memory(1);
  const seen = knownFrom(ROOM, {
    heaps: [{ cell: cellAt(3, 1), kind: 'item', name: 'key' }],
    npcs: [{ cell: cellAt(2, 2), name: 'ghost' }],
  });
  expect(memory.items(seen)).toEqual([{ name: 'key', pos: [3, 1], seenNow: true }]);
  const away = knownFrom(ROOM);
  const outOfSight = {
    ...away,
    cells: away.cells.map((cell) => (cell === null ? null : { ...cell, seen: 'visited' as const })),
  };
  expect(memory.items(outOfSight)).toEqual([{ name: 'key', pos: [3, 1], seenNow: false }]);
  expect(memory.places(outOfSight)).toEqual([
    { kind: 'stairsDown', pos: [3, 2] },
    { kind: 'npc', pos: [2, 2], name: 'ghost' },
  ]);
  expect(memory.items(away)).toEqual([]);
});

test('换层分开记，换了一局清空', () => {
  const memory = new Memory(1);
  const heaps = [{ cell: cellAt(3, 1), kind: 'item' as const, name: 'key' }];
  memory.observe(knownFrom(ROOM, { heaps, turns: 5 }));
  memory.markTried(3);
  memory.observe(knownFrom(ROOM, { depth: 2, turns: 6 }));
  expect(memory.triedExits.size).toBe(0);
  const unseen = knownFrom(ROOM, { turns: 7 });
  const dark = {
    ...unseen,
    cells: unseen.cells.map((cell) =>
      cell === null ? null : { ...cell, seen: 'visited' as const },
    ),
  };
  expect(memory.items(dark)).toHaveLength(1);
  expect([...memory.triedExits]).toEqual([3]);
  // 回合数变小：开了新局或读了档。
  expect(memory.items({ ...dark, turns: 0 })).toEqual([]);
  memory.observe(knownFrom(ROOM, { heaps }));
  // 同一层里原来知道的格子变成不知道：是另一局。
  expect(memory.items(knownFrom(['###', '#@#', '###']))).toEqual([]);
});

test('植物和物品一样记住上次看见时的样子', () => {
  const memory = new Memory(1);
  const seen = knownFrom(ROOM, { plants: [{ cell: cellAt(3, 1), name: 'Firebloom' }] });
  expect(memory.plants(seen)).toEqual([{ name: 'Firebloom', pos: [3, 1], seenNow: true }]);
  const away = knownFrom(ROOM);
  const dark = {
    ...away,
    cells: away.cells.map((cell) => (cell === null ? null : { ...cell, seen: 'visited' as const })),
  };
  expect(memory.plants(dark)).toEqual([{ name: 'Firebloom', pos: [3, 1], seenNow: false }]);
  expect(memory.plants(away)).toEqual([]);
});

test('首领层复活换了图时只清那一层', () => {
  const memory = new Memory(1);
  const heaps = [{ cell: cellAt(3, 1), kind: 'item' as const, name: 'key' }];
  memory.observe(knownFrom(ROOM, { heaps, turns: 1 }));
  memory.observe(knownFrom(ROOM, { depth: 5, heaps, turns: 2 }));
  // 第 5 层重新生成：原来知道的格子不知道了。
  expect(memory.items(knownFrom(['###', '#@#', '###'], { depth: 5, turns: 3 }))).toEqual([]);
  const first = knownFrom(ROOM, { turns: 4 });
  const dark = {
    ...first,
    cells: first.cells.map((cell) =>
      cell === null ? null : { ...cell, seen: 'visited' as const },
    ),
  };
  expect(memory.items(dark)).toHaveLength(1);
});
