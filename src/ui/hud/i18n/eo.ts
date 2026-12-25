// Esperanto。取用次序：shattered-pixel-dungeon（提交 0fbf411d7）（均为 GPLv3）。
// 每一条取自哪里见同目录的 eo.sources.ts。2026-12-24 整理。
// 来源里没有的条目是自译，未经母语者审校；改过旧译文的地方见出处。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Toolbar: {
    examinePrompt: 'Elektu ĉelon por ekzameni',
    label: 'Ilobreto',
    wait: 'Atendi',
    search: 'Priserĉi',
    examine: 'Ekzameni',
    inventory: 'Dorsosako',
  },
  QuickSlot: {
    selectItem: 'Elektu aĵon por la rapidingo',
    empty: 'Malplena rapidingo',
  },
  AttackIndicator: {
    attack: 'Ataki: {name}',
  },
  Banner: {
    gameOver: 'Ludo finita',
    bossSlain: 'Ĉefmonstro mortigita',
  },
  BusyIndicator: {
    busy: 'Okupata',
  },
  DangerIndicator: {
    visibleEnemies: { one: '{count} videbla malamiko', other: '{count} videblaj malamikoj' },
  },
  LootIndicator: {
    pickUp: 'Kolekti',
  },
  ResumeButton: {
    resume: 'Daŭrigi',
  },
  StatusPane: {
    hero: 'Heroo',
    health: 'Sano',
    menu: 'Menuo',
  },
  Toast: {
    close: 'Fermi',
  },
} satisfies Translation<typeof en, 'eo'>;
