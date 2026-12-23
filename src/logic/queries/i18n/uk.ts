// 乌克兰语。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7）和 remixed-dungeon（提交 b2a2e03d4），均为 GPLv3。
// 每一条取自哪里见同目录的 uk.sources.ts。没有译文的键显示英文。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  describeCell: {
    crystalChest: 'Кришталева скриня',
    inside: 'Усередині видно предмет ({item}), але щоб відкрити скриню, потрібен золотий ключ.',
    unknown: 'Невідомо, що там.',
    nothing: 'Тут нічого немає.',
    sale: 'НА ПРОДАЖ: {item} - {price} зол.',
    chest: 'Скриня',
    lockedChest: 'Замкнена скриня',
    tomb: 'Гробниця',
    skeleton: 'Кості',
    wontKnow: 'Що всередині, дізнаєшся, лише коли відкриєш!',
    owner:
      'У цій стародавній гробниці може бути щось корисне, але її власник напевно заперечуватиме проти огляду.',
    remains:
      'Це все, що лишилося від одного з твоїх попередників. Можливо, варто пошукати тут щось цінне.',
    needKey: 'Що всередині, дізнаєшся, лише коли відкриєш! Але для цього потрібен золотий ключ.',
    mobStatus: '{status}.',
  },
  heroSheet: {
    title: '{className}, рівень {level}',
  },
} satisfies Translation<typeof en, 'uk'>;
