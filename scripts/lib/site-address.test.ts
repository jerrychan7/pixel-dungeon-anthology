// 网站地址只在 src/shared/project-url.ts 写一次；打包产物里的网址检查能发现问题。

import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { expect, test } from 'vitest';
import { SITE_URL } from '../../src/shared/project-url.ts';
import { addressProblems, fillSite } from './site-address.ts';

const root = join(import.meta.dirname, '../..');

test('进版本库的文件里，除了 project-url.ts 和文档，没有写网站的域名', () => {
  const { host } = new URL(SITE_URL);
  const files = execFileSync('git', ['ls-files', '-z'], { cwd: root, encoding: 'utf8' })
    .split('\0')
    .filter((file) => file !== '' && file !== 'src/shared/project-url.ts')
    .filter((file) => !file.endsWith('.md') && !file.startsWith('docs/'));
  expect(files).toContain('index.html');
  // 刚删掉、还没提交删除的文件读不到，跳过。
  const written = files.filter((file) => {
    try {
      return readFileSync(join(root, file), 'utf8').includes(host);
    } catch {
      return false;
    }
  });
  expect(written).toEqual([]);
});

test('产物里没换掉的占位符、开头不对的网址和不对的 canonical 都列出来', () => {
  const directory = mkdtempSync(join(tmpdir(), 'pd-address-'));
  const { origin, host } = new URL(SITE_URL);
  try {
    writeFileSync(
      join(directory, 'index.html'),
      fillSite('<link rel="canonical" href="__SITE_URL__" />'),
    );
    writeFileSync(join(directory, 'other.html'), `${SITE_URL}a https://${host}.else.test/`);
    expect(addressProblems(directory)).toEqual([]);

    writeFileSync(join(directory, 'index.html'), '__SITE_PATH__');
    writeFileSync(join(directory, 'other.html'), `<a href="${origin}/elsewhere/">`);
    expect(addressProblems(directory).toSorted()).toEqual([
      `index.html: canonical 应当是 ${SITE_URL}`,
      'index.html: 占位符 __SITE_PATH__ 没有换掉',
      `other.html: 网址 ${origin}/elsewhere/ 的开头不是 ${SITE_URL}`,
    ]);
  } finally {
    rmSync(directory, { recursive: true, force: true });
  }
});
