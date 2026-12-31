// Bahasa Indonesia（印尼语）。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7）、remixed-dungeon（提交 b2a2e03d4），均为 GPLv3；
// 其余自译，未经母语者审校。每一条取自哪里见同目录的 id.sources.ts。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Language: {
    label: 'Bahasa',
    saveFailed: 'Game tidak bisa disimpan, jadi bahasa tidak diubah.',
    unreviewed: 'Sebagian belum diperiksa penutur asli',
    cancel: 'Batal',
    keep: 'Jangan ganti bahasa',
    reload: 'Muat ulang halaman',
  },
  WndItem: {
    durability: 'Daya Tahan',
  },
  WndHero: {
    catalogus: 'Katalog',
    hero: 'Pahlawan',
    stats: 'Statistik',
    buffs: 'Buff',
    journal: 'Jurnal',
    strength: 'Kekuatan',
    health: 'HP',
    experience: 'Pengalaman',
    goldCollected: 'Emas Dikumpulkan',
    maximumDepth: 'Kedalaman Maksimum',
  },
  WndCatalogus: {
    title: 'Katalog',
    potions: 'Ramuan',
    scrolls: 'Gulungan',
  },
  BadgesList: {
    title: 'Lencana',
  },
  WndBag: {
    bags: 'Tas',
    backpack: 'Tas punggung',
    noWeapon: 'tanpa senjata',
    noArmor: 'tanpa zirah',
    noRing: 'tanpa cincin',
  },
  WndBlacksmith: {
    name: 'Pandai besi troll',
    prompt:
      'Oke, janji adalah janji, ini yang bisa kulakukan untukmu: aku bisa menempa ulang 2 barang dan menjadikannya satu barang yang lebih bermutu.',
    select: 'Pilih barang untuk ditempa ulang',
    firstItem: 'barang pertama',
    secondItem: 'barang kedua',
    reforge: 'Tempa ulang',
  },
  WndChallenges: {
    title: 'Tantangan',
  },
  WndClass: {
    mastery: 'Penguasaan',
  },
  WndError: {
    title: 'GAGAL',
  },
  WndGame: {
    menuLabel: 'Menu',
    settings: 'Pengaturan',
    challenges: 'Tantangan',
    start: 'Mulai Permainan Baru',
    rankings: 'Peringkat',
    mainMenu: 'Menu Utama',
    return: 'Kembali ke Game',
  },
  WndJournal: {
    title: 'Jurnal',
  },
  WndStory: {
    label: 'Cerita',
  },
  WndRanking: {
    label: 'Peringkat',
    stats: 'Statistik',
    items: 'Item',
    badges: 'Lencana',
    levelTitle: 'Level {level} {className}',
    challenges: 'Tantangan',
    strength: 'Kekuatan',
    health: 'HP',
    gameDuration: 'Durasi Game',
    maximumDepth: 'Kedalaman Maksimum',
    mobsKilled: 'Monster Dibunuh',
    goldCollected: 'Emas Dikumpulkan',
    foodEaten: 'Makanan Dimakan',
    potionsCooked: 'Ramuan Dimasak',
    ankhsUsed: 'Ankh Dipakai',
    error: 'Tidak dapat memuat informasi tambahan',
  },
  WndSettings: {
    label: 'Pengaturan',
    zoomOut: 'Perkecil',
    defaultZoom: 'Zoom Standar',
    zoomIn: 'Perbesar',
    scaleUp: 'Perbesar UI',
    immersive: 'Mode imersif',
    brightness: 'Kecerahan',
    quickslot: 'Slot cepat kedua',
    music: 'Musik',
    sound: 'Suara FX',
    agent: 'Izinkan AI di peramban melihat dan memainkan gim',
  },
  WndLicenses: {
    originalGame: 'Game asli',
    translations: 'Terjemahan',
    languageIcon: 'Ikon tombol bahasa',
    fonts: 'Fon',
    libraries: 'Pustaka',
    fullRecord: 'Catatan lisensi lengkap',
    loading: 'Memuat…',
    loadFailed: 'Teks lisensi gagal dimuat.',
    openFile: 'Buka berkas',
  },
} satisfies Translation<typeof en, 'id'>;
