// Bahasa Indonesia（印尼语）。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7）、remixed-dungeon（提交 b2a2e03d4），均为 GPLv3；
// 其余自译，未经母语者审校。每一条取自哪里见同目录的 id.sources.ts。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Badges: {
    endorsed: 'Lencana yang sudah didapat: {badge}',
    newSuper: 'Lencana super baru: {badge}',
    new: 'Lencana baru: {badge}',
  },
  GameQueries: {
    itemGone: 'Barang itu sudah hilang',
  },
  Journal: {
    wellOfHealth: 'Sumur Kesehatan',
    wellOfAwareness: 'Sumur Pengetahuan',
    wellOfTransmutation: 'Sumur Transmutasi',
    sacrificialFire: 'Ruang persembahan',
    alchemy: 'Panci peracik',
    garden: 'Taman',
    statue: 'Patung tersihir',
    ghost: 'Hantu sedih',
    wandmaker: 'Pembuat tongkat tua',
    troll: 'Pandai besi troll',
    imp: 'Imp ambisius',
  },
  LevelChange: {
    welcome: 'Selamat datang di lantai {depth} Pixel Dungeon!',
    welcomeBack: 'Selamat datang kembali di lantai {depth} Pixel Dungeon!',
    nightMode: 'Berhati-hatilah, dungeon lebih berbahaya lagi di malam hari!',
    chasm: 'Langkah kakimu bergema di seluruh dungeon.',
    water: 'Kamu mendengar percikan air di sekitarmu.',
    grass: 'Bau tanam-tanaman sangat menyengat di udara.',
    secrets: 'Suasananya mengisyaratkan bahwa lantai ini menyimpan banyak rahasia.',
  },
} satisfies Translation<typeof en, 'id'>;
