// ru 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。
// 每一条取自哪里见同目录的 ru.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Death: {
    name: '{item} погибели',
  },
  Fire: {
    name: '{item} пламени',
  },
  Horror: {
    name: '{item} ужаса',
  },
  Instability: {
    name: '{item} хаоса',
  },
  Leech: {
    name: '{item} вампиризма',
  },
  Luck: {
    name: '{item} удачи',
  },
  Paralysis: {
    name: '{item} оглушения',
  },
  Poison: {
    name: '{item} отравы',
  },
  Shock: {
    name: '{item} молний',
  },
  Slowness: {
    name: '{item} холода',
  },
  Tempering: {
    name: '{item} закалки',
  },
} satisfies Translation<typeof en, 'ru'>;
