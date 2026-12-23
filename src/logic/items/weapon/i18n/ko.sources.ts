// 每条译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
  'Weapon.identify': { from: ['remixed', 'Weapon_Identify'], reason: '只差引号和空白' },
  'Weapon.incompatible': ['shattered', 'items.weapon.weapon.incompatible'],
} satisfies TranslationSources<typeof en>;
