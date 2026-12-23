// 匈牙利语。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7），为 GPLv3。
// 每一条取自哪里见同目录的 hu.sources.ts。没有译文的键显示英文。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Affection: {
    name: 'megnyerő {item}',
  },
  AntiEntropy: {
    name: 'antientropikus {item}',
  },
  AutoRepair: {
    name: 'önjavító {item}',
  },
  Bounce: {
    name: 'visszapattanó {item}',
  },
  Displacement: {
    name: 'tovatevő {item}',
  },
  Entanglement: {
    name: 'háncsosodó {item}',
  },
  Metabolism: {
    name: 'anyagcserés {item}',
  },
  Multiplicity: {
    name: 'tükröző {item}',
  },
  Potential: {
    name: 'elektromos {item}',
  },
  Stench: {
    name: 'fullasztó {item}',
  },
  Viscosity: {
    name: 'viszkóz {item}',
    status: '{damage} késleltetve',
    deferred: 'Késleltetett sebzés ({damage})',
    killed: 'A viszkozitás bűbája végzett veled...',
  },
} satisfies Translation<typeof en, 'hu'>;
