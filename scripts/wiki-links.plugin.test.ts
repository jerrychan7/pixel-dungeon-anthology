// 游戏里 wiki 链接的表和打包时的检查。

import { describe, expect, test } from 'vitest';
import { LANGUAGE_CODES } from '../src/shared/languages.ts';
import { wikiPath } from '../src/shared/wiki-path.ts';
import { isPage, PAGES, pagePath, routes } from '../src/wiki/core/pages.ts';
import { checkGameLinks, wikiLinkTable } from './wiki-links.plugin.ts';

const table = wikiLinkTable();

// 只带表里要的锚点的假页面。真的页面由打包时的 wikiOutput 查。
const pages = routes(LANGUAGE_CODES).map(({ path }) => ({
  path: `${path}index.html`,
  html: Object.values(table)
    .map((link) => link.split('#'))
    .filter(([page, anchor]) => anchor !== undefined && path.endsWith(`/${page}/`))
    .map(([, anchor]) => `<h2 id="${anchor}"></h2>`)
    .join(''),
}));

describe('游戏里的 wiki 链接', () => {
  test('地址和生成页面的一致', () => {
    for (const language of LANGUAGE_CODES) {
      for (const page of Object.keys(PAGES).filter(isPage)) {
        if (page.startsWith('mechanics/')) {
          continue;
        }
        expect(wikiPath(language, page)).toBe(pagePath(page, language));
      }
    }
  });

  test('每一页和锚点都在时没有问题', () => {
    expect(checkGameLinks(pages)).toEqual([]);
  });

  test('锚点改了名、页面少了，检查报出每种语言', () => {
    const renamed = pages.map(({ path, html }) => ({
      path,
      html: html.replace('id="short-sword"', 'id="shortsword"'),
    }));
    expect(checkGameLinks(renamed)).toHaveLength(LANGUAGE_CODES.length);
    expect(checkGameLinks(renamed)[0]).toContain('weapons/#short-sword');
    const missing = pages.filter(({ path }) => !path.endsWith('/ja/rings/index.html'));
    expect(checkGameLinks(missing)).toEqual([
      '游戏里的链接指到的页面不存在：wiki/original/ja/rings/',
    ]);
  });
});
