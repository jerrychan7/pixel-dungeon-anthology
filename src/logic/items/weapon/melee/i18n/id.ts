// Bahasa Indonesia（印尼语）。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7）、remixed-dungeon（提交 b2a2e03d4），均为 GPLv3；
// 其余自译，未经母语者审校。每一条取自哪里见同目录的 id.sources.ts。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  MeleeWeapon: {
    intro: {
      plain: '{name} ini adalah senjata jarak dekat tingkat {tier}. ',
      upgraded: '{name} ini adalah senjata jarak dekat tingkat {tier} yang sudah ditingkatkan. ',
      degraded: '{name} ini adalah senjata jarak dekat tingkat {tier} yang mutunya menurun. ',
      broken: '{name} ini adalah senjata jarak dekat tingkat {tier} yang rusak. ',
    },
    damage: 'Kerusakan rata-ratanya {damage} poin per pukulan. ',
    typicalDamage:
      'Kerusakan rata-rata senjata jenis ini {damage} poin per pukulan dan biasanya membutuhkan {str} poin Kekuatan. ',
    tooHeavy: 'Senjata ini mungkin terlalu berat untukmu. ',
    balance: {
      fast: 'Senjata ini cukup cepat. ',
      slow: 'Senjata ini agak lambat. ',
      accurate: 'Senjata ini lumayan akurat. ',
      inaccurate: 'Senjata ini agak kurang akurat. ',
      fastAccurate: 'Senjata ini agak cepat dan akurat. ',
      fastInaccurate: 'Senjata ini agak cepat tetapi kurang akurat. ',
      slowAccurate: 'Senjata ini agak lambat tetapi akurat. ',
      slowInaccurate: 'Senjata ini agak lambat dan kurang akurat. ',
    },
    balancedSpeed: 'Senjata ini sudah diseimbangkan agar lebih cepat. ',
    balancedAccuracy: 'Senjata ini sudah diseimbangkan agar lebih akurat. ',
    enchanted: 'Ini telah disihir.',
    encumbered:
      '\n\nKarena Kekuatanmu kurang, akurasi dan kecepatan seranganmu dengan {name} ini berkurang.',
    strong: '\n\nKarena Kekuatanmu berlebih, kerusakan seranganmu dengan {name} ini bertambah.',
    held: '\n\nKamu menggenggam {name}, siap dipakai.',
    heldCursed:
      '\n\nKamu menggenggam {name}, siap dipakai, dan karena terkutuk, kamu tidak berdaya melepaskannya.',
    lurking: '\n\nKamu bisa merasakan sihir jahat bersembunyi di dalam {name}.',
  },
  BattleAxe: {
    name: 'kapak perang',
    info: 'Kepala baja raksasa kapak perang ini membuat setiap ayunannya sangat berbobot.',
  },
  Dagger: {
    name: 'belati',
    info: 'Belati besi sederhana dengan gagang kayu yang sudah aus.',
  },
  Glaive: {
    name: 'glaive',
    info: 'Senjata bergalah dengan bilah pedang di ujungnya.',
  },
  Knuckles: {
    name: 'buku jari besi',
    info: 'Sepotong besi yang dibentuk agar pas di buku-buku jari.',
  },
  Longsword: {
    name: 'pedang panjang',
    info: 'Bilah menjulang ini menimbulkan kerusakan berat karena bobotnya ikut tertumpah dalam setiap tebasan.',
  },
  Mace: {
    name: 'gada',
    info: 'Kepala besi senjata ini menimbulkan kerusakan yang besar.',
  },
  Quarterstaff: {
    name: 'toya',
    info: 'Tongkat dari kayu keras yang kedua ujungnya berlapis besi.',
  },
  ShortSword: {
    selectWeapon: 'Pilih senjata untuk ditingkatkan',
    reforged: 'kamu menempa ulang pedang pendek untuk meningkatkan {item} milikmu',
    notBoomerang: 'kamu tidak bisa meningkatkan bumerang dengan cara ini',
    name: 'pedang pendek',
    info: 'Memang cukup pendek, hanya beberapa inci lebih panjang daripada belati.',
  },
  Spear: {
    name: 'tombak',
    info: 'Batang kayu ramping berujung besi tajam.',
  },
  Sword: {
    name: 'pedang',
    info: 'Bilah baja setajam silet ini berkilau meyakinkan.',
  },
  WarHammer: {
    name: 'palu perang',
    info: 'Hanya sedikit makhluk yang sanggup menahan hantaman remuk dari gumpalan timbal dan baja yang menjulang ini, tetapi hanya petualang terkuat yang bisa memakainya dengan baik.',
  },
} satisfies Translation<typeof en, 'id'>;
