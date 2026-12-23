// pl 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。
// 每一条取自哪里见同目录的 pl.sources.ts。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Affection: {
    name: '{item} zauroczenia',
  },
  AntiEntropy: {
    name: '{item} antyentropii',
  },
  AutoRepair: {
    name: '{item} samonaprawy',
  },
  Bounce: {
    name: '{item} odbicia',
  },
  Displacement: {
    name: '{item} przemieszczenia',
  },
  Entanglement: {
    name: '{item} splątania',
  },
  Metabolism: {
    name: '{item} metabolizmu',
  },
  Multiplicity: {
    name: '{item} zwielokrotnienia',
  },
  Potential: {
    name: '{item} potencjału',
  },
  Stench: {
    name: '{item} smrodu',
  },
  Viscosity: {
    name: '{item} lepkości',
    status: 'odroczone: {damage}',
    deferred: 'Odroczone obrażenia ({damage})',
    killed: 'Zabija cię zaklęcie lepkości...',
  },
} satisfies Translation<typeof en, 'pl'>;
