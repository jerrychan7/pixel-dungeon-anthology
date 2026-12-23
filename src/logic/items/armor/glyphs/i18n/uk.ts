// uk 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。
// 每一条取自哪里见同目录的 uk.sources.ts。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Affection: {
    name: '{item} причарування',
  },
  AntiEntropy: {
    name: '{item} антиентропії',
  },
  AutoRepair: {
    name: '{item} самовідновлення',
  },
  Bounce: {
    name: '{item} відскоку',
  },
  Displacement: {
    name: '{item} переміщення',
  },
  Entanglement: {
    name: '{item} сплутування',
  },
  Metabolism: {
    name: '{item} метаболізму',
  },
  Multiplicity: {
    name: '{item} розмноження',
  },
  Potential: {
    name: '{item} потенціалу',
  },
  Stench: {
    name: '{item} смороду',
  },
  Viscosity: {
    name: "{item} в'язкості",
    status: 'відкладено {damage}',
    deferred: 'Відкладена шкода ({damage})',
    killed: "Чари в'язкості тебе вбивають...",
  },
} satisfies Translation<typeof en, 'uk'>;
