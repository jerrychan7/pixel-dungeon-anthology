// 每条捷克语出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Plant.info': { own: '自译，未经母语者审校' },
  'Plant.seedOf': {
    from: ['shattered', 'plants.plant$seed.seed_of'],
    edits: [['%s v semínku', 'semínko: {plant}']],
    reason: '订正误译、语法、主角性别指代或措辞',
  },
  'Dreamweed.name': { own: '自译，未经母语者审校' },
  'Dreamweed.desc': { own: '自译，未经母语者审校' },
  'Earthroot.name': ['shattered', 'plants.earthroot.name'],
  'Earthroot.desc': { own: '自译，未经母语者审校' },
  'EarthrootArmor.name': ['shattered', 'plants.earthroot$armor.name'],
  'Fadeleaf.name': ['shattered', 'plants.fadeleaf.name'],
  'Fadeleaf.desc': ['shattered', 'plants.fadeleaf.desc'],
  'Firebloom.name': ['shattered', 'plants.firebloom.name'],
  'Firebloom.desc': ['shattered', 'plants.firebloom.desc'],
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
