// 哪些页面让搜索引擎收录。由程序算，不手写清单，见 docs/architecture/wiki-seo.md。

import { LANGUAGE_CODES, type LanguageCode } from '@shared/languages';
import { type PageId, WIKIS } from './pages';
import { wikiComplete } from './translations';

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
