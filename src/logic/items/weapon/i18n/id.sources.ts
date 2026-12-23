// 每条印尼语出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Weapon.identify': {
    from: ['remixed', 'Armor_Identify'],
    edits: [
      [
        'sekarang Anda sudah mengenal %1$s Anda dengan cukup baik untuk mengenalinya. Ini adalah %2$s.',
        'Sekarang kamu sudah mengenal {item} milikmu dengan cukup baik untuk mengenalinya. Ini adalah {result}.',
      ],
    ],
    reason: '称呼统一成 kamu、aku',
  },
  'Weapon.incompatible': {
    from: ['shattered', 'items.weapon.weapon.incompatible'],
    edits: [
      [
        'sihir yang berbeda tipe menetralkan enchantment di',
        'jenis sihir yang berbeda telah menetralkan enchantment pada',
      ],
    ],
    reason: '占位符语序订正',
  },
  'Weapon.broken': { own: '自译，未经母语者审校' },
} satisfies TranslationSources<typeof en>;
