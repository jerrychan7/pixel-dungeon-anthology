import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { beforeAll, expect, test } from 'vitest';
import { SHEET_SIZES } from '../../../src/content/sheets.ts';
import { type AtlasManifest, parseAtlasManifest } from '../../../src/shared/atlas.ts';
import { decodeWebp } from '../../../src/shared/webp.ts';
import { imageNames } from '../../../src/ui/image-names.ts';
import { decodePng } from '../bitmap-font/png.ts';
import { atlas } from './atlas.ts';
import { ORIGINAL_ASSETS, sourceFiles } from './original.ts';

let manifest: AtlasManifest;
let webp: Buffer;

beforeAll(async () => {
  const outputs = await atlas().generate();
  manifest = parseAtlasManifest(JSON.parse(String(outputs.get('original-assets/atlas.json'))));
  webp = outputs.get(`original-assets/${manifest.image}`) ?? Buffer.alloc(0);
});

test('所有原图都在表里，游戏要载入的图一张不缺，SHEET_SIZES 写的尺寸正确', () => {
  expect(Object.keys(manifest.images).toSorted()).toEqual(sourceFiles(ORIGINAL_ASSETS, '.png'));
  expect(imageNames().filter((name) => manifest.images[name] === undefined)).toEqual([]);
  for (const [name, size] of Object.entries(SHEET_SIZES)) {
    expect(manifest.images[name]?.slice(2), name).toEqual(size);
  }
});

test('体积和 cwebp 编出的差不多，归它的路径它认得', () => {
  expect(webp.length).toBeLessThan(140_000);
  expect(atlas().owns(`original-assets/${manifest.image}`)).toBe(true);
  expect(atlas().owns('original-assets/items.png')).toBe(false);
});

// 用另一套解码（页面后备用的脚本解码器和生成字体用的 PNG 解码）核对，不依赖编码用的库。
test('大图里的像素和原图相同', () => {
  const sheet = decodeWebp(webp);
  let compared = 0;
  for (const [name, [x, y, width, height]] of Object.entries(manifest.images)) {
    const file = readFileSync(join(ORIGINAL_ASSETS, name));
    // 这个解码器只认 RGBA；第 26 个字节是颜色类型。
    if (file[25] !== 6) {
      continue;
    }
    const original = decodePng(file);
    for (let line = 0; line < height; line += 1) {
      const from = ((y + line) * sheet.width + x) * 4;
      const row = Buffer.from(sheet.data.subarray(from, from + width * 4));
      expect(row.equals(original.data.subarray(line * width * 4, (line + 1) * width * 4))).toBe(
        true,
      );
    }
    compared += 1;
  }
  expect(compared).toBeGreaterThan(70);
});

test('同样的源图生成同样的字节', async () => {
  const again = await atlas().generate();

  expect(again.get(`original-assets/${manifest.image}`)).toEqual(webp);
});
