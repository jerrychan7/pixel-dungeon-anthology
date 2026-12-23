// 每条Türkçe出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Weapon.identify': {
    from: ['remixed', 'Weapon_Identify'],
    edits: [
      [
        "Artık %1$s'inizi tanımlayabilecek kadar aşinasınız. Bu %2$s",
        '{item} artık tanımlayacak kadar tanıdık geliyor. Sonuç: {result}',
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Weapon.incompatible': {
    from: ['shattered', 'items.weapon.weapon.incompatible'],
    edits: [
      [
        'Etkileşime giren farklı büyü türleri bu silahın üzerindeki efsunu kaldırdı',
        'Farklı büyü türlerinin etkileşimi bu silahın efsununu bozdu',
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Weapon.broken': { own: '自译，未经母语者审校' },
} satisfies TranslationSources<typeof en>;
