// Italiano。取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、remixed-dungeon（提交 b2a2e03d4）（均为 GPLv3）。
// 每一条取自哪里见同目录的 it.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Affection: {
    name: "{item} dell'affetto",
  },
  AntiEntropy: {
    name: "{item} dell'anti-entropia",
  },
  AutoRepair: {
    name: "{item} dell'autoriparazione",
  },
  Bounce: {
    name: '{item} del rimbalzo',
  },
  Displacement: {
    name: '{item} del dislocamento',
  },
  Entanglement: {
    name: '{item} del groviglio',
  },
  Metabolism: {
    name: '{item} del metabolismo',
  },
  Multiplicity: {
    name: '{item} della molteplicità',
  },
  Potential: {
    name: '{item} del potenziale',
  },
  Stench: {
    name: '{item} del fetore',
  },
  Viscosity: {
    name: '{item} della viscosità',
    status: 'differiti {damage}',
    deferred: 'Danno differito ({damage})',
    killed: "L'incantamento della viscosità ti ha ucciso...",
  },
} satisfies Translation<typeof en, 'it'>;
