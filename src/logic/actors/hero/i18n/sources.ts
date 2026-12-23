// 每个英文词条出自原版哪里，测试按它逐条核对。新写的。

import type { JavaSources } from '@shared/i18n';
import type { en } from './en';

export const sources = {
  'Hero.newLevel': ['actors/hero/Hero', 'TXT_NEW_LEVEL'],
  'Hero.youNowHave': ['actors/hero/Hero', 'TXT_YOU_NOW_HAVE'],
  'Backpack.name': ['actors/hero/Belongings', 'name'],
} satisfies JavaSources<typeof en>;
