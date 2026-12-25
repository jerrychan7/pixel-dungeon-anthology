// 每条希腊语出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'ItemSlot.empty': {
    from: ['shattered', 'items.kindofweapon.empty'],
    edits: [['Κ', 'κ']],
    reason: '对照英文通读后改正术语、人称、冠词和格接参数、语法；未经母语者审校',
  },
  'ItemSlot.depth': { own: '自译，未经母语者审校' },
  'ItemSlot.strength': { own: '自译，未经母语者审校' },
  'ItemSlot.strengthTypical': { own: '自译，未经母语者审校' },
  'ItemSlot.tooHeavy': { own: '自译，未经母语者审校' },
  'ItemSlot.level': { own: '自译，未经母语者审校' },
  'ItemSlot.equipped': {
    from: ['remixed', 'WndHats_SlotTitle'],
    edits: [['Φορεμένο', 'σε χρήση']],
    reason: '对照英文通读后改正术语、人称、冠词和格接参数、语法；未经母语者审校',
  },
  'ItemSlot.cursed': { own: '自译，未经母语者审校' },
  'ItemSlot.unidentified': { own: '自译，未经母语者审校' },
  'ItemSlot.durability': { own: '自译，未经母语者审校' },
  'ItemSlot.broken': { own: '自译，未经母语者审校' },
  'ItemSlot.separator': { own: '自译，未经母语者审校' },
} satisfies TranslationSources<typeof en>;
