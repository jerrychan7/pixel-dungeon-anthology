// Bahasa Indonesia（印尼语）。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7）、remixed-dungeon（提交 b2a2e03d4），均为 GPLv3；
// 其余自译，未经母语者审校。每一条取自哪里见同目录的 id.sources.ts。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Toolbar: {
    examinePrompt: 'Pilih petak untuk diperiksa',
    label: 'Bilah alat',
    wait: 'Tunggu',
    search: 'Cari',
    examine: 'Periksa',
    inventory: 'Perlengkapan',
  },
  QuickSlot: {
    selectItem: 'Pilih barang untuk slot cepat',
    empty: 'Slot cepat kosong',
  },
  AttackIndicator: {
    attack: 'Serang {name}',
  },
  Banner: {
    gameOver: 'Permainan berakhir',
    bossSlain: 'Bos dikalahkan',
  },
  BusyIndicator: {
    busy: 'Sibuk',
  },
  DangerIndicator: {
    visibleEnemies: { other: '{count} musuh terlihat' },
  },
  LootIndicator: {
    pickUp: 'Ambil',
  },
  ResumeButton: {
    resume: 'Lanjutkan',
  },
  StatusPane: {
    hero: 'Pahlawan',
    health: 'HP',
    menu: 'Menu',
  },
  Toast: {
    close: 'Tutup',
  },
} satisfies Translation<typeof en, 'id'>;
