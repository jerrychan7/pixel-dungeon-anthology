// 标签的颜色：原版给整个九宫格外框染色，边框也在内；图里透明的像素仍然透明。变白再退回也一样。新写的。

import { present } from '@shared/at';
import { expect, test } from 'vitest';
import { page } from 'vitest/browser';
import chromeUrl from '../../../assets/original/pixel-dungeon/chrome.png?url';
import { loadImages } from '../testing/browser';
import { settle, setUp, show } from '../testing/env';
import { Chrome } from '../widgets/chrome';
import { TAG_COLORS } from '../widgets/chrome-patches';
import { Tag } from './Tag';
import './hud.css';

const BACKDROP = [10, 200, 30] as const;
/** 标签外框的宽和高，单位是原版像素。 */
const WIDTH = 24;
const HEIGHT = 22;

type Rgb = readonly number[];

async function pixels(url: string): Promise<(x: number, y: number) => number[]> {
  const bitmap = await createImageBitmap(await (await fetch(url)).blob(), {
    premultiplyAlpha: 'none',
  });
  const canvas = new OffscreenCanvas(bitmap.width, bitmap.height);
  const context = present(canvas.getContext('2d'), '画布');
  context.drawImage(bitmap, 0, 0);
  const { data, width } = context.getImageData(0, 0, bitmap.width, bitmap.height);
  return (x, y) => [...data.subarray((y * width + x) * 4, (y * width + x) * 4 + 4)];
}

// 九宫格的一个方向：外框上第几个原版像素对应图上第几个像素。中间拉伸的部分只取颜色一致的地方。
function sourceAt(unit: number, size: number, source: number, middle: number): number {
  if (unit < 3) {
    return unit;
  }
  return unit >= size - 3 ? source - (size - unit) : middle;
}

/** 取样的位置：四个角的每个像素，四条边和中间各一处。 */
const SAMPLES_X = [0, 1, 2, 9, 21, 22, 23];
const SAMPLES_Y = [0, 1, 2, 8, 19, 20, 21];

/** 返回和预期差得超过 1 的像素。expected 由图上的颜色算出不透明处应有的颜色。 */
async function wrongPixels(px: number, expected: (tile: Rgb) => Rgb): Promise<string[]> {
  // 从右往左时外框左右翻过来。
  const mirrored = document.documentElement.dir === 'rtl';
  const tile = await pixels(chromeUrl);
  const shot = await page.screenshot({
    element: present(document.querySelector('.tag-backdrop'), '底板'),
    base64: true,
    save: false,
  });
  const screen = await pixels(`data:image/png;base64,${shot}`);
  const { tag } = Chrome;
  const wrong: string[] = [];
  for (const y of SAMPLES_Y) {
    for (const x of SAMPLES_X) {
      const from = tile(
        tag.x + sourceAt(mirrored ? WIDTH - 1 - x : x, WIDTH, tag.width, 6),
        tag.y + sourceAt(y, HEIGHT, tag.height, 6),
      );
      const want = from[3] === 0 ? BACKDROP : expected(from);
      const got = screen(Math.floor((x + 0.5) * px), Math.floor((y + 0.5) * px));
      if (want.some((channel, index) => Math.abs(channel - (got[index] ?? 0)) > 1)) {
        wrong.push(`(${x}, ${y}) 应是 ${want.join()}，实际 ${got.slice(0, 3).join()}`);
      }
    }
  }
  return wrong;
}

const channels = (color: string): number[] =>
  [1, 3, 5].map((at) => Number.parseInt(color.slice(at, at + 2), 16));

test.each(
  TAG_COLORS.flatMap((color) =>
    (['ltr', 'rtl'] as const).flatMap((dir) => [1, 2, 3, 4].map((px) => ({ color, dir, px }))),
  ),
)(
  '$color $dir 每个原版像素画成 $px 个：边框染上标签色，透明的角不画',
  async ({ color, dir, px }) => {
    await setUp({ width: 390, height: 844, density: 1 }, 'en');
    await loadImages();
    document.documentElement.dir = dir;
    document.documentElement.style.setProperty('--px', `${px}px`);
    show(() => (
      <div
        class="tag-backdrop"
        style={{
          position: 'fixed',
          left: '0',
          top: '0',
          'line-height': '0',
          background: `rgb(${BACKDROP.join()})`,
        }}
      >
        <Tag color={color} label="tag" flashKey={0} onClick={() => {}} />
      </div>
    ));
    await settle();
    const flash = present(document.querySelector<HTMLElement>('.pd-tag-flash'), '白色盖层');
    const tint = channels(color);
    const tinted = (tile: Rgb) =>
      tint.map((c, index) => Math.round(((tile[index] ?? 0) * c) / 255));

    flash.style.display = 'none';
    expect(await wrongPixels(px, tinted)).toEqual([]);

    // 原版 lightness 从 1 降到 0.5：颜色是「图上的颜色 × 标签色 × 2(1−lightness)，再加 2lightness−1」。
    flash.style.display = '';
    for (const lightness of [1, 0.75]) {
      flash.style.opacity = String(2 * lightness - 1);
      const added = 255 * (2 * lightness - 1);
      expect(
        await wrongPixels(px, (tile) => tinted(tile).map((c) => c * 2 * (1 - lightness) + added)),
        `lightness ${lightness}`,
      ).toEqual([]);
    }
  },
);
