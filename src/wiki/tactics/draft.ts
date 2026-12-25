// 打法页页首的说明和两种栏的名字。正文在 *.<语言>.md。
// 词条在 i18n/，讲规则的句子依据哪些文件在 text-rules.ts。

import { wikiTexts } from '../core/translations';
import { en } from './i18n/en';

export const draft = wikiTexts('wiki/tactics', en);
