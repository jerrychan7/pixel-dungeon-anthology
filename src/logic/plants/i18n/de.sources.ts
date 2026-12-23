// 每条 de 译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// own 是没照抄的原因。
export default {
  'Plant.info': {
    from: ['remixed', 'Plant_Info'],
    edits: [
      [' wachsen lassen willst: %1$s. %2$s', 'e Pflanze wachsen lassen willst: {plant}.\n\n{desc}'],
    ],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'Plant.seedOf': {
    from: ['shattered', 'plants.plant$seed.seed_of'],
    edits: [['%s/n', '{plant}']],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'Dreamweed.name': ['remixed', 'Dreamweed_Name'],
  'Dreamweed.desc': ['remixed', 'Dreamweed_Desc'],
  'Earthroot.name': ['shattered', 'plants.earthroot.name'],
  'Earthroot.desc': ['remixed', 'Earthroot_Desc'],
  'EarthrootArmor.name': ['shattered', 'plants.earthroot$armor.name'],
  'Fadeleaf.name': ['shattered', 'plants.fadeleaf.name'],
  'Fadeleaf.desc': ['shattered', 'plants.fadeleaf.desc'],
  'Firebloom.name': ['shattered', 'plants.firebloom.name'],
  'Firebloom.desc': ['shattered', 'plants.firebloom.desc'],
  'Icecap.name': ['shattered', 'plants.icecap.name'],
  'Icecap.desc': {
    from: ['remixed', 'Icecap_Desc'],
    edits: [['Gletscherblume,', 'Eiskappe']],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'Rotberry.name': ['shattered', 'plants.rotberry.name'],
  'Rotberry.desc': ['remixed', 'WandMaker_RotberryDesc'],
  'Rotberry.roar': {
    from: ['remixed', 'WandMaker_RotberryInfo'],
    edits: [['entfesselt ein Brüllen', 'stößt ein Brüllen aus,']],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'Sorrowmoss.name': ['shattered', 'plants.sorrowmoss.name'],
  'Sorrowmoss.desc': ['shattered', 'plants.sorrowmoss.desc'],
  'Sungrass.name': ['shattered', 'plants.sungrass.name'],
  'Sungrass.desc': {
    from: ['remixed', 'Sungrass_Desc'],
    edits: [
      [
        'Der Samen des Sonnengrases ist für seine heilende Eigenschaft',
        'Sonnengras ist für die heilende Wirkung seines Safts',
      ],
    ],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'SungrassHealth.name': ['shattered', 'plants.sungrass$health.name'],
} satisfies TranslationSources<typeof en>;
