// العربية。取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、remixed-dungeon（提交 b2a2e03d4）（均为 GPLv3）。
// 每一条取自哪里见同目录的 ar.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Toolbar: {
    examinePrompt: 'اختر خانة لفحصها',
    label: 'شريط الأدوات',
    wait: 'انتظار',
    search: 'بحث',
    examine: 'فحص',
    inventory: 'الحقيبة',
  },
  QuickSlot: {
    selectItem: 'اختر غرضًا للخانة السريعة',
    empty: 'خانة سريعة فارغة',
  },
  AttackIndicator: {
    attack: 'مهاجمة {name}',
  },
  Banner: {
    gameOver: 'انتهت اللعبة',
    bossSlain: 'قُتل الزعيم',
  },
  BusyIndicator: {
    busy: 'مشغول',
  },
  DangerIndicator: {
    visibleEnemies: {
      zero: 'أعداء في مرمى البصر: {count}',
      one: 'أعداء في مرمى البصر: {count}',
      two: 'أعداء في مرمى البصر: {count}',
      few: 'أعداء في مرمى البصر: {count}',
      many: 'أعداء في مرمى البصر: {count}',
      other: 'أعداء في مرمى البصر: {count}',
    },
  },
  LootIndicator: {
    pickUp: 'التقاط',
  },
  ResumeButton: {
    resume: 'متابعة',
  },
  StatusPane: {
    hero: 'البطل',
    health: 'الصحة',
    menu: 'القائمة',
  },
  Toast: {
    close: 'إغلاق',
  },
} satisfies Translation<typeof en, 'ar'>;
