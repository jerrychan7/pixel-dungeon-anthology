// 覆盖：[BuffIndicator.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/BuffIndicator.java#NONE,L36-L67)。

import { expect, test } from 'vitest';
import { BuffIcon } from './BuffIcon';
import { hasUpstream, javaConstants, readJava } from './upstream-table';

const entries: [string, unknown][] = Object.entries(BuffIcon);

test('没有图标是 -1，其余的编号从 0 连着排到 32', () => {
  expect(entries[0]).toEqual(['NONE', -1]);
  expect(entries.slice(1).map(([, index]) => index)).toEqual(
    Array.from({ length: 33 }, (_, i) => i),
  );
});

test.skipIf(!hasUpstream)('和 Java 源码逐项相同', () => {
  // javaConstants 不认负数，所以没有 NONE；SIZE 是图标的边长，归界面。
  const java = javaConstants(readJava('ui/BuffIndicator.java')).filter(([name]) => name !== 'SIZE');
  // DISGUISE 是 1.9.2a 加的，1.9.1 的源码里没有。
  expect(entries.slice(1).filter(([name]) => name !== 'DISGUISE')).toEqual(java);
});
