// Bahasa Melayu（马来语）。取自 pd.ignore 下的 remixed-dungeon（提交 b2a2e03d4），均为 GPLv3；
// 其余自译，未经母语者审校。每一条取自哪里见同目录的 ms.sources.ts。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Badges: {
    endorsed: 'Lencana diperoleh: {badge}',
    newSuper: 'Lencana super baharu: {badge}',
    new: 'Lencana baharu: {badge}',
  },
  GameQueries: {
    itemGone: 'Item itu sudah tiada',
  },
  Journal: {
    wellOfHealth: 'Perigi Kesihatan',
    wellOfAwareness: 'Perigi Kesedaran',
    wellOfTransmutation: 'Perigi Transmutasi',
    sacrificialFire: 'Bilik korban',
    alchemy: 'Periuk alkimia',
    garden: 'Taman',
    statue: 'Patung hidup',
    ghost: 'Hantu sedih',
    wandmaker: 'Pembuat tongkat sakti tua',
    troll: 'Tukang besi troll',
    imp: 'Momok bercita-cita tinggi',
  },
  LevelChange: {
    welcome: 'Selamat datang ke aras {depth} Pixel Dungeon!',
    welcomeBack: 'Selamat kembali ke aras {depth} Pixel Dungeon!',
    nightMode: 'Berhati-hatilah, kurungan bawah tanah lebih berbahaya lagi pada waktu malam!',
    chasm: 'Langkah anda kedengaran bergema dalam kurungan bawah tanah.',
    water: 'Anda mendengar deburan air di sekitar anda.',
    grass: 'Bau tumbuhan yang kuat dapat dihidu.',
    secrets: 'Suasananya membayangkan bahawa aras ini menyimpan banyak rahsia.',
  },
} satisfies Translation<typeof en, 'ms'>;
