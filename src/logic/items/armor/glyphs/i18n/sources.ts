// 每个英文词条出自原版哪里，测试按它逐条核对。新写的。

import type { JavaSources } from '@shared/i18n';
import type { en } from './en';

export const sources = {
  'Affection.name': ['items/armor/glyphs/Affection', 'TXT_AFFECTION'],
  'AntiEntropy.name': ['items/armor/glyphs/AntiEntropy', 'TXT_ANTI_ENTROPY'],
  'AutoRepair.name': ['items/armor/glyphs/AutoRepair', 'TXT_AUTO_REPAIR'],
  'Bounce.name': ['items/armor/glyphs/Bounce', 'TXT_BOUNCE'],
  'Displacement.name': ['items/armor/glyphs/Displacement', 'TXT_DISPLACEMENT'],
  'Entanglement.name': ['items/armor/glyphs/Entanglement', 'TXT_ENTANGLEMENT'],
  'Metabolism.name': ['items/armor/glyphs/Metabolism', 'TXT_METABOLISM'],
  'Multiplicity.name': ['items/armor/glyphs/Multiplicity', 'TXT_MULTIPLICITY'],
  'Potential.name': ['items/armor/glyphs/Potential', 'TXT_POTENTIAL'],
  'Stench.name': ['items/armor/glyphs/Stench', 'TXT_STENCH'],
  'Viscosity.name': ['items/armor/glyphs/Viscosity', 'TXT_VISCOSITY'],
  'Viscosity.status': ['items/armor/glyphs/Viscosity', 'proc()'],
  'Viscosity.deferred': ['items/armor/glyphs/Viscosity', 'toString()'],
  'Viscosity.killed': ['items/armor/glyphs/Viscosity', 'act()', 1],
} satisfies JavaSources<typeof en>;
