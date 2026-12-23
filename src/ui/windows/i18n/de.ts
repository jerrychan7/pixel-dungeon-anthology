// de 的译文。取自 pd.ignore 下几个仓库的译文（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。每一条取自哪里见同目录的 de.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  BadgesList: {
    title: 'Abz.',
  },
  WndBag: {
    backpack: 'Rucksack',
  },
  WndBlacksmith: {
    name: 'Trollschmied',
    prompt:
      'OK, ein Deal ist ein Deal, das kann ich für dich tun: Ich kann dir aus 2 gleichen Gegenständen einen besserer Qualität schmieden.',
    select: 'Wähle einen Gegenstand zum neu schmieden',
    reforge: 'Gegenstände erneuern',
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
  WndHero: {
    stats: 'Statistik',
    buffs: 'Effekte',
    journal: 'Tagebuch',
    health: 'Leben',
    experience: 'Erfahrung',
    goldCollected: 'Gold gesammelt',
    maximumDepth: 'Tiefste Ebene',
  },
  WndJournal: {
    title: 'Tagebuch',
  },
  WndRanking: {
    stats: 'Status',
    items: 'Gegenst.',
    badges: 'Abz.',
    levelTitle: 'Stufe {level} {className}',
    challenges: 'Herausforderungen',
    health: 'Leben',
    gameDuration: 'Spieldauer',
    maximumDepth: 'Tiefste Ebene',
    mobsKilled: 'Gegner erschlagen',
    goldCollected: 'Gold gesammelt',
    foodEaten: 'Nahrung gegessen',
    potionsCooked: 'Gebraute Tränke',
    ankhsUsed: 'Verwendete Ankhs',
    error: 'Es ist nicht möglich, weitere Informationen zu laden.',
  },
  WndSettings: {
    label: 'Einstellungen',
    defaultZoom: 'Standardzoom',
    scaleUp: 'Benutzeroberfläche vergrößern',
    immersive: 'Immersionsmodus',
    brightness: 'Helligkeit',
    quickslot: 'Zweite Schnellauswahl',
    music: 'Musik',
    sound: 'Toneffekte',
  },
} satisfies Translation<typeof en, 'de'>;
