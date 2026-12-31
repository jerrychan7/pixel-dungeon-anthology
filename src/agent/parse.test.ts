import { expect, test } from 'vitest';
import { parseActArgs, parseCommand, parseLookArgs } from './parse';

const ok = (text: string) => {
  const parsed = parseCommand(text);
  expect(parsed.ok, text).toBe(true);
  return parsed.ok ? parsed.value : null;
};

test('每种命令按写法解析', () => {
  expect(ok('go 3 4')).toEqual({ verb: 'go', pos: [3, 4], until: null });
  expect(ok('explore')).toEqual({ verb: 'explore', until: null });
  expect(ok('explore 3 4')).toEqual({ verb: 'explore', pos: [3, 4], until: null });
  expect(ok('rest')).toEqual({ verb: 'rest', until: null });
  expect(ok('wait')).toEqual({ verb: 'wait', turns: 1, until: null });
  expect(ok('wait 7')).toEqual({ verb: 'wait', turns: 7, until: null });
  expect(ok('search')).toEqual({ verb: 'search', until: null });
  expect(ok('search walls')).toEqual({ verb: 'searchWalls', until: null });
  expect(ok('attack a')).toEqual({ verb: 'attack', enemy: 'a', until: null });
  expect(ok('attack b x3')).toEqual({ verb: 'attack', enemy: 'b', times: 3, until: null });
  expect(ok('attack a with 12 x2')).toEqual({
    verb: 'attack',
    enemy: 'a',
    with: 12,
    times: 2,
    until: null,
  });
  expect(ok('use 5')).toEqual({ verb: 'use', item: 5, until: null });
  expect(ok('use 5 drop')).toEqual({ verb: 'use', item: 5, action: 'DROP', until: null });
  expect(ok('use 5 smoke bomb 1 2')).toEqual({
    verb: 'use',
    item: 5,
    action: 'SMOKE BOMB',
    pos: [1, 2],
    until: null,
  });
  expect(ok('use 5 1 2')).toEqual({ verb: 'use', item: 5, pos: [1, 2], until: null });
  expect(ok('choose 0')).toEqual({ verb: 'choose', first: 0, until: null });
  expect(ok('choose 3 4')).toEqual({ verb: 'choose', first: 3, second: 4, until: null });
  expect(ok('target 31 31')).toEqual({ verb: 'target', pos: [31, 31], until: null });
  expect(ok('new mage replace')).toEqual({
    verb: 'new',
    heroClass: 'MAGE',
    replace: true,
    until: null,
  });
  expect(ok('continue WARRIOR')).toEqual({ verb: 'continue', heroClass: 'WARRIOR', until: null });
});

const hp30 = { name: 'hp', value: 30, percent: true };
const defaults = [hp30, { name: 'new' }, { name: 'hurt' }, { name: 'status' }];

test('until 在默认条件上追加，同名的用写出的代替', () => {
  expect(ok('rest until dist<3')?.until).toEqual([...defaults, { name: 'dist', value: 3 }]);
  expect(ok('go 1 1 until hp < 10')?.until).toEqual([
    { name: 'hp', value: 10, percent: false },
    ...defaults.slice(1),
  ]);
  expect(ok('attack a until hp<8, hurt')?.until).toEqual([
    { name: 'hp', value: 8, percent: false },
    { name: 'new' },
    { name: 'lost', value: 50, percent: true },
    { name: 'hurt' },
  ]);
});

test('until only 只用写出的，until none 一个都不设', () => {
  expect(ok('explore until only hp<50%, dist<3')?.until).toEqual([
    { name: 'hp', value: 50, percent: true },
    { name: 'dist', value: 3 },
  ]);
  expect(ok('explore until none')?.until).toEqual([]);
});

test.each([
  '',
  'fly',
  'go 1',
  'go 32 0',
  'go 1 2 3',
  'wait 0',
  'wait 101',
  'attack',
  'attack 1',
  'attack a x0',
  'attack a with',
  'attack a please',
  'use',
  'use x',
  'use 5 3',
  'choose',
  'new bard',
  'new mage now',
  'go 1 1 until',
  'go 1 1 until none new',
  'go 1 1 until only',
  'go 1 1 until only none',
  'go 1 1 until new only',
  'go 1 1 until dist<3%',
  'go 1 1 until hungry',
])('写错的命令有说明：%s', (text) => {
  const parsed = parseCommand(text);
  expect(parsed.ok ? '' : parsed.message).not.toBe('');
  expect(parsed.ok).toBe(false);
});

test('act 的参数', () => {
  expect(parseActArgs({ rev: 3, do: ['rest'] })).toEqual({
    ok: true,
    value: { rev: 3, do: ['rest'] },
  });
  for (const bad of [
    null,
    { rev: 1 },
    { do: ['rest'] },
    { rev: 1, do: [] },
    { rev: 1, do: Array.from({ length: 9 }, () => 'rest') },
    { rev: 1, do: [1] },
    { rev: 1, do: ['rest'], more: true },
  ]) {
    expect(parseActArgs(bad), JSON.stringify(bad)).toMatchObject({ ok: false });
  }
});

test('look 的参数和默认值', () => {
  expect(parseLookArgs(undefined)).toEqual({ ok: true, value: { view: 'status' } });
  expect(parseLookArgs({ view: 'map' })).toEqual({
    ok: true,
    value: { view: 'map', map: { range: 1 } },
  });
  expect(parseLookArgs({ view: 'map', range: 'all', steps: 3, only: 'door' })).toEqual({
    ok: true,
    value: { view: 'map', map: { range: 'all', steps: 3, only: 'door' } },
  });
  expect(parseLookArgs({ view: 'at', x: 1, y: 2 })).toEqual({
    ok: true,
    value: { view: 'at', pos: [1, 2] },
  });
  for (const bad of [
    { view: 'map', range: 'near' },
    { view: 'nearest' },
    { view: 'at', x: 1 },
    { view: 'item' },
    { view: 'map', range: '-1' },
    { colour: 1 },
  ]) {
    expect(parseLookArgs(bad), JSON.stringify(bad)).toMatchObject({ ok: false });
  }
});

test('look 的 journal、catalogue 不带别的参数', () => {
  for (const view of ['journal', 'catalogue']) {
    expect(parseLookArgs({ view })).toEqual({ ok: true, value: { view } });
  }
});
