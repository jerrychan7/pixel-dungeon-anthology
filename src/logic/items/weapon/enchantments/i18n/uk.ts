// uk 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。
// 每一条取自哪里见同目录的 uk.sources.ts。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Death: {
    name: '{item} вироку',
  },
  Fire: {
    name: '{item} вогняних чар',
  },
  Horror: {
    name: '{item} жаху',
  },
  Instability: {
    name: '{item} хаосу',
  },
  Leech: {
    name: '{item} вампіризму',
  },
  Luck: {
    name: '{item} удачі',
  },
  Paralysis: {
    name: '{item} приголомшення',
  },
  Poison: {
    name: '{item} отрути',
  },
  Shock: {
    name: '{item} розрядів',
  },
  Slowness: {
    name: '{item} холоду',
  },
  Tempering: {
    name: '{item} гарту',
  },
} satisfies Translation<typeof en, 'uk'>;
