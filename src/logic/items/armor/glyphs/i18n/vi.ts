// 越南语。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7），为 GPLv3。
// 每一条取自哪里见同目录的 vi.sources.ts。没有译文的键显示英文。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Affection: {
    name: '{item} quyến rũ',
  },
  AntiEntropy: {
    name: '{item} chống entropy',
  },
  AutoRepair: {
    name: '{item} tự sửa chữa',
  },
  Bounce: {
    name: '{item} bật nảy',
  },
  Displacement: {
    name: '{item} dời chỗ',
  },
  Entanglement: {
    name: '{item} vướng víu',
  },
  Metabolism: {
    name: '{item} trao đổi chất',
  },
  Multiplicity: {
    name: '{item} phân thân',
  },
  Potential: {
    name: '{item} tích điện',
  },
  Stench: {
    name: '{item} hôi thối',
  },
  Viscosity: {
    name: '{item} trì hoãn',
    status: 'hoãn {damage}',
    deferred: 'Sát thương bị hoãn ({damage})',
    killed: 'Phù phép trì hoãn đã giết bạn...',
  },
} satisfies Translation<typeof en, 'vi'>;
