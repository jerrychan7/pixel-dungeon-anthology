// 每条印尼语出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Weapon.identify': {
    from: ['remixed', 'Weapon_Identify'],
    edits: [
      [
        'Sekarang Anda sudah cukup kenal %1$s Anda untuk mengenalinya. Ini adalah %2$s.',
        'Kamu kini cukup mengenal {item} milikmu untuk mengidentifikasinya. Ternyata {result}.',
      ],
    ],
    reason: '来源句子不通顺、重复或漏了意思，用自己的译文',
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
