// 捷克语。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7，GPLv3），其余自译、未经母语者审校。
// 每一条取自哪里见同目录的 cs.sources.ts。没有译文的键显示英文。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Affection: {
    name: '{item} Náklonnosti',
  },
  AntiEntropy: {
    name: '{item} Nevyváženosti',
  },
  AutoRepair: {
    name: '{item} Samoopravy',
  },
  Bounce: {
    name: '{item} Odrazu',
  },
  Displacement: {
    name: '{item} Přemístění',
  },
  Entanglement: {
    name: '{item} Zapletení',
  },
  Metabolism: {
    name: '{item} Metabolismu',
  },
  Multiplicity: {
    name: '{item} Rozdvojení',
  },
  Potential: {
    name: '{item} Vodivosti',
  },
  Stench: {
    name: '{item} Zápachu',
  },
  Viscosity: {
    name: '{item} Pozdržení',
    status: 'pozdrženo {damage}',
    deferred: 'Odložené poškození ({damage})',
    killed: 'Zabíjí tě okouzlení viskozity...',
  },
} satisfies Translation<typeof en, 'cs'>;
