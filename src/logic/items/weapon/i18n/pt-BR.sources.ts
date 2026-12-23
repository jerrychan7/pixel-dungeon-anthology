// 每条译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
  'Weapon.identify': {
    from: ['remixed', 'Weapon_Identify'],
    edits: [
      ['%1$s e pode indentificá-la como %2$s.', '{item} e pode identificá-la como {result}.'],
      [
        'Você agora está bastante familiarizado com sua {item} e pode identificá-la como',
        'você já conhece bem este item e o identificou:',
      ],
      ['item e', 'item ({item}) e'],
    ],
    reason:
      '按术语对照表统一，顺带改错字和语法；按术语对照表、对照英文核对意思，改错译、错字和语法；按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'Weapon.incompatible': ['shattered', 'items.weapon.weapon.incompatible'],
  'Weapon.broken': {
    own: '自译，未经母语者审校',
  },
} satisfies TranslationSources<typeof en>;
