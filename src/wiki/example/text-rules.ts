// 本目录词条里讲规则的句子依据哪些规则文件（从 src/ 起的路径），以及这些文件的内容摘要。文件改了检查
// 会失败，看过句子还对不对以后换上新摘要。

import type { RuleGroup } from '../core/draft-format';

export const textRules: readonly RuleGroup[] = [
  {
    files: ['logic/items/wands/WandOfLightning.ts'],
    digest: '05b25a8ab591',
    keys: ['lightning'],
  },
  {
    files: ['logic/actors/mobs/Statue.ts'],
    digest: 'f483d688f1ba',
    keys: ['statue'],
  },
  {
    files: ['logic/items/weapon/enchantments/Luck.ts'],
    digest: '987e23ac3866',
    keys: ['luck'],
  },
];
