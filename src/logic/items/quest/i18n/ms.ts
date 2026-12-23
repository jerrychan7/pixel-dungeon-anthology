// Bahasa Melayu（马来语）。取自 pd.ignore 下的 remixed-dungeon（提交 b2a2e03d4），均为 GPLv3；
// 其余自译，未经母语者审校。每一条取自哪里见同目录的 ms.sources.ts。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  CorpseDust: {
    name: 'debu mayat',
    info: 'Dari luar, bebola debu mayat ini tidak berbeza dengan bebola debu biasa. Namun entah bagaimana anda tahu bahawa lebih baik ia disingkirkan secepat mungkin.',
  },
  DarkGold: {
    name: 'bijih emas gelap',
    info: 'Logam ini dipanggil gelap bukan kerana warnanya (tiada beza dengan emas biasa), tetapi kerana ia cair di bawah sinaran matahari, menjadikannya tidak berguna di permukaan.',
  },
  DriedRose: {
    name: 'bunga mawar kering',
    info: 'Mawar ini sudah lama kering, tetapi entah bagaimana semua kelopaknya masih ada.',
  },
  DwarfToken: {
    name: 'token orang kerdil',
    info: 'Ramai orang kerdil dan beberapa penciptaan bersaiz besar mereka tersemat kepingan kecil logam ini tetapi tidak diketahui tujuannya. Mungkin sebagai hiasan ataupun sejenis ID atau pengenalan. Orang kerdil ini memang bangsa yang pelik.',
  },
  PhantomFish: {
    name: 'ikan hantu',
    invisible: 'Anda melihat tangan anda menjadi halimunan!',
    info: 'Ikan lut sinar yang kecil ini hampir tidak kelihatan di udara. Di dalam air ia langsung tidak kelihatan.',
  },
  Pickaxe: {
    noVein: 'Tiada telerang emas gelap berhampiran anda untuk digali',
    name: 'beliung',
    info: 'Alat yang besar dan tegap untuk memecahkan batu. Mungkin ia boleh digunakan sebagai senjata.',
  },
  RatSkull: {
    name: 'tengkorak tikus gergasi',
    info: 'Ia boleh jadi trofi pemburuan yang cantik, tetapi baunya terlalu busuk untuk digantung di dinding.',
  },
} satisfies Translation<typeof en, 'ms'>;
