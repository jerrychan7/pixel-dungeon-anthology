// pt-BR 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。
// 每一条取自哪里见同目录的 pt-BR.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Death: {
    name: '{item} mortal',
  },
  Fire: {
    name: '{item} flamejante',
  },
  Horror: {
    name: '{item} sobrenatural',
  },
  Instability: {
    name: '{item} instável',
  },
  Leech: {
    name: '{item} do vampirismo',
  },
  Luck: {
    name: '{item} da sorte',
  },
  Paralysis: {
    name: '{item} do atordoamento',
  },
  Poison: {
    name: '{item} pestilente',
  },
  Shock: {
    name: '{item} chocante',
  },
  Slowness: {
    name: '{item} congelante',
  },
  Tempering: {
    name: '{item} de têmpera',
  },
} satisfies Translation<typeof en, 'pt-BR'>;
