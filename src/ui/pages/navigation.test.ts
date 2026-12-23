// 覆盖：[PixelScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/PixelScene.java#noFade)。

import { expect, test } from 'vitest';
import { fadesIn, pageAfterDungeon } from './navigation';

test('离开地牢以后去哪一页', () => {
  expect(pageAfterDungeon({ kind: 'menu' })).toEqual({ kind: 'title' });
  expect(pageAfterDungeon({ kind: 'rankings' })).toEqual({ kind: 'rankings' });
  const surface = { kind: 'surface', heroClass: 'MAGE', night: false, badge: 'HAPPY_END' } as const;
  expect(pageAfterDungeon(surface)).toEqual(surface);
  expect(pageAfterDungeon({ kind: 'restart', heroClass: 'MAGE', challenges: 3 })).toMatchObject({
    kind: 'dungeon',
    launch: { kind: 'new', heroClass: 'MAGE', challenges: 3, skipFirstStory: true },
  });
});

test('菜单类页面之间换页不淡入', () => {
  const menu = ['title', 'start', 'rankings', 'badges', 'about'] as const;
  for (const from of menu) {
    for (const to of menu) {
      expect(fadesIn(from, to)).toBe(false);
    }
  }
});

test('启动、从地牢和结局类页面回来时淡入', () => {
  expect(fadesIn(null, 'title')).toBe(true);
  expect(fadesIn('dungeon', 'title')).toBe(true);
  expect(fadesIn('dungeon', 'rankings')).toBe(true);
  expect(fadesIn('dungeon', 'start')).toBe(true);
  expect(fadesIn('surface', 'title')).toBe(true);
  expect(fadesIn('amulet', 'rankings')).toBe(true);
  expect(fadesIn('dungeon', 'surface')).toBe(true);
  expect(fadesIn('dungeon', 'amulet')).toBe(true);
  // 地牢页的淡入归画面。
  expect(fadesIn('title', 'dungeon')).toBe(false);
  expect(fadesIn('surface', 'dungeon')).toBe(false);
});
