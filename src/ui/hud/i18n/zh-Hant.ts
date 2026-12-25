// zh-Hant 的译文。取自 pd.ignore 下几个仓库的译文（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。每一条取自哪里见同目录的 zh-Hant.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Toolbar: {
    examinePrompt: '選擇檢視一個區域',
    label: '工具列',
    wait: '等待',
    search: '搜尋',
    examine: '檢視',
    inventory: '打開背包',
  },
  QuickSlot: {
    selectItem: '選取加入快速使用欄的物品',
    empty: '空的快速使用欄',
  },
  AttackIndicator: {
    attack: '攻擊 {name}',
  },
  Banner: {
    gameOver: '結束遊戲',
    bossSlain: '首領已擊敗',
  },
  BusyIndicator: {
    busy: '忙碌中',
  },
  DangerIndicator: {
    visibleEnemies: { other: '視野內有{count}個敵人' },
  },
  LootIndicator: {
    pickUp: '拿起',
  },
  ResumeButton: {
    resume: '繼續行動',
  },
  StatusPane: {
    hero: '英雄',
    health: '生命值',
    menu: '選單',
  },
  Toast: {
    close: '關閉',
  },
} satisfies Translation<typeof en, 'zh-Hant'>;
