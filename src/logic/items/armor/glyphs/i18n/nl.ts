// Nederlands。取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、remixed-dungeon（提交 b2a2e03d4）（均为 GPLv3）。
// 每一条取自哪里见同目录的 nl.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Affection: {
    name: '{item} van liefde',
  },
  AntiEntropy: {
    name: '{item} van anti-entropie',
  },
  AutoRepair: {
    name: '{item} van zelfherstel',
  },
  Bounce: {
    name: '{item} van terugkaatsing',
  },
  Displacement: {
    name: '{item} van verplaatsing',
  },
  Entanglement: {
    name: '{item} van verstrikking',
  },
  Metabolism: {
    name: '{item} van stofwisseling',
  },
  Multiplicity: {
    name: '{item} van vermenigvuldiging',
  },
  Potential: {
    name: '{item} van potentieel',
  },
  Stench: {
    name: '{item} van stank',
  },
  Viscosity: {
    name: '{item} van taaiheid',
    status: 'uitgesteld {damage}',
    deferred: 'Uitgestelde schade ({damage})',
    killed: 'De betovering van taaiheid heeft je gedood...',
  },
} satisfies Translation<typeof en, 'nl'>;
