// 网站图标：从原版的 dashboard.png 里切出标题页「关于」的那个宝箱，按整数倍放大。新写的。
// 页面在 index.html 和 public/manifest.webmanifest 里按这里的文件名引用。

import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { encodePng, type RawImage } from '../../../src/shared/encode-png.ts';
import { decodePng } from '../bitmap-font/png.ts';
import type { AssetGenerator } from './cache.ts';
import { snapshotCode } from './code-files.ts';
import { ORIGINAL_ASSETS } from './original.ts';

// dashboard.png 是一排 32×32 的格子，第 1 格（从 0 数）是宝箱。
const CELL = 32;
const CHEST = 1;

/** 不透明图标的底色。manifest 的 theme_color、background_color 和 index.html 的 theme-color 用同一个值。 */
export const ICON_BACKGROUND = '#000000';

export interface Icon {
  readonly path: string;
  /** 正方形图标的边长。 */
  readonly size: number;
  /** 宝箱的一个原像素放大成几个像素见方。宝箱放在正中，四周剩下的是边。 */
  readonly scale: number;
  /** 底色。不写时保留透明。 */
  readonly background?: string;
}

export const ICONS: readonly Icon[] = [
  // 浏览器标签页。高分屏按 32 个像素画；低分屏由浏览器缩成一半。
  { path: 'icons/favicon-32.png', size: 32, scale: 1 },
  // 苹果主屏。透明处会被系统涂黑，所以自己铺底色；系统还会把四角裁圆，边上留 10 个像素。
  { path: 'icons/apple-touch-180.png', size: 180, scale: 5, background: ICON_BACKGROUND },
  { path: 'icons/app-192.png', size: 192, scale: 6 },
  { path: 'icons/app-512.png', size: 512, scale: 16 },
  // 系统可能裁成圆形等形状，只保证直径为边长 80% 的圆里不被裁掉。放大 9 倍时宝箱的四角还在这个圆里。
  { path: 'icons/maskable-512.png', size: 512, scale: 9, background: ICON_BACKGROUND },
];

function rgb(color: string): [number, number, number] {
  const value = Number.parseInt(color.slice(1), 16);
  return [value >> 16, (value >> 8) & 0xff, value & 0xff];
}

/** 按 icon 的尺寸画一张。每个原像素变成 scale×scale 的方块，不插值。 */
export function drawIcon(sheet: RawImage, { size, scale, background }: Icon): RawImage {
  const data = new Uint8Array(size * size * 4);
  if (background !== undefined) {
    const fill = [...rgb(background), 255];
    for (let at = 0; at < data.length; at += 4) {
      data.set(fill, at);
    }
  }
  const margin = (size - CELL * scale) / 2;
  for (let y = 0; y < CELL * scale; y += 1) {
    for (let x = 0; x < CELL * scale; x += 1) {
      const from = (Math.floor(y / scale) * sheet.width + CHEST * CELL + Math.floor(x / scale)) * 4;
      const to = ((margin + y) * size + margin + x) * 4;
      const pixel = sheet.data.subarray(from, from + 4);
      if (background === undefined) {
        data.set(pixel, to);
      } else {
        // 半透明的像素叠在底色上，结果不透明。
        const alpha = (pixel[3] ?? 0) / 255;
        for (let channel = 0; channel < 3; channel += 1) {
          const under = data[to + channel] ?? 0;
          data[to + channel] = Math.round((pixel[channel] ?? 0) * alpha + under * (1 - alpha));
        }
      }
    }
  }
  return { width: size, height: size, data };
}

const CODE = snapshotCode(fileURLToPath(new URL('./icons.ts', import.meta.url)));

export function siteIcons(directory = ORIGINAL_ASSETS): AssetGenerator {
  const source = join(directory, 'dashboard.png');
  return {
    name: 'site-icons',
    owns: (path) => ICONS.some((icon) => icon.path === path),
    inputs: () => [source],
    code: CODE,
    generate: async () => {
      const sheet = decodePng(readFileSync(source));
      return new Map(
        await Promise.all(
          ICONS.map(async (icon) => {
            const png = await encodePng(drawIcon(sheet, icon));
            return [icon.path, Buffer.from(await png.arrayBuffer())] as const;
          }),
        ),
      );
    },
  };
}
