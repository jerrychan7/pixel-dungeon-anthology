import type { Translation } from '@shared/i18n';
import type { en } from './en';

export default {
  Hub: {
    title: 'Pixel Dungeon Anthology: Edisi Web',
    pageTitle: 'Pixel Dungeon Anthology: Edisi Web',
    description:
      'Mainkan Pixel Dungeon gratis di browser, dengan Wiki lengkap dalam beberapa bahasa. Koleksi web tidak resmi dari Pixel Dungeon dan variannya.',
    language: 'Bahasa',
    unreviewed: 'Sebagian belum diperiksa penutur asli',
    close: 'Tutup',
    sourceCode: 'Kode sumber edisi ini',
    licenses: 'Lisensi',
    unofficial:
      'Proyek penggemar tidak resmi, tidak berafiliasi dengan Watabou maupun pembuat varian mana pun.',
  },
  PixelDungeon: {
    name: 'Pixel Dungeon',
    play: 'Main',
    wiki: 'Wiki',
    portedFrom: 'Diadaptasi dari {game}',
  },
} satisfies Translation<typeof en, 'id'>;
