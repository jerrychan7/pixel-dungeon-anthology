// 每条العربية出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Weapon.identify': { own: '自译，未经母语者审校' },
  'Weapon.incompatible': {
    from: ['shattered', 'items.weapon.weapon.incompatible'],
    edits: [
      [
        'تفاعل أنواع مختلفة من السحر قد محا التعويذة الموجودة على هذا السلاح!',
        'تفاعل أنواع مختلفة من السحر أبطل التعويذة الموجودة على هذا السلاح!',
      ],
    ],
    reason: '对照英文改正拼写、标点和写法',
  },
  'Weapon.broken': { own: '自译，未经母语者审校' },
} satisfies TranslationSources<typeof en>;
