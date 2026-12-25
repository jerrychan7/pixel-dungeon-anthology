// 状态页新写的句子。about. 开头的是游戏里没有的一句说明，does. 是带数值的规则。
// 词条在 i18n/，讲规则的句子依据哪些文件在 text-rules.ts。

import { wikiTexts } from '../core/translations';
import { en } from './i18n/en';
import { textRules } from './text-rules';

export const draft = wikiTexts('wiki/effects', en, textRules);
