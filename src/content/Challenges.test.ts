// 覆盖：[Challenges.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Challenges.java#Challenges,L22-L42)。

import { describe, expect, test } from 'vitest';
import { Challenges } from './Challenges';
import { countConstants, hasUpstream, javaConstants, readJava } from './upstream-table';

test('掩码、名字和它们的顺序同原版一样', () => {
  expect(Object.entries(Challenges)).toEqual([
    ['NO_FOOD', 1],
    ['NO_ARMOR', 2],
    ['NO_HEALING', 4],
    ['NO_HERBALISM', 8],
    ['SWARM_INTELLIGENCE', 16],
    ['DARKNESS', 32],
    ['NO_SCROLLS', 64],
    [
      'NAMES',
      [
        'On diet',
        'Faith is my armor',
        'Pharmacophobia',
        'Barren land',
        'Swarm intelligence',
        'Into darkness',
        'Forbidden runes',
      ],
    ],
    ['MASKS', [1, 2, 4, 8, 16, 32, 64]],
  ]);
});

describe.skipIf(!hasUpstream)('对照上游仓库', () => {
  test('和 Java 源码逐项相同', () => {
    const java = readJava('Challenges.java');
    const masks = javaConstants(java);
    const values = new Map(masks);
    const names = /NAMES = \{([^}]*)\}/.exec(java)?.[1] ?? '';
    const order = /MASKS = \{([^}]*)\}/.exec(java)?.[1] ?? '';
    // 除了逐个掩码，还有 NAMES 和 MASKS 两个数组。
    expect(masks).toHaveLength(countConstants(java) - 2);
    expect(Object.entries(Challenges)).toEqual([
      ...masks,
      ['NAMES', [...names.matchAll(/"([^"]*)"/g)].map(([, name]) => name)],
      ['MASKS', [...order.matchAll(/\w+/g)].map(([name]) => values.get(name))],
    ]);
  });
});
