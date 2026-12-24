// wikiProblems 在有毛病的产物上报得出来。

import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { afterAll, beforeAll, expect, test } from 'vitest';
import { LIMITS, wikiProblems } from './built.ts';

const site = mkdtempSync(join(tmpdir(), 'pd-wiki-built-'));

function write(path: string, content: string): void {
  mkdirSync(dirname(join(site, path)), { recursive: true });
  writeFileSync(join(site, path), content);
}

beforeAll(() => {
  write('index.html', '');
  write('assets/original-abc.js', '');
  write(
    'wiki/index.html',
    [
      '<link rel="canonical" href="https://elsewhere.test/wiki/">',
      '<a href="original/">有</a>',
      '<a href="original/#none">锚点不在</a>',
      '<a href="missing/">页面不在</a>',
      '<a href="/pixel-dungeon-anthology/">从域名根写起</a>',
      '<script src="../assets/original-abc.js"></script>',
    ].join('\n'),
  );
  write('wiki/original/index.html', '<a href="../../">首页</a><h2 id="some">有</h2>');
  write('fonts/wiki-title-en.0123456789.woff2', 'x'.repeat(LIMITS.font + 1));
  write('sw.js', 'serviceWorker(self, {"files":[{"path":"wiki/index.html"}]});');
});

afterAll(() => {
  rmSync(site, { recursive: true, force: true });
});

test('死链接、缺页、错地址、用游戏的文件、超大小、进离线清单都报', () => {
  const problems = wikiProblems(site).join('\n');
  for (const wanted of [
    'original/#none 指到的锚点不存在',
    'missing/ 指到的文件不存在',
    '/pixel-dungeon-anthology/ 指到了部署根外面',
    '../assets/original-abc.js 用到了不属于 wiki 的文件',
    'canonical 是 https://elsewhere.test/wiki/',
    'wiki/index.html：没有回网站首页的链接',
    '缺 wiki/original/potions/index.html',
    'fonts/wiki-title-en.0123456789.woff2 有',
    'sw.js 的清单里有 wiki/index.html',
  ]) {
    expect(problems).toContain(wanted);
  }
});
