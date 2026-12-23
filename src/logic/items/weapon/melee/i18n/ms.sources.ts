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
    reason: '对照英文订正并统一术语',
  },
  'MeleeWeapon.typicalDamage': {
    from: ['remixed', 'MeleeWeapon_Info2b'],
    edits: [
      [
        'Kecederaan purata biasanya sebanyak %1$d mata per pukulan dan biasanya ia memerlukan %2$d mata kekuatan.',
        'Purata kecederaan biasa bagi senjata jenis ini ialah {damage} mata setiap pukulan dan biasanya memerlukan {str} mata Kekuatan.',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'MeleeWeapon.tooHeavy': {
    from: ['remixed', 'MeleeWeapon_Info2c'],
    edits: [
      ['berkemungkinan terlalu berat untuk anda pakai.', 'mungkin terlalu berat untuk anda.'],
    ],
    reason: '对照英文订正并统一术语',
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
    reason: '首尾空白照英文',
  },
  'MeleeWeapon.balancedAccuracy': {
    from: ['remixed', 'MeleeWeapon_Info4b'],
    edits: [],
    reason: '首尾空白照英文',
  },
  'MeleeWeapon.enchanted': {
    from: ['remixed', 'MeleeWeapon_Info5'],
    edits: [['disihirkan.', 'disihir.']],
    reason: '对照英文订正并统一术语',
  },
  'MeleeWeapon.encumbered': {
    from: ['remixed', 'MeleeWeapon_Info6a'],
    edits: [
      [
        'kerana kekuatan anda tidak mencukupi, kelajuan serangan anda menggunakan %s ini telah',
        'sebab Kekuatan anda tidak mencukupi, ketepatan dan kelajuan serangan anda dengan {name} ini',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'MeleeWeapon.strong': {
    from: ['remixed', 'MeleeWeapon_Info6b'],
    edits: [
      [
        'kerana kelebihan kekuatan anda, kecederaan hasil serangan anda dengan %s telah meningkat.',
        'sebab Kekuatan anda berlebihan, kecederaan serangan anda dengan {name} ini bertambah.',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'MeleeWeapon.held': { own: '自译，未经母语者审校' },
  'MeleeWeapon.heldCursed': {
    from: ['remixed', 'MeleeWeapon_Info7b'],
    edits: [
      [
        ', dan kerana ia telah disumpah, anda tidak berupaya membuangnya',
        'Anda menggenggam {name}, sedia digunakan, dan kerana ia disumpah, anda tidak berupaya melepaskannya.',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'MeleeWeapon.lurking': {
    from: ['remixed', 'MeleeWeapon_Info7c'],
    edits: [
      [
        'rasai kuasa ajaib berunsur kejahatan berlingkar-lingkar di dalam %s.',
        'rasakan sihir jahat bersembunyi di dalam {name}.',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'BattleAxe.name': ['remixed', 'BattleAxe_Name'],
  'BattleAxe.info': {
    from: ['remixed', 'BattleAxe_Info'],
    edits: [
      [
        'kapak perang keluli bersaiz besar ini memberikan angkatan yang agak sukar bagi setiap pukulan.',
        'keluli gergasi kapak perang ini memberikan bobot yang besar pada setiap hayunan.',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'Dagger.name': { own: '自译，未经母语者审校' },
  'Dagger.info': { own: '自译，未经母语者审校' },
  'Glaive.name': ['remixed', 'Glaive_Name'],
  'Glaive.info': { own: '自译，未经母语者审校' },
  'Knuckles.name': {
    from: ['remixed', 'Knuckles_Name'],
    edits: [['lima', 'lima besi']],
    reason: '对照英文订正并统一术语',
  },
  'Knuckles.info': { own: '自译，未经母语者审校' },
  'Longsword.name': ['remixed', 'Longsword_Name'],
  'Longsword.info': {
    from: ['remixed', 'Longsword_Info'],
    edits: [
      [
        'panjang ini memberikan kecederaan teruk setiap kali diangkat untuk setiap potongan.',
        'yang menjulang ini memberikan kecederaan berat dengan menumpukan bobotnya pada setiap tetakan.',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'Mace.name': { own: '自译，未经母语者审校' },
  'Mace.info': ['remixed', 'Mace_Info'],
  'Quarterstaff.name': {
    from: ['remixed', 'Quarterstaff_Name'],
    edits: [['panjang', 'belantan']],
    reason: '对照英文订正并统一术语',
  },
  'Quarterstaff.info': {
    from: ['remixed', 'Quarterstaff_Info'],
    edits: [
      [
        'yang diperbuat dari kayu keras, yang mana hujungnya dikemaskan dengan',
        'kayu keras yang kedua-dua hujungnya disalut',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'ShortSword.selectWeapon': {
    from: ['remixed', 'ShortSword_Select'],
    edits: [['satu senjata untuk ditatarkan', 'senjata untuk dinaik taraf']],
    reason: '对照英文订正并统一术语',
  },
  'ShortSword.reforged': {
    from: ['remixed', 'ShortSword_Reforged'],
    edits: [['tatarkan %s', 'menaik taraf {item}']],
    reason: '对照英文订正并统一术语',
  },
  'ShortSword.notBoomerang': {
    from: ['remixed', 'ShortSword_NotBoomerang'],
    edits: [['menatar boomerang dengan kaedah', 'menaik taraf bumerang dengan cara']],
    reason: '对照英文订正并统一术语',
  },
  'ShortSword.name': ['remixed', 'ShortSword_Name'],
  'ShortSword.info': {
    from: ['remixed', 'ShortSword_Info'],
    edits: [
      [
        'Walaupun ia sememangnya pendek, tetapi ia beberapa inci lebih panjang berbanding pisau.',
        'Memang agak pendek, hanya beberapa inci lebih panjang daripada belati.',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'Spear.name': {
    from: ['remixed', 'Spear_Name'],
    edits: [['lembing', 'lembing panjang']],
    reason: '对照英文订正并统一术语',
  },
  'Spear.info': { own: '自译，未经母语者审校' },
  'Sword.name': ['remixed', 'Sword_Name'],
  'Sword.info': {
    from: ['remixed', 'Sword_Info'],
    edits: [['tajam yang menakutkan.', 'setajam pisau cukur ini bersinar meyakinkan.']],
    reason: '对照英文订正并统一术语',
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
    reason: '对照英文订正并统一术语',
  },
} satisfies TranslationSources<typeof en>;
