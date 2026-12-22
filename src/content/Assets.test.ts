// 覆盖：[Assets.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Assets.java#Assets,L22-L166)。

import { describe, expect, test } from 'vitest';
import { Assets } from './Assets';
import {
  countConstants,
  hasUpstream,
  javaConstants,
  readJava,
  sha256,
  upstreamAssets,
} from './upstream-table';

// 按声明顺序排的 [名字, 值]。
const entries: [string, unknown][] = Object.entries(Assets);

// 没有上游仓库的机器上也要能发现任何一项写错，又不想在这里再抄一遍整张表，所以比较整张表的 SHA-256。
// 这个值是从钉住的 Java 源码算出来的，不是从实现算的；有上游仓库时，下面会重新核对它。
const JAVA_TABLE_SHA256 = 'ce2459fb92d9cb56c13f7d048c69fa84014d87e3ac10839afa9a11e58a14831b';

test('名字、值和顺序同原版一样（比较整张表的 SHA-256）', () => {
  expect(
    sha256(entries),
    '表和原版不一样。按 README「目录」一节准备好上游仓库再跑，「对照上游仓库」那组测试会列出是哪一项。',
  ).toBe(JAVA_TABLE_SHA256);
});

describe.skipIf(!hasUpstream)('对照上游仓库', () => {
  test('和 Java 源码逐项相同', () => {
    const java = readJava('Assets.java');
    const expected = javaConstants(java);
    expect(expected).toHaveLength(countConstants(java));
    expect(entries).toEqual(expected);
    expect(sha256(expected)).toBe(JAVA_TABLE_SHA256);
  });

  test('原版 assets 目录里的文件和这张表一一对应', () => {
    const files = upstreamAssets();
    expect(new Set(entries.map(([, file]) => file))).toEqual(new Set(files));
    expect(entries).toHaveLength(files.length);
  });
});
