// 每条Nederlands出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Plant.info': { own: '原译文不能直接用（原译祈使句写错）；自译，未经母语者审校' },
  'Plant.seedOf': ['shattered', 'plants.plant$seed.seed_of'],
  'Dreamweed.name': ['remixed', 'Dreamweed_Name'],
  'Dreamweed.desc': { own: '原译文不能直接用；自译，未经母语者审校' },
  'Earthroot.name': {
    from: ['shattered', 'plants.earthroot.name'],
    edits: [['aardwortel', 'Aardwortel']],
    reason: '按术语对照表、标点和语法，订正原译文',
  },
  'Earthroot.desc': {
    from: ['remixed', 'Earthroot_Desc'],
    edits: [['aardewortel', 'aardwortel']],
    reason: '按术语对照表、标点和语法，订正原译文',
  },
  'EarthrootArmor.name': ['shattered', 'plants.earthroot$armor.name'],
  'Fadeleaf.name': {
    from: ['shattered', 'plants.fadeleaf.name'],
    edits: [['vaagblad', 'Vaagblad']],
    reason: '按术语对照表、标点和语法，订正原译文',
  },
  'Fadeleaf.desc': ['shattered', 'plants.fadeleaf.desc'],
  'Firebloom.name': { own: '按术语对照表统一用词，和上游译法不同；自译，未经母语者审校' },
  'Firebloom.desc': ['shattered', 'plants.firebloom.desc'],
  'Icecap.name': {
    from: ['shattered', 'plants.icecap.name'],
    edits: [['ijsklokje', 'IJsklokje']],
    reason: '按术语对照表、标点和语法，订正原译文',
  },
  'Icecap.desc': { own: '自译，未经母语者审校' },
  'Rotberry.name': { own: '按术语对照表统一用词，和上游译法不同；自译，未经母语者审校' },
  'Rotberry.desc': ['remixed', 'WandMaker_RotberryDesc'],
  'Rotberry.roar': {
    from: ['remixed', 'WandMaker_RotberryInfo'],
    edits: [['het', 'de']],
    reason: '按术语对照表、标点和语法，订正原译文',
  },
  'Sorrowmoss.name': { own: '按术语对照表统一用词，和上游译法不同；自译，未经母语者审校' },
  'Sorrowmoss.desc': ['shattered', 'plants.sorrowmoss.desc'],
  'Sungrass.name': {
    from: ['shattered', 'plants.sungrass.name'],
    edits: [['zonnegras', 'Zonnegras']],
    reason: '按术语对照表、标点和语法，订正原译文',
  },
  'Sungrass.desc': ['remixed', 'Sungrass_Desc'],
  'SungrassHealth.name': ['shattered', 'plants.sungrass$health.name'],
} satisfies TranslationSources<typeof en>;
