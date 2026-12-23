// 每条马来语出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Affection.name': {
    from: ['remixed', 'Affection_Txt'],
    edits: [['%s penyisihan', '{item} pesona']],
    reason: 'penyisihan 是排除，不是迷恋',
  },
  'AntiEntropy.name': ['remixed', 'AntiEntropy_Txt'],
  'AutoRepair.name': { own: '自译，未经母语者审校' },
  'Bounce.name': ['remixed', 'Bounce_Txt'],
  'Displacement.name': ['remixed', 'Displacement_Txt'],
  'Entanglement.name': {
    from: ['remixed', 'Entanglement_Txt'],
    edits: [['%s keterlibatan', '{item} belitan']],
    reason: 'keterlibatan 是参与，不是缠绕',
  },
  'Metabolism.name': {
    from: ['remixed', 'Metabolism_Txt'],
    edits: [['%s metabolisma', '{item} metabolisme']],
    reason: '按 DBP 写作 metabolisme',
  },
  'Multiplicity.name': ['remixed', 'Multiplicity_Txt'],
  'Potential.name': ['remixed', 'Potential_Txt'],
  'Stench.name': ['remixed', 'Stench_Txt'],
  'Viscosity.name': ['remixed', 'Viscosity_Txt'],
  'Viscosity.status': ['remixed', 'Viscosity_Status'],
  'Viscosity.deferred': { own: '自译，未经母语者审校' },
  'Viscosity.killed': { own: '自译，未经母语者审校' },
} satisfies TranslationSources<typeof en>;
