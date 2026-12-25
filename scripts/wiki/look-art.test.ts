// 样式表里直接写着的几块图和原版图片逐像素相同。sharp 装不上的机器上跳过。

import { createRequire } from 'node:module';
import { describe, expect, it } from 'vitest';
import { readStyle } from '../../src/wiki/layout/style/index.ts';
import { cut, PIECES } from './look-art.ts';

const has = (name: string): boolean => {
  try {
    createRequire(import.meta.url).resolve(name);
    return true;
  } catch {
    return false;
  }
};

describe.skipIf(!has('sharp'))('样式表里的图', () => {
  const stored = new Map(
    [...readStyle('art').matchAll(/--([\w-]+): url\('data:image\/webp;base64,([^']+)'\)/g)].map(
      ([, name = '', data = '']) => [name, Buffer.from(data, 'base64')],
    ),
  );

  it('存着的正好是列出的那几块', () => {
    expect([...stored.keys()].toSorted()).toEqual(Object.keys(PIECES).toSorted());
  });

  it.each(Object.entries(PIECES))('%s 和原图相同', async (name, piece) => {
    const { default: sharp } = await import('sharp');
    const pixels = async (image: { raw(): { toBuffer(): Promise<Buffer> } }) =>
      image.raw().toBuffer();
    const mine = await pixels(sharp(stored.get(name)).ensureAlpha());
    const original = await pixels(await cut(piece));
    // 全透明的像素下面是什么颜色不管。
    const seen = (data: Buffer): number[] =>
      [...data].map((value, i) => (data[i - (i % 4) + 3] === 0 ? 0 : value));
    expect(seen(mine)).toEqual(seen(original));
  });
});
