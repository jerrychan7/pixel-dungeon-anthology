// 扫全部页面和窗口：用测试语言从左往右、从右往左各摆一遍，各部件的位置应当左右对称。新写的。

import { expect, inject, test } from 'vitest';
import { cleanUp } from './env';
import { boxes, unmirrored } from './mirror';
import { SCREENS } from './screens';
import { sizeName, type Viewport } from './viewports';

const viewport: Viewport = inject('viewport');

test(`${sizeName(viewport)} 从右往左时左右对称`, async () => {
  const found: string[] = [];
  for (const screen of SCREENS) {
    try {
      const measured = [];
      for (const code of ['mirror-ltr', 'mirror-rtl'] as const) {
        await screen.show(viewport, code);
        measured.push(boxes());
        cleanUp();
      }
      const [ltr = [], rtl = []] = measured;
      // 一屏常常一错就是一片，只列前几个。
      found.push(
        ...unmirrored(ltr, rtl, viewport.width)
          .slice(0, 4)
          .map((problem) => `${screen.name}｜${problem}`),
      );
    } catch (error) {
      found.push(`${screen.name}｜摆这一屏时抛错：${String(error)}`);
    } finally {
      cleanUp();
    }
  }
  expect(found).toEqual([]);
}, 180_000);
