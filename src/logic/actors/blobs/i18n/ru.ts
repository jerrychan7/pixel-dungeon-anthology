// ru 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3），取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7，只有简体中文）、remixed-dungeon（提交 b2a2e03d4）。每一条取自哪里见同目录的 ru.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  ConfusionGas: {
    tileDesc: 'Здесь клубится дезориентирующий газ.',
  },
  Fire: {
    tileDesc: 'Здесь бушует пламя.',
  },
  Foliage: {
    tileDesc: 'Потоки света пронзают мрак подземного сада.',
  },
  ParalyticGas: {
    tileDesc: 'Здесь клубится парализующий газ.',
  },
  ToxicGas: {
    tileDesc: 'Здесь клубится зеленоватый ядовитый газ.',
  },
  WaterOfHealth: {
    procced: 'Едва вы сделали глоток, ваши раны полностью затянулись.',
  },
  WaterOfTransmutation: {
    tileDesc:
      'Вода этого источника излучает силу перемен. Брось в воду предмет, чтобы он превратился в нечто иное.',
  },
  Web: {
    tileDesc: 'Здесь всё покрыто паутиной.',
  },
} satisfies Translation<typeof en, 'ru'>;
