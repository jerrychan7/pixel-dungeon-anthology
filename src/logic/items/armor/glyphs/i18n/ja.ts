// ja 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。
// 每一条取自哪里见同目录的 ja.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Affection: {
    name: '誘惑の{item}',
  },
  AntiEntropy: {
    name: '反エントロピーの{item}',
  },
  AutoRepair: {
    name: '自動修復の{item}',
  },
  Bounce: {
    name: '弾性の {item}',
  },
  Displacement: {
    name: '退去する{item}',
  },
  Entanglement: {
    name: '絡み根の{item}',
  },
  Metabolism: {
    name: '代謝の{item}',
  },
  Multiplicity: {
    name: '分裂する{item}',
  },
  Potential: {
    name: '魔力の{item}',
  },
  Stench: {
    name: '悪臭を放つ{item}',
  },
  Viscosity: {
    name: '遅延の{item}',
    status: '{damage}ダメージ遅延された',
    deferred: '遅延ダメージ（{damage}）',
    killed: '粘着の刻印に殺された...',
  },
} satisfies Translation<typeof en, 'ja'>;
