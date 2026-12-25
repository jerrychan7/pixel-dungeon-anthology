// ja 的译文。取自 pd.ignore 下几个仓库的译文（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。每一条取自哪里见同目录的 ja.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Toolbar: {
    examinePrompt: '調べる場所を選択',
    label: 'ツールバー',
    wait: '待機',
    search: '探索',
    examine: '調べる',
    inventory: '荷物',
  },
  QuickSlot: {
    selectItem: 'クイックスロットへ登録するアイテムを選択',
    empty: '空のクイックスロット',
  },
  AttackIndicator: {
    attack: '{name}を攻撃',
  },
  Banner: {
    gameOver: 'ゲームオーバー',
    bossSlain: 'ボス撃破',
  },
  BusyIndicator: {
    busy: '処理中',
  },
  DangerIndicator: {
    visibleEnemies: { other: '視界内の敵：{count}体' },
  },
  LootIndicator: {
    pickUp: '拾う',
  },
  ResumeButton: {
    resume: '行動を再開',
  },
  StatusPane: {
    hero: 'ヒーロー',
    health: '体力',
    menu: 'メニュー',
  },
  Toast: {
    close: '閉じる',
  },
} satisfies Translation<typeof en, 'ja'>;
