// 每条马来语出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Sign.deadEnd': ['remixed', 'Dungeon_DeadEnd'],
  'Sign.tip1': {
    from: ['remixed', 'Dungeon_Tips_0'],
    edits: [
      [
        'pandang remeh kekuatan yang anda miliki, gunakan senjata dan perisai',
        'terlalu yakin dengan kekuatan anda, gunakan senjata dan zirah',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'Sign.tip2': {
    from: ['remixed', 'Dungeon_Tips_1'],
    edits: [
      [
        'dalam kurungan bawah tanah mudah di cari atau nampak. Jika ada tersesat, cuba cari pintu-pintu',
        'di kurungan bawah tanah kelihatan pada pandangan pertama. Jika anda buntu, carilah pintu',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'Sign.tip3': {
    from: ['remixed', 'Dungeon_Tips_2'],
    edits: [
      [
        'Perlu ingat tingkatkan kekuatan merupakan satu-satunya cara untuk memakai alatan yang lebih baik, atau anda boleh guna cara lain dengan mengurangkan keperluan kekuatannya melalui Skrol Penataran.',
        'Ingat, menaikkan Kekuatan bukan satu-satunya cara untuk menggunakan kelengkapan yang lebih baik. Anda boleh ambil jalan lain, iaitu menurunkan keperluan kekuatannya dengan Skrol Naik Taraf.',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'Sign.tip4': { own: '自译，未经母语者审校' },
  'Sign.tip5': { own: '自译，未经母语者审校' },
  'Sign.tip6': {
    from: ['remixed', 'Dungeon_Tips_5'],
    edits: [['keperluan ada untuk penggembaraan', 'yang anda perlukan untuk pengembaraan']],
    reason: '对照英文订正并统一术语',
  },
  'Sign.tip7': {
    from: ['remixed', 'Dungeon_Tips_6'],
    edits: [
      [
        'yang mungkin. Jangan pinggirkannya mana tahu ada gunanya nanti.',
        'mungkin. Jangan bertangguh sehingga saat anda benar-benar memerlukannya.',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'Sign.tip8': ['remixed', 'Dungeon_Tips_7'],
  'Sign.tip9': {
    from: ['remixed', 'Dungeon_Tips_8'],
    edits: [
      [
        'memberi peluang lebih baik untuk berjaya. Contohnya, anda boleh serang hendap musuh anda di balik pintu sekiranya anda tahu dia semakin hampir.',
        'lebih berpeluang mengena. Contohnya, anda boleh menyerang hendap musuh dari sebalik pintu tertutup apabila anda tahu ia sedang menghampiri.',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'Sign.tip10': ['remixed', 'Dungeon_Tips_9'],
  'Sign.tip11': {
    from: ['remixed', 'Dungeon_Tips_10'],
    edits: [['di sini. Untuk kemandirian anda.', 'wang. Hidup lebih lama.']],
    reason: '对照英文订正并统一术语',
  },
  'Sign.tip12': {
    from: ['remixed', 'Dungeon_Tips_11'],
    edits: [
      [
        'Sekiranya anda diserang lebih dari seekor raksaksa pada masa yang sama, lebih baik mengundur diri di',
        'Apabila anda diserang oleh beberapa raksasa serentak, cubalah berundur ke',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'Sign.tip13': {
    from: ['remixed', 'Dungeon_Tips_12'],
    edits: [
      [
        'dan pada masa yang sama terapung, anda tidak boleh padamkan',
        'sambil terapung, anda tidak boleh memadamkan',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'Sign.tip14': {
    from: ['remixed', 'Dungeon_Tips_13'],
    edits: [
      [
        'guna merasuk lebih daripada satu Ankh pada masa yang sama, kerana anda akan kehilangannya bila',
        'gunanya memiliki lebih daripada satu Ankh pada masa yang sama, kerana anda akan kehilangan yang lain apabila',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'Sign.tip15': {
    from: ['remixed', 'Dungeon_Tips_14'],
    edits: [['mesin', 'Mesin']],
    reason: '对照英文订正并统一术语',
  },
  'Sign.tip16': {
    from: ['remixed', 'Dungeon_Tips_15'],
    edits: [['Penyelamat anda dalam', 'Hidup lebih selamat di']],
    reason: '对照英文订正并统一术语',
  },
  'Sign.tip17': {
    from: ['remixed', 'Dungeon_Tips_16'],
    edits: [
      [
        'Sekiranya anda menatar senjata berkuasa sihir, ada kemungkinan tindakan ini boleh memusnahkan kuasa sihir tersebut.',
        'Apabila anda menaik taraf senjata yang disihir, ada kemungkinan sihir itu musnah.',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'Sign.tip18': { own: '自译，未经母语者审校' },
  'Sign.tip19': { own: '自译，未经母语者审校' },
  'Sign.tip20': { own: '自译，未经母语者审校' },
  'Sign.tip21': ['remixed', 'Dungeon_Tips_20'],
  'Sign.burn': { own: '自译，未经母语者审校' },
  'Chasm.title': ['remixed', 'Chasm_Chasm'],
  'Chasm.yes': {
    from: ['remixed', 'Chasm_Yes'],
    edits: [['Saya tahu apa yang perlu dibuat', 'saya tahu apa yang saya buat']],
    reason: '对照英文订正并统一术语',
  },
  'Chasm.no': {
    from: ['remixed', 'Chasm_No'],
    edits: [['Saya ubah pendirian saya', 'saya ubah fikiran']],
    reason: '对照英文订正并统一术语',
  },
  'Chasm.jump': {
    from: ['remixed', 'Chasm_Jump'],
    edits: [
      [
        'melompat masuk ke dalam jurang ini? Berkemungkinan anda',
        'terjun ke dalam jurang itu? Anda',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'Chasm.onDeath': {
    from: ['remixed', 'Chasm_Info'],
    edits: [['kerana terjatuh...', 'terjatuh...']],
    reason: '对照英文订正并统一术语',
  },
  'AlchemyPot.selectSeed': {
    from: ['remixed', 'AlchemyPot_SelectSeed'],
    edits: [['satu benih untuk ditanam', 'benih untuk dilontar']],
    reason: '对照英文订正并统一术语',
  },
} satisfies TranslationSources<typeof en>;
