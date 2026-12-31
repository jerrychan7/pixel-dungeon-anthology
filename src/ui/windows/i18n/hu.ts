// 匈牙利语。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7）和 remixed-dungeon（提交 b2a2e03d4），均为 GPLv3。
// 每一条取自哪里见同目录的 hu.sources.ts。没有译文的键显示英文。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Language: {
    label: 'Nyelv',
    saveFailed: 'A játékot nem sikerült elmenteni, ezért a nyelv nem változott.',
    unreviewed: 'Részben anyanyelvi lektorálás nélkül',
    cancel: 'Mégse',
    keep: 'Ne változzon a nyelv',
    reload: 'Oldal frissítése',
  },
  WndItem: {
    durability: 'Tartósság',
  },
  WndHero: {
    catalogus: 'Katalógus',
    hero: 'Hős',
    stats: 'Adatlap',
    buffs: 'Hatások',
    journal: 'Napló',
    strength: 'Erő',
    health: 'Élet',
    experience: 'Tapasztalat',
    goldCollected: 'Gyűjtött arany',
    maximumDepth: 'Legmélyebb emelet',
  },
  WndCatalogus: {
    title: 'Katalógus',
    potions: 'Bájitalok',
    scrolls: 'Tekercsek',
  },
  BadgesList: {
    title: 'Medálok',
  },
  WndBag: {
    bags: 'Táskák',
    backpack: 'hátizsák',
    noWeapon: 'nincs fegyver',
    noArmor: 'nincs páncél',
    noRing: 'nincs gyűrű',
  },
  WndBlacksmith: {
    name: 'troll kovács',
    prompt:
      'Jól van, az alku az alku, ezt tudom tenni érted: átkovácsolok 2 tárgyat egyetlen, jobb minőségűvé.',
    select: 'Válassz egy átkovácsolandó tárgyat',
    firstItem: 'első tárgy',
    secondItem: 'második tárgy',
    reforge: 'Átkovácsolás',
  },
  WndChallenges: {
    title: 'Kihívások',
  },
  WndClass: {
    mastery: 'Szakterület',
  },
  WndError: {
    title: 'HIBA',
  },
  WndGame: {
    menuLabel: 'Menü',
    settings: 'Beállítások',
    challenges: 'Kihívások',
    start: 'Új játék',
    rankings: 'Ranglista',
    mainMenu: 'Főmenü',
    return: 'Vissza a játékhoz',
  },
  WndJournal: {
    title: 'Napló',
  },
  WndStory: {
    label: 'Történet',
  },
  WndRanking: {
    label: 'Eredmény',
    stats: 'Adatlap',
    items: 'Tárgyak',
    badges: 'Medálok',
    levelTitle: '{level}. szintű {className}',
    challenges: 'Kihívások',
    strength: 'Erő',
    health: 'Élet',
    gameDuration: 'Játékidő',
    maximumDepth: 'Legmélyebb emelet',
    mobsKilled: 'Megölt lények',
    goldCollected: 'Összegyűjtött arany',
    foodEaten: 'Elfogyasztott étel',
    potionsCooked: 'Elkészített főzetek',
    ankhsUsed: 'Felhasznált ankhok',
    error: 'Nem sikerült több információt betölteni',
  },
  WndSettings: {
    label: 'Beállítások',
    zoomOut: 'Kicsinyítés',
    defaultZoom: 'Alap nagyítás',
    zoomIn: 'Nagyítás',
    scaleUp: 'Nagyobb felület',
    immersive: 'Teljes képernyő',
    brightness: 'Fényerő',
    quickslot: 'Második gyorsmező',
    music: 'Zene',
    sound: 'Hangeffektek',
    agent: 'A böngésző MI-je láthatja és játszhatja a játékot',
  },
  WndLicenses: {
    originalGame: 'Eredeti játék',
    translations: 'Fordítások',
    languageIcon: 'A nyelvválasztó gomb ikonja',
    fonts: 'Betűtípusok',
    libraries: 'Programkönyvtárak',
    fullRecord: 'Teljes licencnyilvántartás',
    loading: 'Betöltés…',
    loadFailed: 'A licenc szövegét nem sikerült betölteni.',
    openFile: 'Fájl megnyitása',
  },
} satisfies Translation<typeof en, 'hu'>;
