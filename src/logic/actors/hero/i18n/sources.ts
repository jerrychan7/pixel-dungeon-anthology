// 每个英文词条出自原版哪里、每条中文出自哪个仓库的哪里，测试按它逐条核对。新写的。

import type { JavaSources, TranslationSources } from '@shared/i18n';
import type { en } from './en';

export const sources = {
  'Hero.newLevel': ['actors/hero/Hero', 'TXT_NEW_LEVEL'],
  'Hero.youNowHave': ['actors/hero/Hero', 'TXT_YOU_NOW_HAVE'],
  'Backpack.name': ['actors/hero/Belongings', 'name'],
} satisfies JavaSources<typeof en>;

// 每条中文取自哪个仓库的哪一条；第三项是取用时去掉的后缀。own 是没照抄的原因。
export const zhSources = {
  'Hero.newLevel': ['espd', 'actors.hero.hero.newlevel'],
  'Hero.youNowHave': ['espd', 'actors.hero.hero.have'],
  'Backpack.name': ['shattered', 'items.bags.bag.name'],
} satisfies TranslationSources<typeof en>;
