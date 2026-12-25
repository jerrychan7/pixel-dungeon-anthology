// 打法页页首的说明。正文在 *.en.md 和 *.zh-Hans.md。
// 词条在 i18n/，讲规则的句子依据哪些文件在 text-rules.ts。

import { wikiTexts } from '../core/translations';
import { en } from './i18n/en';

export const draft = wikiTexts('wiki/tactics', en);
