// 每条译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
  'Weapon.identify': {
    from: ['remixed', 'Weapon_Identify'],
    reason: '只差引号和空白；按术语表统一用词',
    edits: [
      ['%1$s 에', '%1$s에'],
      ['정체를 알게', '정체를 감정하게'],
    ],
  },
  'Weapon.incompatible': {
    from: ['shattered', 'items.weapon.weapon.incompatible'],
    edits: [['사라졌다!', '사라졌습니다!']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'Weapon.broken': { own: '自译，未经母语者审校' },
} satisfies TranslationSources<typeof en>;
