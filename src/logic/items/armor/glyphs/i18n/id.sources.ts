// 每条印尼语出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Affection.name': {
    from: ['shattered', 'items.armor.glyphs.affection.name'],
    edits: [['%s mempesona', '{item} pesona']],
    reason: '附魔名词性订正',
  },
  'AntiEntropy.name': ['shattered', 'items.armor.curses.antientropy.name'],
  'AutoRepair.name': { own: '自译，未经母语者审校' },
  'Bounce.name': {
    from: ['remixed', 'Bounce_Txt'],
    edits: [['%s pemantulan', '{item} pantulan']],
    reason: '附魔名词性订正',
  },
  'Displacement.name': ['shattered', 'items.armor.curses.displacement.name'],
  'Entanglement.name': ['shattered', 'items.armor.glyphs.entanglement.name'],
  'Metabolism.name': ['shattered', 'items.armor.curses.metabolism.name'],
  'Multiplicity.name': ['shattered', 'items.armor.curses.multiplicity.name'],
  'Potential.name': ['shattered', 'items.armor.glyphs.potential.name'],
  'Stench.name': ['shattered', 'items.armor.curses.stench.name'],
  'Viscosity.name': ['shattered', 'items.armor.glyphs.viscosity.name'],
  'Viscosity.status': ['shattered', 'items.armor.glyphs.viscosity.deferred'],
  'Viscosity.deferred': { own: '自译，未经母语者审校' },
  'Viscosity.killed': { own: '自译，未经母语者审校' },
} satisfies TranslationSources<typeof en>;
