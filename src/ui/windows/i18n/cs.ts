// 捷克语。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7，GPLv3），其余自译、未经母语者审校。
// 每一条取自哪里见同目录的 cs.sources.ts。没有译文的键显示英文。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Language: {
    label: 'Jazyk',
    saveFailed: 'Hru se nepodařilo uložit, takže se jazyk nezměnil.',
    unreviewed: 'Zčásti nezkontrolováno rodilým mluvčím',
    cancel: 'Zrušit',
    keep: 'Neměnit jazyk',
    reload: 'Obnovit stránku',
  },
  WndItem: {
    durability: 'Výdrž',
  },
  WndHero: {
    catalogus: 'Katalog',
    hero: 'Hrdina',
    stats: 'Statist.',
    buffs: 'Efekty',
    journal: 'Deník',
    strength: 'Síla',
    health: 'Zdraví',
    experience: 'Zkušenosti',
    goldCollected: 'Sesbíráno zlata',
    maximumDepth: 'Max. podlaží',
  },
  WndCatalogus: {
    title: 'Katalog',
    potions: 'Lektvary',
    scrolls: 'Svitky',
  },
  BadgesList: {
    title: 'Odznaky',
  },
  WndBag: {
    bags: 'Brašny',
    backpack: 'Batoh',
    noWeapon: 'žádná zbraň',
    noArmor: 'žádná zbroj',
    noRing: 'žádný prsten',
  },
  WndBlacksmith: {
    name: 'Trollí kovář',
    prompt:
      'No dobře, dohoda je dohoda, tohle pro tebe můžu udělat: překovám 2 předměty v jeden lepší.',
    select: 'Vyber předmět k překování',
    firstItem: 'první předmět',
    secondItem: 'druhý předmět',
    reforge: 'Překovat',
  },
  WndChallenges: {
    title: 'Výzvy',
  },
  WndClass: {
    mastery: 'Mistrovství',
  },
  WndError: {
    title: 'CHYBA',
  },
  WndGame: {
    menuLabel: 'Menu',
    settings: 'Nastavení',
    challenges: 'Výzvy',
    start: 'Začít novou hru',
    rankings: 'Žebříček',
    mainMenu: 'Hlavní menu',
    return: 'Návrat do hry',
  },
  WndJournal: {
    title: 'Deník',
  },
  WndStory: {
    label: 'Příběh',
  },
  WndRanking: {
    label: 'Žebříček',
    stats: 'Statist.',
    items: 'Výbava',
    badges: 'Odznaky',
    levelTitle: '{className} - Úroveň {level}',
    challenges: 'Výzvy',
    strength: 'Síla',
    health: 'Zdraví',
    gameDuration: 'Délka hry',
    maximumDepth: 'Max. podlaží',
    mobsKilled: 'Nepřátel zabito',
    goldCollected: 'Sesbíráno zlata',
    foodEaten: 'Snědeno jídla',
    potionsCooked: 'Uvařené lektvary',
    ankhsUsed: 'Použité Ankhy',
    error: 'Nelze načíst další informace',
  },
  WndSettings: {
    label: 'Nastavení',
    zoomOut: 'Oddálit',
    defaultZoom: 'Výchozí přiblížení',
    zoomIn: 'Přiblížit',
    scaleUp: 'Zvětšit rozhraní',
    immersive: 'Celá obrazovka',
    brightness: 'Jas',
    quickslot: 'Druhá rychlá volba',
    music: 'Hudba',
    sound: 'Zvukové efekty',
    agent: 'Dovolit AI v prohlížeči sledovat a ovládat hru',
  },
  WndLicenses: {
    originalGame: 'Původní hra',
    translations: 'Překlady',
    languageIcon: 'Ikona tlačítka jazyka',
    fonts: 'Písma',
    libraries: 'Knihovny',
    fullRecord: 'Úplný přehled licencí',
    loading: 'Načítání…',
    loadFailed: 'Text licence se nepodařilo načíst.',
    openFile: 'Otevřít soubor',
  },
} satisfies Translation<typeof en, 'cs'>;
