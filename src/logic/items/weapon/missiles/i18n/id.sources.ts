// 每条印尼语出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Boomerang.name': ['shattered', 'items.weapon.missiles.boomerang.name'],
  'Boomerang.info': {
    from: ['shattered', 'items.weapon.missiles.boomerang.desc'],
    edits: [
      [
        'Dilempar pada musuh, senjata lengkung kayu yang datar ini akan kembali pada tangan si pelempar.',
        'Senjata kayu pipih melengkung ini, setelah dilemparkan ke musuh, akan kembali ke tangan pelemparnya.',
      ],
    ],
    reason: '来源句子不通顺、重复或漏了意思，用自己的译文',
  },
  'CurareDart.name': {
    from: ['remixed', 'CurareDart_Name'],
    edits: [['curare dart', 'anak panah curare']],
    reason: '来源的 curare dart 是英文语序',
  },
  'CurareDart.info': {
    from: ['remixed', 'CurareDart_Info'],
    edits: [
      [
        'yang jahat ini tidak memberikan banyak kerusakan, tetapi mereka dapat melumpuhkan target sehingga membuatnya tidak berdaya dan tidak',
        'jahat ini tidak menimbulkan banyak kerusakan, tetapi bisa melumpuhkan sasaran sehingga tak berdaya dan tak bisa',
      ],
    ],
    reason: '武器说明直译不通或有错字（timah 是锡）',
  },
  'Dart.name': ['shattered', 'items.weapon.missiles.darts.dart.name'],
  'Dart.info': { own: '自译，未经母语者审校' },
  'IncendiaryDart.name': ['shattered', 'items.weapon.missiles.darts.incendiarydart.name'],
  'IncendiaryDart.info': {
    from: ['remixed', 'IncendiaryDart_Info'],
    edits: [
      [
        'Lonjakan pada masing-masing anak panah ini dirancang untuk menjepitnya ke targetnya sementara senyawa tidak stabil yang diikatkan pada panjangnya meledak menjadi nyala api yang cemerlang.',
        'Paku pada setiap anak panah ini dirancang untuk menancap di sasaran, sementara senyawa labil yang diikatkan sepanjang batangnya meledak menjadi nyala terang.',
      ],
    ],
    reason: '武器说明直译不通或有错字（timah 是锡）',
  },
  'Javelin.name': ['shattered', 'items.weapon.missiles.javelin.name'],
  'Javelin.info': {
    from: ['remixed', 'Javelin_Info'],
    edits: [
      [
        'Sebatang logam ini telah diseimbangkan untuk menahan ujungnya di depan saat melayang melewati',
        'Batang logam ini diberi bobot agar ujung runcingnya tetap di depan saat melesat di',
      ],
    ],
    reason: '武器说明直译不通或有错字（timah 是锡）',
  },
  'MissileWeapon.title': ['remixed', 'MissileWeapon_Missiles'],
  'MissileWeapon.yes': ['shattered', 'items.artifacts.chaliceofblood.yes'],
  'MissileWeapon.no': ['shattered', 'items.artifacts.chaliceofblood.no'],
  'MissileWeapon.sure': {
    from: ['remixed', 'MissileWeapon_Sure'],
    edits: [['Apakah Anda yakin akan menggunakan ini', 'Yakin mau memakainya']],
    reason: '称呼统一成 kamu、aku',
  },
  'MissileWeapon.average': {
    from: ['remixed', 'MissileWeapon_Info1'],
    edits: [
      [
        'Serangan biasanya dari senjata ini adalah %d poin tiap',
        'Kerusakan rata-rata senjata ini {damage} poin per',
      ],
    ],
    reason: '来源把“平均”说成“通常”',
  },
  'MissileWeapon.encumbered': {
    from: ['remixed', 'MeleeWeapon_Info6a'],
    edits: [
      [
        'kekuatan yang tidak memadai akurasi dan kecepatan serangan menggunakan ini %s',
        'Kekuatanmu kurang, akurasi dan kecepatan seranganmu dengan {name} ini',
      ],
    ],
    reason: '漏了命中，占位符句子改顺',
  },
  'MissileWeapon.strong': {
    from: ['remixed', 'MeleeWeapon_Info6b'],
    edits: [
      [
        'kekuatan yang lebih serangan Anda menggunakan ini %s',
        'Kekuatanmu berlebih, kerusakan seranganmu dengan {name} ini',
      ],
    ],
    reason: '称呼统一成 kamu、aku',
  },
  'MissileWeapon.held': {
    from: ['remixed', 'MissileWeapon_Info4'],
    edits: [['Anda memegang %s dengan siap.', 'Kamu menggenggam {name}, siap dipakai.']],
    reason: '来源句子不通顺、重复或漏了意思，用自己的译文',
  },
  'Shuriken.name': ['shattered', 'items.weapon.missiles.shuriken.name'],
  'Shuriken.info': {
    from: ['remixed', 'Shuriken_Info'],
    edits: [
      [
        'Potongan-potongan logam berbentuk bintang dengan mata pisau yang sangat tajam menyebabkan serangan berarti saat mereka menyentuh target. Mereka dapat',
        'Kepingan logam berbentuk bintang dengan bilah setajam silet ini menimbulkan kerusakan besar saat kena sasaran. Bisa',
      ],
    ],
    reason: '武器说明直译不通或有错字（timah 是锡）',
  },
  'Tamahawk.name': ['shattered', 'items.weapon.missiles.tomahawk.name'],
  'Tamahawk.info': {
    from: ['remixed', 'Tamahawk_Info'],
    edits: [
      [
        'tapi tetap membutuhkan kekuatan berarti untuk digunakan secara efektif.',
        'tetapi tetap membutuhkan Kekuatan yang besar agar bisa dipakai dengan baik.',
      ],
    ],
    reason: '武器说明直译不通或有错字（timah 是锡）',
  },
} satisfies TranslationSources<typeof en>;
