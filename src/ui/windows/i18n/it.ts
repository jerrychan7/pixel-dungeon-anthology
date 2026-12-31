// Italiano。取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、remixed-dungeon（提交 b2a2e03d4）（均为 GPLv3）。
// 每一条取自哪里见同目录的 it.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Language: {
    label: 'Lingua',
    saveFailed: 'Impossibile salvare la partita, quindi la lingua non è stata cambiata.',
    unreviewed: 'In parte non rivisto da madrelingua',
    cancel: 'Annulla',
    keep: 'Non cambiare lingua',
    reload: 'Ricarica la pagina',
  },
  WndItem: {
    durability: 'Durabilità',
  },
  WndHero: {
    catalogus: 'Catalogo',
    hero: 'Eroe',
    stats: 'Statistiche',
    buffs: 'Stati attivi',
    journal: 'Diario',
    strength: 'Forza',
    health: 'Salute',
    experience: 'Esperienza',
    goldCollected: 'Oro raccolto',
    maximumDepth: 'Piano più profondo',
  },
  WndCatalogus: {
    title: 'Catalogo',
    potions: 'Pozioni',
    scrolls: 'Pergamene',
  },
  BadgesList: {
    title: 'Medaglie',
  },
  WndBag: {
    bags: 'Borse',
    backpack: 'Zaino',
    noWeapon: "nessun'arma",
    noArmor: 'nessuna armatura',
    noRing: 'nessun anello',
  },
  WndBlacksmith: {
    name: 'Fabbro troll',
    prompt:
      'OK, un patto è un patto, ecco cosa posso fare per te: posso riforgiare 2 oggetti e farne uno di qualità migliore.',
    select: 'Seleziona un oggetto da riforgiare',
    firstItem: 'primo oggetto',
    secondItem: 'secondo oggetto',
    reforge: 'Riforgiali',
  },
  WndChallenges: {
    title: 'Sfide',
  },
  WndClass: {
    mastery: 'Maestria',
  },
  WndError: {
    title: 'ERRORE',
  },
  WndGame: {
    menuLabel: 'Menu',
    settings: 'Impostazioni',
    challenges: 'Sfide',
    start: 'Nuova partita',
    rankings: 'Classifica',
    mainMenu: 'Menu Principale',
    return: 'Torna al gioco',
  },
  WndJournal: {
    title: 'Diario',
  },
  WndStory: {
    label: 'Storia',
  },
  WndRanking: {
    label: 'Classifica',
    stats: 'Dati',
    items: 'Oggetti',
    badges: 'Medaglie',
    levelTitle: '{className} di livello {level}',
    challenges: 'Sfide',
    strength: 'Forza',
    health: 'Salute',
    gameDuration: 'Durata partita',
    maximumDepth: 'Piano più profondo',
    mobsKilled: 'Nemici uccisi',
    goldCollected: 'Oro raccolto',
    foodEaten: 'Cibo consumato',
    potionsCooked: 'Pozioni distillate',
    ankhsUsed: 'Ankh usati',
    error: 'Impossibile caricare altre informazioni',
  },
  WndSettings: {
    label: 'Impostazioni',
    zoomOut: 'Riduci',
    defaultZoom: 'Zoom predefinito',
    zoomIn: 'Ingrandisci',
    scaleUp: 'Ingrandisci UI',
    immersive: 'Modalità immersiva',
    brightness: 'Luminosità',
    quickslot: 'Seconda casella rapida',
    music: 'Musica',
    sound: 'Effetti sonori',
    agent: 'Consenti all’IA del browser di vedere e giocare',
  },
  WndLicenses: {
    originalGame: 'Gioco originale',
    translations: 'Traduzioni',
    languageIcon: 'Icona del pulsante della lingua',
    fonts: 'Caratteri',
    libraries: 'Librerie',
    fullRecord: 'Registro completo delle licenze',
    loading: 'Caricamento…',
    loadFailed: 'Impossibile caricare il testo della licenza.',
    openFile: 'Apri il file',
  },
} satisfies Translation<typeof en, 'it'>;
