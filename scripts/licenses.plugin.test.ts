import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join, posix, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { expect, test } from 'vitest';
import { LICENSE_GROUPS, PROJECT_LICENSE } from '../src/shared/license-list.ts';
import { LICENSES_PATH, SOURCE_URL, sourceUrl } from '../src/shared/project-url.ts';
import { licenseFiles, publishedLinks } from './licenses.plugin.ts';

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

/** 产物里全部的许可文件：打包插件写出的，和 public/licenses/ 下原样复制的。 */
function publishedFiles(): string[] {
  const directory = join(root, 'public');
  const copied = readdirSync(join(directory, 'licenses'), {
    recursive: true,
    withFileTypes: true,
  })
    .filter((entry) => entry.isFile() && entry.name !== '.DS_Store')
    .map((entry) => relative(directory, join(entry.parentPath, entry.name)).split(sep).join('/'));
  return [...licenseFiles(root).keys(), ...copied];
}

test('游戏里的许可清单和产物里的许可文件对得上', () => {
  const listed = new Set(
    [...LICENSE_GROUPS.flatMap((group) => group.entries), PROJECT_LICENSE].map((e) => e.file),
  );
  // 完整记录不是某一项的许可原文，窗口最后单独给链接。
  listed.add(LICENSES_PATH);
  const published = publishedFiles();
  expect(
    [...listed].filter((file) => !published.includes(file)),
    '清单里写了、产物里没有的文件',
  ).toEqual([]);
  expect(
    published.filter((file) => !listed.has(file)),
    '产物里有、清单里没有的文件：在 src/shared/license-list.ts 里加一项',
  ).toEqual([]);
});

test('发布版的许可记录和源码链接指向打包用的标签，没有标签时指向默认的地方', () => {
  const link = '[脚本](../scripts/licenses.plugin.ts)';
  expect(publishedLinks(link)).toBe(`[脚本](${SOURCE_URL}/blob/main/scripts/licenses.plugin.ts)`);
  expect(publishedLinks(link, 'v1.2.3')).toBe(
    `[脚本](${SOURCE_URL}/blob/v1.2.3/scripts/licenses.plugin.ts)`,
  );
  expect(sourceUrl(undefined)).toBe(SOURCE_URL);
  expect(sourceUrl('')).toBe(SOURCE_URL);
  expect(sourceUrl('v1.2.3')).toBe(`${SOURCE_URL}/tree/v1.2.3`);
});
