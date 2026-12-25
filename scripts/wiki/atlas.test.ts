// 页面里每个图块从大图上切到的像素，和从原版图片上按图块位置切到的完全一样。新写的。

import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { expect, test } from 'vitest';
import type { RawImage } from '../../src/shared/encode-png.ts';
import { decodeWebp } from '../../src/shared/webp.ts';
import { decodePng } from '../lib/bitmap-font/png.ts';
import { spriteAtlas } from './atlas.ts';
import { loadSite } from './load.ts';

const root = fileURLToPath(new URL('../..', import.meta.url)).replace(/[/\\]$/, '');

function cut({ width, data }: RawImage, x: number, y: number, w: number, h: number): Uint8Array {
  const out = new Uint8Array(w * h * 4);
  for (let line = 0; line < h; line += 1) {
    const from = ((y + line) * width + x) * 4;
    out.set(data.subarray(from, from + w * 4), line * w * 4);
  }
  return out;
}

test('首页和各分类页里的图块切到的就是原版图片里那一块', { timeout: 300_000 }, async () => {
  const module = await loadSite(root);
  const { atlas, image } = await spriteAtlas(root);
  const whole = decodeWebp(image);
  const builder = module.createSite({
    languages: [{ code: 'en' }],
    siteUrl: 'https://example.test/',
    atlas,
  });
  const sheets = new Map<string, RawImage>();
  const sheet = (name: string): RawImage => {
    const known =
      sheets.get(name) ??
      decodePng(readFileSync(join(root, 'assets/original/pixel-dungeon', name)));
    sheets.set(name, known);
    return known;
  };
  const style =
    /data-sheet="([^"]*)"[^>]*?style="width:(\d+)px;height:(\d+)px;[^"]*?background-position:-(\d+)px -(\d+)px;background-size:(\d+)px/g;
  const checked = new Set<string>();
  for (const { html } of builder.generate().pages) {
    for (const [, name = '', ...numbers] of html.matchAll(style)) {
      const [width = 0, height = 0, x = 0, y = 0, full = 0] = numbers.map(Number);
      const scale = full / atlas.width;
      const [left = 0, top = 0] = atlas.images[name] ?? [];
      const [w, h] = [width / scale, height / scale];
      const shown = cut(whole, x / scale, y / scale, w, h);
      const wanted = cut(sheet(name), x / scale - left, y / scale - top, w, h);
      checked.add(name);
      expect([name, x, y, Buffer.from(shown).equals(wanted)]).toEqual([name, x, y, true]);
      // 透明的图块说明位置算错了。
      expect([name, x, y, shown.some((value) => value !== 0)]).toEqual([name, x, y, true]);
    }
  }
  expect(checked.size).toBeGreaterThan(30);
});
