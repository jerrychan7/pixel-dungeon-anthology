import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { beforeAll, describe, expect, test } from 'vitest';
import { SHEET_SIZES } from '../../../src/content/sheets.ts';
import { type AtlasManifest, parseAtlasManifest } from '../../../src/shared/atlas.ts';
import { decodeWebp } from '../../../src/shared/webp.ts';
import { imageNames } from '../../../src/ui/image-names.ts';
import { decodePng } from '../bitmap-font/png.ts';
import { atlas } from './atlas.ts';
import { findEncoder, INSTALL_HELP } from './encoder.ts';
import { ORIGINAL_ASSETS, sourceFiles } from './original.ts';

const noSharp = (): never => {
  throw new Error('载入不了');
};
const encoder = findEncoder();
test.runIf(encoder === null)('说明跳过了什么', () => {
  console.log('跳过：sharp 和 cwebp 都没有，不测大图的生成。');
});

test('sharp 和 cwebp 都没有时报安装办法', async () => {
  const path = process.env['PATH'];
  process.env['PATH'] = '';
  try {
    const none = findEncoder(noSharp);
    expect(none).toBeNull();
    await expect(atlas(ORIGINAL_ASSETS, none).generate()).rejects.toThrow(INSTALL_HELP);
  } finally {
    process.env['PATH'] = path;
  }
});

describe.skipIf(encoder === null)('生成的大图', () => {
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

  test('归它的路径它认得，体积没有变大', () => {
    expect(webp.length).toBeLessThan(133_000);
    expect(atlas().owns(`original-assets/${manifest.image}`)).toBe(true);
    expect(atlas().owns('original-assets/items.png')).toBe(false);
  });

  test('大图里的像素和原图逐字节相同，连透明像素下的颜色', () => {
    const sheet = decodeWebp(webp);
    for (const [name, [x, y, width, height]] of Object.entries(manifest.images)) {
      const original = decodePng(readFileSync(join(ORIGINAL_ASSETS, name))).data;
      const cut = Buffer.alloc(width * height * 4);
      for (let line = 0; line < height; line += 1) {
        const from = ((y + line) * sheet.width + x) * 4;
        cut.set(sheet.data.subarray(from, from + width * 4), line * width * 4);
      }
      expect(cut.equals(original), name).toBe(true);
    }
  });

  // 只在 sharp 和 cwebp 都有的机器上能比。
  test.skipIf(findEncoder(noSharp) === null)('cwebp 那条路编出的字节相同', async () => {
    const fallback = findEncoder(noSharp);
    expect(fallback?.id).toBe(encoder?.id);
    const outputs = await atlas(ORIGINAL_ASSETS, fallback).generate();

    expect(outputs.get(`original-assets/${manifest.image}`)).toEqual(webp);
  });
});
