import { expect, test } from 'vitest';
import { formatAct, formatLook } from './format';
import type { ActResult, Status } from './types';

const STATUS: Status = {
  rev: 3,
  depth: 1,
  pos: [24, 15],
  hp: 18,
  maxHp: 20,
  str: 10,
  level: 1,
  xp: 1,
  maxXp: 10,
  gold: 0,
  keys: { iron: 1, golden: 0, skeleton: 0 },
  buffs: ['中毒'],
};

const RESULT: ActResult = {
  status: STATUS,
  enemies: [
    {
      id: 'a',
      name: '啮齿小鼠',
      pos: [23, 20],
      hpPct: 100,
      dist: 5,
      state: 'sleeping',
      shot: { blockedBy: null },
    },
  ],
  items: [{ name: '铁钥匙', pos: [26, 16], seenNow: false }],
  places: [{ kind: 'stairsDown', pos: [1, 2] }],
  gas: [],
  exits: [{ pos: [25, 16], door: true, dir: 'SE', steps: 1 }],
  moreExits: 2,
  question: null,
  stop: { reason: 'blocked', command: 1, by: 'b' },
  steps: 15,
  turns: 4,
  hpChange: -2,
  log: ['你攻击了啮齿小鼠', '你攻击了啮齿小鼠', '你击败了啮齿小鼠。'],
  changed: { items: true, places: false },
};

test('act 的返回按行写，没有内容和没变化的行省掉', () => {
  expect(formatAct(RESULT)).toBe(
    [
      'rev 3 depth 1 at 24,15 hp 18/20 str 10 lv 1 xp 1/10 gold 0 keys iron:1 buffs: 中毒',
      'stop: blocked by b (command 2), steps 15, turns 4',
      'log: 你攻击了啮齿小鼠 ×2 / 你击败了啮齿小鼠。',
      'enemies: a 啮齿小鼠 @23,20 100% d5 no shot asleep',
      'items: old: 铁钥匙 @26,16',
      'exits: door @25,16 SE 1 step (+2)',
    ].join('\n'),
  );
});

test('提问列出可选项', () => {
  const text = formatAct({
    ...RESULT,
    stop: { reason: 'question', command: 0 },
    question: {
      kind: 'dialog',
      text: '出售 | 要买吗？',
      options: [
        { label: '买', enabled: false },
        { label: '算了', enabled: true },
      ],
      closable: true,
    },
  });
  expect(text).toContain(
    'question dialog: 出售 | 要买吗？\nchoose: 1=买 (disabled)  2=算了  0=close',
  );
});

test('地图上面两行是列号，行首是 y', () => {
  const text = formatLook({
    view: 'map',
    status: STATUS,
    map: { x0: 8, y0: 9, rows: ['###', '#@#'], notes: ['& statue'] },
  });
  expect(text).toBe(['   001', '   890', ' 9 ###', '10 #@#', 'also: & statue'].join('\n'));
});

test('气体只写名字的第一句，格子多了只写个数', () => {
  const cells = Array.from({ length: 8 }, (_cell, x): readonly [number, number] => [x, 3]);
  const text = formatAct({
    ...RESULT,
    gas: [{ name: '这里有祭祀之火。进来的生物会被标记。', cells, here: true }],
  });
  expect(text).toContain(
    'gas: 这里有祭祀之火。 (you are in it) @0,3 @1,3 @2,3 @3,3 @4,3 @5,3 (+2)',
  );
});

test('只感知到的敌人不写百分比，标 sensed', () => {
  const [enemy] = RESULT.enemies;
  const text = formatAct({
    ...RESULT,
    enemies: enemy === undefined ? [] : [{ ...enemy, hpPct: null }],
  });
  expect(text).toContain('a 啮齿小鼠 @23,20 sensed d5');
});

test('status 不超过 500 字符：看得见的物品在前，记住的另起一段，放不下的只写个数', () => {
  const items = Array.from({ length: 30 }, (_item, index) => ({
    name: `scroll of a very long name ${index}`,
    pos: [index, 1] as const,
    seenNow: index % 2 === 1,
  }));
  const text = formatLook({
    view: 'status',
    status: STATUS,
    enemies: [],
    items,
    places: [{ kind: 'stairsDown', pos: [1, 2] }],
    gas: [],
    exits: RESULT.exits,
    moreExits: 0,
    question: null,
  });
  expect(text.length).toBeLessThanOrEqual(500);
  expect(text).toMatch(/items: scroll of a very long name 1 @1,1; .* \(\+\d+\)\n/);
  const short = formatLook({
    view: 'status',
    status: STATUS,
    enemies: [],
    items: items.slice(0, 4),
    places: [],
    gas: [],
    exits: [],
    moreExits: 0,
    question: null,
  });
  expect(short).toContain(
    'items: scroll of a very long name 1 @1,1; scroll of a very long name 3 @3,1' +
      ' | old: scroll of a very long name 0 @0,1; scroll of a very long name 2 @2,1',
  );
});

test('背包标出没鉴定和已知受诅咒', () => {
  const item = { quantity: 1, bag: null, actions: [], defaultAction: null } as const;
  const text = formatLook({
    view: 'bag',
    gold: 0,
    items: [
      { ...item, id: 1, name: 'ring', mark: 'unidentified' },
      { ...item, id: 2, name: 'axe', mark: 'cursed' },
      { ...item, id: 3, name: 'bread', mark: null },
    ],
  });
  expect(text).toBe('equipped: 1 ring ?; 2 axe cursed; 3 bread\ngold 0');
});
