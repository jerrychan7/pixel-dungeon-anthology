// 每条译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
  'Weapon.identify': ['espd', 'items.weapon.weapon.identify'],
  'Weapon.incompatible': ['shattered', 'items.weapon.weapon.incompatible'],
  'Weapon.broken': { own: '自译：三家没有这句英文的现成译文' },
} satisfies TranslationSources<typeof en>;
