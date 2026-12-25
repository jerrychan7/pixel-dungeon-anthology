// 现在让搜索引擎收录的 wiki 语言。新写的。
//
// 页面收不收录由程序按文字译没译全算（src/wiki/core/indexing.ts）。这张表是给打包后的检查对照用的：
// 两边不一样时打包失败。这样某种语言因为漏了一条词条而整个退出收录，或者新译全的语言没人看过就开始收录，
// 都不会悄悄发生。新语言的译文合进来并看过以后，把它加到这里。

import type { LanguageCode } from '../../src/shared/languages.ts';

export const INDEXED_LANGUAGES: readonly LanguageCode[] = [
  'en',
  'zh-Hans',
  'zh-Hant',
  'ja',
  'ko',
  'ru',
  'de',
  'fr',
  'es',
  'pt-BR',
  'it',
  'nl',
  'pl',
  'uk',
  'tr',
  'el',
  'hu',
  'id',
  'ms',
  'vi',
  'cs',
  'sv',
  'be',
  'eo',
  'ar',
  'he',
];
