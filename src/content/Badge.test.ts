// 覆盖：[Badges.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Badges.java#L54-L146,meta,description,image)。

import { expect, test } from 'vitest';
import { Badge } from './Badge';
import { hasUpstream, readJava } from './upstream-table';

test('没有写数据的徽章不显示，写了的带文字和编号', () => {
  expect(Badge.image(Badge.MASTERY_WARRIOR)).toBe(-1);
  expect(Badge.description(Badge.MASTERY_WARRIOR)).toBe('');
  expect(Badge.meta(Badge.MASTERY_WARRIOR)).toBe(false);
  expect(Badge.description(Badge.PIRANHAS)).toBe('6 piranhas killed');
  expect(Badge.image(Badge.PIRANHAS)).toBe(30);
  expect(Badge.meta(Badge.YASD)).toBe(true);
});

test.runIf(hasUpstream)('整张表和原版逐项相同，次序也相同', () => {
  const java = readJava('Badges.java');
  const body = java.slice(java.indexOf('enum Badge {') + 12, java.indexOf('public boolean meta;'));
  const pattern = /(\w+)(?:\(\s*"([^"]*)",\s*(\d+)(,\s*true)?\s*\))?\s*[,;]/g;
  const upstream = [...body.matchAll(pattern)].map(([, name, description, image, meta]) => ({
    name,
    description: description ?? '',
    image: image === undefined ? -1 : Number(image),
    meta: meta !== undefined,
  }));
  expect(
    Badge.values.map((name) => ({
      name,
      description: Badge.description(name),
      image: Badge.image(name),
      meta: Badge.meta(name),
    })),
  ).toEqual(upstream);
  expect(upstream).toHaveLength(92);
});
