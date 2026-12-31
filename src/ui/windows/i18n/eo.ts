// Esperanto。取用次序：shattered-pixel-dungeon（提交 0fbf411d7）（均为 GPLv3）。
// 每一条取自哪里见同目录的 eo.sources.ts。2026-12-24 整理。
// 来源里没有的条目是自译，未经母语者审校；改过旧译文的地方见出处。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Language: {
    label: 'Lingvo',
    saveFailed: 'Ne eblis konservi la ludon, do la lingvo ne estis ŝanĝita.',
    unreviewed: 'Parte ne kontrolita de denaska parolanto',
    cancel: 'Nuligi',
    keep: 'Ne ŝanĝi la lingvon',
    reload: 'Reŝargi la paĝon',
  },
  WndItem: {
    durability: 'Fortikeco',
  },
  WndHero: {
    catalogus: 'Katalogo',
    hero: 'Heroo',
    stats: 'Statistiko',
    buffs: 'Efikoj',
    journal: 'Taglibro',
    strength: 'Povo',
    health: 'Sano',
    experience: 'Sperto',
    goldCollected: 'Kolektita oro',
    maximumDepth: 'Maks. keletaĝo',
  },
  WndCatalogus: {
    title: 'Katalogo',
    potions: 'eliksiroj',
    scrolls: 'skribrulaĵoj',
  },
  BadgesList: {
    title: 'Ordenoj',
  },
  WndBag: {
    bags: 'Sakoj',
    backpack: 'dorsosako',
    noWeapon: 'neniu armilo',
    noArmor: 'neniu defendaĵo',
    noRing: 'neniu ringo',
  },
  WndBlacksmith: {
    name: 'trolo forĝisto',
    prompt:
      'Bone, interkonsento estas interkonsento, jen kion mi povas fari por vi: mi povas reforĝi 2 aĵojn kaj fari el ili unu pli bonkvalitan.',
    select: 'Elektu aĵon por reforĝi',
    firstItem: 'unua aĵo',
    secondItem: 'dua aĵo',
    reforge: 'Reforĝi ilin',
  },
  WndChallenges: {
    title: 'Defioj',
  },
  WndClass: {
    mastery: 'Majstreco',
  },
  WndError: {
    title: 'ERARO',
  },
  WndGame: {
    menuLabel: 'Menuo',
    settings: 'Agordoj',
    challenges: 'Defioj',
    start: 'Ekigi novan ludon',
    rankings: 'Ranglisto',
    mainMenu: 'Ĉefa menuo',
    return: 'Reveni al la ludo',
  },
  WndJournal: {
    title: 'Taglibro',
  },
  WndStory: {
    label: 'Rakonto',
  },
  WndRanking: {
    label: 'Rango',
    stats: 'Statistiko',
    items: 'Aĵoj',
    badges: 'Ordenoj',
    levelTitle: '{className}, nivelo {level}',
    challenges: 'Defioj',
    strength: 'Povo',
    health: 'Sano',
    gameDuration: 'Luda daŭro',
    maximumDepth: 'Maks. keletaĝo',
    mobsKilled: 'Monstroj mortigitaj',
    goldCollected: 'Kolektita oro',
    foodEaten: 'Manĝaĵoj manĝitaj',
    potionsCooked: 'Kuiritaj eliksiroj',
    ankhsUsed: 'Uzitaj anĥoj',
    error: 'Ne eblas legi pliajn informojn',
  },
  WndSettings: {
    label: 'Agordoj',
    zoomOut: 'Malzomi',
    defaultZoom: 'Defaŭlta zomo',
    zoomIn: 'Zomi',
    scaleUp: 'Pligrandigi la interfacon',
    immersive: 'Plenekrana reĝimo',
    brightness: 'Brileco',
    quickslot: 'Dua rapidingo',
    music: 'Muziko',
    sound: 'Sonefektoj',
    agent: 'Permesi al AI en la retumilo vidi kaj ludi la ludon',
  },
  WndLicenses: {
    originalGame: 'Originala ludo',
    translations: 'Tradukoj',
    languageIcon: 'Piktogramo de la lingva butono',
    fonts: 'Tiparoj',
    libraries: 'Bibliotekoj',
    fullRecord: 'Plena registro de permesiloj',
    loading: 'Ŝargado…',
    loadFailed: 'Ne eblis ŝargi la tekston de la permesilo.',
    openFile: 'Malfermi la dosieron',
  },
} satisfies Translation<typeof en, 'eo'>;
