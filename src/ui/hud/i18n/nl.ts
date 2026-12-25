// Nederlands。取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、remixed-dungeon（提交 b2a2e03d4）（均为 GPLv3）。
// 每一条取自哪里见同目录的 nl.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Toolbar: {
    examinePrompt: 'Selecteer een vakje om te onderzoeken',
    label: 'Werkbalk',
    wait: 'Wacht',
    search: 'Zoek',
    examine: 'Onderzoek',
    inventory: 'Inventaris',
  },
  QuickSlot: {
    selectItem: 'Kies een voorwerp voor het snelvak',
    empty: 'Leeg snelvak',
  },
  AttackIndicator: {
    attack: 'Val aan: {name}',
  },
  Banner: {
    gameOver: 'Einde spel',
    bossSlain: 'Eindbaas verslagen',
  },
  BusyIndicator: {
    busy: 'Bezig',
  },
  DangerIndicator: {
    visibleEnemies: { one: 'Zichtbare vijanden: {count}', other: 'Zichtbare vijanden: {count}' },
  },
  LootIndicator: {
    pickUp: 'Pak op',
  },
  ResumeButton: {
    resume: 'Hervat',
  },
  StatusPane: {
    hero: 'Held',
    health: 'Gezondheid',
    menu: 'Menu',
  },
  Toast: {
    close: 'Sluiten',
  },
} satisfies Translation<typeof en, 'nl'>;
