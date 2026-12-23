// 每条马来语出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Weapon.identify': {
    from: ['remixed', 'Armor_Identify'],
    edits: [
      [
        'anda kini sudah biasa dengan %1$s anda untuk mengecamnya. Ia adalah %2$s.',
        'Anda kini sudah cukup biasa dengan {item} anda untuk mengenal pastinya. Ternyata ia {result}.',
      ],
    ],
    reason: 'mengecam 在马来语里常指谴责，鉴定统一叫 kenal pasti',
  },
  'Weapon.incompatible': {
    from: ['remixed', 'Weapon_Incompatible'],
    edits: [
      [
        'pelbagai jenis sihir telah menolak keluar kuasa',
        'antara jenis sihir yang berbeza telah meneutralkan',
      ],
    ],
    reason: '来源说魔法被推出去，英文是互相抵消',
  },
  'Weapon.broken': { own: '自译，未经母语者审校' },
} satisfies TranslationSources<typeof en>;
