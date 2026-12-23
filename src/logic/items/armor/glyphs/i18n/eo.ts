// Esperanto。取用次序：shattered-pixel-dungeon（提交 0fbf411d7）（均为 GPLv3）。
// 每一条取自哪里见同目录的 eo.sources.ts。2026-12-24 整理。
// 来源里没有的条目是自译，未经母语者审校；改过旧译文的地方见出处。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Affection: {
    name: '{item} de afekcio',
  },
  AntiEntropy: {
    name: '{item} de malentropio',
  },
  AutoRepair: {
    name: '{item} de memriparo',
  },
  Bounce: {
    name: '{item} de resalto',
  },
  Displacement: {
    name: '{item} de transmetiĝo',
  },
  Entanglement: {
    name: '{item} de alligo',
  },
  Metabolism: {
    name: '{item} de metabolo',
  },
  Multiplicity: {
    name: '{item} de obligo',
  },
  Potential: {
    name: '{item} de potencialo',
  },
  Stench: {
    name: '{item} de odoraĉo',
  },
  Viscosity: {
    name: '{item} de glueco',
    status: 'prokrastata {damage}',
    deferred: 'Prokrastita damaĝo ({damage})',
    killed: 'La ensorĉo de glueco mortigis vin…',
  },
} satisfies Translation<typeof en, 'eo'>;
