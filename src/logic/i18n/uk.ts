// 乌克兰语。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7）和 remixed-dungeon（提交 b2a2e03d4），均为 GPLv3。
// 每一条取自哪里见同目录的 uk.sources.ts。没有译文的键显示英文。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Badges: {
    endorsed: 'Відзнаку підтверджено: {badge}',
    newSuper: 'Нова супервідзнака: {badge}',
    new: 'Нова відзнака: {badge}',
  },
  GameQueries: {
    itemGone: 'Предмета вже немає',
  },
  Journal: {
    wellOfHealth: "Колодязь здоров'я",
    wellOfAwareness: 'Колодязь знань',
    wellOfTransmutation: 'Колодязь трансмутації',
    sacrificialFire: 'Жертовна зала',
    alchemy: 'Алхімічний котел',
    garden: 'Сад',
    statue: 'Жива статуя',
    ghost: 'Сумний привид',
    wandmaker: 'старий майстер паличок',
    troll: 'троль-коваль',
    imp: 'амбітний біс',
  },
  LevelChange: {
    welcome: 'Вітаємо на поверсі {depth} Pixel Dungeon!',
    welcomeBack: 'З поверненням на поверх {depth} Pixel Dungeon!',
    nightMode: 'Будь напоготові, адже вночі підземелля набагато небезпечніше!',
    chasm: 'Твої кроки відлунюють у підземеллі.',
    water: 'Ти чуєш плескіт води поблизу.',
    grass: 'Повітря насичене запахом рослин.',
    secrets: 'Щось підказує, що цей поверх приховує багато таємниць.',
  },
} satisfies Translation<typeof en, 'uk'>;
