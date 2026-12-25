// 每条译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
  'ItemSlot.empty': ['shattered', 'items.kindofweapon.empty'],
  'ItemSlot.depth': {
    own: '自译，未经母语者审校',
  },
  'ItemSlot.strength': {
    own: '自译，未经母语者审校',
  },
  'ItemSlot.strengthTypical': {
    own: '自译，未经母语者审校',
  },
  'ItemSlot.tooHeavy': {
    own: '自译，未经母语者审校',
  },
  'ItemSlot.level': {
    own: '自译，未经母语者审校',
  },
  'ItemSlot.equipped': {
    own: '自译，未经母语者审校',
  },
  'ItemSlot.cursed': {
    own: '自译，未经母语者审校',
  },
  'ItemSlot.unidentified': {
    own: '自译，未经母语者审校',
  },
  'ItemSlot.durability': {
    own: '自译，未经母语者审校',
  },
  'ItemSlot.broken': { own: '自译，未经母语者审校' },
  'ItemSlot.separator': {
    own: '自译，未经母语者审校',
  },
} satisfies TranslationSources<typeof en>;
