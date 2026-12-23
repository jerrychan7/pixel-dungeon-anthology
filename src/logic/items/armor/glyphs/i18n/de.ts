// de 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。
// 每一条取自哪里见同目录的 de.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Affection: {
    name: '{item} der Zuneigung',
  },
  AntiEntropy: {
    name: '{item} der Anti-Entropie',
  },
  AutoRepair: {
    name: '{item} der Selbstreparatur',
  },
  Bounce: {
    name: '{item} des Rückstoßes',
  },
  Displacement: {
    name: '{item} der Verdrängung',
  },
  Entanglement: {
    name: '{item} der Verwurzlung',
  },
  Metabolism: {
    name: '{item} des Metabolismus',
  },
  Multiplicity: {
    name: '{item} der Vervielfältigung',
  },
  Potential: {
    name: '{item} des Potenzials',
  },
  Stench: {
    name: '{item} des Gestanks',
  },
  Viscosity: {
    name: '{item} der Zähigkeit',
    status: 'verzögert {damage}',
    deferred: 'Verzögerter Schaden ({damage})',
    killed: 'Die Verzauberung der Zähigkeit hat dich getötet...',
  },
} satisfies Translation<typeof en, 'de'>;
