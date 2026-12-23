// עברית。取用次序：remixed-dungeon（提交 b2a2e03d4）（均为 GPLv3）。
// 每一条取自哪里见同目录的 he.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Affection: {
    name: '{item} של חיבה',
  },
  AntiEntropy: {
    name: '{item} של אנטי־אנטרופיה',
  },
  AutoRepair: {
    name: '{item} של תיקון עצמי',
  },
  Bounce: {
    name: '{item} של הקפצה',
  },
  Displacement: {
    name: '{item} של היעתקות',
  },
  Entanglement: {
    name: '{item} של הסתבכות',
  },
  Metabolism: {
    name: '{item} של מטבוליזם',
  },
  Multiplicity: {
    name: '{item} של ריבוי',
  },
  Potential: {
    name: '{item} של פוטנציאל',
  },
  Stench: {
    name: '{item} של סירחון',
  },
  Viscosity: {
    name: '{item} של צמיגות',
    status: 'נדחה {damage}',
    deferred: 'נזק נדחה ({damage})',
    killed: 'מתת מכישוף הצמיגות...',
  },
} satisfies Translation<typeof en, 'he'>;
