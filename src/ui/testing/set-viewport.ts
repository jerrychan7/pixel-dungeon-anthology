// 在真的 Chrome 里改屏幕大小和密度。新写的。

import { cdp, page } from 'vitest/browser';
import type { Viewport } from './viewports';

/** 改当前页面的大小和屏幕密度，不用重新打开页面。 */
export async function setViewport({ width, height, density }: Viewport): Promise<void> {
  const fits = (): boolean =>
    window.innerWidth === width &&
    window.innerHeight === height &&
    window.devicePixelRatio === density;
  if (fits()) {
    return;
  }
  // 这一步只改大小，密度会回到 1，所以密度在它后面设。
  await page.viewport(width, height);
  await cdp().send('Emulation.setDeviceMetricsOverride', {
    width,
    height,
    deviceScaleFactor: density,
    mobile: false,
  });
  // 命令返回时页面里的窗口可能还没跟着变。
  for (let frame = 0; !fits(); frame += 1) {
    if (frame === 120) {
      throw new Error(
        `窗口是 ${window.innerWidth}×${window.innerHeight}@${window.devicePixelRatio}，` +
          `改不成 ${width}×${height}@${density}。`,
      );
    }
    await new Promise((resolve) => requestAnimationFrame(resolve));
  }
}
