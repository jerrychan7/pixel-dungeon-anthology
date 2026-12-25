// 页面里每个图块从大图上切到的像素，和从原版图片上按图块位置切到的完全一样。新写的。

import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { expect, test } from 'vitest';
import type { RawImage } from '../../src/shared/encode-png.ts';
import { decodeWebp } from '../../src/shared/webp.ts';
import { decodePng } from '../lib/bitmap-font/png.ts';
import { spriteAtlas } from './atlas.ts';
import { spriteStyleOf } from './built.ts';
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
  const site = builder.generate();
  const style = spriteStyleOf(site.files.get(module.STYLESHEET) ?? '');
  expect(style.problems).toEqual([]);
  const checked = new Set<string>();
  const used = new Set<string>();
  for (const { html } of site.pages) {
    for (const [, name = ''] of html.matchAll(/class="sprite ([a-z0-9-]+)/g)) {
      used.add(name);
    }
  }
  expect([...used].filter((name) => !style.rules.has(name))).toEqual([]);
  for (const name of used) {
    const rule = style.rules.get(name);
    if (rule === undefined) continue;
    const { x, y, width, height } = rule;
    const shown = cut(whole, rule.left + x, rule.top + y, width, height);
    const wanted = cut(sheet(rule.sheet), x, y, width, height);
    checked.add(rule.sheet);
    expect([name, Buffer.from(shown).equals(wanted)]).toEqual([name, true]);
    // 透明的图块说明位置算错了。
    expect([name, shown.some((value) => value !== 0)]).toEqual([name, true]);
  }
  expect(checked.size).toBeGreaterThan(30);
});
