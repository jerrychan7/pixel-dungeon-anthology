// zh-Hans 的译文。取自 pd.ignore 下几个仓库的译文（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。每一条取自哪里见同目录的 zh-Hans.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Toolbar: {
    examinePrompt: '选择检视一个区域',
    label: '工具栏',
    wait: '等待',
    search: '搜索',
    examine: '检视',
    inventory: '打开背包',
  },
  QuickSlot: {
    selectItem: '选择一项物品放入快捷栏',
    empty: '空快捷栏',
  },
  AttackIndicator: {
    attack: '攻击 {name}',
  },
  Banner: {
    gameOver: '游戏结束',
    bossSlain: '首领已击败',
  },
  BusyIndicator: {
    busy: '忙碌中',
  },
  DangerIndicator: {
    visibleEnemies: { other: '视野内有{count}个敌人' },
  },
  LootIndicator: {
    pickUp: '拾取',
  },
  ResumeButton: {
    resume: '继续行动',
  },
  StatusPane: {
    hero: '英雄',
    health: '生命',
    menu: '菜单',
  },
  Toast: {
    close: '关闭',
  },
} satisfies Translation<typeof en, 'zh-Hans'>;
