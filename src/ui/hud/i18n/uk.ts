// uk 的译文。取自 pd.ignore 下几个仓库的译文（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。每一条取自哪里见同目录的 uk.sources.ts。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Toolbar: {
    examinePrompt: 'Обери клітинку для огляду',
    label: 'Панель інструментів',
    wait: 'Чекати',
    search: 'Шукати',
    examine: 'Оглянути',
    inventory: 'Інвентар',
  },
  QuickSlot: {
    selectItem: 'Обери предмет для комірки швидкого доступу',
    empty: 'Порожня комірка',
  },
  AttackIndicator: {
    attack: 'Атакувати: {name}',
  },
  Banner: {
    gameOver: 'Кінець гри',
    bossSlain: 'Боса переможено',
  },
  BusyIndicator: {
    busy: 'Зайнято',
  },
  DangerIndicator: {
    visibleEnemies: {
      one: 'Видимих ворогів: {count}',
      few: 'Видимих ворогів: {count}',
      many: 'Видимих ворогів: {count}',
      other: 'Видимих ворогів: {count}',
    },
  },
  LootIndicator: {
    pickUp: 'Підняти',
  },
  ResumeButton: {
    resume: 'Продовжити',
  },
  StatusPane: {
    hero: 'Герой',
    health: "Здоров'я",
    menu: 'Меню',
  },
  Toast: {
    close: 'Закрити',
  },
} satisfies Translation<typeof en, 'uk'>;
