// 每条马来语出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Boomerang.name': ['remixed', 'Boomerang_Name'],
  'Boomerang.info': {
    from: ['remixed', 'Boomerang_Info'],
    edits: [
      [
        'Setelah dilontar kepada pihak musuh, misil kayu rata yang berlekuk ini akan kembali semula kepada',
        'Apabila dilontar ke arah musuh, senjata kayu leper melengkung ini akan kembali ke tangan',
      ],
    ],
    reason: 'boomerang 一句改顺',
  },
  'CurareDart.name': ['remixed', 'CurareDart_Name'],
  'CurareDart.info': {
    from: ['remixed', 'CurareDart_Info'],
    edits: [
      [
        'ini tidak menghasilkan kecederaan yang ketara, tetapi ia boleh melumpuhkan sasaran dan menyebabkan dia tidak dapat bergerak dalam satu tempoh masa.',
        'yang jahat ini tidak memberikan banyak kecederaan, tetapi boleh melumpuhkan sasaran sehingga tidak berdaya dan tidak bergerak buat seketika.',
      ],
    ],
    reason: '来源漏了“无力”',
  },
  'Dart.name': ['remixed', 'Dart_Name'],
  'Dart.info': { own: '自译，未经母语者审校' },
  'IncendiaryDart.name': ['remixed', 'IncendiaryDart_Name'],
  'IncendiaryDart.info': {
    from: ['remixed', 'IncendiaryDart_Info'],
    edits: [
      [
        'Hujung tajam damak ini direka untuk lekat pada sasaran dan sebatian tak stabil yang diikat akan meletup dan menyebabkan kebakaran berlaku.',
        'Pancang pada setiap damak ini direka untuk melekat pada sasaran, sementara sebatian tidak stabil yang diikat sepanjang batangnya meletus menjadi nyalaan terang.',
      ],
    ],
    reason: '武器叫 senjata lontar，misil 指导弹',
  },
  'Javelin.name': ['remixed', 'Javelin_Name'],
  'Javelin.info': { own: '自译，未经母语者审校' },
  'MissileWeapon.title': {
    from: ['remixed', 'MissileWeapon_Missiles'],
    edits: [['misil', 'lontar']],
    reason: 'misil 指导弹',
  },
  'MissileWeapon.yes': {
    from: ['remixed', 'MissileWeapon_Yes'],
    edits: [['Saya', 'saya']],
    reason: '句中 Saya 不大写，pendirian 是立场',
  },
  'MissileWeapon.no': {
    from: ['remixed', 'Chasm_No'],
    edits: [['Saya ubah pendirian saya', 'saya ubah fikiran']],
    reason: '句中 Saya 不大写，pendirian 是立场',
  },
  'MissileWeapon.sure': {
    from: ['remixed', 'MissileWeapon_Sure'],
    edits: [['tempur?', 'jarak dekat?']],
    reason: 'senjata tempur 指战斗武器',
  },
  'MissileWeapon.average': {
    from: ['remixed', 'MissileWeapon_Info1'],
    edits: [
      [
        'dihasilkan oleh senjata ini menyamai %d mata per',
        'senjata ini ialah {damage} mata bagi setiap',
      ],
    ],
    reason: '来源句子不通顺',
  },
  'MissileWeapon.encumbered': {
    from: ['remixed', 'MeleeWeapon_Info6a'],
    edits: [
      [
        'kerana kekuatan anda tidak mencukupi, kelajuan serangan anda menggunakan %s ini telah',
        'sebab Kekuatan anda tidak mencukupi, ketepatan dan kelajuan serangan anda dengan {name} ini',
      ],
    ],
    reason: '来源漏了命中或句子不通',
  },
  'MissileWeapon.strong': {
    from: ['remixed', 'MeleeWeapon_Info6b'],
    edits: [
      [
        'kerana kelebihan kekuatan anda, kecederaan hasil serangan anda dengan %s telah meningkat.',
        'sebab Kekuatan anda berlebihan, kecederaan serangan anda dengan {name} ini bertambah.',
      ],
    ],
    reason: '来源漏了命中或句子不通',
  },
  'MissileWeapon.held': ['remixed', 'MissileWeapon_Info4'],
  'Shuriken.name': ['remixed', 'Shuriken_Name'],
  'Shuriken.info': {
    from: ['remixed', 'Shuriken_Info'],
    edits: [
      [
        'Sekeping logam berbentuk bintang dengan bilah tajam dapat memberikan kecederaan teruk jika mengenai sasaran. Ia boleh dilempar dengan kelajuan sangat tinggi.',
        'Kepingan logam berbentuk bintang dengan bilah setajam pisau cukur ini memberikan kecederaan teruk apabila mengena sasaran. Ia boleh dilontar dengan sangat pantas.',
      ],
    ],
    reason: '武器叫 senjata lontar，misil 指导弹',
  },
  'Tamahawk.name': ['remixed', 'Tamahawk_Name'],
  'Tamahawk.info': {
    from: ['remixed', 'Tamahawk_Info'],
    edits: [['kekuatan yang mencukupi untuk', 'Kekuatan yang tinggi untuk digunakan dengan']],
    reason: '来源句子有病句、错译或漏了意思，用自己的译文',
  },
} satisfies TranslationSources<typeof en>;
