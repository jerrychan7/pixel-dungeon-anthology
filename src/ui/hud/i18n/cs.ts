// 捷克语。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7，GPLv3），其余自译、未经母语者审校。
// 每一条取自哪里见同目录的 cs.sources.ts。没有译文的键显示英文。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Toolbar: {
    examinePrompt: 'Vyber políčko k prozkoumání',
    label: 'Panel nástrojů',
    wait: 'Čekat',
    search: 'Hledat',
    examine: 'Prozkoumat',
    inventory: 'Inventář',
  },
  QuickSlot: {
    selectItem: 'Vyber předmět do rychlé volby',
    empty: 'Prázdná rychlá volba',
  },
  AttackIndicator: {
    attack: 'Zaútočit: {name}',
  },
  Banner: {
    gameOver: 'Konec hry',
    bossSlain: 'Boss zabit',
  },
  BusyIndicator: {
    busy: 'Zaneprázdněno',
  },
  DangerIndicator: {
    visibleEnemies: {
      one: 'Nepřátel na dohled: {count}',
      few: 'Nepřátel na dohled: {count}',
      other: 'Nepřátel na dohled: {count}',
    },
  },
  LootIndicator: {
    pickUp: 'Sebrat',
  },
  ResumeButton: {
    resume: 'Pokračovat',
  },
  StatusPane: {
    hero: 'Hrdina',
    health: 'Zdraví',
    menu: 'Menu',
  },
  Toast: {
    close: 'Zavřít',
  },
} satisfies Translation<typeof en, 'cs'>;
