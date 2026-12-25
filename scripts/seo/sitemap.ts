// sitemap.xml 的内容：让搜索引擎收录的全部页面。新写的。做法见 docs/architecture/wiki-seo.md。
// 只写 <loc>。各语言版本的列表只写在页面里；priority、changefreq 各家不看；打包时间不能当 lastmod 写。

import { pageUrl, type PageUrl } from '../../src/shared/project-url.ts';
import { PAGES } from '../pages.plugin.ts';

export const SITEMAP_FILE = 'sitemap.xml';

/** 首页和游戏页的网址。它们是手写的 HTML 文件，一直收录。 */
export const SITE_PAGE_URLS: readonly PageUrl[] = Object.values(PAGES).map((file) =>
  pageUrl(file.replace(/index\.html$/, '')),
);

/** pages 是 wiki 生成器给出的全部页面，只写进收录的。 */
export function sitemapXml(
  pages: readonly { readonly url: PageUrl; readonly indexed: boolean }[],
): string {
  const urls = [...SITE_PAGE_URLS, ...pages.filter((one) => one.indexed).map((one) => one.url)];
  const escape = (url: string): string => url.replaceAll('&', '&amp;').replaceAll('<', '&lt;');
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls.map((url) => `<url><loc>${escape(url)}</loc></url>`),
    '</urlset>',
    '',
  ].join('\n');
}
