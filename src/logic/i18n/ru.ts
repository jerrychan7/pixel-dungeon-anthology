// 俄语。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7）和 remixed-dungeon（提交 b2a2e03d4），均为 GPLv3。
// 每一条取自哪里见同目录的 ru.sources.ts。没有译文的键显示英文。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Badges: {
    endorsed: 'Присвоена медаль: {badge}.',
    newSuper: 'Новый суперзначок: {badge}',
    new: 'Новый значок: {badge}',
  },
  GameQueries: {
    itemGone: 'Предмета уже нет',
  },
  Journal: {
    wellOfHealth: 'источник здоровья',
    wellOfAwareness: 'источник мудрости',
    wellOfTransmutation: 'Источник Трансмутации',
    sacrificialFire: 'Жертвенный зал',
    alchemy: 'Алхимический котёл',
    garden: 'тайный сад',
    statue: 'живая статуя',
    ghost: 'печальный призрак',
    wandmaker: 'старый чародей',
    troll: 'тролль-кузнец',
    imp: 'предприимчивый бес',
  },
  LevelChange: {
    welcome: 'Добро пожаловать на уровень {depth} Pixel Dungeon!',
    welcomeBack: 'С возвращением на уровень {depth} Pixel Dungeon!',
    nightMode: 'Будь начеку, ведь ночью подземелье куда опаснее!',
    chasm: 'Ваши шаги эхом отдаются под сводами подземелья.',
    water: 'Ты слышишь плеск воды поблизости.',
    grass: 'Запах растительности заполняет воздух.',
    secrets: 'Что-то подсказывает вам, что на этом уровне немало тайников.',
  },
} satisfies Translation<typeof en, 'ru'>;
