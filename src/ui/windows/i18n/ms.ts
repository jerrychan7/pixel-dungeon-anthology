// Bahasa Melayu（马来语）。取自 pd.ignore 下的 remixed-dungeon（提交 b2a2e03d4），均为 GPLv3；
// 其余自译，未经母语者审校。每一条取自哪里见同目录的 ms.sources.ts。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Language: {
    label: 'Bahasa',
    saveFailed: 'Permainan tidak dapat disimpan, jadi bahasa tidak ditukar.',
    unreviewed: 'Sebahagian belum disemak penutur asli',
    cancel: 'Batal',
    keep: 'Jangan tukar bahasa',
    reload: 'Muat semula halaman',
  },
  WndItem: {
    durability: 'Ketahanan',
  },
  WndHero: {
    catalogus: 'Katalog',
    hero: 'Adiwira',
    stats: 'Stat',
    buffs: 'Kesan',
    journal: 'Jurnal',
    strength: 'Kekuatan',
    health: 'Hayat',
    experience: 'Pengalaman',
    goldCollected: 'Emas Terkumpul',
    maximumDepth: 'Kedalaman Maksimum',
  },
  WndCatalogus: {
    title: 'Katalog',
    potions: 'Posyen',
    scrolls: 'Skrol',
  },
  BadgesList: {
    title: 'Lencana',
  },
  WndBag: {
    bags: 'Beg',
    backpack: 'Beg galas',
    noWeapon: 'tiada senjata',
    noArmor: 'tiada zirah',
    noRing: 'tiada cincin',
  },
  WndBlacksmith: {
    name: 'Tukang besi troll',
    prompt:
      'Baiklah, janji tetap janji, ini yang aku boleh buat untuk kau: aku boleh tempa semula 2 item dan jadikannya satu item yang lebih bermutu.',
    select: 'Pilih satu item untuk ditempa semula',
    firstItem: 'item pertama',
    secondItem: 'item kedua',
    reforge: 'Tempa semula',
  },
  WndChallenges: {
    title: 'Cabaran',
  },
  WndClass: {
    mastery: 'Kepakaran',
  },
  WndError: {
    title: 'RALAT',
  },
  WndGame: {
    menuLabel: 'Menu',
    settings: 'Tetapan',
    challenges: 'Cabaran',
    start: 'Mula Permainan Baharu',
    rankings: 'Kedudukan',
    mainMenu: 'Menu Utama',
    return: 'Kembali ke Permainan',
  },
  WndJournal: {
    title: 'Jurnal',
  },
  WndStory: {
    label: 'Cerita',
  },
  WndRanking: {
    label: 'Kedudukan',
    stats: 'Stat',
    items: 'Item',
    badges: 'Lencana',
    levelTitle: 'Tahap {level} {className}',
    challenges: 'Cabaran',
    strength: 'Kekuatan',
    health: 'Hayat',
    gameDuration: 'Tempoh Permainan',
    maximumDepth: 'Kedalaman Maksimum',
    mobsKilled: 'Raksasa Dibunuh',
    goldCollected: 'Emas Terkumpul',
    foodEaten: 'Santapan Dimakan',
    potionsCooked: 'Posyen Dimasak',
    ankhsUsed: 'Ankh Diguna',
    error: 'Tidak dapat memuatkan maklumat tambahan',
  },
  WndSettings: {
    label: 'Tetapan',
    zoomOut: 'Zum keluar',
    defaultZoom: 'Zum Lalai',
    zoomIn: 'Zum masuk',
    scaleUp: 'Besarkan UI',
    immersive: 'Mod imersif',
    brightness: 'Kecerahan',
    quickslot: 'Slot Pantas Kedua',
    music: 'Muzik',
    sound: 'FX Bunyi',
    agent: 'Benarkan AI dalam pelayar melihat dan bermain',
  },
  WndLicenses: {
    originalGame: 'Permainan asal',
    translations: 'Terjemahan',
    languageIcon: 'Ikon butang bahasa',
    fonts: 'Fon',
    libraries: 'Pustaka',
    fullRecord: 'Rekod lesen penuh',
    loading: 'Memuatkan…',
    loadFailed: 'Teks lesen tidak dapat dimuatkan.',
    openFile: 'Buka fail',
  },
} satisfies Translation<typeof en, 'ms'>;
