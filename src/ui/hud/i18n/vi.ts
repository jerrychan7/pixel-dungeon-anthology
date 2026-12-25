// 越南语。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7）和 remixed-dungeon（提交 b2a2e03d4），均为 GPLv3。
// 每一条取自哪里见同目录的 vi.sources.ts。没有译文的键显示英文。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Toolbar: {
    examinePrompt: 'Chọn một ô để kiểm tra',
    label: 'Thanh công cụ',
    wait: 'Chờ',
    search: 'Tìm kiếm',
    examine: 'Xem xét',
    inventory: 'Túi đồ',
  },
  QuickSlot: {
    selectItem: 'Chọn một vật phẩm cho ô dùng nhanh',
    empty: 'Ô dùng nhanh trống',
  },
  AttackIndicator: {
    attack: 'Tấn công {name}',
  },
  Banner: {
    gameOver: 'Trò chơi kết thúc',
    bossSlain: 'Đã hạ trùm',
  },
  BusyIndicator: {
    busy: 'Đang bận',
  },
  DangerIndicator: {
    visibleEnemies: { other: '{count} kẻ địch trong tầm nhìn' },
  },
  LootIndicator: {
    pickUp: 'Nhặt lên',
  },
  ResumeButton: {
    resume: 'Tiếp tục',
  },
  StatusPane: {
    hero: 'Nhân vật',
    health: 'Máu',
    menu: 'Menu',
  },
  Toast: {
    close: 'Đóng',
  },
} satisfies Translation<typeof en, 'vi'>;
