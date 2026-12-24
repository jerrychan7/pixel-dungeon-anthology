import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { expect, test } from 'vitest';
import { decodePng, type Image } from '../bitmap-font/png.ts';
import { ICON_BACKGROUND, ICONS, siteIcons } from './icons.ts';

const ROOT = fileURLToPath(new URL('../../..', import.meta.url));
const read = (file: string): string => readFileSync(join(ROOT, file), 'utf8');

const found = (all: Map<string, Image>, path: string): Image => {
  const image = all.get(path);
  if (image === undefined) throw new Error(`没有生成 ${path}`);
  return image;
};

const images = async (): Promise<Map<string, Image>> => {
  const outputs = await siteIcons().generate();
  return new Map([...outputs].map(([path, content]) => [path, decodePng(content)]));
};

test('每张图的边长和清单一致；写了底色的不透明，没写的保留透明', async () => {
  const all = await images();
  expect([...all.keys()]).toEqual(ICONS.map(({ path }) => path));
  for (const { path, size, background } of ICONS) {
    const image = found(all, path);
    expect([image.width, image.height]).toEqual([size, size]);
    const alphas = new Set(image.data.filter((_, at) => at % 4 === 3));
    expect(alphas.has(0)).toBe(background === undefined);
    if (background !== undefined) expect([...alphas]).toEqual([255]);
  }
});

test('放大时不插值：每个原像素是一个同色的方块', async () => {
  const all = await images();
  for (const { path, size, scale } of ICONS) {
    const { data } = found(all, path);
    const margin = (size - 32 * scale) / 2;
    expect(Number.isInteger(margin)).toBe(true);
    const pixel = (x: number, y: number): number => data.readUInt32BE((y * size + x) * 4);
    let different = 0;
    for (let y = 0; y < 32 * scale; y += 1) {
      for (let x = 0; x < 32 * scale; x += 1) {
        const corner = pixel(margin + x - (x % scale), margin + y - (y % scale));
        if (pixel(margin + x, margin + y) !== corner) different += 1;
      }
    }
    expect(different).toBe(0);
  }
});

test('可裁成圆形的那份，宝箱整个在直径为边长 80% 的圆里', async () => {
  const image = found(await images(), 'icons/maskable-512.png');
  const background = image.data.readUInt32BE(0);
  let farthest = 0;
  for (let y = 0; y < 512; y += 1) {
    for (let x = 0; x < 512; x += 1) {
      if (image.data.readUInt32BE((y * 512 + x) * 4) !== background) {
        farthest = Math.max(farthest, Math.hypot(x + 0.5 - 256, y + 0.5 - 256));
      }
    }
  }
  expect(farthest).toBeGreaterThan(0);
  expect(farthest).toBeLessThanOrEqual(512 * 0.4);
});

test('manifest 和各页面引用的图标都能生成，颜色和不透明图标的底色一致', () => {
  const manifest: unknown = JSON.parse(read('public/manifest.webmanifest'));
  expect(manifest).toMatchObject({
    theme_color: ICON_BACKGROUND,
    background_color: ICON_BACKGROUND,
    icons: ICONS.filter(({ path }) => /app-|maskable-/.test(path)).map(({ path, size }) => ({
      src: path,
      sizes: `${size}x${size}`,
    })),
  });
  for (const [file, up] of [
    ['index.html', ''],
    ['original/index.html', '../'],
  ] as const) {
    const html = read(file);
    const linked = [...html.matchAll(/href="((?:\.\.\/)*icons\/[^"]+)"/g)].map(([, path]) => path);
    expect(linked).toEqual([`${up}icons/favicon-32.png`, `${up}icons/apple-touch-180.png`]);
    expect(html).toContain(`<meta name="theme-color" content="${ICON_BACKGROUND}" />`);
  }
});
