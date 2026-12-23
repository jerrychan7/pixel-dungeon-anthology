// 每条印尼语出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Boomerang.name': ['shattered', 'items.weapon.missiles.boomerang.name'],
  'Boomerang.info': { own: '自译，未经母语者审校' },
  'CurareDart.name': { own: '自译，未经母语者审校' },
  'CurareDart.info': {
    from: ['remixed', 'CurareDart_Info'],
    edits: [
      [
        'Anak panah kecil yang jahat ini tidak memberikan banyak kerusakan, tetapi mereka dapat melumpuhkan target sehingga membuatnya tidak berdaya dan tidak',
        'Dart kecil jahat ini tidak menimbulkan banyak kerusakan, tetapi bisa melumpuhkan sasaran sehingga tak berdaya dan tak bisa',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'Dart.name': { own: '自译，未经母语者审校' },
  'Dart.info': { own: '自译，未经母语者审校' },
  'IncendiaryDart.name': { own: '自译，未经母语者审校' },
  'IncendiaryDart.info': {
    from: ['remixed', 'IncendiaryDart_Info'],
    edits: [
      [
        'Lonjakan pada masing-masing anak panah ini dirancang untuk menjepitnya ke targetnya sementara senyawa tidak stabil yang diikatkan pada panjangnya meledak menjadi nyala api yang cemerlang.',
        'Paku pada setiap dart ini dirancang untuk menancap di sasaran, sementara senyawa labil yang diikatkan sepanjang batangnya meledak menjadi nyala terang.',
      ],
    ],
    reason: '对照英文订正并统一术语',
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
    reason: '对照英文订正并统一术语',
  },
  'MissileWeapon.title': ['remixed', 'MissileWeapon_Missiles'],
  'MissileWeapon.yes': ['shattered', 'items.artifacts.chaliceofblood.yes'],
  'MissileWeapon.no': ['shattered', 'items.artifacts.chaliceofblood.no'],
  'MissileWeapon.sure': {
    from: ['remixed', 'MissileWeapon_Sure'],
    edits: [['Apakah Anda yakin akan menggunakan ini', 'Yakin mau memakainya']],
    reason: '对照英文订正并统一术语',
  },
  'MissileWeapon.average': {
    from: ['remixed', 'MissileWeapon_Info1'],
    edits: [
      [
        'Serangan biasanya dari senjata ini adalah %d poin tiap',
        'Kerusakan rata-rata senjata ini {damage} poin per',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'MissileWeapon.encumbered': {
    from: ['remixed', 'MissileWeapon_Info2'],
    edits: [
      [
        'kekuatan yang tidak memadai akurasi dan kecepatan serangan menggunakan ini %s',
        'Kekuatanmu kurang, akurasi dan kecepatan seranganmu dengan {name} ini',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'MissileWeapon.strong': {
    from: ['remixed', 'MissileWeapon_Info3'],
    edits: [
      [
        'kekuatan yang lebih serangan Anda menggunakan ini %s',
        'Kekuatanmu berlebih, kerusakan seranganmu dengan {name} ini',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'MissileWeapon.held': { own: '自译，未经母语者审校' },
  'Shuriken.name': { own: '自译，未经母语者审校' },
  'Shuriken.info': {
    from: ['remixed', 'Shuriken_Info'],
    edits: [
      [
        'Potongan-potongan logam berbentuk bintang dengan mata pisau yang sangat tajam menyebabkan serangan berarti saat mereka menyentuh target. Mereka dapat',
        'Kepingan logam berbentuk bintang dengan bilah setajam silet ini menimbulkan kerusakan besar saat kena sasaran. Bisa',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'Tamahawk.name': { own: '自译，未经母语者审校' },
  'Tamahawk.info': {
    from: ['remixed', 'Tamahawk_Info'],
    edits: [
      [
        'tapi tetap membutuhkan kekuatan berarti untuk digunakan secara efektif.',
        'tetapi tetap membutuhkan Kekuatan yang besar agar bisa dipakai dengan baik.',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
} satisfies TranslationSources<typeof en>;
