// 每条印尼语出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'CorpseDust.name': {
    from: ['shattered', 'items.quest.corpsedust.name'],
    edits: [['abu', 'debu']],
    reason: '对照英文订正并统一术语',
  },
  'CorpseDust.info': {
    from: ['remixed', 'CorpseDust_Info'],
    edits: [
      [
        'Bola debu mayat tidak berbeda secara lahiriah dari bola debu biasa. Namun, entah bagaimana Anda tahu bahwa lebih baik menyingkirkannya sesegera mungkin.',
        'Dari luar, gumpalan debu mayat ini tidak berbeda dengan gumpalan debu biasa. Namun entah bagaimana kamu tahu bahwa sebaiknya benda ini segera disingkirkan.',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'DarkGold.name': ['shattered', 'items.quest.darkgold.name'],
  'DarkGold.info': {
    from: ['shattered', 'items.quest.darkgold.desc'],
    edits: [
      [
        'dikatakan gelap bukan karena warnanya (tidak ada bedanya dengan emas biasa), tapi karena ini akan meleleh di bawah sinar matahari, membuatnya',
        'disebut gelap bukan karena warnanya (tidak berbeda dengan emas biasa), melainkan karena meleleh di bawah sinar matahari sehingga',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'DriedRose.name': ['shattered', 'items.artifacts.driedrose.name'],
  'DriedRose.info': {
    from: ['remixed', 'DriedRose_Info'],
    edits: [
      ['namun entah bagaimana semua kelopaknya', 'tetapi entah bagaimana semua kelopaknya masih'],
    ],
    reason: '对照英文订正并统一术语',
  },
  'DwarfToken.name': ['shattered', 'items.quest.dwarftoken.name'],
  'DwarfToken.info': {
    from: ['shattered', 'items.quest.dwarftoken.desc_old'],
    edits: [
      [
        'mereka yang lebih besar membawa potongan kecil logam yang tidak diketahui tujuannya. Mungkin itu perhiasan atau mungkin semacam tanda pengenal. Kurcaci adalah orang',
        'besar mereka membawa kepingan logam kecil yang kegunaannya tidak diketahui. Mungkin perhiasan, mungkin semacam tanda pengenal. Kurcaci memang kaum',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'PhantomFish.name': { own: '自译，未经母语者审校' },
  'PhantomFish.invisible': {
    from: ['shattered', 'items.food.frozencarpaccio.invis'],
    edits: [
      ['Kau melihat tanganmu jadi tembus pandang!', 'Kamu melihat tanganmu menjadi tak terlihat!'],
    ],
    reason: '对照英文订正并统一术语',
  },
  'PhantomFish.info': { own: '自译，未经母语者审校' },
  'Pickaxe.noVein': {
    from: ['remixed', 'Pickaxe_NoVein'],
    edits: [
      ['emas gelap disekitarmu yang bisa digali', 'urat emas gelap di dekatmu untuk ditambang'],
    ],
    reason: '对照英文订正并统一术语',
  },
  'Pickaxe.name': ['shattered', 'items.quest.pickaxe.name'],
  'Pickaxe.info': {
    from: ['remixed', 'Pickaxe_Info'],
    edits: [
      [
        'Ini adalah alat yang besar dan kokoh untuk memecahkan batu. Itu mungkin bisa digunakan',
        'Alat besar dan kokoh untuk memecah batu. Mungkin bisa dipakai',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'RatSkull.name': ['remixed', 'RatSkull_Name'],
  'RatSkull.info': {
    from: ['remixed', 'RatSkull_Info'],
    edits: [
      [
        'menjadi piala berburu yang bagus, tetapi baunya terlalu buruk untuk diletakkan',
        'jadi trofi berburu yang bagus, tetapi baunya terlalu busuk untuk dipajang',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
} satisfies TranslationSources<typeof en>;
