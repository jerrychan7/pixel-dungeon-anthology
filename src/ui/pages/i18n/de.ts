// de 的译文。取自 pd.ignore 下几个仓库的译文（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。每一条取自哪里见同目录的 de.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  AboutScene: {
    title: 'Über',
    text: 'Code und Grafik: Watabou\nMusik: Cube_Code\n\nDieses Spiel ist von Brian Walkers Brogue inspiriert. Probier es unter Windows, Mac OS oder Linux aus – es ist großartig! ;)\n\nWeitere Infos auf der offiziellen Website:',
    portedFrom: 'Portiert von {game}',
    edition:
      'Diese Version ist eine komplette Neuentwicklung von Pixel Dungeon in TypeScript, veröffentlicht unter der GPLv3. Die Grafiken stammen aus Pixel Dungeon von Watabou (GPLv3), zu einem Bild zusammengefügt und in WebP umgewandelt.',
    translations:
      'Die Übersetzungen stammen aus Shattered Pixel Dungeon, Easier Sprouted PD und Remixed Dungeon, mit Änderungen und Ergänzungen.',
  },
  AmuletScene: {
    amulet: 'Amulett von Yendor',
    text: 'Endlich hältst du es in deinen Händen, das Amulett von Yendor. Mit seiner Macht kannst du die Welt erobern oder allen Frieden und Reichtum bringen oder was auch immer. Jedenfalls wird sich dein Leben für immer verändern und dieses Spiel endet hier. Oder du kannst noch ein bisschen länger dein sterbliches Leben weiterführen.',
    exit: 'Schluss für heute',
    stay: 'Ich bin noch nicht fertig',
  },
  BadgesScene: {
    title: 'Deine Abzeichen',
    locked: 'Gesperrtes Abzeichen',
  },
  ExitButton: {
    back: 'Zurück',
  },
  InterlevelScene: {
    descending: 'Steige hinab',
    ascending: 'Steige auf',
    loading: 'Lade',
    resurrecting: 'Wiederbelebung...',
    returning: 'Kehre zurück',
    falling: 'Absturz!',
    fileNotFound: 'Datei aus irgendeinem Grund nicht gefunden.',
    error: 'Etwas ist schiefgelaufen...',
  },
  RankingsScene: {
    title: 'Spitzenplatzierungen',
    noGames: 'Es wurden noch keine Spiele gespielt.',
    total: 'Spiele gespielt: ',
    noInfo: 'Keine weiteren Informationen',
    unreadable: 'Die Rangliste konnte nicht gelesen werden.',
  },
  StartScene: {
    selectHero: 'Wähle deinen Helden',
    challenges: 'Herausforderungen',
    unlock: 'Um diese Klasse freizuschalten, besiege mit einer anderen Klasse den 3. Boss',
    load: 'Spiel laden',
    newGame: 'Neues Spiel',
    erase: 'Aktuelles Spiel löschen',
    depthLevel: 'Ebene: {depth}, Stufe: {level}',
    really: 'Willst du wirklich ein neues Spiel starten?',
    warning: 'Dein aktueller Spielfortschritt wird gelöscht.',
    yes: 'Ja, starte ein neues Spiel',
    no: 'Nein, zurück zum Hauptmenü',
    winTheGame:
      'Um „Herausforderungen“ freizuschalten, gewinne das Spiel mit einer beliebigen Klasse.',
    damagedSave:
      'Der Spielstand dieser Klasse kann nicht gelesen werden. Beim Start eines neuen Spiels wird eine Kopie aufbewahrt.',
  },
  SurfaceScene: {
    pet: 'Haustier',
    gameOver: 'Game Over',
  },
  TitleScene: {
    name: 'Pixel Dungeon',
    play: 'Spielen',
    rankings: 'Rangliste',
    badges: 'Abzeichen',
    about: 'Über',
    settings: 'Einstellungen',
    exit: 'Spiel verlassen',
    stay: 'Bleiben',
    leaveAnyway: 'Trotzdem verlassen',
  },
} satisfies Translation<typeof en, 'de'>;
