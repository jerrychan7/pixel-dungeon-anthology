// 附魔和刻印页新写的文字。
// 词条在 i18n/，讲规则的句子依据哪些文件在 text-rules.ts。

import { wikiTexts } from '../core/translations';
import { en } from './i18n/en';
import { textRules } from './text-rules';

export const draft = wikiTexts('wiki/enchantments', en, textRules);
