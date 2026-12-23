// Bahasa Melayu（马来语）。取自 pd.ignore 下的 remixed-dungeon（提交 b2a2e03d4），均为 GPLv3；
// 其余自译，未经母语者审校。每一条取自哪里见同目录的 ms.sources.ts。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  MeleeWeapon: {
    intro: {
      plain: '{name} ini ialah senjata jarak dekat peringkat {tier}. ',
      upgraded: '{name} ini ialah senjata jarak dekat peringkat {tier} yang telah dinaik taraf. ',
      degraded: '{name} ini ialah senjata jarak dekat peringkat {tier} yang telah merosot. ',
      broken: '{name} ini ialah senjata jarak dekat peringkat {tier} yang rosak. ',
    },
    damage: 'Purata kecederaannya ialah {damage} mata bagi setiap pukulan. ',
    typicalDamage:
      'Purata kecederaan biasa bagi senjata jenis ini ialah {damage} mata setiap pukulan dan biasanya memerlukan {str} mata Kekuatan. ',
    tooHeavy: 'Senjata ini mungkin terlalu berat untuk anda. ',
    balance: {
      fast: 'Ini senjata yang agak pantas. ',
      slow: 'Ini senjata yang agak perlahan. ',
      accurate: 'Ini senjata yang agak tepat. ',
      inaccurate: 'Ini senjata yang agak kurang tepat. ',
      fastAccurate: 'Ini senjata yang agak pantas dan tepat. ',
      fastInaccurate: 'Ini senjata yang agak pantas tetapi kurang tepat. ',
      slowAccurate: 'Ini senjata yang agak perlahan tetapi tepat. ',
      slowInaccurate: 'Ini senjata yang agak perlahan dan kurang tepat. ',
    },
    balancedSpeed: 'Ia diseimbangkan supaya menjadi lebih pantas. ',
    balancedAccuracy: 'Ia diseimbangkan supaya menjadi lebih tepat. ',
    enchanted: 'Ia telah disihir.',
    encumbered:
      '\n\nOleh sebab Kekuatan anda tidak mencukupi, ketepatan dan kelajuan serangan anda dengan {name} ini berkurangan.',
    strong:
      '\n\nOleh sebab Kekuatan anda berlebihan, kecederaan serangan anda dengan {name} ini bertambah.',
    held: '\n\nAnda menggenggam {name}, sedia digunakan.',
    heldCursed:
      '\n\nAnda menggenggam {name}, sedia digunakan, dan kerana ia disumpah, anda tidak berupaya melepaskannya.',
    lurking: '\n\nAnda dapat rasakan sihir jahat bersembunyi di dalam {name}.',
  },
  BattleAxe: {
    name: 'kapak perang',
    info: 'Kepala keluli gergasi kapak perang ini memberikan bobot yang besar pada setiap hayunan.',
  },
  Dagger: {
    name: 'belati',
    info: 'Sebilah belati besi yang ringkas dengan hulu kayu yang sudah haus.',
  },
  Glaive: {
    name: 'glaive',
    info: 'Senjata bergalah dengan bilah pedang di hujungnya.',
  },
  Knuckles: {
    name: 'buku lima besi',
    info: 'Sekeping besi yang dibentuk supaya muat pada buku-buku jari.',
  },
  Longsword: {
    name: 'pedang panjang',
    info: 'Bilah yang menjulang ini memberikan kecederaan berat dengan menumpukan bobotnya pada setiap tetakan.',
  },
  Mace: {
    name: 'gada',
    info: 'Kepala besi senjata ini memberikan kecederaan yang cukup besar.',
  },
  Quarterstaff: {
    name: 'tongkat belantan',
    info: 'Tongkat kayu keras yang kedua-dua hujungnya disalut besi.',
  },
  ShortSword: {
    selectWeapon: 'Pilih senjata untuk dinaik taraf',
    reforged: 'anda menempa semula pedang pendek untuk menaik taraf {item} anda',
    notBoomerang: 'anda tidak boleh menaik taraf bumerang dengan cara ini',
    name: 'pedang pendek',
    info: 'Memang agak pendek, hanya beberapa inci lebih panjang daripada belati.',
  },
  Spear: {
    name: 'lembing panjang',
    info: 'Sebatang kayu yang langsing berhujung besi tajam.',
  },
  Sword: {
    name: 'pedang',
    info: 'Bilah keluli setajam pisau cukur ini bersinar meyakinkan.',
  },
  WarHammer: {
    name: 'tukul perang',
    info: 'Sedikit sahaja makhluk yang mampu menahan hentaman remuk daripada gumpalan plumbum dan keluli yang menjulang ini, tetapi hanya pengembara yang paling kuat dapat menggunakannya dengan berkesan.',
  },
} satisfies Translation<typeof en, 'ms'>;
