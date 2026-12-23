// Bahasa Melayu（马来语）。取自 pd.ignore 下的 remixed-dungeon（提交 b2a2e03d4），均为 GPLv3；
// 其余自译，未经母语者审校。每一条取自哪里见同目录的 ms.sources.ts。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Potion: {
    harmfulTitle: 'Posyen berbahaya!',
    beneficialTitle: 'Posyen berfaedah',
    yes: 'Ya, saya tahu apa yang saya buat',
    no: 'Tidak, saya ubah fikiran',
    sureDrink:
      'Anda pasti mahu meminumnya? Selalunya posyen begini patut dilontarkan kepada musuh.',
    sureThrow: 'Anda pasti mahu melontarnya? Selalunya lebih wajar diminum.',
    shatter: 'Kelalang pecah dan cecair {color} terpercik tanpa memudaratkan',
    unknownName: 'posyen {color}',
    unknownInfo:
      'Kelalang ini berisi cecair {color} yang berpusar. Siapa tahu apa jadinya jika diminum atau dilontar?',
    colors: {
      turquoise: 'firus',
      crimson: 'merah',
      azure: 'lazuardi',
      jade: 'jed',
      golden: 'emas',
      magenta: 'magenta',
      charcoal: 'hitam',
      ivory: 'gading',
      amber: 'ambar',
      bistre: 'bister',
      indigo: 'indigo',
      silver: 'perak',
    },
  },
  PotionOfExperience: {
    name: 'Posyen Pengalaman',
    desc: 'Pengalaman daripada banyak pertempuran disarikan dalam bentuk cecair; seteguk ini menaikkan tahap pengalaman anda serta-merta.',
  },
  PotionOfFrost: {
    name: 'Posyen Pembekuan',
    desc: 'Apabila terdedah kepada udara, bahan kimia ini akan tersejat menjadi awan beku, menyebabkan mana-mana makhluk yang menyentuhnya membeku di tempat, tidak dapat bertindak dan bergerak.',
  },
  PotionOfHealing: {
    name: 'Posyen Penyembuhan',
    desc: 'Air maulhayat yang penuhkan kembali tenaga hayat anda dan juga menawarkan racun.',
    apply: 'Luka anda menjadi sembuh sepenuhnya.',
  },
  PotionOfInvisibility: {
    name: 'Posyen Halimunan',
    desc: 'Meminum posyen ini menjadikan anda halimunan buat sementara. Semasa halimunan, musuh tidak dapat melihat anda. Menyerang musuh, atau menggunakan tongkat sakti atau skrol di depan mata musuh, akan menghilangkan kesannya.',
    apply: 'Anda melihat tangan anda menjadi halimunan!',
  },
  PotionOfLevitation: {
    name: 'Posyen Apungan',
    desc: 'Meminum cecair pelik ini menyebabkan anda terapung di udara, lalu mudah melayang merentasi perangkap. Namun api dan gas memenuhi udara dan tidak dapat dielakkan semasa terapung.',
    apply: 'Anda terapung ke udara!',
  },
  PotionOfLiquidFlame: {
    name: 'Posyen Cecair Berapi',
    desc: 'Kelalang ini berisi sebatian tidak stabil yang akan marak menjadi api apabila terdedah kepada udara.',
  },
  PotionOfMight: {
    name: 'Posyen Keperkasaan',
    apply: 'Kekuatan baharu menyelinap ke seluruh tubuh anda.',
    desc: 'Cecair hebat ini mengalir ke dalam otot anda, menambah Kekuatan sebanyak satu mata dan hayat sebanyak lima mata secara kekal.',
    status: '+1 kekuatan, +5 hayat',
  },
  PotionOfMindVision: {
    name: 'Posyen Penglihatan Minda',
    desc: 'Selepas meminumnya, fikiran anda selaras dengan isyarat batin makhluk yang jauh, membolehkan anda mengesan kehadiran hidupan di sebalik dinding. Posyen ini juga membolehkan anda melihat menembusi dinding dan pintu berhampiran.',
    others: 'Entah bagaimana anda dapat merasakan kehadiran minda makhluk lain!',
    alone: 'Entah bagaimana anda tahu bahawa buat masa ini anda keseorangan di aras ini.',
  },
  PotionOfParalyticGas: {
    name: 'Posyen Gas Kelumpuhan',
    desc: 'Apabila terdedah kepada udara, cecair dalam kelalang ini akan tersejat menjadi jerebu kuning yang mengebaskan. Sesiapa yang menghidunya akan lumpuh serta-merta dan kekal tidak dapat bergerak seketika selepas awan itu hilang. Item ini boleh dilontar ke arah musuh yang jauh supaya mereka terkena gasnya.',
  },
  PotionOfPurity: {
    name: 'Posyen Pembersihan',
    desc: 'Reagen ini meneutralkan dengan cepat semua gas berbahaya dalam kawasan kesannya. Meminumnya memberi anda kekebalan sementara terhadap gas sedemikian.',
    freshness: 'Anda merasai kesegaran luar biasa di udara.',
    noSmell: 'Anda tidak lagi dapat menghidu sebarang bau!',
  },
  PotionOfStrength: {
    name: 'Posyen Kekuatan',
    desc: 'Cecair hebat ini mengalir ke dalam otot anda, menambah Kekuatan sebanyak satu mata secara kekal.',
    apply: 'Kekuatan baharu menyelinap ke seluruh tubuh anda.',
    status: '+1 kekuatan',
  },
  PotionOfToxicGas: {
    name: 'Posyen Gas Toksik',
    desc: 'Jika dibuka atau terpecah, kaca bertekanan tinggi ini akan menyebabkan kandungannya meletup dan membentuk awan berbahaya daripada gas hijau toksik. Anda boleh melontar posyen ini ke arah pihak musuh selain membukanya dengan tangan.',
  },
} satisfies Translation<typeof en, 'ms'>;
