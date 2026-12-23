// ru 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。
// 每一条取自哪里见同目录的 ru.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  ChargrilledMeat: {
    name: 'прожаренное мясо',
    info: 'Пахнет как неплохой стейк.',
  },
  Food: {
    eaten: 'Эта еда была просто превосходна!',
    name: 'рацион пищи',
    info: 'Ничего особенного - вяленое мясо, немного сухариков и всё такое.',
  },
  FrozenCarpaccio: {
    name: 'замороженное мясо',
    invisible: 'Вы видите, как ваши руки становятся невидимыми!',
    refresh: 'Освежающе!',
    better: 'Вы чувствуете себя лучше!',
  },
  MysteryMeat: {
    name: 'загадочное мясо',
    eaten: 'Эта еда была какой-то странной на вкус.',
    hot: 'Ой! Горячо!',
    legs: 'Вы не чувствуете своих ног!',
    notWell: 'Вы чувствуете себя не очень хорошо.',
    stuffed: 'Вы наелись.',
    info: 'Ешьте на свой страх и риск!',
  },
  OverpricedRation: {
    name: 'дорогущий сухпаёк',
    eaten: 'На вкус так себе.',
    info: 'Он как обычный сухпаёк, только маленький.',
  },
  Pasty: {
    name: 'пирог',
  },
} satisfies Translation<typeof en, 'ru'>;
