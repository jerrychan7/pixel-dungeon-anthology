// 每条 zh-Hans 译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// own 是没照抄的原因。
export default {
  'Plant.info': ['remixed', 'Plant_Info'],
  'Dreamweed.name': ['remixed', 'Dreamweed_Name'],
  'Dreamweed.desc': { own: '改自 remixed:Dreamweed_Desc：secretes 是分泌，不是隐秘地' },
  'Earthroot.name': ['shattered', 'plants.earthroot.name'],
  'Earthroot.desc': { own: 'remixed 把地缚根错写成地缚种' },
  'EarthrootArmor.name': ['shattered', 'plants.earthroot$armor.name'],
  'Fadeleaf.name': ['shattered', 'plants.fadeleaf.name'],
  'Fadeleaf.desc': ['espd', 'plants.fadeleaf.desc'],
  'Firebloom.name': ['shattered', 'plants.firebloom.name'],
  'Firebloom.desc': ['espd', 'plants.firebloom.desc'],
  'Icecap.name': ['shattered', 'plants.icecap.name'],
  'Icecap.desc': ['remixed', 'Icecap_Desc'],
  'Rotberry.name': ['shattered', 'plants.rotberry.name'],
  'Rotberry.desc': ['espd', 'actors.mobs.npcs.wandmaker.berrydesc'],
  'Rotberry.roar': ['espd', 'actors.mobs.npcs.wandmaker.pickup'],
  'Sorrowmoss.name': ['shattered', 'plants.sorrowmoss.name'],
  'Sorrowmoss.desc': ['shattered', 'plants.sorrowmoss.desc'],
  'Sungrass.name': ['shattered', 'plants.sungrass.name'],
  'Sungrass.desc': { own: '破碎版多出了“缓慢但显著”，原版没有' },
  'SungrassHealth.name': ['shattered', 'plants.sungrass$health.name'],
  'Plant.seedOf': ['shattered', 'plants.plant$seed.seed_of'],
} satisfies TranslationSources<typeof en>;
