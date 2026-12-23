// 每条 fr 译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// own 是没照抄的原因。
export default {
  'Plant.info': {
    own: '自译，未经母语者审校',
  },
  'Plant.seedOf': {
    from: ['shattered', 'plants.plant$seed.seed_of'],
    edits: [[' de %s', ' : {plant}']],
    reason:
      '按术语对照表、统一称呼、填入名字用原形，订正原译文；按评审意见订正拼写、标点、语法和误译',
  },
  'Dreamweed.name': ['remixed', 'Dreamweed_Name'],
  'Dreamweed.desc': {
    from: ['remixed', 'Dreamweed_Desc'],
    edits: [
      [
        "Toucher de l'herberêve lui fera sécréter un nuage de gaz scintillant et qui causera la confusion à celui qui le respirera",
        "Au toucher, l'herberêve sécrète un nuage de gaz scintillant qui plonge dans la confusion",
      ],
    ],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'Earthroot.name': ['shattered', 'plants.earthroot.name'],
  'Earthroot.desc': {
    from: ['remixed', 'Earthroot_Desc'],
    reason: '去掉仓库译文首尾的空格',
  },
  'EarthrootArmor.name': ['shattered', 'plants.earthroot$armor.name'],
  'Fadeleaf.name': ['shattered', 'plants.fadeleaf.name'],
  'Fadeleaf.desc': {
    from: ['shattered', 'plants.fadeleaf.desc'],
    edits: [['dans le niveau actuel', "de l'étage actuel"]],
    reason: '按术语对照表统一楼层的叫法，和角色、物品的等级分开',
  },
  'Firebloom.name': ['shattered', 'plants.firebloom.name'],
  'Firebloom.desc': ['shattered', 'plants.firebloom.desc'],
  'Icecap.name': ['shattered', 'plants.icecap.name'],
  'Icecap.desc': {
    from: ['remixed', 'Icecap_Desc'],
    edits: [
      [
        'Le champiglace va, au toucher, relâcher des spores qui vont geler',
        'Au toucher, la pistigel relâche des spores qui gèlent',
      ],
    ],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'Rotberry.name': ['shattered', 'plants.rotberry.name'],
  'Rotberry.desc': ['remixed', 'WandMaker_RotberryDesc'],
  'Rotberry.roar': {
    from: ['remixed', 'WandMaker_RotberryInfo'],
    edits: [['ends en écho dans tout le donjon ', 'and en écho dans tout le donjon ']],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'Sorrowmoss.name': ['shattered', 'plants.sorrowmoss.name'],
  'Sorrowmoss.desc': ['shattered', 'plants.sorrowmoss.desc'],
  'Sungrass.name': ['shattered', 'plants.sungrass.name'],
  'Sungrass.desc': {
    from: ['remixed', 'Sungrass_Desc'],
    edits: [["'Herbesoleil", 'a solherbe']],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'SungrassHealth.name': ['shattered', 'plants.sungrass$health.name'],
} satisfies TranslationSources<typeof en>;
