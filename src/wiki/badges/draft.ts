// 徽章页和挑战页新写的文字。名字用游戏里的，数字由取数结果填。
// 词条在 i18n/，讲规则的句子依据哪些文件在 text-rules.ts。

import { wikiTexts } from '../core/translations';
import { en } from './i18n/en';
import { textRules } from './text-rules';

export const draft = wikiTexts('wiki/badges', en, textRules);
