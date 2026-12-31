import { expect, test } from 'vitest';
import { drawMap, LEGEND } from './map';
import { Memory } from './memory';
import { knownFrom } from './testing/known-fixture';
import { TOOLS } from './tools';

const description = TOOLS.find((tool) => tool.name === 'look')?.description ?? '';

test('说明里的图例和地图画出的字符一致', () => {
  const legend = description.split('\n').find((line) => line.startsWith('Legend: ')) ?? '';
  for (const [symbol, name] of Object.entries(LEGEND)) {
    expect(legend).toContain(`${symbol} ${name}`);
  }
  expect(legend).toContain('? next to unexplored');

  // 每个图例符号各摆一格，画出来还是它自己。
  const k = knownFrom(['@#.+/L<>~":^'], {
    heaps: [{ cell: 12, kind: 'item', name: 'key' }],
    npcs: [{ cell: 13, name: 'ghost' }],
  });
  const cells = k.cells.map((cell, index) =>
    index === 12 || index === 13 ? (k.cells[2] ?? cell) : cell,
  );
  const map = drawMap({ ...k, cells }, new Memory(1), { range: 'all' });
  expect(map.rows).toEqual([Object.keys(LEGEND).join('')]);
  expect(map.notes).toEqual([]);
});

test('四个工具：look、act、wiki、run', () => {
  expect(TOOLS.map((tool) => tool.name)).toEqual(['look', 'act', 'wiki', 'run']);
});

test('四个工具的定义不超过 3700 字符', () => {
  const all = TOOLS.map(({ name, description: text, inputSchema }) => ({
    name,
    description: text,
    inputSchema,
  }));
  expect(JSON.stringify(all).length).toBeLessThanOrEqual(3700);
});
