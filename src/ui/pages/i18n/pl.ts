// pl 的译文。取自 pd.ignore 下几个仓库的译文（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。每一条取自哪里见同目录的 pl.sources.ts。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  AboutScene: {
    title: 'O grze',
    text: 'Kod i grafika: Watabou\nMuzyka: Cube_Code\n\nGra inspirowana Brogue Briana Walkera. Wypróbuj ją na Windows, Mac OS lub Linux - jest świetna! ;)\n\nWięcej informacji na oficjalnej stronie:',
    portedFrom: 'Port gry {game}',
    edition:
      'To wydanie to napisana od zera w TypeScripcie wersja Pixel Dungeon, wydana na licencji GPLv3. Grafiki pochodzą z Pixel Dungeon autorstwa Watabou (GPLv3), upakowane w jeden obraz i przekonwertowane do WebP.',
    translations:
      'Tłumaczenia pochodzą z Shattered Pixel Dungeon, Easier Sprouted PD i Remixed Dungeon, ze zmianami i uzupełnieniami.',
  },
  AmuletScene: {
    amulet: 'Amulet Yendoru',
    text: 'W końcu trzymasz to w swoich rękach, Amulet Yendoru. Wykorzystując jego moc, możesz przejąć świat lub przynieść pokój i dobrobyt ludziom lub cokolwiek innego. W każdym razie twoje życie zmieni się na zawsze, a ta gra się skończy. Możesz też pozostać zwykłym śmiertelnikiem trochę dłużej.',
    exit: 'Wystarczy, kończę',
    stay: 'Jeszcze nie koniec',
  },
  BadgesScene: {
    title: 'Twoje odznaki',
    locked: 'Zablokowana odznaka',
  },
  ExitButton: {
    back: 'Wróć',
  },
  InterlevelScene: {
    descending: 'Schodzenie...',
    ascending: 'Wchodzenie...',
    loading: 'Wczytywanie...',
    resurrecting: 'Wskrzeszanie...',
    returning: 'Powrót...',
    falling: 'Spadanie...',
    fileNotFound: 'Nie znaleziono pliku. Z jakiegoś powodu.',
    error: 'Coś poszło nie tak...',
  },
  RankingsScene: {
    title: 'Ranking',
    noGames: 'Nie rozegrano jeszcze ani jednej gry.',
    total: 'Rozegrane gry: ',
    noInfo: 'Brak dodatkowych informacji',
    unreadable: 'Nie udało się odczytać rankingu.',
  },
  StartScene: {
    selectHero: 'Wybierz bohatera',
    challenges: 'Wyzwania',
    unlock: 'Aby odblokować tę klasę, pokonaj 3. bossa inną klasą',
    load: 'Wczytaj grę',
    newGame: 'Nowa gra',
    erase: 'Usuń bieżącą grę',
    depthLevel: 'Piętro: {depth}, poziom: {level}',
    really: 'Czy na pewno chcesz rozpocząć nową grę?',
    warning: 'Twoja obecna gra zostanie usunięta.',
    yes: 'Tak, zacznij nową grę',
    no: 'Nie, wróć do menu głównego',
    winTheGame: 'Aby odblokować „Wyzwania”, przejdź grę jakąkolwiek postacią.',
    damagedSave:
      'Zapisu tej klasy nie da się odczytać. Gdy zaczniesz nową grę, jego kopia zostanie zachowana.',
  },
  SurfaceScene: {
    pet: 'Pupil',
    gameOver: 'Koniec gry',
  },
  TitleScene: {
    name: 'Pixel Dungeon',
    play: 'Graj',
    rankings: 'Ranking',
    badges: 'Odznaki',
    about: 'O grze',
    settings: 'Ustawienia',
    exit: 'Wyjście z Gry',
    stay: 'Zostań',
    leaveAnyway: 'Wyjdź mimo to',
  },
} satisfies Translation<typeof en, 'pl'>;
