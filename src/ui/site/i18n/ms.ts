import type { Translation } from '@shared/i18n';
import type { en } from './en';

export default {
  Hub: {
    title: 'Pixel Dungeon Anthology: Edisi Web',
    pageTitle: 'Pixel Dungeon Anthology: Edisi Web',
    description:
      'Main Pixel Dungeon secara percuma dalam pelayar, dengan Wiki lengkap dalam beberapa bahasa. Koleksi web tidak rasmi bagi Pixel Dungeon dan variannya.',
    language: 'Bahasa',
    unreviewed: 'Sebahagian belum disemak penutur asli',
    close: 'Tutup',
    sourceCode: 'Kod sumber edisi ini',
    licenses: 'Lesen',
    unofficial:
      'Projek peminat tidak rasmi, tidak berkaitan dengan Watabou atau pengarang mana-mana varian.',
  },
  PixelDungeon: {
    name: 'Pixel Dungeon',
    play: 'Main',
    wiki: 'Wiki',
    portedFrom: 'Diadaptasi daripada {game}',
  },
} satisfies Translation<typeof en, 'ms'>;
