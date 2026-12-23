// 每条Türkçe出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Plant.info': {
    from: ['remixed', 'Plant_Info'],
    edits: [
      [
        '%1$s ekmek istediğin yere bu tohumu fırlat. %2$s',
        '{plant} yetiştirmek istediğin yere bu tohumu at. {desc}',
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Plant.seedOf': ['shattered', 'plants.plant$seed.seed_of'],
  'Dreamweed.name': {
    from: ['remixed', 'Dreamweed_Name'],
    edits: [['R', 'r']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Dreamweed.desc': {
    from: ['remixed', 'Dreamweed_Desc'],
    edits: [
      [
        'Bir Rüya otuna dokunulduğunda, ışıltılı ve kafa karıştırıcı bir gaz bulutu salgı',
        'Rüya otuna dokununca ışıltılı, sersemletici bir gaz bulutu sa',
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Earthroot.name': ['shattered', 'plants.earthroot.name'],
  'Earthroot.desc': {
    from: ['remixed', 'Earthroot_Desc'],
    edits: [
      [
        'Toprak Köküne dokunduğunda bu kökler etrafında doğal bir',
        'doğaköküne dokununca kökleri onun çevresinde bir tür doğal',
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'EarthrootArmor.name': ['shattered', 'plants.earthroot$armor.name'],
  'Fadeleaf.name': ['shattered', 'plants.fadeleaf.name'],
  'Fadeleaf.desc': {
    from: ['shattered', 'plants.fadeleaf.desc'],
    edits: [
      [
        'Bir soluk yaprağa dokunmak, herhangi bir yaratığı mevcut seviyede rastgele bir yere ışınlayacaktı',
        'Solukyaprağa dokunmak her yaratığı bu katta rastgele bir yere ışınla',
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Firebloom.name': ['shattered', 'plants.firebloom.name'],
  'Firebloom.desc': {
    from: ['shattered', 'plants.firebloom.desc'],
    edits: [
      [
        'Herhangi bir şey ateşçiçeğine dokunduğunda alev alı',
        'Bir şey ateşçiçeğine dokununca alevler içinde patla',
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Icecap.name': ['shattered', 'plants.icecap.name'],
  'Icecap.desc': {
    from: ['remixed', 'Icecap_Desc'],
    edits: [
      [
        'Buz Başlığına dokunduğunda etraftaki herşeyi donduran polenler salgı',
        'Dokununca buzbaşı, yakınındaki her şeyi donduran bir polen sa',
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Rotberry.name': ['shattered', 'plants.rotberry.name'],
  'Rotberry.desc': ['remixed', 'WandMaker_RotberryDesc'],
  'Rotberry.roar': {
    from: ['remixed', 'WandMaker_RotberryInfo'],
    edits: [
      [
        ' tüm zindan yanklanan bir kükreme yay',
        ', zindanın her yanında yankılanan bir kükreme sal',
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Sorrowmoss.name': ['shattered', 'plants.sorrowmoss.name'],
  'Sorrowmoss.desc': {
    from: ['shattered', 'plants.sorrowmoss.desc'],
    edits: [
      [
        ' yosunu, jilet gibi keskin yaprakları olan ve ölümcül bir zehirle kaplanmış',
        'yosunu, ustura gibi keskin yaprakları ölümcül zehirle kaplı',
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Sungrass.name': ['shattered', 'plants.sungrass.name'],
  'Sungrass.desc': {
    from: ['remixed', 'Sungrass_Desc'],
    edits: [
      [
        'eni özündeki iyileştirici özelliği ile bilinen bir çiçekti',
        'i, özsuyunun iyileştirici özellikleriyle ünlüdü',
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'SungrassHealth.name': ['shattered', 'plants.sungrass$health.name'],
} satisfies TranslationSources<typeof en>;
