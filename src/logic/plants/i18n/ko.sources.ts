// 每条 ko 译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// own 是没照抄的原因。
export default {
  'Plant.info': {
    from: ['remixed', 'Plant_Info'],
    edits: [
      ['%1$s', '%1$s'],
      ['%2$s', '%2$s'],
      ['%1$s를', '%1$s을(를)'],
    ],
    reason: '去掉仓库译文首尾的空格；统一韩语助词写法',
  },
  'Plant.seedOf': ['shattered', 'plants.plant$seed.seed_of'],
  'Dreamweed.name': ['remixed', 'Dreamweed_Name'],
  'Dreamweed.desc': {
    from: ['remixed', 'Dreamweed_Desc'],
    edits: [['것이다.', '것입니다.']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'Earthroot.name': ['shattered', 'plants.earthroot.name'],
  'Earthroot.desc': {
    from: ['remixed', 'Earthroot_Desc'],
    edits: [
      ['만든다면,', '만지면,'],
      ['생명체의', '생명체'],
      ['것이다.', '것입니다.'],
    ],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'EarthrootArmor.name': ['shattered', 'plants.earthroot$armor.name'],
  'Fadeleaf.name': ['shattered', 'plants.fadeleaf.name'],
  'Fadeleaf.desc': ['shattered', 'plants.fadeleaf.desc'],
  'Firebloom.name': ['shattered', 'plants.firebloom.name'],
  'Firebloom.desc': ['shattered', 'plants.firebloom.desc'],
  'Icecap.name': ['shattered', 'plants.icecap.name'],
  'Icecap.desc': {
    from: ['remixed', 'Icecap_Desc'],
    edits: [
      ['얼음송이를', '눈꽃송이를'],
      ['것이다.', '것입니다.'],
    ],
    reason: '按术语表统一用词；对照英文复查后修改（术语、语体、人称或错误）',
  },
  'Rotberry.name': ['shattered', 'plants.rotberry.name'],
  'Rotberry.desc': {
    from: ['remixed', 'WandMaker_RotberryDesc'],
    edits: [
      ['달콤하다-', '달콤합니다.'],
      ['죽음.', '죽음의 맛이죠.'],
    ],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'Rotberry.roar': {
    from: ['remixed', 'WandMaker_RotberryInfo'],
    edits: [['퍼져나갔다.', '퍼져나갔습니다.']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'Sorrowmoss.name': ['shattered', 'plants.sorrowmoss.name'],
  'Sorrowmoss.desc': ['shattered', 'plants.sorrowmoss.desc'],
  'Sungrass.name': ['shattered', 'plants.sungrass.name'],
  'Sungrass.desc': {
    from: ['remixed', 'Sungrass_Desc'],
    edits: [['유명하다.', '유명합니다.']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'SungrassHealth.name': ['shattered', 'plants.sungrass$health.name'],
} satisfies TranslationSources<typeof en>;
