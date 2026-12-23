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
    reason: '护甲叫 zirah，perisai 是盾',
  },
  'Sign.tip2': {
    from: ['remixed', 'Dungeon_Tips_1'],
    edits: [
      [
        'dalam kurungan bawah tanah mudah di cari atau nampak. Jika ada tersesat, cuba cari pintu-pintu',
        'di kurungan bawah tanah kelihatan pada pandangan pertama. Jika anda buntu, carilah pintu',
      ],
    ],
    reason: 'di cari 分写错',
  },
  'Sign.tip3': {
    from: ['remixed', 'Dungeon_Tips_2'],
    edits: [
      [
        'Perlu ingat tingkatkan kekuatan merupakan satu-satunya cara untuk memakai alatan yang lebih baik, atau anda boleh guna cara lain dengan mengurangkan keperluan kekuatannya melalui Skrol Penataran.',
        'Ingat, menaikkan Kekuatan bukan satu-satunya cara untuk menggunakan kelengkapan yang lebih baik. Anda boleh ambil jalan lain, iaitu menurunkan keperluan kekuatannya dengan Skrol Naik Taraf.',
      ],
    ],
    reason: '意思译反：“不是唯一办法”被说成唯一办法',
  },
  'Sign.tip4': { own: '自译，未经母语者审校' },
  'Sign.tip5': ['remixed', 'Dungeon_Tips_4'],
  'Sign.tip6': {
    from: ['remixed', 'Dungeon_Tips_5'],
    edits: [['keperluan ada untuk penggembaraan', 'yang anda perlukan untuk pengembaraan']],
    reason: 'pengembara 拼成了 penggembara',
  },
  'Sign.tip7': {
    from: ['remixed', 'Dungeon_Tips_6'],
    edits: [
      [
        'yang mungkin. Jangan pinggirkannya mana tahu ada gunanya nanti.',
        'mungkin. Jangan bertangguh sehingga saat anda benar-benar memerlukannya.',
      ],
    ],
    reason: '来源说“也许以后有用”，英文是别拖到需要时',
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
    reason: '改顺',
  },
  'Sign.tip10': ['remixed', 'Dungeon_Tips_9'],
  'Sign.tip11': {
    from: ['remixed', 'Dungeon_Tips_10'],
    edits: [['di sini. Untuk kemandirian anda.', 'wang. Hidup lebih lama.']],
    reason: '来源改掉了广告语的意思',
  },
  'Sign.tip12': {
    from: ['remixed', 'Dungeon_Tips_11'],
    edits: [
      [
        'Sekiranya anda diserang lebih dari seekor raksaksa pada masa yang sama, lebih baik mengundur diri di',
        'Apabila anda diserang oleh beberapa raksasa serentak, cubalah berundur ke',
      ],
    ],
    reason: 'raksasa 拼成了 raksaksa',
  },
  'Sign.tip13': {
    from: ['remixed', 'Dungeon_Tips_12'],
    edits: [
      [
        'dan pada masa yang sama terapung, anda tidak boleh padamkan',
        'sambil terapung, anda tidak boleh memadamkan',
      ],
    ],
    reason: '改顺',
  },
  'Sign.tip14': {
    from: ['remixed', 'Dungeon_Tips_13'],
    edits: [
      [
        'guna merasuk lebih daripada satu Ankh pada masa yang sama, kerana anda akan kehilangannya bila',
        'gunanya memiliki lebih daripada satu Ankh pada masa yang sama, kerana anda akan kehilangan yang lain apabila',
      ],
    ],
    reason: 'merasuk 是附身，不是拥有',
  },
  'Sign.tip15': {
    from: ['remixed', 'Dungeon_Tips_14'],
    edits: [['mesin', 'Mesin']],
    reason: '句首大写',
  },
  'Sign.tip16': {
    from: ['remixed', 'Dungeon_Tips_15'],
    edits: [['Penyelamat anda dalam', 'Hidup lebih selamat di']],
    reason: '来源改掉了广告语的意思',
  },
  'Sign.tip17': {
    from: ['remixed', 'Dungeon_Tips_16'],
    edits: [
      [
        'Sekiranya anda menatar senjata berkuasa sihir, ada kemungkinan tindakan ini boleh memusnahkan kuasa sihir tersebut.',
        'Apabila anda menaik taraf senjata yang disihir, ada kemungkinan sihir itu musnah.',
      ],
    ],
    reason: '改顺',
  },
  'Sign.tip18': { own: '自译，未经母语者审校' },
  'Sign.tip19': { own: '自译，未经母语者审校' },
  'Sign.tip20': {
    from: ['remixed', 'Dungeon_Tips_19'],
    edits: [['di bawa', 'dibawa']],
    reason: '介词和动词前缀分写错误',
  },
  'Sign.tip21': ['remixed', 'Dungeon_Tips_20'],
  'Sign.burn': { own: '自译，未经母语者审校' },
  'Chasm.title': ['remixed', 'Chasm_Chasm'],
  'Chasm.yes': {
    from: ['remixed', 'MissileWeapon_Yes'],
    edits: [['Saya', 'saya']],
    reason: '句中 Saya 不大写，pendirian 是立场',
  },
  'Chasm.no': {
    from: ['remixed', 'Chasm_No'],
    edits: [['Saya ubah pendirian saya', 'saya ubah fikiran']],
    reason: '句中 Saya 不大写，pendirian 是立场',
  },
  'Chasm.jump': {
    from: ['remixed', 'Chasm_Jump'],
    edits: [
      [
        'melompat masuk ke dalam jurang ini? Berkemungkinan anda',
        'terjun ke dalam jurang itu? Anda',
      ],
    ],
    reason: '改顺，berklik 不是词',
  },
  'Chasm.onDeath': {
    from: ['remixed', 'Chasm_Info'],
    edits: [['kerana terjatuh...', 'terjatuh...']],
    reason: '改顺，berklik 不是词',
  },
  'AlchemyPot.selectSeed': {
    from: ['remixed', 'AlchemyPot_SelectSeed'],
    edits: [['satu benih untuk ditanam', 'benih untuk dilontar']],
    reason: '来源把投掷说成丢弃或种下',
  },
} satisfies TranslationSources<typeof en>;
