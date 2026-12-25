// 本分类新写的句子。占位符的值在 ItemEntry.tsx 和 render.tsx 里从取数结果填。键是「条目名.序号」时写在那个条目里。
// 词条在 i18n/，讲规则的句子依据哪些文件在 text-rules.ts。

import { wikiTexts } from '../core/translations';
import { en } from './i18n/en';
import { textRules } from './text-rules';

export const draft = wikiTexts('wiki/misc-items', en, textRules);
