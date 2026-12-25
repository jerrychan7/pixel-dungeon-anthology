// Bahasa Melayu（马来语）。取自 pd.ignore 下的 remixed-dungeon（提交 b2a2e03d4），均为 GPLv3；
// 其余自译，未经母语者审校。每一条取自哪里见同目录的 ms.sources.ts。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Toolbar: {
    examinePrompt: 'Pilih satu petak untuk diperiksa',
    label: 'Bar alat',
    wait: 'Tunggu',
    search: 'Cari',
    examine: 'Periksa',
    inventory: 'Inventori',
  },
  QuickSlot: {
    selectItem: 'Pilih satu item untuk slot pantas',
    empty: 'Slot pantas kosong',
  },
  AttackIndicator: {
    attack: 'Serang {name}',
  },
  Banner: {
    gameOver: 'Permainan Tamat',
    bossSlain: 'Bos dibunuh',
  },
  BusyIndicator: {
    busy: 'Sibuk',
  },
  DangerIndicator: {
    visibleEnemies: { other: '{count} musuh kelihatan' },
  },
  LootIndicator: {
    pickUp: 'Ambil',
  },
  ResumeButton: {
    resume: 'Sambung',
  },
  StatusPane: {
    hero: 'Adiwira',
    health: 'Hayat',
    menu: 'Menu',
  },
  Toast: {
    close: 'Tutup',
  },
} satisfies Translation<typeof en, 'ms'>;
