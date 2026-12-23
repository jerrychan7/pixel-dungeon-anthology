// ko 的译文。取自 pd.ignore 下几个仓库的译文（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。每一条取自哪里见同目录的 ko.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Toolbar: {
    examinePrompt: '검사할 타일을 선택하세요.',
    wait: '대기',
    search: '탐색',
    inventory: '인벤토리',
  },
  QuickSlot: {
    selectItem: '퀵슬롯에 등록할 아이템을 선택하세요.',
  },
  Banner: {
    gameOver: '게임 오버',
  },
  LootIndicator: {
    pickUp: '줍기',
  },
  StatusPane: {
    health: '체력',
    menu: '메뉴',
  },
  Toast: {
    close: '닫기',
  },
} satisfies Translation<typeof en, 'ko'>;
