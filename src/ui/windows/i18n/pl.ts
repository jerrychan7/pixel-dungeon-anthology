// pl 的译文。取自 pd.ignore 下几个仓库的译文（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。每一条取自哪里见同目录的 pl.sources.ts。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Language: {
    label: 'Język',
    saveFailed: 'Nie udało się zapisać gry, więc język się nie zmienił.',
    unreviewed: 'Częściowo niesprawdzone przez rodzimego użytkownika',
    cancel: 'Anuluj',
    keep: 'Nie zmieniaj języka',
    reload: 'Odśwież stronę',
  },
  WndItem: {
    durability: 'Trwałość',
  },
  WndHero: {
    catalogus: 'Katalog',
    hero: 'Bohater',
    stats: 'Statystyki',
    buffs: 'Efekty',
    journal: 'Dziennik',
    strength: 'Siła',
    health: 'Zdrowie',
    experience: 'Doświadczenie',
    goldCollected: 'Zebrane złoto',
    maximumDepth: 'Maks. piętro',
  },
  WndCatalogus: {
    title: 'Katalog',
    potions: 'Mikstury',
    scrolls: 'Zwoje',
  },
  BadgesList: {
    title: 'Odznaki',
  },
  WndBag: {
    bags: 'Torby',
    backpack: 'Plecak',
    noWeapon: 'brak broni',
    noArmor: 'brak zbroi',
    noRing: 'brak pierścienia',
  },
  WndBlacksmith: {
    name: 'Troll kowal',
    prompt:
      'Dobra, umowa to umowa, oto, co mogę dla ciebie zrobić: przekuję 2 przedmioty w jeden lepszej jakości.',
    select: 'Wybierz przedmiot do przekucia',
    firstItem: 'pierwszy przedmiot',
    secondItem: 'drugi przedmiot',
    reforge: 'Przekuj przedmioty',
  },
  WndChallenges: {
    title: 'Wyzwania',
  },
  WndClass: {
    mastery: 'Mistrzostwo',
  },
  WndError: {
    title: 'BŁĄD',
  },
  WndGame: {
    menuLabel: 'Menu',
    settings: 'Ustawienia',
    challenges: 'Wyzwania',
    start: 'Rozpocznij nową grę',
    rankings: 'Ranking',
    mainMenu: 'Menu główne',
    return: 'Powrót do gry',
  },
  WndJournal: {
    title: 'Dziennik',
  },
  WndStory: {
    label: 'Opowieść',
  },
  WndRanking: {
    label: 'Ranking',
    stats: 'Dane',
    items: 'Rzeczy',
    badges: 'Odznaki',
    levelTitle: '{className}, poziom {level}',
    challenges: 'Wyzwania',
    strength: 'Siła',
    health: 'Zdrowie',
    gameDuration: 'Długość gry',
    maximumDepth: 'Maks. piętro',
    mobsKilled: 'Zabite potwory',
    goldCollected: 'Zebrane złoto',
    foodEaten: 'Zjedzone jedzenie',
    potionsCooked: 'Uwarzone mikstury',
    ankhsUsed: 'Użyte ankhi',
    error: 'Nie można załadować dodatkowych informacji',
  },
  WndSettings: {
    label: 'Ustawienia',
    zoomOut: 'Oddal',
    defaultZoom: 'Domyślne zbliżenie',
    zoomIn: 'Przybliż',
    scaleUp: 'Powiększ interfejs',
    immersive: 'Tryb immersyjny',
    brightness: 'Jasność',
    quickslot: 'Drugi szybki slot',
    music: 'Muzyka',
    sound: 'Odgłosy',
    agent: 'Pozwól AI w przeglądarce widzieć grę i grać',
  },
  WndLicenses: {
    originalGame: 'Oryginalna gra',
    translations: 'Tłumaczenia',
    languageIcon: 'Ikona przycisku języka',
    fonts: 'Czcionki',
    libraries: 'Biblioteki',
    fullRecord: 'Pełny wykaz licencji',
    loading: 'Wczytywanie…',
    loadFailed: 'Nie udało się wczytać tekstu licencji.',
    openFile: 'Otwórz plik',
  },
} satisfies Translation<typeof en, 'pl'>;
