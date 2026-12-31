import { expect, test } from 'vitest';
import type { Known, KnownBuff, KnownEnemy } from '@logic/queries/known';
import { defaultConditions, watch } from './conditions';
import type { Condition } from './parse';

interface Scene {
  hp?: number;
  turns?: number;
  enemies?: number[];
  buffs?: ('poison' | 'bless')[];
  ready?: boolean;
}

const empty: Known = {
  depth: 1,
  turns: 0,
  cells: [],
  hero: {
    heroClass: 'WARRIOR',
    cell: 100,
    hp: 20,
    maxHp: 20,
    str: 10,
    level: 1,
    xp: 0,
    maxXp: 10,
    gold: 0,
    keys: { iron: 0, golden: 0, skeleton: 0 },
    buffs: [],
    alive: true,
    ready: true,
    paralysed: false,
    resting: false,
  },
  enemies: [],
  heaps: [],
  npcs: [],
  plants: [],
  gases: [],
};

const buff = (id: 'poison' | 'bless'): KnownBuff => ({
  id,
  name: id,
  harmful: id === 'poison',
  damaging: id === 'poison',
});

const enemy = (cell: number, index: number): KnownEnemy => ({
  ref: index + 1,
  name: 'rat',
  cell,
  hp: 8,
  maxHp: 8,
  seenNow: true,
  aquatic: false,
  state: null,
  shot: 'clear',
});

function scene(given: Scene = {}): Known {
  const { hp = 20, turns = 0, enemies = [], buffs = [], ready = true } = given;
  return {
    ...empty,
    turns,
    hero: { ...empty.hero, hp, ready, buffs: buffs.map(buff) },
    enemies: enemies.map(enemy),
  };
}

const run = (conditions: readonly Condition[], scenes: Scene[]) => {
  const [start = {}, ...rest] = scenes;
  const fired = watch(conditions, scene(start));
  return rest.map((next) => fired(scene(next)));
};

test('默认条件按命令分', () => {
  expect(defaultConditions('explore').map((one) => one.name)).toEqual([
    'hp',
    'new',
    'hurt',
    'status',
  ]);
  expect(defaultConditions('attack').map((one) => one.name)).toEqual(['hp', 'new', 'lost']);
  expect(defaultConditions('use')).toEqual([]);
});

test('开始时已经成立的条件不停，由不成立变成成立才停', () => {
  const low: Condition = { name: 'hp', value: 30, percent: true };
  expect(run([low], [{ hp: 3 }, { hp: 2 }, { hp: 10 }, { hp: 5 }])).toEqual([null, null, 'hp']);
  expect(run([{ name: 'new' }], [{ enemies: [101] }, { enemies: [102] }])).toEqual([null]);
  expect(run([{ name: 'new' }], [{ enemies: [101] }, { enemies: [101, 105] }])).toEqual(['new']);
  // 101 和英雄相邻，距离 1
  expect(run([{ name: 'dist', value: 2 }], [{ enemies: [101] }, { enemies: [101] }])).toEqual([
    null,
  ]);
  expect(run([{ name: 'dist', value: 2 }], [{ enemies: [105] }, { enemies: [101] }])).toEqual([
    'dist',
  ]);
});

test('status 只在新出现坏的状态时停', () => {
  const status: Condition[] = [{ name: 'status' }];
  expect(run(status, [{ buffs: ['poison'] }, { buffs: ['poison', 'bless'] }])).toEqual([null]);
  expect(run(status, [{}, { buffs: ['poison'] }])).toEqual(['status']);
  expect(run(status, [{ buffs: ['poison'] }, {}, { buffs: ['poison'] }])).toEqual([null, 'status']);
});

test('hurt：被打中，或者没有在持续掉血时掉了血', () => {
  const hurt: Condition[] = [{ name: 'hurt' }];
  expect(run(hurt, [{}, { hp: 19, turns: 1 }])).toEqual(['hurt']);
  // 中毒时只掉毒的伤害不停
  expect(run(hurt, [{ buffs: ['poison'] }, { hp: 18, turns: 1 }, { hp: 10, turns: 2 }])).toEqual([
    null,
    null,
  ]);
  // 中毒时被打中仍然停
  let hits = 0;
  const fired = watch(hurt, scene({ buffs: ['poison'] }), { hits: () => hits });
  expect(fired(scene({ hp: 18, buffs: ['poison'] }))).toBeNull();
  hits = 1;
  expect(fired(scene({ hp: 16, buffs: ['poison'] }))).toBe('hurt');
});

test('途中一闪而过的敌人不算新情况，轮到玩家时还在才算', () => {
  const passing = { ready: false, enemies: [101] };
  expect(run([{ name: 'new' }], [{}, passing, {}])).toEqual([null, null]);
  expect(run([{ name: 'new' }], [{}, passing, { enemies: [101] }])).toEqual([null, 'new']);
});

test('只是感知到的敌人在行动途中暂时不在列表里，回来时不算新敌人、也不算靠近', () => {
  const seen: Scene = { enemies: [101] };
  const hidden: Scene = { ready: false };
  expect(run([{ name: 'new' }], [seen, hidden, seen])).toEqual([null, null]);
  expect(run([{ name: 'dist', value: 2 }], [seen, hidden, seen])).toEqual([null, null]);
  // 就绪时确实不在了，再靠近才算
  expect(run([{ name: 'dist', value: 2 }], [seen, {}, seen])).toEqual([null, 'dist']);
});
