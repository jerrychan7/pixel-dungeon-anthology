// 每条 ru 译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// own 是没照抄的原因。
export default {
  'Plant.info': ['remixed', 'Plant_Info'],
  'Plant.seedOf': {
    from: ['shattered', 'plants.plant$seed.seed_of'],
    edits: [['"%s"', '«%s»']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'Dreamweed.name': ['remixed', 'Dreamweed_Name'],
  'Dreamweed.desc': ['remixed', 'Dreamweed_Desc'],
  'Earthroot.name': ['shattered', 'plants.earthroot.name'],
  'Earthroot.desc': {
    from: ['remixed', 'Earthroot_Desc'],
    edits: [['Земляного Корня', 'Землекорня']],
    reason: '按术语表统一用词',
  },
  'EarthrootArmor.name': ['shattered', 'plants.earthroot$armor.name'],
  'Fadeleaf.name': ['shattered', 'plants.fadeleaf.name'],
  'Fadeleaf.desc': {
    from: ['shattered', 'plants.fadeleaf.desc'],
    edits: [['текущего уровня', 'текущего этажа']],
    reason: '按术语对照表统一楼层的叫法，和角色、物品的等级分开',
  },
  'Firebloom.name': ['shattered', 'plants.firebloom.name'],
  'Firebloom.desc': ['shattered', 'plants.firebloom.desc'],
  'Icecap.name': ['shattered', 'plants.icecap.name'],
  'Icecap.desc': {
    from: ['remixed', 'Icecap_Desc'],
    edits: [['При касании Ледовик испускает ', 'Если коснуться Ледяной лилии, она испустит ']],
    reason: '按术语表统一用词；对照英文复查后修改（术语、语体、人称或错误）',
  },
  'Rotberry.name': ['shattered', 'plants.rotberry.name'],
  'Rotberry.desc': ['remixed', 'WandMaker_RotberryDesc'],
  'Rotberry.roar': ['remixed', 'WandMaker_RotberryInfo'],
  'Sorrowmoss.name': ['shattered', 'plants.sorrowmoss.name'],
  'Sorrowmoss.desc': ['shattered', 'plants.sorrowmoss.desc'],
  'Sungrass.name': ['shattered', 'plants.sungrass.name'],
  'Sungrass.desc': ['remixed', 'Sungrass_Desc'],
  'SungrassHealth.name': ['shattered', 'plants.sungrass$health.name'],
} satisfies TranslationSources<typeof en>;
