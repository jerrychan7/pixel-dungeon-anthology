// pl 的译文。取自 pd.ignore 下几个仓库的译文（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。每一条取自哪里见同目录的 pl.sources.ts。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Toolbar: {
    examinePrompt: 'Wybierz pole do zbadania',
    label: 'Pasek narzędzi',
    wait: 'Czekaj',
    search: 'Szukaj',
    examine: 'Zbadaj',
    inventory: 'Ekwipunek',
  },
  QuickSlot: {
    selectItem: 'Wybierz przedmiot do szybkiego slotu',
    empty: 'Pusty slot',
  },
  AttackIndicator: {
    attack: 'Atakuj: {name}',
  },
  Banner: {
    gameOver: 'Koniec gry',
    bossSlain: 'Boss pokonany',
  },
  BusyIndicator: {
    busy: 'Zajęte',
  },
  DangerIndicator: {
    visibleEnemies: {
      one: 'Widoczni wrogowie: {count}',
      few: 'Widoczni wrogowie: {count}',
      many: 'Widoczni wrogowie: {count}',
      other: 'Widoczni wrogowie: {count}',
    },
  },
  LootIndicator: {
    pickUp: 'Podnieś',
  },
  ResumeButton: {
    resume: 'Wznów',
  },
  StatusPane: {
    hero: 'Bohater',
    health: 'Zdrowie',
    menu: 'Menu',
  },
  Toast: {
    close: 'Zamknij',
  },
} satisfies Translation<typeof en, 'pl'>;
