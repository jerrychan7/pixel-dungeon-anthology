// 每条印尼语出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Sign.deadEnd': {
    from: ['remixed', 'Dungeon_DeadEnd'],
    edits: [['Apakah yang Anda lakukan', 'Sedang apa kamu']],
    reason: '称呼统一成 kamu、aku',
  },
  'Sign.tip1': {
    from: ['remixed', 'Dungeon_Tips_0'],
    edits: [
      [
        'kekuatan Anda, gunakan senjata dan baju besi yang bisa Anda',
        'kekuatanmu, pakailah senjata dan zirah yang sanggup kamu',
      ],
    ],
    reason: '称呼统一成 kamu、aku；护甲统一叫 zirah',
  },
  'Sign.tip2': {
    from: ['remixed', 'Dungeon_Tips_1'],
    edits: [
      ['pada pandangan pertama. Jika Anda terjebak, cari', 'sekilas. Jika kamu mentok, carilah'],
    ],
    reason: '称呼统一成 kamu、aku',
  },
  'Sign.tip3': {
    from: ['remixed', 'Dungeon_Tips_2'],
    edits: [
      [
        'Ingat bahwa meningkatkan kekuatan Anda bukan satu-satunya cara untuk mengakses peralatan yang lebih baik, Anda dapat pergi ke arah lain dengan menurunkan persyaratan kekuatannya dengan Gulungan peningkatan.',
        'Ingat, menaikkan Kekuatan bukan satu-satunya cara memakai perlengkapan yang lebih baik. Kamu bisa menempuh cara lain, yaitu menurunkan syarat kekuatannya dengan Gulungan Peningkatan.',
      ],
    ],
    reason: '称呼统一成 kamu、aku',
  },
  'Sign.tip4': { own: '自译，未经母语者审校' },
  'Sign.tip5': ['remixed', 'Dungeon_Tips_4'],
  'Sign.tip6': {
    from: ['remixed', 'Dungeon_Tips_5'],
    edits: [['Anda butuhkan', 'kamu perlukan']],
    reason: '称呼统一成 kamu、aku',
  },
  'Sign.tip7': {
    from: ['remixed', 'Dungeon_Tips_6'],
    edits: [
      [
        'gulungan Anda sesegera mungkin. Jangan menundanya pada saat Anda',
        'gulunganmu secepat mungkin. Jangan tunda sampai saat kamu',
      ],
    ],
    reason: '称呼统一成 kamu、aku',
  },
  'Sign.tip8': {
    from: ['remixed', 'Dungeon_Tips_7'],
    edits: [['ada salahnya, tapi kelaparan memang', 'menyakitkan, tetapi kelaparan']],
    reason: '提示句改顺',
  },
  'Sign.tip9': {
    from: ['remixed', 'Dungeon_Tips_8'],
    edits: [
      [
        'kejutan memiliki peluang lebih baik untuk menyerang. Misalnya, Anda dapat menyergap musuh Anda di balik pintu tertutup ketika Anda tahu itu',
        'mendadak lebih besar peluangnya untuk kena. Misalnya, kamu bisa menyergap musuh dari balik pintu tertutup saat tahu ia',
      ],
    ],
    reason: '称呼统一成 kamu、aku',
  },
  'Sign.tip10': ['remixed', 'Dungeon_Tips_9'],
  'Sign.tip11': {
    from: ['remixed', 'Dungeon_Tips_10'],
    edits: [['Menghabiskan', 'Belanjakan']],
    reason: '提示句改顺',
  },
  'Sign.tip12': {
    from: ['remixed', 'Dungeon_Tips_11'],
    edits: [
      [
        'Saat Anda diserang oleh beberapa monster secara bersamaan, cobalah untuk mundur di',
        'Jika diserang beberapa monster sekaligus, cobalah mundur ke',
      ],
    ],
    reason: '称呼统一成 kamu、aku',
  },
  'Sign.tip13': {
    from: ['remixed', 'Dungeon_Tips_12'],
    edits: [
      [
        'Anda terbakar dan melayang, Anda tidak bisa memadamkan api di dalam',
        'kamu terbakar sambil melayang, kamu tidak bisa memadamkan api dengan',
      ],
    ],
    reason: '称呼统一成 kamu、aku',
  },
  'Sign.tip14': {
    from: ['remixed', 'Dungeon_Tips_13'],
    edits: [
      [
        'pada saat yang sama, karena Anda akan kehilangan mereka saat dibangkitkan.',
        'sekaligus, karena sisanya akan hilang saat kamu bangkit.',
      ],
    ],
    reason: '称呼统一成 kamu、aku',
  },
  'Sign.tip15': ['remixed', 'Dungeon_Tips_14'],
  'Sign.tip16': {
    from: ['remixed', 'Dungeon_Tips_15'],
    edits: [['Kehidupan yang lebih aman di penjara bawah tanah.', 'Hidup lebih aman di dungeon.']],
    reason: 'dungeon 全书照写，不叫 terungku',
  },
  'Sign.tip17': {
    from: ['remixed', 'Dungeon_Tips_16'],
    edits: [
      [
        'Anda mengupgrade senjata yang tersihir, ada peluang untuk menghancurkan sihir itu.',
        'meningkatkan senjata yang disihir, ada kemungkinan enchantment-nya hancur.',
      ],
    ],
    reason: '称呼统一成 kamu、aku',
  },
  'Sign.tip18': { own: '自译，未经母语者审校' },
  'Sign.tip19': { own: '自译，未经母语者审校' },
  'Sign.tip20': {
    from: ['remixed', 'Dungeon_Tips_19'],
    edits: [['Tidak ada senjata yang diizinkan', 'Dilarang membawa senjata']],
    reason: '提示句改顺',
  },
  'Sign.tip21': ['remixed', 'Dungeon_Tips_20'],
  'Sign.burn': { own: '自译，未经母语者审校' },
  'Chasm.title': ['shattered', 'levels.features.chasm.chasm'],
  'Chasm.yes': ['shattered', 'items.artifacts.chaliceofblood.yes'],
  'Chasm.no': ['shattered', 'items.artifacts.chaliceofblood.no'],
  'Chasm.jump': {
    from: ['remixed', 'Chasm_Jump'],
    edits: [
      [
        'Apakah anda yakin akan melompat ke dalam jurang? Anda mungkin dapat',
        'Yakin mau melompat ke jurang? Kamu bisa',
      ],
    ],
    reason: '称呼统一成 kamu、aku',
  },
  'Chasm.onDeath': {
    from: ['shattered', 'levels.features.chasm.ondeath'],
    edits: [['Kau', 'Kamu']],
    reason: '称呼统一成 kamu',
  },
  'AlchemyPot.selectSeed': {
    from: ['remixed', 'AlchemyPot_SelectSeed'],
    edits: [['biji', 'benih']],
    reason: '来源的 biji 改为全书的 benih',
  },
} satisfies TranslationSources<typeof en>;
