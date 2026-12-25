// 楼层页和房间页的新文字。句子里不写数字，数字用占位符从取数结果填。
// 词条在 i18n/，讲规则的句子依据哪些文件在 text-rules.ts。

import { wikiTexts } from '../core/translations';
import { en } from './i18n/en';
import { textRules } from './text-rules';

export const draft = wikiTexts('wiki/levels', en, textRules);
