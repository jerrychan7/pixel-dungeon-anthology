// 每条捷克语出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Weapon.identify': { own: '自译，未经母语者审校' },
  'Weapon.incompatible': {
    from: ['shattered', 'items.weapon.weapon.incompatible'],
    edits: [
      [
        'Působením různých typů magie došlo ke smazání okouzlení!',
        'Působením různých typů magie došlo ke smazání očarování!',
      ],
    ],
    reason: '订正误译、语法、主角性别指代或措辞',
  },
  'Weapon.broken': { own: '自译，未经母语者审校' },
} satisfies TranslationSources<typeof en>;
