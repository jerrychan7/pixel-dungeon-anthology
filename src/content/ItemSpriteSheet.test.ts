// 覆盖：[ItemSpriteSheet.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/ItemSpriteSheet.java#ItemSpriteSheet,L23-L182)。

import { describe, expect, test } from 'vitest';
import { ItemSpriteSheet } from './ItemSpriteSheet';
import { countConstants, hasUpstream, javaConstants, readJava, sha256 } from './upstream-table';

// 按声明顺序排的 [名字, 值]。
const entries: [string, unknown][] = Object.entries(ItemSpriteSheet);

// 没有上游仓库的机器上也要能发现任何一项写错，又不想在这里再抄一遍整张表，所以比较整张表的 SHA-256。
// 这个值是从钉住的 Java 源码算出来的，不是从实现算的；有上游仓库时，下面会重新核对它。
const JAVA_TABLE_SHA256 = '25bd6170818dba3d003f3db76f8df351b8213cfb2081ff2f4b7d10ef621ce5fc';

test('名字、值和顺序同原版一样（比较整张表的 SHA-256）', () => {
  expect(
    sha256(entries),
    '表和原版不一样。按 README「目录」一节准备好上游仓库再跑，「对照上游仓库」那组测试会列出是哪一项。',
  ).toBe(JAVA_TABLE_SHA256);
});

test('编号正好用满 0 到 127，只有 117 和 118 各有两个名字', () => {
  const names = new Map<unknown, string[]>();
  for (const [name, index] of entries) {
    names.set(index, [...(names.get(index) ?? []), name]);
  }
  expect(new Set(names.keys())).toEqual(new Set(Array.from({ length: 128 }, (_, i) => i)));
  expect([...names].filter(([, shared]) => shared.length > 1)).toEqual([
    [117, ['SCROLL_WIPE_OUT', 'SPARK_UPGRADE']],
    [118, ['PHANTOM', 'SPARK_ENCHANT']],
  ]);
});

describe.skipIf(!hasUpstream)('对照上游仓库', () => {
  test('和 Java 源码逐项相同', () => {
    const java = readJava('sprites/ItemSpriteSheet.java');
    const expected = javaConstants(java);
    expect(expected).toHaveLength(countConstants(java));
    expect(entries).toEqual(expected);
    expect(sha256(expected)).toBe(JAVA_TABLE_SHA256);
  });
});
