// es 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。
// 每一条取自哪里见同目录的 es.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Affection: {
    name: '{item} de afecto',
  },
  AntiEntropy: {
    name: '{item} de anti-entropía',
  },
  AutoRepair: {
    name: '{item} de autorreparación',
  },
  Bounce: {
    name: '{item} de rebote',
  },
  Displacement: {
    name: '{item} de desplazamiento',
  },
  Entanglement: {
    name: '{item} de enraizamiento',
  },
  Metabolism: {
    name: '{item} de metabolismo',
  },
  Multiplicity: {
    name: '{item} de multiplicidad',
  },
  Potential: {
    name: '{item} de potencial',
  },
  Stench: {
    name: '{item} de hedor',
  },
  Viscosity: {
    name: '{item} de viscosidad',
    status: '{damage} diferido',
    deferred: 'Daño diferido ({damage})',
    killed: 'El glifo de viscosidad te ha matado...',
  },
} satisfies Translation<typeof en, 'es'>;
