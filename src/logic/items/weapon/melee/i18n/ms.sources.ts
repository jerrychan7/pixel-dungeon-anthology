// 每条马来语出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'MeleeWeapon.intro.plain': { own: '自译，未经母语者审校' },
  'MeleeWeapon.intro.upgraded': { own: '自译，未经母语者审校' },
  'MeleeWeapon.intro.degraded': { own: '自译，未经母语者审校' },
  'MeleeWeapon.intro.broken': { own: '自译，未经母语者审校' },
  'MeleeWeapon.damage': {
    from: ['remixed', 'MeleeWeapon_Info2a'],
    edits: [
      ['kecederaan dikenakan ialah %d mata per', 'kecederaannya ialah {damage} mata bagi setiap'],
    ],
    reason: '来源句子不通顺',
  },
  'MeleeWeapon.typicalDamage': {
    from: ['remixed', 'MeleeWeapon_Info2b'],
    edits: [
      [
        'Kecederaan purata biasanya sebanyak %1$d mata per pukulan dan biasanya ia memerlukan %2$d mata kekuatan.',
        'Purata kecederaan biasa bagi senjata jenis ini ialah {damage} mata setiap pukulan dan biasanya memerlukan {str} mata Kekuatan.',
      ],
    ],
    reason: '来源句子不通顺',
  },
  'MeleeWeapon.tooHeavy': {
    from: ['remixed', 'MeleeWeapon_Info2c'],
    edits: [
      ['berkemungkinan terlalu berat untuk anda pakai.', 'mungkin terlalu berat untuk anda.'],
    ],
    reason: '来源句子不通顺',
  },
  'MeleeWeapon.balance.fast': { own: '自译，未经母语者审校' },
  'MeleeWeapon.balance.slow': { own: '自译，未经母语者审校' },
  'MeleeWeapon.balance.accurate': { own: '自译，未经母语者审校' },
  'MeleeWeapon.balance.inaccurate': { own: '自译，未经母语者审校' },
  'MeleeWeapon.balance.fastAccurate': { own: '自译，未经母语者审校' },
  'MeleeWeapon.balance.fastInaccurate': { own: '自译，未经母语者审校' },
  'MeleeWeapon.balance.slowAccurate': { own: '自译，未经母语者审校' },
  'MeleeWeapon.balance.slowInaccurate': { own: '自译，未经母语者审校' },
  'MeleeWeapon.balancedSpeed': {
    from: ['remixed', 'MeleeWeapon_Info4a'],
    edits: [],
    reason: '按英文保留末尾的空格',
  },
  'MeleeWeapon.balancedAccuracy': {
    from: ['remixed', 'MeleeWeapon_Info4b'],
    edits: [],
    reason: '按英文保留末尾的空格',
  },
  'MeleeWeapon.enchanted': {
    from: ['remixed', 'MeleeWeapon_Info5'],
    edits: [['disihirkan.', 'disihir.']],
    reason: 'disihirkan 改为 disihir',
  },
  'MeleeWeapon.encumbered': {
    from: ['remixed', 'MeleeWeapon_Info6a'],
    edits: [
      [
        'kerana kekuatan anda tidak mencukupi, kelajuan serangan anda menggunakan %s ini telah',
        'sebab Kekuatan anda tidak mencukupi, ketepatan dan kelajuan serangan anda dengan {name} ini',
      ],
    ],
    reason: '来源漏了命中或句子不通',
  },
  'MeleeWeapon.strong': {
    from: ['remixed', 'MeleeWeapon_Info6b'],
    edits: [
      [
        'kerana kelebihan kekuatan anda, kecederaan hasil serangan anda dengan %s telah meningkat.',
        'sebab Kekuatan anda berlebihan, kecederaan serangan anda dengan {name} ini bertambah.',
      ],
    ],
    reason: '来源漏了命中或句子不通',
  },
  'MeleeWeapon.held': ['remixed', 'MissileWeapon_Info4'],
  'MeleeWeapon.heldCursed': {
    from: ['remixed', 'MeleeWeapon_Info7b'],
    edits: [
      [
        ', dan kerana ia telah disumpah, anda tidak berupaya membuangnya',
        'Anda menggenggam {name}, sedia digunakan, dan kerana ia disumpah, anda tidak berupaya melepaskannya.',
      ],
    ],
    reason: '来源用两段拼接的写法，本项目是整句',
  },
  'MeleeWeapon.lurking': {
    from: ['remixed', 'MeleeWeapon_Info7c'],
    edits: [
      [
        'rasai kuasa ajaib berunsur kejahatan berlingkar-lingkar di dalam %s.',
        'rasakan sihir jahat bersembunyi di dalam {name}.',
      ],
    ],
    reason: '来源的长说法改成和戒指一致的简短句',
  },
  'BattleAxe.name': ['remixed', 'BattleAxe_Name'],
  'BattleAxe.info': {
    from: ['remixed', 'BattleAxe_Info'],
    edits: [
      [
        'kapak perang keluli bersaiz besar ini memberikan angkatan yang agak sukar bagi setiap pukulan.',
        'keluli gergasi kapak perang ini memberikan berat yang besar pada setiap hayunan.',
      ],
    ],
    reason: 'bobot 偏印尼语',
  },
  'Dagger.name': ['remixed', 'Dagger_Name'],
  'Dagger.info': {
    from: ['remixed', 'Dagger_Info'],
    edits: [
      [
        'Sejenis pisau logam biasa dan mempunyai hulu kayu yang telah lusuh.',
        'Sebilah pisau besi yang ringkas dengan hulu kayu yang sudah haus.',
      ],
    ],
    reason: '来源漏了意思或句子不通',
  },
  'Glaive.name': ['remixed', 'Glaive_Name'],
  'Glaive.info': {
    from: ['remixed', 'Glaive_Info'],
    edits: [
      [
        'Galah yang dihujungnya disepadukan dengan pedang.',
        'Senjata bergalah dengan bilah pedang di hujungnya.',
      ],
    ],
    reason: '来源句子有病句、错译或漏了意思，用自己的译文',
  },
  'Knuckles.name': {
    from: ['remixed', 'Knuckles_Name'],
    edits: [['lima', 'lima besi']],
    reason: 'buku lima 是身体部位，补上“铁”',
  },
  'Knuckles.info': {
    from: ['remixed', 'Knuckles_Info'],
    edits: [['pakai erat ketika menggenggam tangan.', 'dibentuk supaya muat pada buku-buku jari.']],
    reason: '来源是病句',
  },
  'Longsword.name': ['remixed', 'Longsword_Name'],
  'Longsword.info': {
    from: ['remixed', 'Longsword_Info'],
    edits: [
      [
        'panjang ini memberikan kecederaan teruk setiap kali diangkat untuk setiap potongan.',
        'yang menjulang ini memberikan kecederaan berat dengan menumpukan beratnya pada setiap tetakan.',
      ],
    ],
    reason: 'bobot 偏印尼语',
  },
  'Mace.name': ['remixed', 'Mace_Name'],
  'Mace.info': ['remixed', 'Mace_Info'],
  'Quarterstaff.name': ['remixed', 'Quarterstaff_Name'],
  'Quarterstaff.info': {
    from: ['remixed', 'Quarterstaff_Info'],
    edits: [
      [
        'yang diperbuat dari kayu keras, yang mana hujungnya dikemaskan dengan',
        'kayu keras yang kedua-dua hujungnya disalut',
      ],
    ],
    reason: '来源漏了意思或句子不通',
  },
  'ShortSword.selectWeapon': {
    from: ['remixed', 'ShortSword_Select'],
    edits: [['satu senjata untuk ditatarkan', 'senjata untuk dinaik taraf']],
    reason: '升级统一叫 naik taraf',
  },
  'ShortSword.reforged': {
    from: ['remixed', 'ShortSword_Reforged'],
    edits: [['tatarkan %s', 'menaik taraf {item}']],
    reason: '升级统一叫 naik taraf',
  },
  'ShortSword.notBoomerang': {
    from: ['remixed', 'ShortSword_NotBoomerang'],
    edits: [['menatar boomerang dengan kaedah', 'menaik taraf boomerang dengan cara']],
    reason: '不能升级的句子统一叫 naik taraf',
  },
  'ShortSword.name': ['remixed', 'ShortSword_Name'],
  'ShortSword.info': {
    from: ['remixed', 'ShortSword_Info'],
    edits: [
      [
        'Walaupun ia sememangnya pendek, tetapi ia beberapa inci lebih panjang berbanding',
        'Memang agak pendek, hanya beberapa inci lebih panjang daripada',
      ],
    ],
    reason: '来源漏了意思或句子不通',
  },
  'Spear.name': {
    from: ['remixed', 'Spear_Name'],
    edits: [['lembing', 'lembing panjang']],
    reason: '长矛和标枪重名',
  },
  'Spear.info': {
    from: ['remixed', 'Spear_Info'],
    edits: [
      [
        'batang kayu panjang yang mana salah satu hujungnya dicemat dengan bilah',
        'Sebatang kayu yang langsing berhujung',
      ],
    ],
    reason: '来源句子有病句、错译或漏了意思，用自己的译文',
  },
  'Sword.name': ['remixed', 'Sword_Name'],
  'Sword.info': {
    from: ['remixed', 'Sword_Info'],
    edits: [['tajam yang menakutkan.', 'setajam pisau cukur ini bersinar meyakinkan.']],
    reason: '来源漏了“剃刀般”',
  },
  'WarHammer.name': ['remixed', 'WarHammer_Name'],
  'WarHammer.info': {
    from: ['remixed', 'WarHammer_Info'],
    edits: [
      [
        'dapat bertahan dengan kuasa pukulan dari jisim kepala keluli ini, namun hanya pengembara yang terkuat dapat gunakannya secara efektif.',
        'mampu menahan hentaman remuk daripada gumpalan plumbum dan keluli yang menjulang ini, tetapi hanya pengembara yang paling kuat dapat menggunakannya dengan berkesan.',
      ],
    ],
    reason: '来源漏了铅',
  },
} satisfies TranslationSources<typeof en>;
