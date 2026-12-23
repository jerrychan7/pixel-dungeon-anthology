// 每条马来语出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Plant.info': {
    from: ['remixed', 'Plant_Info'],
    edits: [['yang mahu tanam %1$s. %2$s', 'anda mahu menanam {plant}. {desc}']],
    reason: '对照英文订正并统一术语',
  },
  'Plant.seedOf': ['remixed', 'Plant_Seed'],
  'Dreamweed.name': ['remixed', 'Dreamweed_Name'],
  'Dreamweed.desc': {
    from: ['remixed', 'Dreamweed_Desc'],
    edits: [
      [
        'sahaja menyentuh Rumpai Mimpi ia akan semburkan gas bergemerlapan yang mengelirukan',
        'disentuh, Rumpai Mimpi mengeluarkan awan gas mengelirukan yang bergemerlapan.',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'Earthroot.name': ['remixed', 'Earthroot_Name'],
  'Earthroot.desc': {
    from: ['remixed', 'Earthroot_Desc'],
    edits: [['perisai alamiah disekelilingnya.', 'sejenis zirah semula jadi di sekelilingnya.']],
    reason: '对照英文订正并统一术语',
  },
  'EarthrootArmor.name': {
    from: ['remixed', 'EarthrootBuff_Name'],
    edits: [['Perisai', 'Zirah']],
    reason: '对照英文订正并统一术语',
  },
  'Fadeleaf.name': ['remixed', 'Fadeleaf_Name'],
  'Fadeleaf.desc': {
    from: ['remixed', 'Fadeleaf_Desc'],
    edits: [
      [
        'pindahkan sesiapa sahaja ke lokasi secara rawak dalam aras yang sama',
        'memindahkan sesiapa sahaja ke lokasi rawak dalam aras yang sama.',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'Firebloom.name': ['remixed', 'Firebloom_Name'],
  'Firebloom.desc': ['remixed', 'Firebloom_Desc'],
  'Icecap.name': { own: '自译，未经母语者审校' },
  'Icecap.desc': {
    from: ['remixed', 'Icecap_Desc'],
    edits: [
      [
        'sahaja menyentuh kulat ais, ia akan menyembur debunga yang dapat membekukan sesuatu disekelilingnya.',
        'disentuh, Tudung Ais mengeluarkan debunga yang membekukan segala-galanya di sekitarnya.',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'Rotberry.name': { own: '自译，未经母语者审校' },
  'Rotberry.desc': {
    from: ['remixed', 'WandMaker_RotberryDesc'],
    edits: [
      [
        'Beri pokok renik ini yang rasanya seakan-akan kemanisan mati.',
        'Buah beri pokok renik ini rasanya seperti maut yang manis, manis sekali.',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'Rotberry.roar': ['remixed', 'WandMaker_RotberryInfo'],
  'Sorrowmoss.name': ['remixed', 'Sorrowmoss_Name'],
  'Sorrowmoss.desc': {
    from: ['remixed', 'Sorrowmoss_Desc'],
    edits: [
      ['berduri, mengandungi racun berbisa yang boleh', 'setajam pisau cukur, disaluti bisa yang'],
    ],
    reason: '对照英文订正并统一术语',
  },
  'Sungrass.name': ['remixed', 'Sungrass_Name'],
  'Sungrass.desc': {
    from: ['remixed', 'Sungrass_Desc'],
    edits: [
      [
        'dikenali dengan lelehan getahnya yang berkhasiat dalam penyembuhan.',
        'terkenal dengan khasiat penyembuhan getahnya.',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'SungrassHealth.name': ['remixed', 'SungrassBuff_Name'],
} satisfies TranslationSources<typeof en>;
