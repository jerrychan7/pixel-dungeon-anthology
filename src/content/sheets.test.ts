// 覆盖：[Icons.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/Icons.java#Icons,get:59-148,get:150-163)、[BannerSprites.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/BannerSprites.java#get)、[BadgeBanner.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/BadgeBanner.java#highlight)。

import { readFileSync } from 'node:fs';
import { describe, expect, test } from 'vitest';
import { badgeHighlight } from './badge-highlight';
import { BannerSprites } from './BannerSprites';
import { heroIcon, Icons } from './Icons';
import { gridRect, SHEET_SIZES, type SheetRect } from './sheets';
import { hasUpstream, readJava, sha256 } from './upstream-table';

const corners = (table: Readonly<Record<string, SheetRect>>): [string, number[]][] =>
  Object.entries(table).map(([name, r]) => [name, [r.x, r.y, r.x + r.width, r.y + r.height]]);

function javaRects(path: string): [string, number[]][] {
  const pattern =
    /case (\w+):\s*icon\.frame\( icon\.texture\.uvRect\( (\d+), (\d+), (\d+), (\d+) \) \);/g;
  return [...readJava(path).matchAll(pattern)].map(([, name = '', ...rest]) => [
    name,
    rest.map(Number),
  ]);
}

const byName = (entries: [string, number[]][]): [string, number[]][] =>
  entries.toSorted(([a], [b]) => a.localeCompare(b));

test('每块小图都落在它那张图里面', () => {
  for (const rect of [...Object.values(Icons), ...Object.values(BannerSprites)]) {
    const [width, height] = SHEET_SIZES[rect.sheet] ?? [0, 0];
    expect(rect.width).toBeGreaterThan(0);
    expect(rect.height).toBeGreaterThan(0);
    expect(rect.x + rect.width).toBeLessThanOrEqual(width);
    expect(rect.y + rect.height).toBeLessThanOrEqual(height);
  }
});

// PNG 文件头里第 16 字节起是宽和高。
test('地砖图登记的尺寸和图片文件一致', () => {
  const tiles = [0, 1, 2, 3, 4].map((i) => `tiles${i}.png`);
  for (const name of tiles) {
    const png = readFileSync(
      new URL(`../../assets/original/pixel-dungeon/${name}`, import.meta.url),
    );
    expect(SHEET_SIZES[name], name).toEqual([png.readUInt32BE(16), png.readUInt32BE(20)]);
    expect(SHEET_SIZES[name], name).toEqual([256, 128]);
  }
});

test('按职业取图标', () => {
  expect(heroIcon('ROGUE')).toBe(Icons.ROGUE);
});

test('固定大小的格子从左到右、从上到下编号', () => {
  expect(gridRect('items.png', 16, 0)).toMatchObject({ x: 0, y: 0 });
  expect(gridRect('items.png', 16, 7)).toMatchObject({ x: 112, y: 0 });
  expect(gridRect('items.png', 16, 9)).toMatchObject({ x: 16, y: 16 });
  expect(gridRect('buffs.png', 7, 18)).toMatchObject({ x: 0, y: 7 });
  expect(() => gridRect('nothing.png', 16, 0)).toThrow();
});

test('星光的位置', () => {
  expect(badgeHighlight(0)).toEqual([7, 3]);
  expect(badgeHighlight(56)).toEqual([3, 7]);
  expect(badgeHighlight(19)).toEqual([0, 0]);
  const table = Array.from({ length: 64 }, (_, i) => [String(i), badgeHighlight(i)] as const);
  expect(sha256(table)).toBe('e934360a61aae3961c067ca1ae01b5640065713f0f13eed54dd0775ee1efc712');
});

describe.skipIf(!hasUpstream)('对照上游仓库', () => {
  test('图标和横幅的坐标和 Java 源码相同', () => {
    expect(byName(corners(Icons))).toEqual(byName(javaRects('ui/Icons.java')));
    expect(byName(corners(BannerSprites))).toEqual(byName(javaRects('effects/BannerSprites.java')));
  });

  test('星光的位置和 Java 源码相同', () => {
    const java = readJava('effects/BadgeBanner.java');
    const points = new Map<number, number[]>();
    for (const [, cases = '', x, y] of java.matchAll(
      /((?:case \d+:\s*)+)p\.offset\( (\d+), (\d+) \);/g,
    )) {
      for (const [, index] of cases.matchAll(/case (\d+)/g)) {
        points.set(Number(index), [Number(x), Number(y)]);
      }
    }
    for (let i = 0; i < 64; i++) {
      expect(badgeHighlight(i)).toEqual(points.get(i) ?? [0, 0]);
    }
  });
});
