// 每条Ελληνικά出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Weapon.identify': ['remixed', 'Weapon_Identify'],
  'Weapon.incompatible': ['shattered', 'items.weapon.weapon.incompatible'],
  'Weapon.broken': { own: '自译，未经母语者审校' },
} satisfies TranslationSources<typeof en>;
