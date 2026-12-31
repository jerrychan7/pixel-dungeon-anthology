// 瑞典语。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7，GPLv3），其余自译、未经母语者审校。
// 每一条取自哪里见同目录的 sv.sources.ts。没有译文的键显示英文。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Language: {
    label: 'Språk',
    saveFailed: 'Kunde inte spara spelet, så språket ändrades inte.',
    unreviewed: 'Delvis inte granskad av någon med språket som modersmål',
    cancel: 'Avbryt',
    keep: 'Byt inte språk',
    reload: 'Ladda om sidan',
  },
  WndItem: {
    durability: 'Hållbarhet',
  },
  WndHero: {
    catalogus: 'Katalog',
    hero: 'Hjälte',
    stats: 'Statistik',
    buffs: 'Effekter',
    journal: 'Dagbok',
    strength: 'Styrka',
    health: 'Hälsa',
    experience: 'Erfarenhet',
    goldCollected: 'Insamlat guld',
    maximumDepth: 'Maximalt djup',
  },
  WndCatalogus: {
    title: 'Katalog',
    potions: 'Drycker',
    scrolls: 'Skriftrullar',
  },
  BadgesList: {
    title: 'Emblem',
  },
  WndBag: {
    bags: 'Väskor',
    backpack: 'Ryggsäck',
    noWeapon: 'inget vapen',
    noArmor: 'ingen rustning',
    noRing: 'ingen ring',
  },
  WndBlacksmith: {
    name: 'Trollsmed',
    prompt:
      'Ok, sagt är sagt, det här kan jag göra för dig: jag kan smida om 2 föremål till ett av bättre kvalitet.',
    select: 'Välj ett föremål att smida om',
    firstItem: 'första föremålet',
    secondItem: 'andra föremålet',
    reforge: 'Smid om dem',
  },
  WndChallenges: {
    title: 'Utmaningar',
  },
  WndClass: {
    mastery: 'Mästerskap',
  },
  WndError: {
    title: 'FEL',
  },
  WndGame: {
    menuLabel: 'Meny',
    settings: 'Inställningar',
    challenges: 'Utmaningar',
    start: 'Starta nytt spel',
    rankings: 'Topplista',
    mainMenu: 'Huvudmeny',
    return: 'Återgå till spelet',
  },
  WndJournal: {
    title: 'Dagbok',
  },
  WndStory: {
    label: 'Berättelse',
  },
  WndRanking: {
    label: 'Topplista',
    stats: 'Data',
    items: 'Föremål',
    badges: 'Emblem',
    levelTitle: '{className}, nivå {level}',
    challenges: 'Utmaningar',
    strength: 'Styrka',
    health: 'Hälsa',
    gameDuration: 'Speltid',
    maximumDepth: 'Maximalt djup',
    mobsKilled: 'Dödade monster',
    goldCollected: 'Insamlat guld',
    foodEaten: 'Uppäten mat',
    potionsCooked: 'Drycker kokade',
    ankhsUsed: 'Förbrukade ankh',
    error: 'Kunde inte läsa in ytterligare information',
  },
  WndSettings: {
    label: 'Inställningar',
    zoomOut: 'Zooma ut',
    defaultZoom: 'Standardzoom',
    zoomIn: 'Zooma in',
    scaleUp: 'Skala upp gränssnittet',
    immersive: 'Helskärmsläge',
    brightness: 'Ljusstyrka',
    quickslot: 'Andra snabbplatsen',
    music: 'Musik',
    sound: 'Ljudeffekter',
    agent: 'Låt AI i webbläsaren se och spela spelet',
  },
  WndLicenses: {
    originalGame: 'Originalspelet',
    translations: 'Översättningar',
    languageIcon: 'Språkknappens ikon',
    fonts: 'Typsnitt',
    libraries: 'Bibliotek',
    fullRecord: 'Fullständig licensförteckning',
    loading: 'Läser in…',
    loadFailed: 'Det gick inte att läsa in licenstexten.',
    openFile: 'Öppna filen',
  },
} satisfies Translation<typeof en, 'sv'>;
