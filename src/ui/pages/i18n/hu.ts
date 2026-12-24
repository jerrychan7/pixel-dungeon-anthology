// 匈牙利语。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7）和 remixed-dungeon（提交 b2a2e03d4），均为 GPLv3。
// 每一条取自哪里见同目录的 hu.sources.ts。没有译文的键显示英文。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  AboutScene: {
    title: 'Névjegy',
    text: 'Kód és grafika: Watabou\nZene: Cube_Code\n\nA játékot Brian Walker Brogue című játéka ihlette. Próbáld ki Windowson, Mac OS-en vagy Linuxon – nagyszerű! ;)\n\nTovábbi információért látogass el a hivatalos weboldalra:',
    portedFrom: 'A {game} átirata',
    edition:
      'Ez a kiadás a Pixel Dungeon elölről, TypeScriptben megírt változata, GPLv3 licenc alatt. A grafika Watabou Pixel Dungeonjéből (GPLv3) származik, egyetlen képbe csomagolva és WebP formátumra alakítva.',
    translations:
      'A fordítások a Shattered Pixel Dungeon, az Easier Sprouted PD és a Remixed Dungeon fordításaiból származnak, módosításokkal és kiegészítésekkel.',
  },
  AmuletScene: {
    amulet: 'Yendor amulettje',
    text: 'Végre a kezedben tarthatod Yendor amulettjét. Erejét használva átveheted az uralmat a világ felett, vagy elhozhatod a békét és jólétet az emberek számára. Mindez tőled függ. Bárhogy is teszel, az életed mindörökké megváltozik, és a játék itt véget ér, vagy akár maradhatsz halandó még egy kis ideig.',
    exit: 'Mára ennyi',
    stay: 'Még nem végeztem',
  },
  BadgesScene: {
    title: 'Medáljaid',
    locked: 'Zárolt medál',
  },
  ExitButton: {
    back: 'Vissza',
  },
  InterlevelScene: {
    descending: 'Lemenetel...',
    ascending: 'Felmenetel...',
    loading: 'Betöltés...',
    resurrecting: 'Feltámadás...',
    returning: 'Visszatérés...',
    falling: 'Zuhanás...',
    fileNotFound: 'A fájl nem található valamilyen okból kifolyólag...',
    error: 'Valami rosszul sült el...',
  },
  RankingsScene: {
    title: 'Ranglista',
    noGames: 'Még nincs lejátszott játék.',
    total: 'Lejátszott játékok: ',
    noInfo: 'Nincs további információ',
    unreadable: 'A toplistát nem sikerült beolvasni.',
  },
  StartScene: {
    selectHero: 'Válaszd ki a hősödet',
    challenges: 'Kihívások',
    unlock: 'A kaszt feloldásához győzd le a 3. főellenséget bármelyik másik kaszttal',
    load: 'Betöltés',
    newGame: 'Új játék',
    erase: 'Jelenlegi játék törlése',
    depthLevel: 'Emelet: {depth}, szint: {level}',
    really: 'Biztos, hogy új játékot akarsz kezdeni?',
    warning: 'Az aktuális játékmeneted el fog veszni.',
    yes: 'Igen, új játékot kezdek.',
    no: 'Nem, visszatérek a főmenübe.',
    winTheGame: 'A „Kihívások” feloldásához nyerd meg a játékot bármelyik kaszttal.',
    damagedSave:
      'Ennek a kasztnak a mentett játéka nem olvasható. Új játék indításakor megmarad róla egy másolat.',
  },
  SurfaceScene: {
    pet: 'Háziállat',
    gameOver: 'Játék vége',
  },
  TitleScene: {
    name: 'Pixel Dungeon',
    play: 'Játék',
    rankings: 'Ranglista',
    badges: 'Medálok',
    about: 'Névjegy',
    settings: 'Beállítások',
    exit: 'Kilépés',
    stay: 'Maradok',
    leaveAnyway: 'Kilépés mindenképp',
  },
} satisfies Translation<typeof en, 'hu'>;
