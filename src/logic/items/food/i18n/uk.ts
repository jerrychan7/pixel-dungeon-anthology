// uk 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。
// 每一条取自哪里见同目录的 uk.sources.ts。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  ChargrilledMeat: {
    name: "смажене м'ясо",
    info: 'Схоже на непоганий стейк.',
  },
  Food: {
    eaten: 'Ця їжа була дуже смачна!',
    name: 'сухпайок',
    info: "Нічого незвичайного: в'ялене м'ясо, печиво і так далі.",
  },
  FrozenCarpaccio: {
    name: "заморожене м'ясо",
    invisible: 'Твої руки стають невидимими!',
    harden: 'Ти відчуваєш, як твердне твоя шкіра!',
    refresh: 'Освіжає!',
    better: 'Тобі стає краще!',
    info: "Це шматок замороженого сирого м'яса. Їсти його можна лише тонко нарізаним. І в такому вигляді воно напрочуд смачне.",
  },
  MysteryMeat: {
    name: "загадкове м'ясо",
    eaten: 'Їжа мала... дивний смак.',
    hot: 'Ой! Гаряче!',
    legs: 'Ти не відчуваєш ніг!',
    notWell: 'Тобі недобре.',
    stuffed: 'Ти наїдаєшся досхочу.',
    info: 'Їж на свій страх і ризик!',
  },
  OverpricedRation: {
    name: 'задорогий сухпайок',
    eaten: 'Їжа була нічогенька.',
    info: 'Він схожий на стандартний сухпайок, але менший.',
  },
  Pasty: {
    name: 'пиріжок',
    info: 'Це справжній корнуельський пиріжок із традиційною начинкою з яловичини та картоплі.',
  },
} satisfies Translation<typeof en, 'uk'>;
