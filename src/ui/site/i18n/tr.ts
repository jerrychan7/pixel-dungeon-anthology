import type { Translation } from '@shared/i18n';
import type { en } from './en';

export default {
  Hub: {
    title: 'Pixel Dungeon Anthology: Web Sürümü',
    pageTitle: 'Pixel Dungeon Anthology: Web Sürümü',
    description:
      'Pixel Dungeon’ı tarayıcıda ücretsiz oyna; birkaç dilde eksiksiz bir Wiki de var. Pixel Dungeon ve türevlerinin gayriresmî web derlemesi.',
    language: 'Dil',
    unreviewed: 'Bir kısmını anadili konuşan biri incelemedi',
    close: 'Kapat',
    sourceCode: 'Bu sürümün kaynak kodu',
    licenses: 'Lisanslar',
    unofficial:
      'Gayriresmî bir hayran projesidir; Watabou ya da türevlerin yapımcılarıyla bir bağlantısı yoktur.',
  },
  PixelDungeon: {
    name: 'Pixel Dungeon',
    play: 'Oyna',
    wiki: 'Wiki',
    portedFrom: '{game} sürümünden uyarlandı',
  },
} satisfies Translation<typeof en, 'tr'>;
