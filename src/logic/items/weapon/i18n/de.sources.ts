// 每条译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
  'Weapon.identify': {
    from: ['remixed', 'Weapon_Identify'],
    edits: [
      [
        'annst dein %1$s nun identifizieren. Es handelt sich um %2$s',
        'ennst diese Waffe ({item}) nun gut genug, um sie zu identifizieren: {result}',
      ],
    ],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'Weapon.incompatible': ['shattered', 'items.weapon.weapon.incompatible'],
  'Weapon.broken': {
    own: '自译，未经母语者审校',
  },
} satisfies TranslationSources<typeof en>;
