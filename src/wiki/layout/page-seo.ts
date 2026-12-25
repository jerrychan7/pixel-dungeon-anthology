// 给搜索引擎看的文字：每个 wiki 页面的标题和描述。新写的。词条在 seo/i18n/。
//
// 页面的 <head> 只从这张表取文字。键按页面名列全：加了页面没有写它的标题和描述时编译不过。
// 标题和描述的长度、是否重复这些规则由打包时的检查查最后的 HTML，见 docs/architecture/wiki-seo.md。
//
// 除 home.title 和 directory.title 以外，页面上的标题还要在后面接网站名（home 是本页自己，
// 接 common['page.home']；directory 接 anthology.short），这里不写。
// {version} 是移植的原版版本号，{n} 是这一页在锚点表里的条目数（food 页是种子的个数）。

import { GAME_INFO } from '@content/game-info';
import type { LanguageCode } from '@shared/languages';
import { ANCHORS } from '../core/anchors';
import { type DraftEntry, draftText } from '../core/draft-format';
import type { PageId } from '../core/pages';
import { wikiTexts } from '../core/translations';
import { en } from './seo/i18n/en';

/** 表里的页面名：首页写作 home，wiki/ 下列出各个 wiki 的小页面写作 directory。 */
export type SeoPage = 'home' | 'directory' | Exclude<PageId, ''>;

export const pageSeo = wikiTexts('wiki/layout/seo', en) satisfies Readonly<
  Record<
    `${SeoPage}.${'title' | 'description'}` | 'anthology.full' | 'anthology.short' | 'image.alt',
    DraftEntry
  >
>;

/** {n} 数的是哪些条目：这一页的全部条目；food 页只数种子。 */
function count(page: string): number {
  return Object.entries(ANCHORS).filter(
    ([id, [owner]]) => owner === page && (page !== 'food' || id.startsWith('plants.')),
  ).length;
}

export type SeoKey = keyof typeof pageSeo;

export function isSeoKey(key: string): key is SeoKey {
  return Object.hasOwn(pageSeo, key);
}

/** 表里的一项在这种语言里的文字，占位符已经填好。 */
export function seoText(key: SeoKey, language: LanguageCode): string {
  const page = key.slice(0, key.lastIndexOf('.'));
  return draftText(pageSeo[key], language)
    .replaceAll('{version}', GAME_INFO.originalVersion)
    .replaceAll('{n}', () => String(count(page)));
}
