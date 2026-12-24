// 状态栏顶上的灰边横贯整个屏幕。原版 StatusPane.createChildren 的 NinePatch(Assets.STATUS, 80, 0, 48, 0)
// 中间宽 0，OpenGL 用第 80 列的颜色填满左右两块之间。新写的。

// 元素找不到时让测试抛错就行。
/* oxlint-disable typescript/no-non-null-assertion */

import { expect, test } from 'vitest';
import { cdp, page } from 'vitest/browser';
import { setUp, settle, showHud, startGame, type TestedLanguage } from '../testing/env';
import { sizeName, VIEWPORTS } from '../testing/viewports';

/** status_pane.png 第 1 行（从 0 数）上出现的两种颜色，都是灰边。 */
const GRAY = [
  [0x7b, 0x80, 0x73],
  [0x68, 0x6c, 0x61],
] as const;

/**
 * 从状态栏的截图里取顶上数第二个像素格正中的一行，返回颜色不是灰边的横坐标。
 * 截图按页面像素出图，和 window.innerWidth 一样宽。
 */
async function gaps(): Promise<number[]> {
  const frame = document.querySelector<HTMLElement>('.pd-status-frame')!;
  const shot = await page.screenshot({ element: frame, base64: true, save: false });
  // 截图以后下一次改屏幕密度会不生效，先清掉这次测试设过的值。
  await cdp().send('Emulation.clearDeviceMetricsOverride');
  const image = new Image();
  image.src = `data:image/png;base64,${shot}`;
  await image.decode();
  expect(image.width).toBe(window.innerWidth);
  const canvas = document.createElement('canvas');
  canvas.width = image.width;
  canvas.height = image.height;
  const context = canvas.getContext('2d')!;
  context.drawImage(image, 0, 0);
  // 样式里状态栏底图高 64 个像素格。截图高 64 个像素格，一格是 image.height / 64。
  const { data } = context.getImageData(0, Math.floor((image.height / 64) * 1.5), image.width, 1);
  // 缩小到页面像素时两种灰色相邻处会混出中间的颜色，所以按两者之间的范围判断。
  const gray = (x: number): boolean =>
    GRAY[0].every((value, i) => {
      const got = data[x * 4 + i]!;
      return got >= Math.min(value, GRAY[1][i]!) - 2 && got <= Math.max(value, GRAY[1][i]!) + 2;
    });
  return Array.from({ length: image.width }, (_, x) => x).filter((x) => !gray(x));
}

const cases = VIEWPORTS.flatMap((viewport) =>
  (['en', 'mirror-rtl'] as const satisfies TestedLanguage[]).map((code) => ({
    name: `${sizeName(viewport)} ${code}`,
    viewport,
    code,
  })),
);

test.each(cases)('状态栏顶上的灰边从左到右不断开：$name', async ({ viewport, code }) => {
  const game = startGame();
  await setUp(viewport, code);
  showHud(game.hud);
  await settle();
  const found = await gaps();
  expect(found).toEqual([]);
});
