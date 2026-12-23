// 每条匈牙利语译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Plant.info': {
    from: ['remixed', 'Plant_Info'],
    edits: [
      [
        'Dobd ezt a magot arra a helyre ahol növeszteni akarod %1$s. %2$s',
        'Dobd ezt a magot oda, ahol ezt a növényt szeretnéd termeszteni: {plant}.\n\n{desc}',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'Plant.seedOf': ['shattered', 'plants.plant$seed.seed_of'],
  'Dreamweed.name': {
    from: ['remixed', 'Dreamweed_Name'],
    edits: [['Álomfű', 'álomfű']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Dreamweed.desc': {
    from: ['remixed', 'Dreamweed_Desc'],
    edits: [
      [
        'Az Álomfűhöz érve eltűntet egy csillogó zavaró füstöt.',
        'Ha valami hozzáér az álomfűhöz, az zavaró gáz csillogó felhőjét bocsátja ki.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'Earthroot.name': ['shattered', 'plants.earthroot.name'],
  'Earthroot.desc': {
    from: ['remixed', 'Earthroot_Desc'],
    edits: [
      [
        'Amikor egy lény a Földgyökérhez ér, a gyökerei egyfajta természetes páncélt csinál körülötte.',
        'Amikor egy lény hozzáér a földgyökérhez, annak gyökerei egyfajta természetes páncélt képeznek körülötte.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'EarthrootArmor.name': ['shattered', 'plants.earthroot$armor.name'],
  'Fadeleaf.name': ['shattered', 'plants.fadeleaf.name'],
  'Fadeleaf.desc': {
    from: ['shattered', 'plants.fadeleaf.desc'],
    edits: [
      [
        'Bármely lényt, amely megérinti az illólevelet, az adott szint egy véletlenszerű pontjára teleportálja.',
        'Bármely lényt, amely megérinti az illólevelet, az adott emelet egy véletlenszerű pontjára teleportálja.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'Firebloom.name': ['shattered', 'plants.firebloom.name'],
  'Firebloom.desc': ['shattered', 'plants.firebloom.desc'],
  'Icecap.name': ['shattered', 'plants.icecap.name'],
  'Icecap.desc': {
    from: ['remixed', 'Icecap_Desc'],
    edits: [
      [
        'Egy Jégsüveghez érve kiválaszt egy virágport, ami megfagyaszt mindent a közelében.',
        'Érintésre a jégsüveg virágport bocsát ki, amely mindent megfagyaszt a közelében.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'Rotberry.name': ['shattered', 'plants.rotberry.name'],
  'Rotberry.desc': {
    from: ['remixed', 'WandMaker_RotberryDesc'],
    edits: [
      [
        'Ennek a bokornak a bogyói édesek, édesek mint a halál.',
        'Ennek a bokornak a bogyói édesek, édesek, mint a halál.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'Rotberry.roar': {
    from: ['remixed', 'WandMaker_RotberryInfo'],
    edits: [
      [
        'A mag egy hangos üvöltést bocsájtott ki magából ami az egész kazamatában viszhangzott.',
        'A mag üvöltést hallat, amely az egész kazamatában visszhangzik!',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'Sorrowmoss.name': ['shattered', 'plants.sorrowmoss.name'],
  'Sorrowmoss.desc': ['shattered', 'plants.sorrowmoss.desc'],
  'Sungrass.name': ['shattered', 'plants.sungrass.name'],
  'Sungrass.desc': {
    from: ['remixed', 'Sungrass_Desc'],
    edits: [
      [
        'A Napfű ismert a nedvének gyógyító tulajdonságáról.',
        'A napfű ismert a nedvének gyógyító tulajdonságáról.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'SungrassHealth.name': ['shattered', 'plants.sungrass$health.name'],
} satisfies TranslationSources<typeof en>;
