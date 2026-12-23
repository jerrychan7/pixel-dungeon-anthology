// 每条Italiano出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Affection.name': { own: '按术语对照表统一用词，和上游译法不同；自译，未经母语者审校' },
  'AntiEntropy.name': ['shattered', 'items.armor.curses.antientropy.name'],
  'AutoRepair.name': { own: '自译，未经母语者审校' },
  'Bounce.name': ['remixed', 'Bounce_Txt'],
  'Displacement.name': ['shattered', 'items.armor.curses.displacement.name'],
  'Entanglement.name': ['shattered', 'items.armor.glyphs.entanglement.name'],
  'Metabolism.name': ['shattered', 'items.armor.curses.metabolism.name'],
  'Multiplicity.name': ['shattered', 'items.armor.curses.multiplicity.name'],
  'Potential.name': { own: '按术语对照表统一用词，和上游译法不同；自译，未经母语者审校' },
  'Stench.name': ['shattered', 'items.armor.curses.stench.name'],
  'Viscosity.name': ['shattered', 'items.armor.glyphs.viscosity.name'],
  'Viscosity.status': { own: '原译文不能直接用；自译，未经母语者审校' },
  'Viscosity.deferred': { own: '自译，未经母语者审校' },
  'Viscosity.killed': { own: '自译，未经母语者审校' },
} satisfies TranslationSources<typeof en>;
