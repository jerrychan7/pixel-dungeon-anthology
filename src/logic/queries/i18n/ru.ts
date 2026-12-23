// 俄语。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7）和 remixed-dungeon（提交 b2a2e03d4），均为 GPLv3。
// 每一条取自哪里见同目录的 ru.sources.ts。没有译文的键显示英文。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  describeCell: {
    crystalChest: 'Хрустальный сундук',
    inside: 'Внутри виден предмет: {item}. Но чтобы открыть сундук, нужен золотой ключ.',
    unknown: 'Вы не знаете, что там находится.',
    nothing: 'Здесь ничего нет.',
    sale: 'ПРОДАЁТСЯ: {item} - {price} з.',
    chest: 'Сундук',
    lockedChest: 'Запертый сундук',
    tomb: 'Могила',
    skeleton: 'Куча костей',
    wontKnow: 'Вы не узнаете, что там, пока не откроете!',
    owner:
      'В этой древней могиле может лежать что-то полезное, но её владелец вряд ли ждёт гостей.',
    remains:
      'Это всё, что осталось от одного из твоих предшественников. Пожалуй, стоит проверить, вдруг там есть что-то ценное.',
    needKey: 'Не открыв, не узнаешь, что внутри! Но чтобы открыть, нужен золотой ключ.',
    mobStatus: '{status}.',
  },
  heroSheet: {
    title: '{className} {level}-го уровня',
  },
} satisfies Translation<typeof en, 'ru'>;
