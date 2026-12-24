// 关于页的官网链接：显示的文字照原版，点击去的地址是原版的 GitHub 仓库。新写的。

import { present } from '@shared/at';
import { expect, test, vi } from 'vitest';
import { settle, setUp, show } from '../testing/env';
import { VIEWPORTS } from '../testing/viewports';
import { AboutScene } from './AboutScene';

test.each(['en', 'ar'] as const)('%s：显示原域名，链接指向 GitHub', async (code) => {
  await setUp(present(VIEWPORTS[1], '常见手机竖屏'), code);

  const about = show(() => <AboutScene onBack={vi.fn()} />);
  await settle();
  const link = present(about.querySelector('.pd-about-text a'), '官网链接');
  expect(link.textContent).toBe('pixeldungeon.watabou.ru');
  expect(link.getAttribute('href')).toBe('https://github.com/watabou/pixel-dungeon');
});
