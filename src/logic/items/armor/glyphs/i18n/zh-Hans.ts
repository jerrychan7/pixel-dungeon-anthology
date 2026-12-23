// zh-Hans 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。
// 每一条取自哪里见同目录的 zh-Hans.sources.ts。2026-12-23 整理。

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
    name: '自动修复{item}',
  },
  Bounce: {
    name: '弹力之{item}',
  },
  Displacement: {
    name: '定相{item}',
  },
  Entanglement: {
    name: '缠绕{item}',
  },
  Metabolism: {
    name: '代谢{item}',
  },
  Multiplicity: {
    name: '分身{item}',
  },
  Potential: {
    name: '电势{item}',
  },
  Stench: {
    name: '恶臭{item}',
  },
  Viscosity: {
    name: '粘稠{item}',
    status: '延缓{damage}点伤害',
    deferred: '延缓伤害（{damage}）',
    killed: '粘稠刻印害死了你……',
  },
} satisfies Translation<typeof en, 'zh-Hans'>;
