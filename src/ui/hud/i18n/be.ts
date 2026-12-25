// Беларуская。取用次序：shattered-pixel-dungeon（提交 0fbf411d7）（均为 GPLv3）。
// 每一条取自哪里见同目录的 be.sources.ts。2026-12-24 整理。
// 来源里没有的条目是自译，未经母语者审校；改过旧译文的地方见出处。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Toolbar: {
    examinePrompt: 'Выберыце клетку, каб агледзець',
    label: 'Панэль інструментаў',
    wait: 'Чакаць',
    search: 'Пошук',
    examine: 'Даследаваць',
    inventory: 'Інвентар',
  },
  QuickSlot: {
    selectItem: 'Выберыце прадмет для хуткага слота',
    empty: 'Пусты хуткі слот',
  },
  AttackIndicator: {
    attack: 'Атакаваць: {name}',
  },
  Banner: {
    gameOver: 'Гульня скончана',
    bossSlain: 'Бос забіты',
  },
  BusyIndicator: {
    busy: 'Заняты',
  },
  DangerIndicator: {
    visibleEnemies: {
      one: '{count} бачны вораг',
      few: '{count} бачныя ворагі',
      many: '{count} бачных ворагаў',
      other: '{count} бачнага ворага',
    },
  },
  LootIndicator: {
    pickUp: 'Падабраць',
  },
  ResumeButton: {
    resume: 'Працягнуць',
  },
  StatusPane: {
    hero: 'Герой',
    health: 'Здароўе',
    menu: 'Меню',
  },
  Toast: {
    close: 'Зачыніць',
  },
} satisfies Translation<typeof en, 'be'>;
