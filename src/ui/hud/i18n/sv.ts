// 瑞典语。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7，GPLv3），其余自译、未经母语者审校。
// 每一条取自哪里见同目录的 sv.sources.ts。没有译文的键显示英文。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Toolbar: {
    examinePrompt: 'Välj en ruta att undersöka',
    label: 'Verktygsfält',
    wait: 'Vänta',
    search: 'Sök',
    examine: 'Undersök',
    inventory: 'Packning',
  },
  QuickSlot: {
    selectItem: 'Välj ett föremål till snabbplatsen',
    empty: 'Tom snabbplats',
  },
  AttackIndicator: {
    attack: 'Attackera {name}',
  },
  Banner: {
    gameOver: 'Spelet är slut',
    bossSlain: 'Boss dödad',
  },
  BusyIndicator: {
    busy: 'Upptagen',
  },
  DangerIndicator: {
    visibleEnemies: { one: 'Synliga fiender: {count}', other: 'Synliga fiender: {count}' },
  },
  LootIndicator: {
    pickUp: 'Plocka upp',
  },
  ResumeButton: {
    resume: 'Återuppta',
  },
  StatusPane: {
    hero: 'Hjälte',
    health: 'Hälsa',
    menu: 'Meny',
  },
  Toast: {
    close: 'Stäng',
  },
} satisfies Translation<typeof en, 'sv'>;
