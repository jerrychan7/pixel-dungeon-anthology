// 站点地图里是首页、游戏页和生成器说收录的页面。

import { expect, test } from 'vitest';
import { pageUrl, SITE_URL } from '../../src/shared/project-url.ts';
import { sitemapXml } from './sitemap.ts';

test('只写收录的页面，首页和游戏页一直在', () => {
  const xml = sitemapXml([
    { url: pageUrl('wiki/original/'), indexed: true },
    { url: pageUrl('wiki/original/ja/'), indexed: false },
  ]);
  expect([...xml.matchAll(/<loc>([^<]*)<\/loc>/g)].map((match) => match[1])).toEqual([
    SITE_URL,
    `${SITE_URL}original/`,
    `${SITE_URL}wiki/original/`,
  ]);
});
