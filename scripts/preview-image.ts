// 画分享链接时显示的那张图 public/preview.webp。新写的。手工运行：node scripts/preview-image.ts
// 图用原版的素材拼成：游戏的标题、四个职业、几种怪物和物品，铺在下水道的地面上。图上的字和首页的英文一样，
// 用原版的位图字体。字和图都按整数倍放大，不做平滑。存成无损 WebP。改了这里以后重新运行，看过图再提交。大小和文件名在 src/shared/preview-image.ts。

import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { chromium, type Page } from 'playwright';
import { ItemSpriteSheet } from '../src/content/ItemSpriteSheet.ts';
import { FONT_SHEETS } from '../src/shared/bitmap-font.ts';
import { PREVIEW_IMAGE } from '../src/shared/preview-image.ts';
import { buildWoff2 } from './lib/bitmap-font/woff2.ts';
import { findEncoder } from './lib/generated-assets/encoder.ts';
import { decodeInPage, smallestWebp } from './lib/smallest-webp.ts';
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

// 怪物和物品只放头几层见得到的：含剧透的页面分享时也用这张图。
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
  ['swarm.png', [0, 0, 16, 16]],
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
  ItemSpriteSheet.GOLD,
];

/** 图上标题横幅下面那一行字在间隔点两边的部分，和整行放大几倍。 */
const TITLE = ['Anthology ', ' Web Edition'] as const;
const TITLE_SCALE = 4;
/** 原版的字体图里没有间隔点「·」，把句号抬高这么多个图上像素来画。 */
const DOT_RAISE = 4;

// 首页的英文用原版的位图字体，这里用同一个生成函数把最大的那张字体图做成网页字体。在画布上按字体图
// 本来的像素大小写字，裁掉四周空白，再按整数倍放大；直接用大字号写字的话，浏览器会给笔画边缘做平滑。
// 写成文本，免得类型检查按 Node 去解析浏览器的接口。
async function drawTitle(tab: Page): Promise<void> {
  const sheet = FONT_SHEETS.font3x;
  const png = readFileSync(join(root, 'assets/original/pixel-dungeon', `${sheet.name}.png`));
  const woff2 = buildWoff2(png, sheet).toString('base64');
  const [before, after] = TITLE;
  await tab.evaluate(`(async () => {
    const font = new FontFace('title', 'url(data:font/woff2;base64,${woff2})');
    document.fonts.add(await font.load());
    const source = document.createElement('canvas');
    source.width = 400;
    source.height = ${sheet.height * 2};
    const context = source.getContext('2d', { willReadFrequently: true });
    context.font = '${sheet.base}px title';
    context.fillStyle = '#fff';
    let at = 2;
    for (const [text, raise] of ${JSON.stringify([
      [before, 0],
      ['.', DOT_RAISE],
      [after, 0],
    ])}) {
      context.fillText(text, at, ${sheet.height + sheet.baseLine} - raise);
      at += context.measureText(text).width;
    }
    const image = context.getImageData(0, 0, source.width, source.height);
    let left = source.width, top = source.height, right = 0, bottom = 0;
    for (let i = 3; i < image.data.length; i += 4) {
      if (image.data[i] === 0) continue;
      // 字体图本身只有不透明和一个半透明（128）的像素；别的值说明浏览器给边缘做了平滑。
      if (![128, 255].includes(image.data[i])) throw new Error('图上的字被浏览器做了平滑。');
      const x = ((i - 3) / 4) % source.width, y = Math.floor((i - 3) / 4 / source.width);
      left = Math.min(left, x); right = Math.max(right, x + 1);
      top = Math.min(top, y); bottom = Math.max(bottom, y + 1);
    }
    const title = document.querySelector('canvas');
    title.width = right - left;
    title.height = bottom - top;
    title.getContext('2d').putImageData(image, -left, -top);
    title.style.width = title.width * ${TITLE_SCALE} + 'px';
    title.style.height = title.height * ${TITLE_SCALE} + 'px';
  })()`);
}

/** 有哪一块没落在整数像素上。 */
const offPixel = (tab: Page): Promise<number> =>
  tab.evaluate<number>(
    `[...document.querySelectorAll('span, canvas')].filter((one) => {
       const { x, y } = one.getBoundingClientRect();
       return !Number.isInteger(x) || !Number.isInteger(y);
     }).length`,
  );

function page(): string {
  const { width, height } = PREVIEW_IMAGE;
  // tiles0.png 一行 16 块，第 2 块是地面。
  const floor = piece('tiles0.png', [16, 0, 16, 16], 6);
  const tiles = floor.repeat(Math.ceil(width / 96) * Math.ceil(height / 96));
  return `<!doctype html><meta charset="utf-8"><style>
    * { margin: 0; box-sizing: border-box; }
    body { width: ${width}px; height: ${height}px; overflow: hidden; color: #fff; }
    .floor { position: absolute; width: ${Math.ceil(width / 96) * 96}px; line-height: 0; font-size: 0; }
    span, canvas { image-rendering: pixelated; }
    span { display: inline-block; background-repeat: no-repeat; }
    main { position: relative; width: 100%; height: 100%; display: flex; flex-direction: column; align-items: center;
      justify-content: center; gap: 24px; background: rgb(0 0 0 / 60%); }
    div { display: flex; align-items: flex-end; gap: 24px; }
  </style><section class="floor">${tiles}</section><main>
    ${piece('banners.png', [0, 0, 128, 70], 4)}
    <canvas></canvas>
    <div>${CREATURES.map(([sheet, rect]) => piece(sheet, rect, 5)).join('')}</div>
    <div>${ITEMS.map((index) => piece('items.png', item(index), 4)).join('')}</div>
  </main>`;
}

const encoder = findEncoder();
if (encoder instanceof Error) {
  throw encoder;
}
const browser = await chromium.launch({ channel: wantsBundled() ? 'chromium' : 'chrome' });
try {
  const tab = await browser.newPage({ viewport: PREVIEW_IMAGE });
  await tab.setContent(page(), { waitUntil: 'load' });
  await drawTitle(tab);
  const moved = await offPixel(tab);
  if (moved > 0) {
    throw new Error(`有 ${moved} 块图没落在整数像素上。`);
  }
  const png = await tab.screenshot();
  const webp = await smallestWebp(encoder, { ...(await decodeInPage(tab, png)), png });
  writeFileSync(join(root, 'public', PREVIEW_IMAGE.file), webp);
  console.log(`写了 public/${PREVIEW_IMAGE.file}，${webp.length} 字节`);
} finally {
  await browser.close();
}
