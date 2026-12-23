// de 的译文。取自 pd.ignore 下几个仓库的译文（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。每一条取自哪里见同目录的 de.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Toolbar: {
    examinePrompt: 'Wähle ein Element zum Untersuchen',
    wait: 'Warten',
    search: 'suchen',
    examine: 'Untersuchen',
    inventory: 'Inventar',
  },
  QuickSlot: {
    selectItem: 'Wähle ein Item für den Schnellzugriff',
  },
  Banner: {
    gameOver: 'Game Over',
  },
  LootIndicator: {
    pickUp: 'Aufsammeln',
  },
  StatusPane: {
    health: 'Leben',
    menu: 'Menü',
  },
  Toast: {
    close: 'Schließen',
  },
} satisfies Translation<typeof en, 'de'>;
