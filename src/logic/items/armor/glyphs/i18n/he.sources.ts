// 每条עברית出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Affection.name': { own: '自译，未经母语者审校' },
  'AntiEntropy.name': { own: '自译，未经母语者审校' },
  'AutoRepair.name': { own: '自译，未经母语者审校' },
  'Bounce.name': ['remixed', 'Bounce_Txt'],
  'Displacement.name': ['remixed', 'Displacement_Txt'],
  'Entanglement.name': { own: '自译，未经母语者审校' },
  'Metabolism.name': { own: '自译，未经母语者审校' },
  'Multiplicity.name': ['remixed', 'Multiplicity_Txt'],
  'Potential.name': ['remixed', 'Potential_Txt'],
  'Stench.name': ['remixed', 'Stench_Txt'],
  'Viscosity.name': { own: '自译，未经母语者审校' },
  'Viscosity.status': { own: '自译，未经母语者审校' },
  'Viscosity.deferred': { own: '自译，未经母语者审校' },
  'Viscosity.killed': { own: '自译，未经母语者审校' },
} satisfies TranslationSources<typeof en>;
