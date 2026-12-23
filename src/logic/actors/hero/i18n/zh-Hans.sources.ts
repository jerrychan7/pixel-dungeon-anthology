// 每条简体中文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 每条中文取自哪个仓库的哪一条；第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
  'Hero.newLevel': ['espd', 'actors.hero.hero.newlevel'],
  'Hero.youNowHave': ['espd', 'actors.hero.hero.have'],
  'Backpack.name': ['shattered', 'items.bags.bag.name'],
} satisfies TranslationSources<typeof en>;
