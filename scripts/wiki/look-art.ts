// 样式表里用到的几小块原版图片：从原图上切下来，编成无损 WebP，写成 data: 网址。大图里的一块没法在样式表里
// 平铺，另发小文件又多几个请求，所以几百字节的小块直接写进样式表。新写的。
// 换了切哪几块以后重新生成：
//
//   node scripts/wiki/look-art.ts > src/wiki/layout/style/art.css
//
// look-art.test.ts 核对存着的每一块和原图逐像素相同。

import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ASSETS = fileURLToPath(new URL('../../assets/original/pixel-dungeon/', import.meta.url));

export interface Piece {
  readonly sheet: string;
  readonly left: number;
  readonly top: number;
  readonly width: number;
  readonly height: number;
}

const square = (sheet: string, left: number, top: number, size: number): Piece => ({
  sheet,
  left,
  top,
  width: size,
  height: size,
});

/** 样式表里的变量名 → 切哪一块。地板和墙是五个区域地形图里的第 1 格和第 4 格。 */
export const PIECES: Readonly<Record<string, Piece>> = {
  scroll: square('chrome.png', 33, 33, 30),
  'arcs-front': square('arcs2.png', 0, 0, 64),
  'arcs-back': square('arcs1.png', 0, 0, 32),
  // 实验室、图书馆这些房间的木地板，第 14 格。
  planks: square('tiles0.png', 224, 0, 16),
  ...Object.fromEntries(
    [0, 1, 2, 3, 4].flatMap((region) => [
      [`floor-${region}`, square(`tiles${region}.png`, 16, 0, 16)],
      [`wall-${region}`, square(`tiles${region}.png`, 64, 0, 16)],
      [`water-${region}`, square(`water${region}.png`, 0, 0, 32)],
    ]),
  ),
};

/** 原图上那一块。sharp 是可选依赖，只在用到时载入。 */
export async function cut({ sheet, ...area }: Piece) {
  const { default: sharp } = await import('sharp');
  return sharp(join(ASSETS, sheet)).extract(area).ensureAlpha();
}

async function css(): Promise<string> {
  const lines = await Promise.all(
    Object.entries(PIECES).map(async ([name, piece]) => {
      const image = await cut(piece);
      const file = await image.webp({ lossless: true, effort: 6, quality: 100 }).toBuffer();
      return `  --${name}: url('data:image/webp;base64,${file.toString('base64')}');`;
    }),
  );
  return [
    '/* 由 scripts/wiki/look-art.ts 从原版图片生成，不手改。 */',
    ':root {',
    ...lines,
    '}',
  ].join('\n');
}

if (import.meta.main) {
  console.log(await css());
}
