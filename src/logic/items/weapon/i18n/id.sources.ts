// 每条印尼语出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Weapon.identify': { own: '自译，未经母语者审校' },
  'Weapon.incompatible': {
    from: ['shattered', 'items.weapon.weapon.incompatible'],
    edits: [
      [
        'sihir yang berbeda tipe menetralkan enchantment di',
        'jenis sihir yang berbeda telah menetralkan enchantment pada',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'Weapon.broken': { own: '自译，未经母语者审校' },
} satisfies TranslationSources<typeof en>;
