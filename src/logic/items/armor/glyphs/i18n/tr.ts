// Türkçe。取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、remixed-dungeon（提交 b2a2e03d4）（均为 GPLv3）。
// 每一条取自哪里见同目录的 tr.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Affection: { name: 'büyüleyen {item}' },
  AntiEntropy: { name: 'entropi karşıtı {item}' },
  AutoRepair: { name: 'kendini onaran {item}' },
  Bounce: { name: 'geri tepen {item}' },
  Displacement: { name: 'yer değiştiren {item}' },
  Entanglement: { name: 'dolaştıran {item}' },
  Metabolism: { name: 'metabolik {item}' },
  Multiplicity: { name: 'çoğaltan {item}' },
  Potential: { name: 'potansiyelli {item}' },
  Stench: { name: 'pis kokulu {item}' },
  Viscosity: {
    name: 'ağdalı {item}',
    status: 'ertelenmiş {damage}',
    deferred: 'Ertelenen hasar ({damage})',
    killed: 'Ağdalı efsun seni öldürdü...',
  },
} satisfies Translation<typeof en, 'tr'>;
