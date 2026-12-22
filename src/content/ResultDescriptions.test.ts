// 覆盖：[ResultDescriptions.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ResultDescriptions.java#ResultDescriptions,L23-L43)。

import { describe, expect, test } from 'vitest';
import { ResultDescriptions } from './ResultDescriptions';
import { countConstants, hasUpstream, javaConstants, readJava } from './upstream-table';

test('每条文本和它们的顺序同原版一样', () => {
  expect(Object.entries(ResultDescriptions)).toEqual([
    ['MOB', 'Killed by %s on level %d'],
    ['BOSS', 'Killed by the %s on level %d'],
    ['WAND', 'Killed by your own %s on level %d'],
    ['GLYPH', 'Killed by the %s on level %d'],
    ['BOMB', 'Killed by an explosion of a bomb on level %d'],
    ['TRAP', 'Killed by discharge of %s on level %d'],
    ['BURNING', 'Burned to death on level %d'],
    ['HUNGER', 'Starved to death on level %d'],
    ['POISON', 'Died from poison on level %d'],
    ['GAS', 'Died from toxic gas on level %d'],
    ['BLEEDING', 'Bled to death on level %d'],
    ['OOZE', 'Killed by a caustic ooze on level %d'],
    ['FALL', 'Fell to death on level %d'],
    ['WIN', 'Obtained the Amulet of Yendor'],
  ]);
});

describe.skipIf(!hasUpstream)('对照上游仓库', () => {
  test('和 Java 源码逐项相同', () => {
    const java = readJava('ResultDescriptions.java');
    const expected = javaConstants(java);
    expect(expected).toHaveLength(countConstants(java));
    expect(Object.entries(ResultDescriptions)).toEqual(expected);
  });
});
