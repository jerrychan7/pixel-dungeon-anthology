// Italiano。取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、remixed-dungeon（提交 b2a2e03d4）（均为 GPLv3）。
// 每一条取自哪里见同目录的 it.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Toolbar: {
    examinePrompt: 'Scegli una casella da esaminare',
    label: 'Barra degli strumenti',
    wait: 'Attendi',
    search: 'Cerca',
    examine: 'Esamina',
    inventory: 'Inventario',
  },
  QuickSlot: {
    selectItem: 'Scegli un oggetto per la casella rapida',
    empty: 'Casella rapida vuota',
  },
  AttackIndicator: {
    attack: 'Attacca: {name}',
  },
  Banner: {
    gameOver: 'Partita finita',
    bossSlain: 'Boss ucciso',
  },
  BusyIndicator: {
    busy: 'In azione',
  },
  DangerIndicator: {
    visibleEnemies: { one: 'Nemici in vista: {count}', other: 'Nemici in vista: {count}' },
  },
  LootIndicator: {
    pickUp: 'Raccogli',
  },
  ResumeButton: {
    resume: 'Riprendi',
  },
  StatusPane: {
    hero: 'Eroe',
    health: 'Salute',
    menu: 'Menu',
  },
  Toast: {
    close: 'Chiudi',
  },
} satisfies Translation<typeof en, 'it'>;
