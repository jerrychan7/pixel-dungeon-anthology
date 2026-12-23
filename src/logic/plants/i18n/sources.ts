// 每个英文词条出自原版哪里，测试按它逐条核对。新写的。

import type { JavaSources } from '@shared/i18n';
import type { en } from './en';

export const sources = {
  'Plant.info': ['plants/Plant', 'TXT_INFO', 0, ['plant', 'desc']],
  'Dreamweed.name': ['plants/Dreamweed', 'plantName'],
  'Dreamweed.desc': ['plants/Dreamweed', 'TXT_DESC'],
  'Earthroot.name': ['plants/Earthroot', 'plantName'],
  'Earthroot.desc': ['plants/Earthroot', 'TXT_DESC'],
  'EarthrootArmor.name': ['plants/Earthroot', 'toString()'],
  'Fadeleaf.name': ['plants/Fadeleaf', 'plantName'],
  'Fadeleaf.desc': ['plants/Fadeleaf', 'TXT_DESC'],
  'Firebloom.name': ['plants/Firebloom', 'plantName'],
  'Firebloom.desc': ['plants/Firebloom', 'TXT_DESC'],
  'Icecap.name': ['plants/Icecap', 'plantName'],
  'Icecap.desc': ['plants/Icecap', 'TXT_DESC'],
  'Rotberry.name': ['plants/Rotberry', 'plantName'],
  'Rotberry.desc': ['plants/Rotberry', 'TXT_DESC'],
  'Rotberry.roar': ['plants/Rotberry', 'collect()'],
  'Sorrowmoss.name': ['plants/Sorrowmoss', 'plantName'],
  'Sorrowmoss.desc': ['plants/Sorrowmoss', 'TXT_DESC'],
  'Sungrass.name': ['plants/Sungrass', 'plantName'],
  'Sungrass.desc': ['plants/Sungrass', 'TXT_DESC'],
  'SungrassHealth.name': ['plants/Sungrass', 'toString()'],
  'Plant.seedOf': ['plants/Sungrass', 'name'],
} satisfies JavaSources<typeof en>;
