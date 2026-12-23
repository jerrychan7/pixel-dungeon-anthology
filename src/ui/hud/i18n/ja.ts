// ja 的译文。取自 pd.ignore 下几个仓库的译文（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。每一条取自哪里见同目录的 ja.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Toolbar: {
    examinePrompt: '調べる場所を選択',
    wait: '待機',
    search: '探索中',
    examine: '調べる',
    inventory: '荷物',
  },
  QuickSlot: {
    selectItem: 'クイックスロットへ登録するアイテムを選択',
  },
  Banner: {
    gameOver: 'ゲームオーバー',
  },
  LootIndicator: {
    pickUp: '拾う',
  },
  StatusPane: {
    health: '体力',
    menu: 'メニュー',
  },
  Toast: {
    close: '閉じる',
  },
} satisfies Translation<typeof en, 'ja'>;
