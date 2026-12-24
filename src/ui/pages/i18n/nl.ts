// Nederlands。取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、remixed-dungeon（提交 b2a2e03d4）（均为 GPLv3）。
// 每一条取自哪里见同目录的 nl.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  AboutScene: {
    title: 'Over',
    text: 'Code en graphics: Watabou\nMuziek: Cube_Code\n\nDit spel is geïnspireerd op Brogue van Brian Walker. Probeer het op Windows, Mac OS of Linux: het is geweldig! ;)\n\nBezoek de officiële website voor meer informatie:',
    portedFrom: 'Geport van {game}',
    edition:
      'Deze editie is een volledig nieuwe herschrijving van Pixel Dungeon in TypeScript, uitgebracht onder GPLv3. De graphics komen uit Pixel Dungeon van Watabou (GPLv3), samengevoegd tot één afbeelding en omgezet naar WebP.',
    translations:
      'De vertalingen komen uit Shattered Pixel Dungeon, Easier Sprouted PD en Remixed Dungeon, met wijzigingen en aanvullingen.',
  },
  AmuletScene: {
    amulet: 'Amulet van Yendor',
    text: 'Eindelijk houd je het in je handen: het Amulet van Yendor. Met zijn kracht kun je de wereld veroveren, of de mensen vrede en voorspoed brengen, of wat dan ook. Hoe dan ook zal je leven voorgoed veranderen en eindigt dit spel hier. Of je kunt nog een poosje een gewone sterveling blijven.',
    exit: 'Genoeg voor vandaag',
    stay: 'Ik ben nog niet klaar',
  },
  BadgesScene: {
    title: 'Je insignes',
    locked: 'Vergrendeld insigne',
  },
  ExitButton: {
    back: 'Terug',
  },
  InterlevelScene: {
    descending: 'Afdalen...',
    ascending: 'Omhoog...',
    loading: 'Laden...',
    resurrecting: 'Herrijzen...',
    returning: 'Terugkeren...',
    falling: 'Vallen...',
    fileNotFound: 'Bestand niet gevonden. Om een of andere reden.',
    error: 'Er ging iets mis...',
  },
  RankingsScene: {
    title: 'Topranglijsten',
    noGames: 'Er zijn nog geen spellen gespeeld.',
    total: 'Gespeelde spellen: ',
    noInfo: 'Geen verdere informatie',
    unreadable: 'Kan de ranglijst niet lezen.',
  },
  StartScene: {
    selectHero: 'Kies je held',
    challenges: 'Uitdagingen',
    unlock: 'Versla de 3e eindbaas met een andere klasse om deze klasse te ontgrendelen',
    load: 'Spel laden',
    newGame: 'Nieuw spel',
    erase: 'Huidig spel wissen',
    depthLevel: 'Verdieping: {depth}, niveau: {level}',
    really: 'Wil je echt een nieuw spel starten?',
    warning: 'Je huidige spelvoortgang zal gewist worden.',
    yes: 'Ja, start nieuw spel',
    no: 'Nee, terug naar hoofdmenu',
    winTheGame: 'Win het spel met een willekeurige klasse om "Uitdagingen" te ontgrendelen.',
    damagedSave:
      'Het opgeslagen spel van deze klasse is onleesbaar. Als je een nieuw spel begint, wordt er een kopie van bewaard.',
  },
  SurfaceScene: {
    pet: 'Huisdier',
    gameOver: 'Einde spel',
  },
  TitleScene: {
    name: 'Pixel Dungeon',
    play: 'Spelen',
    rankings: 'Ranglijst',
    badges: 'Insignes',
    about: 'Over',
    settings: 'Instellingen',
    exit: 'Spel Afsluiten',
    stay: 'Blijven',
    leaveAnyway: 'Toch afsluiten',
  },
} satisfies Translation<typeof en, 'nl'>;
