// 每条 uk 译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// own 是没照抄的原因。
export default {
  'Plant.info': {
    own: '自译，未经母语者审校',
  },
  'Plant.seedOf': {
    own: '自译，未经母语者审校',
  },
  'Dreamweed.name': {
    own: '自译，未经母语者审校',
  },
  'Dreamweed.desc': {
    own: '自译，未经母语者审校',
  },
  'Earthroot.name': ['shattered', 'plants.earthroot.name'],
  'Earthroot.desc': {
    own: '自译，未经母语者审校',
  },
  'EarthrootArmor.name': ['shattered', 'plants.earthroot$armor.name'],
  'Fadeleaf.name': ['shattered', 'plants.fadeleaf.name'],
  'Fadeleaf.desc': {
    from: ['shattered', 'plants.fadeleaf.desc'],
    edits: [
      ['перемістить тебе ', 'телепортує будь-яку істоту '],
      ['поверху', 'поверху.'],
    ],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'Firebloom.name': ['shattered', 'plants.firebloom.name'],
  'Firebloom.desc': ['shattered', 'plants.firebloom.desc'],
  'Icecap.name': ['shattered', 'plants.icecap.name'],
  'Icecap.desc': {
    own: '自译，未经母语者审校',
  },
  'Rotberry.name': ['shattered', 'plants.rotberry.name'],
  'Rotberry.desc': {
    own: '自译，未经母语者审校',
  },
  'Rotberry.roar': ['remixed', 'WandMaker_RotberryInfo'],
  'Sorrowmoss.name': ['shattered', 'plants.sorrowmoss.name'],
  'Sorrowmoss.desc': {
    from: ['shattered', 'plants.sorrowmoss.desc'],
    edits: [['- ', '— ']],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'Sungrass.name': ['shattered', 'plants.sungrass.name'],
  'Sungrass.desc': {
    own: '自译，未经母语者审校',
  },
  'SungrassHealth.name': {
    own: '自译，未经母语者审校',
  },
} satisfies TranslationSources<typeof en>;
