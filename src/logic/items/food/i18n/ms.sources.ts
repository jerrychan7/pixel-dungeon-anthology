// 每条马来语出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'ChargrilledMeat.name': ['remixed', 'ChargrilledMeat_Name'],
  'ChargrilledMeat.info': ['remixed', 'ChargrilledMeat_Info'],
  'Food.eaten': {
    from: ['remixed', 'Food_Message'],
    edits: [['Sedapnya makanan!', 'Makanan itu sedap sekali!']],
    reason: '来源句子有病句、错译或漏了意思，用自己的译文',
  },
  'Food.name': ['remixed', 'Ration_Name'],
  'Food.info': ['remixed', 'Ration_Info'],
  'FrozenCarpaccio.name': ['remixed', 'FrozenCarpaccio_Name'],
  'FrozenCarpaccio.invisible': ['remixed', 'FrozenCarpaccio_Info1'],
  'FrozenCarpaccio.harden': ['remixed', 'FrozenCarpaccio_Info2'],
  'FrozenCarpaccio.refresh': ['remixed', 'FrozenCarpaccio_Info3'],
  'FrozenCarpaccio.better': {
    from: ['remixed', 'FrozenCarpaccio_Info4'],
    edits: [['berasa semakin bertenaga!', 'rasa lebih segar!']],
    reason: '来源句子有病句、错译或漏了意思，用自己的译文',
  },
  'FrozenCarpaccio.info': {
    from: ['remixed', 'FrozenCarpaccio_Info'],
    edits: [
      [
        'Cara memakannya hanya makan potongan nipis daging tersebut.',
        'Satu-satunya cara memakannya ialah menghiris nipis. Dan dengan cara itu rupanya sedap juga.',
      ],
    ],
    reason: '来源漏了“切薄片居然也不错”',
  },
  'MysteryMeat.name': ['remixed', 'MysteryMeat_Name'],
  'MysteryMeat.eaten': ['remixed', 'MysteryMeat_Message'],
  'MysteryMeat.hot': ['remixed', 'MysteryMeat_Info1'],
  'MysteryMeat.legs': ['remixed', 'MysteryMeat_Info2'],
  'MysteryMeat.notWell': {
    from: ['remixed', 'MysteryMeat_Info3'],
    edits: [['berasa tidak bersemangat!', 'rasa tidak sedap badan.']],
    reason: '英文是身体不舒服，不是没精神',
  },
  'MysteryMeat.stuffed': ['remixed', 'MysteryMeat_Info4'],
  'MysteryMeat.info': ['remixed', 'MysteryMeat_Info'],
  'OverpricedRation.name': {
    from: ['remixed', 'OverpricedRation_Name'],
    edits: [['mahal', 'terlalu mahal']],
    reason: 'overpriced 是“太贵”',
  },
  'OverpricedRation.eaten': {
    from: ['remixed', 'OverpricedRation_Message'],
    edits: [['ini rasanya sedap.', 'itu rasanya boleh tahan.']],
    reason: 'okay 是“还行”，不是好吃',
  },
  'OverpricedRation.info': {
    from: ['remixed', 'OverpricedRation_Info'],
    edits: [
      [
        'Kelihatan bekalan makanan biasa tetapi lebih kecil',
        'Rupanya sama seperti bekalan makanan biasa tetapi lebih kecil.',
      ],
    ],
    reason: '来源漏了意思或句子不通',
  },
  'Pasty.name': ['remixed', 'Pasty_Name'],
  'Pasty.info': {
    from: ['remixed', 'Pasty_Info'],
    edits: [
      [
        'Pai Cornwall asli ini mengandungi inti tradisi daging',
        'Ini pai Cornish asli dengan inti tradisional daging lembu',
      ],
    ],
    reason: '来源漏了意思或句子不通',
  },
} satisfies TranslationSources<typeof en>;
