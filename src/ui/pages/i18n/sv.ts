// 瑞典语。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7，GPLv3），其余自译、未经母语者审校。
// 每一条取自哪里见同目录的 sv.sources.ts。没有译文的键显示英文。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  AboutScene: {
    title: 'Om',
    text: 'Kod och grafik: Watabou\nMusik: Cube_Code\n\nSpelet är inspirerat av Brian Walkers Brogue. Prova det på Windows, Mac OS eller Linux - det är grymt! ;)\n\nBesök den officiella webbplatsen för mer information:',
    portedFrom: 'Porterat från {game}',
    edition:
      'Den här utgåvan är en omskrivning av Pixel Dungeon från grunden i TypeScript, utgiven under GPLv3. Grafiken kommer från Watabous Pixel Dungeon (GPLv3), packad i en bild och konverterad till WebP.',
    translations:
      'Översättningarna är hämtade från Shattered Pixel Dungeon, Easier Sprouted PD och Remixed Dungeon, med ändringar och tillägg.',
  },
  AmuletScene: {
    amulet: 'Yendors amulett',
    text: 'Äntligen håller du den i händerna, Yendors amulett. Med dess kraft kan du ta över världen eller ge folket fred och välstånd eller vad som helst. Hur som helst förändras ditt liv för alltid, och här tar spelet slut. Eller så kan du förbli en vanlig dödlig ett tag till.',
    exit: 'Dags att sluta för dagen',
    stay: 'Jag är inte klar än',
  },
  BadgesScene: {
    title: 'Dina emblem',
    locked: 'Låst emblem',
  },
  ExitButton: {
    back: 'Tillbaka',
  },
  InterlevelScene: {
    descending: 'Går ner...',
    ascending: 'Går upp...',
    loading: 'Läser in...',
    resurrecting: 'Återuppväcker...',
    returning: 'Återvänder...',
    falling: 'Faller...',
    fileNotFound: 'Filen hittades inte. Av någon anledning.',
    error: 'Något gick fel...',
  },
  RankingsScene: {
    title: 'Topplista',
    noGames: 'Inga spel har blivit spelade än.',
    total: 'Spelade spel: ',
    noInfo: 'Ingen ytterligare information',
    unreadable: 'Kunde inte läsa topplistan.',
  },
  StartScene: {
    selectHero: 'Välj din hjälte',
    challenges: 'Utmaningar',
    unlock: 'Döda den 3:e bossen med en annan klass för att låsa upp den här klassen',
    load: 'Ladda spel',
    newGame: 'Nytt spel',
    erase: 'Radera pågående spel',
    depthLevel: 'Våning: {depth}, nivå: {level}',
    really: 'Vill du verkligen starta ett nytt spel?',
    warning: 'Dina framsteg i det pågående spelet raderas.',
    yes: 'Ja, starta nytt spel',
    no: 'Nej, tillbaka till huvudmenyn',
    winTheGame: 'Vinn spelet med valfri klass för att låsa upp ”Utmaningar”.',
    damagedSave:
      'Den här klassens sparade spel kan inte läsas. En kopia sparas när du startar ett nytt spel.',
  },
  SurfaceScene: {
    pet: 'Husdjur',
    gameOver: 'Spelet är slut',
  },
  TitleScene: {
    name: 'Pixel Dungeon',
    play: 'Spela',
    rankings: 'Topplista',
    badges: 'Emblem',
    about: 'Om',
    settings: 'Inställningar',
    exit: 'Avsluta spelet',
    stay: 'Stanna',
    leaveAnyway: 'Lämna ändå',
  },
} satisfies Translation<typeof en, 'sv'>;
