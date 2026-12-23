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
    reason: '对照英文订正并统一术语',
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
    reason: '对照英文订正并统一术语',
  },
  'DriedRose.name': ['remixed', 'DriedRose_Name'],
  'DriedRose.info': { own: '自译，未经母语者审校' },
  'DwarfToken.name': ['remixed', 'DwarfToken_Name'],
  'DwarfToken.info': ['remixed', 'DwarfToken_Info'],
  'PhantomFish.name': { own: '自译，未经母语者审校' },
  'PhantomFish.invisible': {
    from: ['remixed', 'FrozenCarpaccio_Info1'],
    edits: [['dapati', 'melihat']],
    reason: '对照英文订正并统一术语',
  },
  'PhantomFish.info': { own: '自译，未经母语者审校' },
  'Pickaxe.noVein': {
    from: ['remixed', 'Pickaxe_NoVein'],
    edits: [['yang boleh', 'anda untuk']],
    reason: '对照英文订正并统一术语',
  },
  'Pickaxe.name': ['remixed', 'Pickaxe_Name'],
  'Pickaxe.info': {
    from: ['remixed', 'Pickaxe_Info'],
    edits: [
      [
        'bersaiz besar dan tegap ini digunakan untuk memecahkan batu. Ia juga',
        'yang besar dan tegap untuk memecahkan batu. Mungkin ia',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'RatSkull.name': ['remixed', 'RatSkull_Name'],
  'RatSkull.info': { own: '自译，未经母语者审校' },
} satisfies TranslationSources<typeof en>;
