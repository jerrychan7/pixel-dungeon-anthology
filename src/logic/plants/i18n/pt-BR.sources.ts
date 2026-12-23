// 每条 pt-BR 译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// own 是没照抄的原因。
export default {
  'Plant.info': {
    from: ['remixed', 'Plant_Info'],
    edits: [
      [
        'a semente de %1$s no lugar que você deseja planta-la. %2$s',
        'esta semente no lugar onde quer cultivar {plant}. {desc}',
      ],
    ],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'Plant.seedOf': ['shattered', 'plants.plant$seed.seed_of'],
  'Dreamweed.name': ['remixed', 'Dreamweed_Name'],
  'Dreamweed.desc': {
    from: ['remixed', 'Dreamweed_Desc'],
    edits: [['Ela', 'Ao ser tocada, a planta da confusão']],
    reason: '按术语对照表统一，顺带改错字和语法',
  },
  'Earthroot.name': ['shattered', 'plants.earthroot.name'],
  'Earthroot.desc': {
    from: ['remixed', 'Earthroot_Desc'],
    edits: [['planta da armadura,', 'terraíz,']],
    reason: '按术语对照表统一，顺带改错字和语法',
  },
  'EarthrootArmor.name': ['shattered', 'plants.earthroot$armor.name'],
  'Fadeleaf.name': ['shattered', 'plants.fadeleaf.name'],
  'Fadeleaf.desc': ['shattered', 'plants.fadeleaf.desc'],
  'Firebloom.name': ['shattered', 'plants.firebloom.name'],
  'Firebloom.desc': ['shattered', 'plants.firebloom.desc'],
  'Icecap.name': ['shattered', 'plants.icecap.name'],
  'Icecap.desc': {
    from: ['remixed', 'Icecap_Desc'],
    edits: [['planta de gelo,', 'muda-de-gelo,']],
    reason: '按术语对照表统一，顺带改错字和语法',
  },
  'Rotberry.name': ['shattered', 'plants.rotberry.name'],
  'Rotberry.desc': {
    from: ['remixed', 'WandMaker_RotberryDesc'],
    edits: [['Berries deste arbusto tem', 'As frutas deste arbusto têm']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'Rotberry.roar': {
    from: ['remixed', 'WandMaker_RotberryInfo'],
    edits: [['todo o calabouço', 'toda a masmorra']],
    reason: '按术语对照表统一叫法',
  },
  'Sorrowmoss.name': ['shattered', 'plants.sorrowmoss.name'],
  'Sorrowmoss.desc': ['shattered', 'plants.sorrowmoss.desc'],
  'Sungrass.name': ['shattered', 'plants.sungrass.name'],
  'Sungrass.desc': {
    from: ['remixed', 'Sungrass_Desc'],
    edits: [['planta da vida é conhecida por', 'grama-solar é conhecida pelas']],
    reason: '按术语对照表统一，顺带改错字和语法',
  },
  'SungrassHealth.name': ['shattered', 'plants.sungrass$health.name'],
} satisfies TranslationSources<typeof en>;
