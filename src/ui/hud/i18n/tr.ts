// Türkçe。取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、remixed-dungeon（提交 b2a2e03d4）（均为 GPLv3）。
// 每一条取自哪里见同目录的 tr.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Toolbar: {
    examinePrompt: 'İncelenecek bir kare seç',
    label: 'Araç çubuğu',
    wait: 'Bekle',
    search: 'Ara',
    examine: 'İncele',
    inventory: 'Envanter',
  },
  QuickSlot: { selectItem: 'Hızlı yuva için bir eşya seç', empty: 'Boş hızlı yuva' },
  AttackIndicator: { attack: 'Saldır: {name}' },
  Banner: { gameOver: 'Oyun Bitti', bossSlain: 'Baş düşman yenildi' },
  BusyIndicator: { busy: 'Meşgul' },
  DangerIndicator: {
    visibleEnemies: { one: 'Görünen düşman: {count}', other: 'Görünen düşman: {count}' },
  },
  LootIndicator: { pickUp: 'Topla' },
  ResumeButton: { resume: 'Devam et' },
  StatusPane: { hero: 'Kahraman', health: 'Can', menu: 'Menü' },
  Toast: { close: 'Kapat' },
} satisfies Translation<typeof en, 'tr'>;
