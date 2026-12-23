// zh-Hant 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。
// 每一条取自哪里见同目录的 zh-Hant.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Affection: {
    name: '魅惑{item}',
  },
  AntiEntropy: {
    name: '反熵{item}',
  },
  AutoRepair: {
    name: '自動修復{item}',
  },
  Bounce: {
    name: '反彈 {item}',
  },
  Displacement: {
    name: '位移{item}',
  },
  Entanglement: {
    name: '纏繞{item}',
  },
  Metabolism: {
    name: '代謝{item}',
  },
  Multiplicity: {
    name: '分身{item}',
  },
  Potential: {
    name: '電勢{item}',
  },
  Stench: {
    name: '惡臭{item}',
  },
  Viscosity: {
    name: '黏稠{item}',
    status: '延緩{damage}點傷害',
    deferred: '延緩傷害（{damage}）',
    killed: '黏稠刻印害死了你……',
  },
} satisfies Translation<typeof en, 'zh-Hant'>;
