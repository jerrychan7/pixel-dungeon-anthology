// 每条译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
  'Weapon.identify': {
    from: ['remixed', 'Weapon_Identify'],
    edits: [
      [
        '你現在對於你的%1$s足夠熟悉以鑒定它。它是%2$s。',
        '你現在對於你的{item}足夠熟悉以鑑定它。它是{result}。',
      ],
    ],
    reason: '按术语表统一称呼和写法',
  },
  'Weapon.incompatible': {
    from: ['shattered', 'items.weapon.weapon.incompatible'],
    edits: [
      ['相沖', '相衝'],
      ['魔!', '魔！'],
    ],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'Weapon.broken': { own: '自译，未经母语者审校' },
} satisfies TranslationSources<typeof en>;
