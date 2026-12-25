import type { Translation } from '@shared/i18n';
import type { en } from './en';

export default {
  Hub: {
    title: 'Pixel Dungeon Anthology: Web-Edition',
    pageTitle: 'Pixel Dungeon Anthology: Web-Edition',
    description:
      'Spiele Pixel Dungeon kostenlos im Browser, mit einem vollständigen Wiki in mehreren Sprachen. Eine inoffizielle Web-Sammlung von Pixel Dungeon und seinen Varianten.',
    language: 'Sprache',
    unreviewed: 'Teils nicht von Muttersprachlern geprüft',
    close: 'Schließen',
    sourceCode: 'Quellcode dieser Version',
    licenses: 'Lizenzen',
    unofficial:
      'Ein inoffizielles Fanprojekt ohne Verbindung zu Watabou oder den Autoren der Varianten.',
  },
  PixelDungeon: {
    name: 'Pixel Dungeon',
    play: 'Spielen',
    wiki: 'Wiki',
    portedFrom: 'Portiert von {game}',
  },
} satisfies Translation<typeof en, 'de'>;
