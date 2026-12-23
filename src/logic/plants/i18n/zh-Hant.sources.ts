// 每条 zh-Hant 译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// own 是没照抄的原因。
export default {
  'Plant.info': ['remixed', 'Plant_Info'],
  'Dreamweed.name': ['remixed', 'Dreamweed_Name'],
  'Dreamweed.desc': {
    from: ['remixed', 'Dreamweed_Desc'],
    edits: [['將隱秘地釋放出一片閃光的混', '就會分泌出一團閃光的致']],
    reason: '改自 remixed:Dreamweed_Desc：secretes 是分泌，不是隱秘地',
  },
  'Earthroot.name': ['shattered', 'plants.earthroot.name'],
  'Earthroot.desc': {
    from: ['remixed', 'Earthroot_Desc'],
    edits: [['種', '根']],
    reason: '改自 remixed:Earthroot_Desc：地缚根错写成地缚种',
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
  'Rotberry.name': ['shattered', 'plants.rotberry.name'],
  'Rotberry.desc': ['remixed', 'WandMaker_RotberryDesc'],
  'Rotberry.roar': ['remixed', 'WandMaker_RotberryInfo'],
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
