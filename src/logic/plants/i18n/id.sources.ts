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
    reason: '称呼统一成 kamu、aku',
  },
  'Plant.seedOf': ['shattered', 'plants.plant$seed.seed_of'],
  'Dreamweed.name': {
    from: ['remixed', 'Dreamweed_Name'],
    edits: [['Dreamweed', 'Rumput mimpi']],
    reason: '植物名有没译的英文，kantong es 译错，说明改顺',
  },
  'Dreamweed.desc': {
    from: ['remixed', 'Dreamweed_Desc'],
    edits: [
      [
        'menyentuh Dreamweed akan muncul awan gas membingungkan yang berkilau.',
        'tersentuh, rumput mimpi mengeluarkan awan gas pembingung yang berkilauan.',
      ],
    ],
    reason: '植物名有没译的英文，kantong es 译错，说明改顺',
  },
  'Earthroot.name': {
    from: ['shattered', 'plants.earthroot.name'],
    edits: [['akar', 'Akar']],
    reason: '大小写、标点照英文',
  },
  'Earthroot.desc': ['remixed', 'Earthroot_Desc'],
  'EarthrootArmor.name': {
    from: ['remixed', 'EarthrootBuff_Name'],
    edits: [['alami', 'herbal']],
    reason: '术语统一',
  },
  'Fadeleaf.name': {
    from: ['shattered', 'plants.fadeleaf.name'],
    edits: [['daun', 'Daun']],
    reason: '大小写、标点照英文',
  },
  'Fadeleaf.desc': {
    from: ['shattered', 'plants.fadeleaf.desc'],
    edits: [
      [
        'apapun ke tempat acak di level yang sama.',
        'makhluk apa pun ke tempat acak di lantai ini.',
      ],
    ],
    reason: '地城层叫 lantai，角色和物品的等级叫 level',
  },
  'Firebloom.name': {
    from: ['shattered', 'plants.firebloom.name'],
    edits: [['bunga', 'Bunga']],
    reason: '大小写、标点照英文',
  },
  'Firebloom.desc': {
    from: ['shattered', 'plants.firebloom.desc'],
    edits: [['tanaman itu akan terbakar.', 'ia menyambar menjadi api.']],
    reason: '植物名有没译的英文，kantong es 译错，说明改顺',
  },
  'Icecap.name': {
    from: ['shattered', 'plants.icecap.name'],
    edits: [['kantong', 'Tudung']],
    reason: '植物名有没译的英文，kantong es 译错，说明改顺',
  },
  'Icecap.desc': {
    from: ['remixed', 'Icecap_Desc'],
    edits: [
      [
        'menyentuh setangkai Icecap akan keluar serbuk sari, yang akan membekukan semuanya yang ada dekatnya.',
        'tersentuh, tudung es melepaskan serbuk sari yang membekukan segala sesuatu di sekitarnya.',
      ],
    ],
    reason: '植物名有没译的英文，kantong es 译错，说明改顺',
  },
  'Rotberry.name': {
    from: ['shattered', 'plants.rotberry.name'],
    edits: [['rotberry', 'Rotberry']],
    reason: '大小写、标点照英文',
  },
  'Rotberry.desc': {
    from: ['remixed', 'WandMaker_RotberryDesc'],
    edits: [
      [
        'dari semak ini rasanya seperti kematian yang manis dan manis.',
        'semak ini rasanya seperti kematian yang manis, manis sekali.',
      ],
    ],
    reason: '植物名有没译的英文，kantong es 译错，说明改顺',
  },
  'Rotberry.roar': {
    from: ['remixed', 'WandMaker_RotberryInfo'],
    edits: [['ruang bawah tanah!', 'dungeon!']],
    reason: '植物名有没译的英文，kantong es 译错，说明改顺',
  },
  'Sorrowmoss.name': {
    from: ['shattered', 'plants.sorrowmoss.name'],
    edits: [['lumut', 'Lumut']],
    reason: '大小写、标点照英文',
  },
  'Sorrowmoss.desc': {
    from: ['shattered', 'plants.sorrowmoss.desc'],
    edits: [['silet, dilapisi dengan', 'silet yang berlapis']],
    reason: '植物名有没译的英文，kantong es 译错，说明改顺',
  },
  'Sungrass.name': {
    from: ['shattered', 'plants.sungrass.name'],
    edits: [['rumput', 'Rumput']],
    reason: '大小写、标点照英文',
  },
  'Sungrass.desc': {
    from: ['remixed', 'Sungrass_Desc'],
    edits: [
      [
        'Sungrass dikenal karena getahnya dapat',
        'Rumput matahari terkenal karena getahnya berkhasiat',
      ],
    ],
    reason: '植物名有没译的英文，kantong es 译错，说明改顺',
  },
  'SungrassHealth.name': {
    from: ['shattered', 'plants.sungrass$health.name'],
    edits: [['penyembuhan', 'Penyembuhan']],
    reason: '大小写、标点照英文',
  },
} satisfies TranslationSources<typeof en>;
