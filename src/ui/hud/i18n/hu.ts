// 匈牙利语。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7）和 remixed-dungeon（提交 b2a2e03d4），均为 GPLv3。
// 每一条取自哪里见同目录的 hu.sources.ts。没有译文的键显示英文。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Toolbar: {
    examinePrompt: 'Válassz egy megvizsgálandó mezőt',
    label: 'Eszköztár',
    wait: 'Várakozás',
    search: 'Keresés',
    examine: 'Vizsgálat',
    inventory: 'Hátizsák',
  },
  QuickSlot: {
    selectItem: 'Válassz egy tárgyat a gyorsmezőbe',
    empty: 'Üres gyorsmező',
  },
  AttackIndicator: {
    attack: 'Támadás: {name}',
  },
  Banner: {
    gameOver: 'Játék vége',
    bossSlain: 'Főellenség legyőzve',
  },
  BusyIndicator: {
    busy: 'Folyamatban',
  },
  DangerIndicator: {
    visibleEnemies: { one: '{count} látható ellenség', other: '{count} látható ellenség' },
  },
  LootIndicator: {
    pickUp: 'Felvesz',
  },
  ResumeButton: {
    resume: 'Folytatás',
  },
  StatusPane: {
    hero: 'Hős',
    health: 'Élet',
    menu: 'Menü',
  },
  Toast: {
    close: 'Bezárás',
  },
} satisfies Translation<typeof en, 'hu'>;
