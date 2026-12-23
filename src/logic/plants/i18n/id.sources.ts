// 每条印尼语出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Plant.info': {
    from: ['remixed', 'Plant_Info'],
    edits: [
      [
        'Lempar biji ini ke tempat dimana Anda ingin menanamnya %1$s. %2$s',
        'Lemparkan benih ini ke tempat kamu ingin menumbuhkan {plant}. {desc}',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'Plant.seedOf': ['shattered', 'plants.plant$seed.seed_of'],
  'Dreamweed.name': { own: '自译，未经母语者审校' },
  'Dreamweed.desc': {
    from: ['remixed', 'Dreamweed_Desc'],
    edits: [
      [
        'menyentuh Dreamweed akan muncul awan gas membingungkan yang berkilau.',
        'tersentuh, rumput mimpi mengeluarkan awan gas pembingung yang berkilauan.',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'Earthroot.name': {
    from: ['shattered', 'plants.earthroot.name'],
    edits: [['akar', 'Akar']],
    reason: '对照英文订正并统一术语',
  },
  'Earthroot.desc': ['remixed', 'Earthroot_Desc'],
  'EarthrootArmor.name': {
    from: ['shattered', 'plants.earthroot$armor.name'],
    edits: [['armor', 'Zirah']],
    reason: '对照英文订正并统一术语',
  },
  'Fadeleaf.name': { own: '自译，未经母语者审校' },
  'Fadeleaf.desc': {
    from: ['shattered', 'plants.fadeleaf.desc'],
    edits: [
      [
        'hilang akan memindahkan apapun ke tempat acak di level yang sama.',
        'pudar akan memindahkan makhluk apa pun ke tempat acak di lantai ini.',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'Firebloom.name': {
    from: ['shattered', 'plants.firebloom.name'],
    edits: [['bunga', 'Bunga']],
    reason: '对照英文订正并统一术语',
  },
  'Firebloom.desc': {
    from: ['shattered', 'plants.firebloom.desc'],
    edits: [['tanaman itu akan terbakar.', 'ia menyambar menjadi api.']],
    reason: '对照英文订正并统一术语',
  },
  'Icecap.name': { own: '自译，未经母语者审校' },
  'Icecap.desc': {
    from: ['remixed', 'Icecap_Desc'],
    edits: [
      [
        'menyentuh setangkai Icecap akan keluar serbuk sari, yang akan membekukan semuanya yang ada dekatnya.',
        'tersentuh, tudung es melepaskan serbuk sari yang membekukan segala sesuatu di sekitarnya.',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'Rotberry.name': {
    from: ['shattered', 'plants.rotberry.name'],
    edits: [['rotberry', 'Rotberry']],
    reason: '对照英文订正并统一术语',
  },
  'Rotberry.desc': {
    from: ['remixed', 'WandMaker_RotberryDesc'],
    edits: [
      [
        'dari semak ini rasanya seperti kematian yang manis dan manis.',
        'semak ini rasanya seperti kematian yang manis, manis sekali.',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'Rotberry.roar': {
    from: ['remixed', 'WandMaker_RotberryInfo'],
    edits: [['ruang bawah tanah!', 'dungeon!']],
    reason: '对照英文订正并统一术语',
  },
  'Sorrowmoss.name': { own: '自译，未经母语者审校' },
  'Sorrowmoss.desc': {
    from: ['shattered', 'plants.sorrowmoss.desc'],
    edits: [
      [
        'kesedihan adalah bunga (bukan lumut) dengan kelopak setajam silet, dilapisi dengan',
        'duka adalah bunga (bukan lumut) dengan kelopak setajam silet yang berlapis',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'Sungrass.name': { own: '自译，未经母语者审校' },
  'Sungrass.desc': {
    from: ['remixed', 'Sungrass_Desc'],
    edits: [
      [
        'Sungrass dikenal karena getahnya dapat',
        'Rumput surya terkenal karena getahnya berkhasiat',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'SungrassHealth.name': {
    from: ['shattered', 'plants.sungrass$health.name'],
    edits: [['penyembuhan', 'Penyembuhan']],
    reason: '对照英文订正并统一术语',
  },
} satisfies TranslationSources<typeof en>;
