import { expect, test } from 'vitest';
import { pageAfterDungeon } from './navigation';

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
