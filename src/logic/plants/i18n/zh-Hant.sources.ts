// 每条 zh-Hant 译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// own 是没照抄的原因。
export default {
  'Plant.info': {
    from: ['remixed', 'Plant_Info'],
    edits: [
      ['將這個%1$s種子扔到你想種植的地方。 %2$s', '把這顆種子扔到你想種{plant}的地方。\n\n{desc}'],
    ],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'Dreamweed.name': ['remixed', 'Dreamweed_Name'],
  'Dreamweed.desc': {
    from: ['remixed', 'Dreamweed_Desc'],
    edits: [['將隱秘地釋放出一片閃光的混', '就會分泌出一團閃光的致']],
    reason: '改自 remixed:Dreamweed_Desc：secretes 是分泌，不是隱秘地',
  },
  'Earthroot.name': ['shattered', 'plants.earthroot.name'],
  'Earthroot.desc': {
    from: ['remixed', 'Earthroot_Desc'],
    edits: [
      ['種', '根'],
      ['當碰', '當生物碰'],
      ['根後', '根時'],
      ['根系', '根'],
      ['在你', '在該生物'],
      ['周邊', '周圍'],
      ['某種無法移動的', ''],
    ],
    reason:
      '改自 remixed:Earthroot_Desc：地缚根错写成地缚种；对着英文复读后改正，统一用字、标点和术语',
  },
  'EarthrootArmor.name': ['shattered', 'plants.earthroot$armor.name'],
  'Fadeleaf.name': ['shattered', 'plants.fadeleaf.name'],
  'Fadeleaf.desc': ['shattered', 'plants.fadeleaf.desc'],
  'Firebloom.name': ['shattered', 'plants.firebloom.name'],
  'Firebloom.desc': ['shattered', 'plants.firebloom.desc'],
  'Icecap.name': ['shattered', 'plants.icecap.name'],
  'Icecap.desc': {
    from: ['remixed', 'Icecap_Desc'],
    edits: [['冰冠花', '霜冰冠']],
    reason: '按术语表统一称呼和写法',
  },
  'Rotberry.name': {
    from: ['shattered', 'plants.rotberry.name'],
    edits: [['莓叢', '莓']],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'Rotberry.desc': {
    from: ['remixed', 'WandMaker_RotberryDesc'],
    edits: [
      ['種漿', '種灌木的漿'],
      ['攜帶者', '嚐起來像甜美的'],
      ['的甜蜜', ''],
    ],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'Rotberry.roar': {
    from: ['remixed', 'WandMaker_RotberryInfo'],
    edits: [
      ['悲鳴', '咆哮'],
      ['回蕩', '迴盪'],
    ],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'Sorrowmoss.name': ['shattered', 'plants.sorrowmoss.name'],
  'Sorrowmoss.desc': ['remixed', 'Sorrowmoss_Desc'],
  'Sungrass.name': ['shattered', 'plants.sungrass.name'],
  'Sungrass.desc': {
    from: ['remixed', 'Sungrass_Desc'],
    edits: [['緩慢但顯著的', '']],
    reason: '破碎版多出了「缓慢但显著」，原版没有',
  },
  'SungrassHealth.name': ['shattered', 'plants.sungrass$health.name'],
  'Plant.seedOf': ['shattered', 'plants.plant$seed.seed_of'],
} satisfies TranslationSources<typeof en>;
