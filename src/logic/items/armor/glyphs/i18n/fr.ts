// fr 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。
// 每一条取自哪里见同目录的 fr.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Affection: {
    name: "{item} d'affection",
  },
  AntiEntropy: {
    name: "{item} d'anti-entropie",
  },
  AutoRepair: {
    name: "{item} d'auto-réparation",
  },
  Bounce: {
    name: '{item} de rebond',
  },
  Displacement: {
    name: '{item} de déplacement',
  },
  Entanglement: {
    name: "{item} d'enchevêtrement",
  },
  Metabolism: {
    name: '{item} de métabolisme',
  },
  Multiplicity: {
    name: '{item} de multiplicité',
  },
  Potential: {
    name: '{item} de potentiel',
  },
  Stench: {
    name: '{item} de puanteur',
  },
  Viscosity: {
    name: '{item} de viscosité',
    status: '{damage} différé',
    deferred: 'Dégâts différés ({damage})',
    killed: "L'enchantement de viscosité vous a ôté la vie...",
  },
} satisfies Translation<typeof en, 'fr'>;
