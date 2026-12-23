// Bahasa Indonesia（印尼语）。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7）、remixed-dungeon（提交 b2a2e03d4），均为 GPLv3；
// 其余自译，未经母语者审校。每一条取自哪里见同目录的 id.sources.ts。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  CorpseDust: {
    name: 'debu mayat',
    info: 'Dari luar, gumpalan debu mayat ini tidak berbeda dengan gumpalan debu biasa. Namun entah bagaimana kamu tahu bahwa sebaiknya benda ini segera disingkirkan.',
  },
  DarkGold: {
    name: 'bijih emas gelap',
    info: 'Logam ini disebut gelap bukan karena warnanya (tidak berbeda dengan emas biasa), melainkan karena meleleh di bawah sinar matahari sehingga tidak berguna di permukaan.',
  },
  DriedRose: {
    name: 'mawar kering',
    info: 'Mawar ini sudah lama kering, tetapi entah bagaimana semua kelopaknya masih utuh.',
  },
  DwarfToken: {
    name: 'token kurcaci',
    info: 'Banyak kurcaci dan beberapa ciptaan besar mereka membawa kepingan logam kecil yang kegunaannya tidak diketahui. Mungkin perhiasan, mungkin semacam tanda pengenal. Kurcaci memang kaum yang aneh.',
  },
  PhantomFish: {
    name: 'ikan hantu',
    invisible: 'Kamu melihat tanganmu menjadi tak terlihat!',
    info: 'Ikan mungil tembus cahaya ini nyaris tak terlihat di udara. Di dalam air ia praktis tidak kelihatan sama sekali.',
  },
  Pickaxe: {
    noVein: 'Tidak ada urat emas gelap di dekatmu untuk ditambang',
    name: 'beliung',
    info: 'Alat besar dan kokoh untuk memecah batu. Mungkin bisa dipakai sebagai senjata.',
  },
  RatSkull: {
    name: 'tengkorak tikus raksasa',
    info: 'Ini bisa jadi trofi berburu yang bagus, tetapi baunya terlalu busuk untuk dipajang di dinding.',
  },
} satisfies Translation<typeof en, 'id'>;
