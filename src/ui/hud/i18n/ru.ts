// ru 的译文。取自 pd.ignore 下几个仓库的译文（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。每一条取自哪里见同目录的 ru.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Toolbar: {
    examinePrompt: 'Выбери ячейку для изучения',
    label: 'Панель инструментов',
    wait: 'Ждать',
    search: 'поиск',
    examine: 'Исследовать',
    inventory: 'Инвентарь',
  },
  QuickSlot: {
    selectItem: 'Выбери предмет для быстрой ячейки',
    empty: 'Пустая быстрая ячейка',
  },
  AttackIndicator: {
    attack: 'Атаковать: {name}',
  },
  Banner: {
    gameOver: 'Игра окончена',
    bossSlain: 'Босс повержен',
  },
  BusyIndicator: {
    busy: 'Занято',
  },
  DangerIndicator: {
    visibleEnemies: {
      one: 'Видимых врагов: {count}',
      few: 'Видимых врагов: {count}',
      many: 'Видимых врагов: {count}',
      other: 'Видимых врагов: {count}',
    },
  },
  LootIndicator: {
    pickUp: 'Взять',
  },
  ResumeButton: {
    resume: 'Продолжить',
  },
  StatusPane: {
    hero: 'Герой',
    health: 'Здоровье',
    menu: 'Меню',
  },
  Toast: {
    close: 'Закрыть',
  },
} satisfies Translation<typeof en, 'ru'>;
