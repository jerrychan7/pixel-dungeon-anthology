// 语言按钮的图标切自 espd 图标图的哪一块。新写的。

import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { expect, test } from 'vitest';
import { cropIcon, ICON_SOURCE } from './language-icon.plugin.ts';
import { decodePng } from './lib/bitmap-font/png.ts';

test('源文件和许可记录里的校验值一致', () => {
  const sha256 = createHash('sha256').update(readFileSync(ICON_SOURCE)).digest('hex');
  const record = readFileSync(new URL('../docs/licenses.md', import.meta.url), 'utf8');
  expect(record).toContain(`\`${sha256}\``);
});

test('切出 16×16，有画面的部分是左上角起向下 2 像素的 12×9', () => {
  const icon = cropIcon(decodePng(readFileSync(ICON_SOURCE)));
  const opaque: [number, number][] = [];
  for (let y = 0; y < icon.height; y += 1) {
    for (let x = 0; x < icon.width; x += 1) {
      if (icon.data[(y * icon.width + x) * 4 + 3] !== 0) {
        opaque.push([x, y]);
      }
    }
  }
  const xs = opaque.map(([x]) => x);
  const ys = opaque.map(([, y]) => y);
  expect([icon.width, icon.height]).toEqual([16, 16]);
  expect([Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)]).toEqual([
    0, 2, 11, 10,
  ]);
});
