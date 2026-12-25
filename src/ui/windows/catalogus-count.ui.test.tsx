// 图鉴里身上有的种类画数量。新写的。
// 1.9.2a 的改动见 [WndCatalogus.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/windows/WndCatalogus.java#topLeft,createChildren,layout)。

import { expect, test } from 'vitest';
import type { CatalogueEntry } from '@logic/queries/windows';
import { settle, setUp, show, startGame } from '../testing/env';
import { WndCatalogus } from './WndCatalogus';

const entry = (name: string, quantity: number | null): CatalogueEntry => ({
  known: true,
  image: 0,
  name,
  details: { title: name, info: '', subject: 'potions' },
  held: quantity === null ? null : { ref: 1, quantity },
});

test('身上有的种类画数量，一位和两位数都画；没有的不画', async () => {
  startGame();
  await setUp({ width: 320, height: 568, density: 2 }, 'en');
  show(() => (
    <WndCatalogus
      potions={[entry('one', 1), entry('many', 12), entry('none', null)]}
      scrolls={[]}
      onSelect={() => {}}
    />
  ));
  await settle();
  const rows = [...document.querySelectorAll<HTMLElement>('.pd-rows li')];
  // innerText 只给画得出来的文字。
  expect(rows.map((row) => row.innerText.replaceAll(/\s+/gu, ' '))).toEqual([
    '1 one',
    '12 many',
    'none',
  ]);
});
