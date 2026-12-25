import type { Translation } from '@shared/i18n';
import type { en } from './en';

export default {
  Hub: {
    title: 'Pixel Dungeon Anthology: edizione web',
    pageTitle: 'Pixel Dungeon Anthology: edizione web',
    description:
      'Gioca gratis a Pixel Dungeon nel browser, con un wiki completo in diverse lingue. Una raccolta web non ufficiale di Pixel Dungeon e delle sue varianti.',
    language: 'Lingua',
    unreviewed: 'In parte non rivisto da madrelingua',
    close: 'Chiudi',
    sourceCode: 'Codice sorgente di questa edizione',
    licenses: 'Licenze',
    unofficial:
      'Progetto amatoriale non ufficiale, non affiliato a Watabou né agli autori delle varianti.',
  },
  PixelDungeon: {
    name: 'Pixel Dungeon',
    play: 'Gioca',
    wiki: 'Wiki',
    portedFrom: 'Conversione di {game}',
  },
} satisfies Translation<typeof en, 'it'>;
