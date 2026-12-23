// 每条Italiano出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Plant.info': { own: '原译文不能直接用；自译，未经母语者审校' },
  'Plant.seedOf': ['shattered', 'plants.plant$seed.seed_of'],
  'Dreamweed.name': ['remixed', 'Dreamweed_Name'],
  'Dreamweed.desc': { own: '原译文不能直接用；自译，未经母语者审校' },
  'Earthroot.name': {
    from: ['shattered', 'plants.earthroot.name'],
    edits: [['radicaterra', 'Radicaterra']],
    reason: '按术语对照表、标点和语法，订正原译文',
  },
  'Earthroot.desc': { own: '原译文不能直接用；自译，未经母语者审校' },
  'EarthrootArmor.name': { own: '原译文不能直接用；自译，未经母语者审校' },
  'Fadeleaf.name': {
    from: ['shattered', 'plants.fadeleaf.name'],
    edits: [['fiocafoglia', 'Fiocafoglia']],
    reason: '按术语对照表、标点和语法，订正原译文',
  },
  'Fadeleaf.desc': ['shattered', 'plants.fadeleaf.desc'],
  'Firebloom.name': { own: '按术语对照表统一用词，和上游译法不同；自译，未经母语者审校' },
  'Firebloom.desc': ['shattered', 'plants.firebloom.desc'],
  'Icecap.name': {
    from: ['shattered', 'plants.icecap.name'],
    edits: [['calotta', 'Calotta']],
    reason: '按术语对照表、标点和语法，订正原译文',
  },
  'Icecap.desc': { own: '原译文不能直接用；自译，未经母语者审校' },
  'Rotberry.name': {
    from: ['shattered', 'plants.rotberry.name'],
    edits: [['baccamarcia', 'Baccamarcia']],
    reason: '按术语对照表、标点和语法，订正原译文',
  },
  'Rotberry.desc': { own: '原译文不能直接用；自译，未经母语者审校' },
  'Rotberry.roar': ['remixed', 'WandMaker_RotberryInfo'],
  'Sorrowmoss.name': {
    from: ['shattered', 'plants.sorrowmoss.name'],
    edits: [['tristemuschio', 'Tristemuschio']],
    reason: '按术语对照表、标点和语法，订正原译文',
  },
  'Sorrowmoss.desc': ['shattered', 'plants.sorrowmoss.desc'],
  'Sungrass.name': {
    from: ['shattered', 'plants.sungrass.name'],
    edits: [['erbasole', 'Erbasole']],
    reason: '按术语对照表、标点和语法，订正原译文',
  },
  'Sungrass.desc': { own: '原译文不能直接用（原译语法错误）；自译，未经母语者审校' },
  'SungrassHealth.name': ['shattered', 'plants.sungrass$health.name'],
} satisfies TranslationSources<typeof en>;
