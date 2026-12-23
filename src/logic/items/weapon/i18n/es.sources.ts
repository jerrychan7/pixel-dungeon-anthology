// 每条译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
  'Weapon.identify': {
    from: ['remixed', 'Weapon_Identify'],
    edits: [
      [
        'Te has familiarizado con %1$s y lo identificas. Es %2$s.',
        'Ya conoces bien este objeto ({item}) y lo identificas: {result}.',
      ],
    ],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'Weapon.incompatible': ['shattered', 'items.weapon.weapon.incompatible'],
  'Weapon.broken': {
    own: '自译，未经母语者审校',
  },
} satisfies TranslationSources<typeof en>;
