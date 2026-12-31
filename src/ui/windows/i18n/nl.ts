// Nederlands。取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、remixed-dungeon（提交 b2a2e03d4）（均为 GPLv3）。
// 每一条取自哪里见同目录的 nl.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Language: {
    label: 'Taal',
    saveFailed: 'Het spel kon niet worden opgeslagen, dus de taal is niet gewijzigd.',
    unreviewed: 'Deels niet nagekeken door een moedertaalspreker',
    cancel: 'Annuleren',
    keep: 'Taal niet wijzigen',
    reload: 'Pagina vernieuwen',
  },
  WndItem: {
    durability: 'Duurzaamheid',
  },
  WndHero: {
    catalogus: 'Catalogus',
    hero: 'Held',
    stats: 'Statistieken',
    buffs: 'Effecten',
    journal: 'Dagboek',
    strength: 'Kracht',
    health: 'Gezondheid',
    experience: 'Ervaring',
    goldCollected: 'Goud verzameld',
    maximumDepth: 'Diepste verdieping',
  },
  WndCatalogus: {
    title: 'Catalogus',
    potions: 'Toverdranken',
    scrolls: 'Rollen',
  },
  BadgesList: {
    title: 'Insignes',
  },
  WndBag: {
    bags: 'Tassen',
    backpack: 'Rugzak',
    noWeapon: 'geen wapen',
    noArmor: 'geen harnas',
    noRing: 'geen ring',
  },
  WndBlacksmith: {
    name: 'Trollensmid',
    prompt:
      'Oké, afspraak is afspraak, dit kan ik voor je doen: ik kan 2 voorwerpen hersmeden tot één van betere kwaliteit.',
    select: 'Kies een voorwerp om te hersmeden',
    firstItem: 'eerste voorwerp',
    secondItem: 'tweede voorwerp',
    reforge: 'Hersmeed ze',
  },
  WndChallenges: {
    title: 'Uitdagingen',
  },
  WndClass: {
    mastery: 'Meesterschap',
  },
  WndError: {
    title: 'FOUT',
  },
  WndGame: {
    menuLabel: 'Menu',
    settings: 'Instellingen',
    challenges: 'Uitdagingen',
    start: 'Nieuw spel beginnen',
    rankings: 'Ranglijst',
    mainMenu: 'Hoofdmenu',
    return: 'Terug naar het spel',
  },
  WndJournal: {
    title: 'Dagboek',
  },
  WndStory: {
    label: 'Verhaal',
  },
  WndRanking: {
    label: 'Rang',
    stats: 'Stats',
    items: 'Spullen',
    badges: 'Insignes',
    levelTitle: 'Niveau {level} {className}',
    challenges: 'Uitdagingen',
    strength: 'Kracht',
    health: 'Gezondheid',
    gameDuration: 'Speelduur',
    maximumDepth: 'Diepste verdieping',
    mobsKilled: 'Gedode monsters',
    goldCollected: 'Goud verzameld',
    foodEaten: 'Voedsel gegeten',
    potionsCooked: 'Gebrouwen dranken',
    ankhsUsed: 'Gebruikte Ankhs',
    error: 'Kan geen aanvullende informatie laden',
  },
  WndSettings: {
    label: 'Instellingen',
    zoomOut: 'Uitzoomen',
    defaultZoom: 'Standaardzoom',
    zoomIn: 'Inzoomen',
    scaleUp: 'UI vergroten',
    immersive: 'Immersieve modus',
    brightness: 'Helderheid',
    quickslot: 'Tweede snelvak',
    music: 'Muziek',
    sound: 'Geluidseffecten',
    agent: 'AI in je browser het spel laten zien en spelen',
  },
  WndLicenses: {
    originalGame: 'Origineel spel',
    translations: 'Vertalingen',
    languageIcon: 'Pictogram van de taalknop',
    fonts: 'Lettertypen',
    libraries: 'Bibliotheken',
    fullRecord: 'Volledig licentieoverzicht',
    loading: 'Laden…',
    loadFailed: 'De licentietekst kon niet worden geladen.',
    openFile: 'Bestand openen',
  },
} satisfies Translation<typeof en, 'nl'>;
