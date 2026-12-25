// 哪些页面让搜索引擎收录。由程序算，不手写清单，见 docs/architecture/wiki-seo.md。

import { LANGUAGE_CODES, type LanguageCode } from '@shared/languages';
import { common } from './draft';
import type { Draft } from './draft-format';
import { CATEGORIES } from './categories';
import { pageSeo } from '../layout/page-seo';
import { type PageId, WIKIS } from './pages';

/** 全部草稿：各分类的、各分类共用的，和给搜索引擎看的标题和描述。 */
const DRAFTS = (): readonly Draft[] => [...CATEGORIES.map((one) => one.draft), common, pageSeo];

/**
 * 这种语言的 wiki 文字是不是一条不缺。文字迁进 i18n/ 以后换成 ./translations.ts 里的同名函数，
 * 这个函数和 DRAFTS 一起删掉。
 */
function wikiComplete(language: LanguageCode): boolean {
  return DRAFTS().every((draft) =>
    Object.values(draft).every((entry) => Object.hasOwn(entry, language)),
  );
}

/** wiki 的文字一条不缺的语言。 */
export function translatedLanguages(): LanguageCode[] {
  return LANGUAGE_CODES.filter(wikiComplete);
}

/** page 是 null 时是 wiki/ 下的目录页。translated 是 translatedLanguages() 的结果。 */
export function isIndexed(
  page: PageId | null,
  language: LanguageCode,
  translated: readonly LanguageCode[],
): boolean {
  return translated.includes(language) && (page !== null || WIKIS.length > 1);
}
