// עברית。取用次序：remixed-dungeon（提交 b2a2e03d4）（均为 GPLv3）。
// 每一条取自哪里见同目录的 he.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Toolbar: {
    examinePrompt: 'בחירת משבצת לבדיקה',
    label: 'סרגל כלים',
    wait: 'המתנה',
    search: 'חיפוש',
    examine: 'בדיקה',
    inventory: 'תיק',
  },
  QuickSlot: {
    selectItem: 'בחירת פריט למשבצת המהירה',
    empty: 'משבצת מהירה ריקה',
  },
  AttackIndicator: {
    attack: 'לתקוף: {name}',
  },
  Banner: {
    gameOver: 'המשחק נגמר',
    bossSlain: 'הבוס חוסל',
  },
  BusyIndicator: {
    busy: 'עסוק',
  },
  DangerIndicator: {
    visibleEnemies: {
      one: 'אויבים בטווח ראייה: {count}',
      two: 'אויבים בטווח ראייה: {count}',
      other: 'אויבים בטווח ראייה: {count}',
    },
  },
  LootIndicator: {
    pickUp: 'איסוף',
  },
  ResumeButton: {
    resume: 'המשך',
  },
  StatusPane: {
    hero: 'גיבור',
    health: 'בריאות',
    menu: 'תפריט',
  },
  Toast: {
    close: 'סגירה',
  },
} satisfies Translation<typeof en, 'he'>;
