// 每条匈牙利语译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Weapon.identify': {
    from: ['remixed', 'Weapon_Identify'],
    edits: [
      [
        'Eléggé megismerted a %1$s-ed. Ez egy %2$s.',
        'Már eléggé kiismerted ezt a fegyvert ahhoz, hogy azonosítsd: {item}. Ez nem más, mint: {result}.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'Weapon.incompatible': ['shattered', 'items.weapon.weapon.incompatible'],
  'Weapon.broken': { own: '自译，未经母语者审校' },
} satisfies TranslationSources<typeof en>;
