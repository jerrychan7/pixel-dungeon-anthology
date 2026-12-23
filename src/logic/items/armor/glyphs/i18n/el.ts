// Ελληνικά。取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、remixed-dungeon（提交 b2a2e03d4）（均为 GPLv3）。
// 每一条取自哪里见同目录的 el.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Affection: { name: '{item} της στοργής' },
  AntiEntropy: { name: '{item} αντι-εντροπίας' },
  AutoRepair: { name: '{item} αυτοεπισκευής' },
  Bounce: { name: '{item} αναπήδησης' },
  Displacement: { name: '{item} εκτοπισμού' },
  Entanglement: { name: '{item} περιτύλιξης' },
  Metabolism: { name: '{item} μεταβολισμού' },
  Multiplicity: { name: '{item} πολλαπλασιασμού' },
  Potential: { name: '{item} δυναμικού' },
  Stench: { name: '{item} μπόχας' },
  Viscosity: {
    name: '{item} αναβλητικότητας',
    status: 'Αναβεβλημένη {damage}',
    deferred: 'Αναβεβλημένη ζημιά ({damage})',
    killed: 'Η μαγική ενίσχυση της αναβλητικότητας σε εξόντωσε...',
  },
} satisfies Translation<typeof en, 'el'>;
