// 每条 pl 译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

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
  'Earthroot.name': {
    own: '自译，未经母语者审校',
  },
  'Earthroot.desc': {
    own: '自译，未经母语者审校',
  },
  'EarthrootArmor.name': ['shattered', 'plants.earthroot$armor.name'],
  'Fadeleaf.name': ['shattered', 'plants.fadeleaf.name'],
  'Fadeleaf.desc': ['shattered', 'plants.fadeleaf.desc'],
  'Firebloom.name': ['shattered', 'plants.firebloom.name'],
  'Firebloom.desc': ['shattered', 'plants.firebloom.desc'],
  'Icecap.name': ['shattered', 'plants.icecap.name'],
  'Icecap.desc': {
    own: '自译，未经母语者审校',
  },
  'Rotberry.name': {
    own: '自译，未经母语者审校',
  },
  'Rotberry.desc': {
    from: ['remixed', 'WandMaker_RotberryDesc'],
    edits: [
      ['z ', ''],
      ['słodycz, słodycz śmierci.', 'słodka, słodziutka śmierć.'],
    ],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'Rotberry.roar': {
    from: ['remixed', 'WandMaker_RotberryInfo'],
    edits: [
      ['wyzwala ', 'wydaje '],
      ['rozchodzi ', 'niesie '],
      ['lochu!', 'lochach!'],
    ],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'Sorrowmoss.name': ['shattered', 'plants.sorrowmoss.name'],
  'Sorrowmoss.desc': ['shattered', 'plants.sorrowmoss.desc'],
  'Sungrass.name': {
    own: '自译，未经母语者审校',
  },
  'Sungrass.desc': {
    own: '自译，未经母语者审校',
  },
  'SungrassHealth.name': ['shattered', 'plants.sungrass$health.name'],
} satisfies TranslationSources<typeof en>;
