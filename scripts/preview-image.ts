// 画分享链接时显示的那张图 public/preview.png。新写的。手工运行：node scripts/preview-image.ts
// 图用原版的素材拼成：游戏的标题、四个职业、几种怪物和物品，铺在下水道的地面上。改了这里以后重新运行，
// 看过图再提交。大小和文件名在 src/shared/preview-image.ts。

import { readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { chromium } from 'playwright';
import { ItemSpriteSheet } from '../src/content/ItemSpriteSheet.ts';
import { PREVIEW_IMAGE } from '../src/shared/preview-image.ts';
import { wantsBundled } from './lib/test-browser.ts';

const root = join(import.meta.dirname, '..');

const data = (name: string): string =>
  `data:image/png;base64,${readFileSync(join(root, 'assets/original/pixel-dungeon', name)).toString('base64')}`;

/** 从一张原版图片上切一块，放大 scale 倍。 */
function piece(
  sheet: string,
  [x, y, width, height]: readonly [number, number, number, number],
  scale: number,
): string {
  const { width: full, height: tall } = sizeOf(sheet);
  return `<span style="width:${width * scale}px;height:${height * scale}px;background:url(${data(sheet)}) -${x * scale}px -${y * scale}px / ${full * scale}px ${tall * scale}px"></span>`;
}

/** PNG 文件头里的宽和高。 */
function sizeOf(name: string): { width: number; height: number } {
  const bytes = readFileSync(join(root, 'assets/original/pixel-dungeon', name));
  return { width: bytes.readUInt32BE(16), height: bytes.readUInt32BE(20) };
}

// 每项是图片和第一帧的位置、大小。四个职业的图一行是一种护甲，取最后一行的职业护甲。
const CREATURES = [
  ['warrior.png', [0, 90, 12, 15]],
  ['mage.png', [0, 90, 12, 15]],
  ['rogue.png', [0, 90, 12, 15]],
  ['ranger.png', [0, 90, 12, 15]],
  ['rat.png', [0, 0, 16, 15]],
  ['gnoll.png', [0, 0, 12, 15]],
  ['crab.png', [0, 0, 16, 16]],
  ['skeleton.png', [0, 0, 12, 15]],
  ['goo.png', [0, 0, 20, 14]],
] as const;

/** items.png 一行 8 个，每个 16×16。 */
const item = (index: number): readonly [number, number, number, number] => [
  (index % 8) * 16,
  Math.floor(index / 8) * 16,
  16,
  16,
];

const ITEMS = [
  ItemSpriteSheet.SHORT_SWORD,
  ItemSpriteSheet.POTION_CRIMSON,
  ItemSpriteSheet.SCROLL_KAUNAN,
  ItemSpriteSheet.WAND_HOLLY,
  ItemSpriteSheet.RING_DIAMOND,
  ItemSpriteSheet.RATION,
  ItemSpriteSheet.SKELETON_KEY,
  ItemSpriteSheet.AMULET,
];

function page(): string {
  const { width, height } = PREVIEW_IMAGE;
  // tiles0.png 一行 16 块，第 2 块是地面。
  const floor = piece('tiles0.png', [16, 0, 16, 16], 6);
  const tiles = floor.repeat(Math.ceil(width / 96) * Math.ceil(height / 96));
  return `<!doctype html><meta charset="utf-8"><style>
    * { margin: 0; box-sizing: border-box; }
    body { width: ${width}px; height: ${height}px; overflow: hidden; color: #fff; }
    .floor { position: absolute; width: ${Math.ceil(width / 96) * 96}px; line-height: 0; font-size: 0; }
    span { display: inline-block; image-rendering: pixelated; background-repeat: no-repeat; }
    main { position: relative; width: 100%; height: 100%; display: flex; flex-direction: column; align-items: center;
      justify-content: center; gap: 24px; background: rgb(0 0 0 / 60%); }
    p { font: bold 40px/1.2 ui-monospace, Menlo, monospace; letter-spacing: 2px; }
    div { display: flex; align-items: flex-end; gap: 24px; }
  </style><section class="floor">${tiles}</section><main>
    ${piece('banners.png', [0, 0, 128, 70], 4)}
    <p>Anthology · Web Edition</p>
    <div>${CREATURES.map(([sheet, rect]) => piece(sheet, rect, 5)).join('')}</div>
    <div>${ITEMS.map((index) => piece('items.png', item(index), 4)).join('')}</div>
  </main>`;
}

const browser = await chromium.launch({ channel: wantsBundled() ? 'chromium' : 'chrome' });
try {
  const tab = await browser.newPage({ viewport: PREVIEW_IMAGE });
  await tab.setContent(page(), { waitUntil: 'load' });
  const file = join(root, 'public', PREVIEW_IMAGE.file);
  await tab.screenshot({ path: file });
  console.log(`写了 public/${PREVIEW_IMAGE.file}，${statSync(file).size} 字节`);
} finally {
  await browser.close();
}
