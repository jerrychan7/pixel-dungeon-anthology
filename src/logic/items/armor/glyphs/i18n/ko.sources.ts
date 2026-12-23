// 每条译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
  'Affection.name': ['shattered', 'items.armor.glyphs.affection.name'],
  'AntiEntropy.name': ['shattered', 'items.armor.curses.antientropy.name'],
  'AutoRepair.name': { own: '自译，未经母语者审校' },
  'Bounce.name': ['remixed', 'Bounce_Txt'],
  'Displacement.name': ['shattered', 'items.armor.curses.displacement.name'],
  'Entanglement.name': ['shattered', 'items.armor.glyphs.entanglement.name'],
  'Metabolism.name': ['shattered', 'items.armor.curses.metabolism.name'],
  'Multiplicity.name': ['shattered', 'items.armor.curses.multiplicity.name'],
  'Potential.name': ['shattered', 'items.armor.glyphs.potential.name'],
  'Stench.name': ['shattered', 'items.armor.curses.stench.name'],
  'Viscosity.name': ['shattered', 'items.armor.glyphs.viscosity.name'],
  'Viscosity.status': {
    from: ['shattered', 'items.armor.glyphs.viscosity.deferred'],
    edits: [['%d의', '%d']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'Viscosity.deferred': { own: '自译，未经母语者审校' },
  'Viscosity.killed': { own: '自译，未经母语者审校' },
} satisfies TranslationSources<typeof en>;
