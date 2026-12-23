// 每条Беларуская出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Plant.info': { own: '自译，未经母语者审校' },
  'Plant.seedOf': {
    from: ['shattered', 'plants.plant$seed.seed_of'],
    edits: [['%s', '({plant})']],
    reason: '对照英文复查后修改：术语、语法或正字法',
  },
  'Dreamweed.name': { own: '自译，未经母语者审校' },
  'Dreamweed.desc': { own: '自译，未经母语者审校' },
  'Earthroot.name': ['shattered', 'plants.earthroot.name'],
  'Earthroot.desc': { own: '自译，未经母语者审校' },
  'EarthrootArmor.name': {
    own: '自译，未经母语者审校；旧译文不用：herbal armor названы даспехам з берасты',
  },
  'Fadeleaf.name': ['shattered', 'plants.fadeleaf.name'],
  'Fadeleaf.desc': {
    from: ['shattered', 'plants.fadeleaf.desc'],
    edits: [['бягучага ўзроўню', 'на бягучым паверсе']],
    reason: '对照英文复查后修改：паверх названы ўзроўнем',
  },
  'Firebloom.name': {
    from: ['shattered', 'plants.firebloom.name'],
    edits: [['ен', 'енн']],
    reason: '对照英文复查后修改：«вогненая» — памылка правапісу',
  },
  'Firebloom.desc': {
    from: ['shattered', 'plants.firebloom.desc'],
    edits: [['ай лілеі, як гэта', 'най лілеі, як гэтая']],
    reason: '对照英文复查后修改：«вогненай» — памылка правапісу',
  },
  'Icecap.name': ['shattered', 'plants.icecap.name'],
  'Icecap.desc': { own: '自译，未经母语者审校' },
  'Rotberry.name': ['shattered', 'plants.rotberry.name'],
  'Rotberry.desc': { own: '自译，未经母语者审校' },
  'Rotberry.roar': { own: '自译，未经母语者审校' },
  'Sorrowmoss.name': ['shattered', 'plants.sorrowmoss.name'],
  'Sorrowmoss.desc': ['shattered', 'plants.sorrowmoss.desc'],
  'Sungrass.name': ['shattered', 'plants.sungrass.name'],
  'Sungrass.desc': { own: '自译，未经母语者审校' },
  'SungrassHealth.name': ['shattered', 'plants.sungrass$health.name'],
} satisfies TranslationSources<typeof en>;
