// Ελληνικά。取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、remixed-dungeon（提交 b2a2e03d4）（均为 GPLv3）。
// 每一条取自哪里见同目录的 el.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Toolbar: {
    examinePrompt: 'Επίλεξε ένα τετράγωνο να το εξετάσεις',
    label: 'Γραμμή εργαλείων',
    wait: 'Αναμονή',
    search: 'Αναζήτηση',
    examine: 'Εξέταση',
    inventory: 'Αντικείμενα',
  },
  QuickSlot: { selectItem: 'Βάλε αντικείμενο στην ταχεία θέση', empty: 'Κενή ταχεία θέση' },
  AttackIndicator: { attack: 'Επίθεση: {name}' },
  Banner: { gameOver: 'Τέλος παιχνιδιού', bossSlain: 'Ο αρχηγός νικήθηκε' },
  BusyIndicator: { busy: 'Σε εξέλιξη' },
  DangerIndicator: {
    visibleEnemies: { one: 'Ορατοί εχθροί: {count}', other: 'Ορατοί εχθροί: {count}' },
  },
  LootIndicator: { pickUp: 'Μάζεμα' },
  ResumeButton: { resume: 'Συνέχιση' },
  StatusPane: { hero: 'Ήρωας', health: 'Ζωή', menu: 'Μενού' },
  Toast: { close: 'Κλείσιμο' },
} satisfies Translation<typeof en, 'el'>;
