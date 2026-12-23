// 每条马来语出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'CorpseDust.name': ['remixed', 'CorpseDust_Name'],
  'CorpseDust.info': {
    from: ['remixed', 'CorpseDust_Info'],
    edits: [
      [
        'Bebola mayat tidak berbeza dengan bebola debu biasa. Akan tetapi, anda tahu ia perlu dimusnahkan',
        'Dari luar, bebola debu mayat ini tidak berbeza dengan bebola debu biasa. Namun entah bagaimana anda tahu bahawa lebih baik ia disingkirkan',
      ],
    ],
    reason: '漏了尘（debu）和“不知怎的”',
  },
  'DarkGold.name': ['remixed', 'DarkGold_Name'],
  'DarkGold.info': {
    from: ['remixed', 'DarkGold_Info'],
    edits: [
      [
        'disebut gelap bukan kerana warnanya (ia tiada beza dengan emas biasa), tetapi ia menjadi cair dibawah sinaran matahari, oleh itu tidak bernilai di luar sana.',
        'dipanggil gelap bukan kerana warnanya (tiada beza dengan emas biasa), tetapi kerana ia cair di bawah sinaran matahari, menjadikannya tidak berguna di permukaan.',
      ],
    ],
    reason: '介词 di 应分写',
  },
  'DriedRose.name': ['remixed', 'DriedRose_Name'],
  'DriedRose.info': { own: '自译，未经母语者审校' },
  'DwarfToken.name': ['remixed', 'DwarfToken_Name'],
  'DwarfToken.info': {
    from: ['remixed', 'DwarfToken_Info'],
    edits: [
      [
        'penciptaan bersaiz besar mereka tersemat kepingan kecil logam ini tetapi',
        'ciptaan mereka yang lebih besar membawa kepingan logam kecil ini, yang',
      ],
    ],
    reason: '来源不成句',
  },
  'PhantomFish.name': { own: '自译，未经母语者审校' },
  'PhantomFish.invisible': ['remixed', 'FrozenCarpaccio_Info1'],
  'PhantomFish.info': { own: '自译，未经母语者审校' },
  'Pickaxe.noVein': ['remixed', 'Pickaxe_NoVein'],
  'Pickaxe.name': ['remixed', 'Pickaxe_Name'],
  'Pickaxe.info': {
    from: ['remixed', 'Pickaxe_Info'],
    edits: [
      [
        'bersaiz besar dan tegap ini digunakan untuk memecahkan batu. Ia juga',
        'yang besar dan tegap untuk memecahkan batu. Mungkin ia',
      ],
    ],
    reason: '来源句子有病句、错译或漏了意思，用自己的译文',
  },
  'RatSkull.name': ['remixed', 'RatSkull_Name'],
  'RatSkull.info': {
    from: ['remixed', 'RatSkull_Info'],
    edits: [
      [
        'Cantik kalau dijadikan hiasan dinding, tetapi baunya teramat busuk.',
        'Ia boleh jadi trofi pemburuan yang cantik, tetapi baunya terlalu busuk untuk digantung di dinding.',
      ],
    ],
    reason: '来源句子有病句、错译或漏了意思，用自己的译文',
  },
} satisfies TranslationSources<typeof en>;
