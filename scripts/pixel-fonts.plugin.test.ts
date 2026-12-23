import { existsSync, readFileSync } from 'node:fs';
import { join, posix } from 'node:path';
import { fileURLToPath } from 'node:url';
import { expect, test } from 'vitest';
import { licenseFiles, publishedLinks } from './pixel-fonts.plugin.ts';

const root = fileURLToPath(new URL('..', import.meta.url));

test('产物里的许可记录没有断掉的相对链接', () => {
  const files = licenseFiles(root);
  const text = publishedLinks(readFileSync(join(root, 'docs/licenses.md'), 'utf8'));
  const relative = [...text.matchAll(/\]\((?![a-z]+:|#)([^)#\s]+)/g)].map(([, link = '']) =>
    posix.join('licenses', link),
  );
  expect(relative.length).toBeGreaterThan(0);
  expect(relative.filter((f) => !files.has(f) && !existsSync(join(root, 'public', f)))).toEqual([]);
});

test('列出的每个许可文件都读得到', () => {
  for (const [name, read] of licenseFiles(root)) {
    expect(read().toString().length, name).toBeGreaterThan(100);
  }
});
