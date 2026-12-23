// 每条马来语出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'ChargrilledMeat.name': ['remixed', 'ChargrilledMeat_Name'],
  'ChargrilledMeat.info': ['remixed', 'ChargrilledMeat_Info'],
  'Food.eaten': { own: '自译，未经母语者审校' },
  'Food.name': {
    from: ['remixed', 'Ration_Name'],
    edits: [['bekalan', 'catuan']],
    reason: '对照英文订正并统一术语',
  },
  'Food.info': ['remixed', 'Ration_Info'],
  'FrozenCarpaccio.name': ['remixed', 'FrozenCarpaccio_Name'],
  'FrozenCarpaccio.invisible': ['remixed', 'FrozenCarpaccio_Info1'],
  'FrozenCarpaccio.harden': {
    from: ['remixed', 'FrozenCarpaccio_Info2'],
    edits: [['menjadi semakin keras!', 'mengeras!']],
    reason: '对照英文订正并统一术语',
  },
  'FrozenCarpaccio.refresh': ['remixed', 'FrozenCarpaccio_Info3'],
  'FrozenCarpaccio.better': {
    from: ['remixed', 'FrozenCarpaccio_Info4'],
    edits: [['berasa semakin bertenaga!', 'rasa lebih segar!']],
    reason: '对照英文订正并统一术语',
  },
  'FrozenCarpaccio.info': {
    from: ['remixed', 'FrozenCarpaccio_Info'],
    edits: [
      [
        'Cara memakannya hanya makan potongan nipis daging tersebut.',
        'Satu-satunya cara memakannya ialah menghiris nipis. Dan dengan cara itu rupanya sedap juga.',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'MysteryMeat.name': ['remixed', 'MysteryMeat_Name'],
  'MysteryMeat.eaten': ['remixed', 'MysteryMeat_Message'],
  'MysteryMeat.hot': ['remixed', 'MysteryMeat_Info1'],
  'MysteryMeat.legs': { own: '自译，未经母语者审校' },
  'MysteryMeat.notWell': {
    from: ['remixed', 'MysteryMeat_Info3'],
    edits: [['berasa tidak bersemangat!', 'rasa tidak sedap badan.']],
    reason: '对照英文订正并统一术语',
  },
  'MysteryMeat.stuffed': {
    from: ['remixed', 'MysteryMeat_Info4'],
    edits: [['berasa kenyang.', 'sudah kekenyangan.']],
    reason: '对照英文订正并统一术语',
  },
  'MysteryMeat.info': ['remixed', 'MysteryMeat_Info'],
  'OverpricedRation.name': {
    from: ['remixed', 'OverpricedRation_Name'],
    edits: [['bekalan makanan', 'catuan makanan terlalu']],
    reason: '对照英文订正并统一术语',
  },
  'OverpricedRation.eaten': {
    from: ['remixed', 'OverpricedRation_Message'],
    edits: [['ini rasanya sedap.', 'itu rasanya boleh tahan.']],
    reason: '对照英文订正并统一术语',
  },
  'OverpricedRation.info': {
    from: ['remixed', 'OverpricedRation_Info'],
    edits: [
      [
        'Kelihatan bekalan makanan biasa tetapi lebih kecil',
        'Rupanya sama seperti catuan makanan biasa tetapi lebih kecil.',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'Pasty.name': {
    from: ['remixed', 'Pasty_Name'],
    edits: [['pai', 'pastri']],
    reason: '对照英文订正并统一术语',
  },
  'Pasty.info': {
    from: ['remixed', 'Pasty_Info'],
    edits: [
      [
        'Pai Cornwall asli ini mengandungi inti tradisi daging',
        'Ini pastri Cornish asli dengan inti tradisional daging lembu',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
} satisfies TranslationSources<typeof en>;
