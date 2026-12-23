// 覆盖：[BadgeBanner.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/BadgeBanner.java#BadgeBanner)。

import { Assets } from '@content/Assets';
import { setSoundPlayer } from '@render/sound';
import { renderToString } from '@solidjs/web';
import { expect, test } from 'vitest';
import { provideAssets } from '../widgets/assets';
import { BadgeBanner } from './BadgeBanner';

test('横幅出现时放一次徽章的声音，没有横幅时不放', () => {
  provideAssets((name) => name);
  const played: string[] = [];
  setSoundPlayer((name) => {
    played.push(name);
  });
  renderToString(() => BadgeBanner({ badge: null }));
  expect(played).toEqual([]);
  renderToString(() => BadgeBanner({ badge: { image: 1, description: 'd' } }));
  expect(played).toEqual([Assets.SND_BADGE]);
  setSoundPlayer(() => {});
});
