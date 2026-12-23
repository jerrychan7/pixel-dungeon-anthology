// ru 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。
// 每一条取自哪里见同目录的 ru.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Affection: {
    name: '{item} очарования',
  },
  AntiEntropy: {
    name: '{item} анти-энтропии',
  },
  AutoRepair: {
    name: '{item} самовосстановления',
  },
  Bounce: {
    name: '{item} упругости',
  },
  Displacement: {
    name: '{item} телепортации',
  },
  Entanglement: {
    name: '{item} опутывания',
  },
  Metabolism: {
    name: '{item} метаболизма',
  },
  Multiplicity: {
    name: '{item} копирования',
  },
  Potential: {
    name: '{item} напряжения',
  },
  Stench: {
    name: '{item} зловония',
  },
  Viscosity: {
    name: '{item} вязкости',
    status: 'отложено {damage}',
    deferred: 'Отложенный урон ({damage})',
    killed: 'Руна вязкости убивает тебя...',
  },
} satisfies Translation<typeof en, 'ru'>;
