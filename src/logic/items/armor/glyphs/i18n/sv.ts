// 瑞典语。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7，GPLv3），其余自译、未经母语者审校。
// 每一条取自哪里见同目录的 sv.sources.ts。没有译文的键显示英文。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Affection: {
    name: '{item} av tillgivenhet',
  },
  AntiEntropy: {
    name: '{item} av anti-entropi',
  },
  AutoRepair: {
    name: '{item} av självlagning',
  },
  Bounce: {
    name: '{item} av studs',
  },
  Displacement: {
    name: '{item} av förflyttning',
  },
  Entanglement: {
    name: '{item} av intrassling',
  },
  Metabolism: {
    name: '{item} av metabolism',
  },
  Multiplicity: {
    name: '{item} av multiplicitet',
  },
  Potential: {
    name: '{item} av potential',
  },
  Stench: {
    name: '{item} av stank',
  },
  Viscosity: {
    name: '{item} av viskositet',
    status: 'uppskjutet {damage}',
    deferred: 'Uppskjuten skada ({damage})',
    killed: 'Förtrollningen viskositet dödade dig...',
  },
} satisfies Translation<typeof en, 'sv'>;
