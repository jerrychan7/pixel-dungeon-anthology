// de 的译文。取自 pd.ignore 下几个仓库的译文（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。每一条取自哪里见同目录的 de.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Language: {
    label: 'Sprache',
    saveFailed: 'Speichern fehlgeschlagen, daher wurde die Sprache nicht geändert.',
    unreviewed: 'Teils nicht von Muttersprachlern geprüft',
    cancel: 'Abbrechen',
    keep: 'Sprache nicht ändern',
    reload: 'Seite neu laden',
  },
  WndItem: {
    durability: 'Haltbarkeit',
  },
  WndHero: {
    catalogus: 'Katalog',
    hero: 'Held',
    stats: 'Statistik',
    buffs: 'Effekte',
    journal: 'Tagebuch',
    strength: 'Stärke',
    health: 'Leben',
    experience: 'Erfahrung',
    goldCollected: 'Gold gesammelt',
    maximumDepth: 'Tiefste Ebene',
  },
  WndCatalogus: {
    title: 'Katalog',
    potions: 'Tränke',
    scrolls: 'Rollen',
  },
  BadgesList: {
    title: 'Abz.',
  },
  WndBag: {
    bags: 'Taschen',
    backpack: 'Rucksack',
    noWeapon: 'keine Waffe',
    noArmor: 'keine Rüstung',
    noRing: 'kein Ring',
  },
  WndBlacksmith: {
    name: 'Trollschmied',
    prompt:
      'Ok, abgemacht ist abgemacht. Das kann ich für dich tun: Ich kann 2 Gegenstände umschmieden und daraus einen von besserer Qualität machen.',
    select: 'Wähle einen Gegenstand zum Umschmieden',
    firstItem: '1. Objekt',
    secondItem: '2. Objekt',
    reforge: 'Umschmieden',
  },
  WndChallenges: {
    title: 'Herausforderungen',
  },
  WndClass: {
    mastery: 'Meister',
  },
  WndError: {
    title: 'FEHLER',
  },
  WndGame: {
    menuLabel: 'Menü',
    settings: 'Einstellungen',
    challenges: 'Herausforderungen',
    start: 'Neues Spiel',
    rankings: 'Rangliste',
    mainMenu: 'Hauptmenü',
    return: 'Zurück zum Spiel',
  },
  WndJournal: {
    title: 'Tagebuch',
  },
  WndStory: {
    label: 'Geschichte',
  },
  WndRanking: {
    label: 'Ranglisteneintrag',
    stats: 'Status',
    items: 'Gegenst.',
    badges: 'Abz.',
    levelTitle: 'Stufe {level} {className}',
    challenges: 'Herausforderungen',
    strength: 'Stärke',
    health: 'Leben',
    gameDuration: 'Spieldauer',
    maximumDepth: 'Tiefste Ebene',
    mobsKilled: 'Gegner erschlagen',
    goldCollected: 'Gold gesammelt',
    foodEaten: 'Nahrung gegessen',
    potionsCooked: 'Gebraute Tränke',
    ankhsUsed: 'Verwendete Anchs',
    error: 'Es ist nicht möglich, weitere Informationen zu laden.',
  },
  WndSettings: {
    label: 'Einstellungen',
    zoomOut: 'Verkleinern',
    defaultZoom: 'Standardzoom',
    zoomIn: 'Vergrößern',
    scaleUp: 'Benutzeroberfläche vergrößern',
    immersive: 'Immersionsmodus',
    brightness: 'Helligkeit',
    quickslot: 'Zweite Schnellauswahl',
    music: 'Musik',
    sound: 'Toneffekte',
    agent: 'KI im Browser das Spiel sehen und spielen lassen',
  },
  WndLicenses: {
    originalGame: 'Originalspiel',
    translations: 'Übersetzungen',
    languageIcon: 'Symbol der Sprachtaste',
    fonts: 'Schriftarten',
    libraries: 'Bibliotheken',
    fullRecord: 'Vollständige Lizenzübersicht',
    loading: 'Wird geladen…',
    loadFailed: 'Der Lizenztext konnte nicht geladen werden.',
    openFile: 'Datei öffnen',
  },
} satisfies Translation<typeof en, 'de'>;
