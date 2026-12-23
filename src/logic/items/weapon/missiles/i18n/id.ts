// Bahasa Indonesia（印尼语）。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7）、remixed-dungeon（提交 b2a2e03d4），均为 GPLv3；
// 其余自译，未经母语者审校。每一条取自哪里见同目录的 id.sources.ts。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Boomerang: {
    name: 'bumerang',
    info: 'Senjata kayu pipih melengkung ini, setelah dilemparkan ke musuh, akan kembali ke tangan pelemparnya.',
  },
  CurareDart: {
    name: 'anak panah curare',
    info: 'Anak panah kecil jahat ini tidak menimbulkan banyak kerusakan, tetapi bisa melumpuhkan sasaran sehingga tak berdaya dan tak bisa bergerak untuk beberapa waktu.',
  },
  Dart: {
    name: 'anak panah',
    info: 'Paku logam sederhana ini diberi bobot agar terbang lurus dan menyengat mangsanya dengan sekali sentakan pergelangan tangan.',
  },
  IncendiaryDart: {
    name: 'anak panah pembakar',
    info: 'Paku pada setiap anak panah ini dirancang untuk menancap di sasaran, sementara senyawa labil yang diikatkan sepanjang batangnya meledak menjadi nyala terang.',
  },
  Javelin: {
    name: 'lembing',
    info: 'Batang logam ini diberi bobot agar ujung runcingnya tetap di depan saat melesat di udara.',
  },
  MissileWeapon: {
    title: 'Senjata jarak jauh',
    yes: 'Ya, aku tahu apa yang kulakukan',
    no: 'Tidak, aku berubah pikiran',
    sure: 'Yakin mau memakainya sebagai senjata jarak dekat?',
    average: '\n\nKerusakan rata-rata senjata ini {damage} poin per pukulan. ',
    encumbered:
      'Karena Kekuatanmu kurang, akurasi dan kecepatan seranganmu dengan {name} ini berkurang.',
    strong: 'Karena Kekuatanmu berlebih, kerusakan seranganmu dengan {name} ini bertambah.',
    held: '\n\nKamu menggenggam {name}, siap dipakai.',
  },
  Shuriken: {
    name: 'shuriken',
    info: 'Kepingan logam berbentuk bintang dengan bilah setajam silet ini menimbulkan kerusakan besar saat kena sasaran. Bisa dilempar dengan sangat cepat.',
  },
  Tamahawk: {
    name: 'tomahawk',
    info: 'Kapak lempar ini tidak terlalu berat, tetapi tetap membutuhkan Kekuatan yang besar agar bisa dipakai dengan baik.',
  },
} satisfies Translation<typeof en, 'id'>;
