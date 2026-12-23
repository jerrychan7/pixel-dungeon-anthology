// 每条 ko 译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// own 是没照抄的原因。
export default {
  'Plant.info': {
    from: ['remixed', 'Plant_Info'],
    edits: [
      ['%1$s', '{plant}'],
      ['%2$s', '{desc}'],
    ],
    reason: '去掉仓库译文首尾的空格',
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
  'Icecap.desc': ['remixed', 'Icecap_Desc'],
  'Rotberry.name': ['shattered', 'plants.rotberry.name'],
  'Rotberry.desc': ['remixed', 'WandMaker_RotberryDesc'],
  'Rotberry.roar': ['remixed', 'WandMaker_RotberryInfo'],
  'Sorrowmoss.name': ['shattered', 'plants.sorrowmoss.name'],
  'Sorrowmoss.desc': ['shattered', 'plants.sorrowmoss.desc'],
  'Sungrass.name': ['shattered', 'plants.sungrass.name'],
  'Sungrass.desc': ['remixed', 'Sungrass_Desc'],
  'SungrassHealth.name': ['shattered', 'plants.sungrass$health.name'],
  'Plant.seedOf': ['shattered', 'plants.plant$seed.seed_of'],
} satisfies TranslationSources<typeof en>;
