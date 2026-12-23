// 图片贴图、放大和合批。约定测试测不到这些。

import { AtlasImages } from '../../src/platform/atlas-images';
import { browserAtlas } from '../../src/platform/browser-images';
import type { Renderer } from '../../src/render/Renderer';
import { ASSET_PATH } from '../../src/ui/asset-path';
import * as page from './support';

const { check, note, pixel, near, quad, image, solid, plain, gl } = page;

async function transparentPixels(): Promise<void> {
  // 一个藏着颜色的透明像素，一个半透明像素。
  await page.addImage('t.png', 2, [255, 0, 255, 0, 200, 100, 50, 128]);
  const renderer = page.fresh();
  const texture = image('t.png', 2, 1);
  page.begin(renderer, 20, 20);
  quad(renderer, texture, 20, 10);
  quad(renderer, texture, 20, 10, { y: 10, color: { ...plain, am: -1, aa: 1 } });
  renderer.endFrame();
  check('图片：透明像素看不见', near(pixel(5, 5), [0, 0, 0]), pixel(5, 5).join());
  check('图片：半透明像素只乘一次透明度', near(pixel(15, 5), [100, 50, 25]), pixel(15, 5).join());
  check('图片：透明度取反后，原来透明的像素是黑色', near(pixel(5, 15), [0, 0, 0]));
}

function missingImage(): void {
  const renderer = page.fresh();
  page.begin(renderer, 8, 8);
  let message = '';
  try {
    quad(renderer, image('missing.png', 1, 1), 1, 1);
  } catch (error) {
    message = String(error);
  }
  renderer.endFrame();
  check('图片没有载入时抛错', message.includes('missing.png'), message);
}

// 二维画布读出来的值：不透明像素是原值，可以拿来比；半透明像素有舍入，不比。
async function decodedByBrowser(blob: Blob, width: number, height: number) {
  const context = page.present(
    new OffscreenCanvas(width, height).getContext('2d', { willReadFrequently: true }),
  );
  context.drawImage(await createImageBitmap(blob), 0, 0);
  return context.getImageData(0, 0, width, height).data;
}

function compare(got: Uint8Array, want: Uint8ClampedArray, width: number, height: number) {
  const count = { opaque: 0, clear: 0, wrong: 0 };
  for (let i = 0; i < width * height; i += 1) {
    const alpha = want[i * 4 + 3];
    if (alpha !== 255 && alpha !== 0) {
      continue;
    }
    count[alpha === 0 ? 'clear' : 'opaque'] += 1;
    // 读回来的行从下到上。
    const at = ((height - 1 - Math.floor(i / width)) * width + (i % width)) * 4;
    const same = [0, 1, 2].every((k) => got[at + k] === (alpha === 0 ? 0 : want[i * 4 + k]));
    count.wrong += same ? 0 : 1;
  }
  return count;
}

async function originalAsset(): Promise<void> {
  const atlas = new AtlasImages(
    (file) => `${import.meta.env.BASE_URL}${ASSET_PATH}${file}`,
    browserAtlas,
  );
  const bitmap = await atlas.decode('items.png');
  const blob = await (await fetch(atlas.url('items.png'))).blob();
  page.images.set('items.png', bitmap);
  const { width, height } = bitmap;
  const renderer = page.fresh();
  page.begin(renderer, width, height);
  quad(renderer, image('items.png', width, height), width, height);
  renderer.endFrame();
  const got = page.read(0, 0, width, height);
  const count = compare(got, await decodedByBrowser(blob, width, height), width, height);
  const passed = count.wrong === 0 && count.opaque > 0 && count.clear > 0;
  check('items.png 逐像素', passed, JSON.stringify(count));
}

// 2×2 的黑白棋盘放大 7.5 倍，每个像素只能是纯色。
async function sharpness(): Promise<void> {
  const [white, black] = [
    [255, 255, 255, 255],
    [0, 0, 0, 255],
  ] as const;
  await page.addImage('k.png', 2, [...white, ...black, ...black, ...white]);
  const renderer = page.fresh();
  page.begin(renderer, 20, 20);
  quad(renderer, image('k.png', 2, 2), 15, 15, { x: 1.3, y: 1.7 });
  renderer.endFrame();
  const got = page.read(0, 0, 20, 20);
  check(
    '放大后只有纯色',
    got.every((v, i) => i % 4 === 3 || v === 0 || v === 255),
  );
}

function capacity(renderer: Renderer): void {
  const board = image('k.png', 2, 2);
  const camera = { x: 0, y: 0, screenWidth: 64, screenHeight: 64 };
  page.begin(renderer, 64, 64);
  for (let i = 0; i < 1500; i += 1) {
    quad(renderer, solid(0xffff0000), 4, 4);
    quad(renderer, board, 4, 4);
    quad(renderer, solid(0xff00ff00), 4, 4);
    renderer.setBlend('add');
    quad(renderer, board, 4, 4);
    renderer.setBlend('normal');
    renderer.setCamera({ ...camera, matrix: [2, 0, 0, 2, 0, 0] });
  }
  renderer.endFrame();
}

function batching(): void {
  const renderer = page.fresh();
  const original = gl.drawArraysInstanced.bind(gl);
  const counts: number[] = [];
  gl.drawArraysInstanced = (mode, first, count, instances) => {
    counts.push(instances);
    original(mode, first, count, instances);
  };
  capacity(renderer);
  check(
    '同一张贴图加纯色，混合和矩阵来回换：只按缓冲容量分批',
    counts.join() === '2048,2048,1904',
    counts.join(),
  );
  counts.length = 0;
  page.begin(renderer, 64, 64);
  quad(renderer, solid(0xffff0000), 4, 4);
  quad(renderer, image('k.png', 2, 2), 4, 4);
  quad(renderer, image('t.png', 2, 1), 4, 4);
  quad(renderer, solid(0xffff0000), 4, 4);
  renderer.endFrame();
  check('换贴图才分批', counts.join() === '2,2', counts.join());
  gl.drawArraysInstanced = original;
}

function timing(): void {
  const renderer = page.fresh();
  const texture = image('k.png', 2, 2);
  const start = performance.now();
  for (let frame = 0; frame < 60; frame += 1) {
    page.begin(renderer, 1170, 2532);
    for (let i = 0; i < 3000; i += 1) {
      quad(renderer, texture, 48, 48, { x: (i * 37) % 1100, y: (i * 91) % 2400 });
    }
    renderer.endFrame();
  }
  pixel(0, 0);
  const each = (performance.now() - start) / 60;
  note(`1170×2532 画 3000 个 48 像素的四边形，每帧 ${each.toFixed(2)} 毫秒`);
}

export async function checkImages(): Promise<void> {
  await transparentPixels();
  missingImage();
  await originalAsset();
  await sharpness();
  batching();
  timing();
}
