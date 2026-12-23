// ru 的译文。取自 pd.ignore 下几个仓库的译文（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。每一条取自哪里见同目录的 ru.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  BadgesList: {
    title: 'Медали',
  },
  WndBag: {
    backpack: 'рюкзак',
  },
  WndBlacksmith: {
    name: 'тролль-кузнец',
    select: 'Выбери предмет для перековки',
    reforge: 'Перековать предмет',
  },
  WndChallenges: {
    title: 'Испытания',
  },
  WndClass: {
    mastery: 'Мастерство',
  },
  WndError: {
    title: 'ОШИБКА',
  },
  WndGame: {
    menuLabel: 'Меню',
    settings: 'Настройки',
    challenges: 'Испытания',
    start: 'Новая игра',
    rankings: 'Рекорды',
    mainMenu: 'Меню',
    return: 'Продолжить',
  },
  WndHero: {
    stats: 'Хар-ки',
    buffs: 'Эфф-ты',
    journal: 'Журнал',
    strength: 'Сила',
    health: 'Здоровье',
    experience: 'Опыт',
    goldCollected: 'Собрано золота',
    maximumDepth: 'Макс. глубина',
  },
  WndJournal: {
    title: 'Журнал',
  },
  WndRanking: {
    stats: 'Хар-ки',
    items: 'Предм.',
    badges: 'Медали',
    levelTitle: '{className} {level}-го уровня',
    challenges: 'Испытания',
    strength: 'Сила',
    health: 'Здоровье',
    gameDuration: 'Длительность игры',
    maximumDepth: 'Макс. глубина',
    mobsKilled: 'Убито существ',
    goldCollected: 'Собрано золота',
    foodEaten: 'Съедено еды',
    potionsCooked: 'Зелий Сварено',
    ankhsUsed: 'Анхов Использовано',
    error: 'Не удалось загрузить дополнительную информацию',
  },
  WndSettings: {
    label: 'Настройки',
    defaultZoom: 'Обычный Масштаб',
    scaleUp: 'Масштабировать ГУИ',
    immersive: 'Режим "погружение"',
    brightness: 'Яркость',
    quickslot: 'Второй слот',
    music: 'Музыка',
    sound: 'Звуковые эффекты',
  },
} satisfies Translation<typeof en, 'ru'>;
