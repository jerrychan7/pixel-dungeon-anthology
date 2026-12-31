// wiki 页面的地址。首页、游戏里的链接和检查用它。新写的。
// 和打包时生成页面用的 src/wiki/core/pages.ts 的 pagePath 一致，scripts/wiki-links.plugin.test.ts 核对。

/**
 * 原版 wiki 里一页所在的目录，从部署根算，以 / 结尾；page 是空串时是首页。
 * 英文和测试用的语言不带语言一段，别的语言各有自己的目录。机制说明的几页只有部分语言有，这里不处理。
 */
export function wikiPath(language: string, page: string): string {
  const prefix = language === 'en' || language === 'test' ? '' : `${language}/`;
  return `wiki/original/${prefix}${page === '' ? '' : `${page}/`}`;
}

/**
 * 打包时写的清单，从部署根算：各语言的搜索数据带哈希的文件名。游戏页里的脚本靠它找到这些文件，
 * 所以它自己的名字不带哈希。开发服务器没有它。
 */
export const WIKI_MANIFEST = 'assets/wiki-manifest.json';

/** 游戏里链接上写的字。各种语言都写它，不翻译。 */
export const WIKI_LABEL = 'Wiki';
