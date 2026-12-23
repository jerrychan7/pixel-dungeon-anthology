// pt-BR 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。
// 每一条取自哪里见同目录的 pt-BR.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Affection: {
    name: '{item} da afeição',
  },
  AntiEntropy: {
    name: '{item} de antientropia',
  },
  AutoRepair: {
    name: '{item} de autorreparo',
  },
  Bounce: {
    name: '{item} de salto',
  },
  Displacement: {
    name: '{item} de deslocamento',
  },
  Entanglement: {
    name: '{item} do emaranhamento',
  },
  Metabolism: {
    name: '{item} metabolizante',
  },
  Multiplicity: {
    name: '{item} da multiplicidade',
  },
  Potential: {
    name: '{item} do potencial',
  },
  Stench: {
    name: '{item} de fedor',
  },
  Viscosity: {
    name: '{item} da viscosidade',
    status: '{damage} adiado',
    deferred: 'Dano adiado ({damage})',
    killed: 'O glifo de viscosidade matou você...',
  },
} satisfies Translation<typeof en, 'pt-BR'>;
