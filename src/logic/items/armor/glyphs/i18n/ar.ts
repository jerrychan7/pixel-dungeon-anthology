// العربية。取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、remixed-dungeon（提交 b2a2e03d4）（均为 GPLv3）。
// 每一条取自哪里见同目录的 ar.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Affection: {
    name: '{item} بنقش المودة',
  },
  AntiEntropy: {
    name: '{item} بنقش مضاد الإنتروبيا',
  },
  AutoRepair: {
    name: '{item} بنقش الإصلاح الذاتي',
  },
  Bounce: {
    name: '{item} بنقش الارتداد',
  },
  Displacement: {
    name: '{item} بنقش الإزاحة',
  },
  Entanglement: {
    name: '{item} بنقش التشابك',
  },
  Metabolism: {
    name: '{item} بنقش الأيض',
  },
  Multiplicity: {
    name: '{item} بنقش التعدد',
  },
  Potential: {
    name: '{item} بنقش الإمكانات',
  },
  Stench: {
    name: '{item} بنقش النتانة',
  },
  Viscosity: {
    name: '{item} بنقش اللزوجة',
    status: 'ضرر مؤجل: {damage}',
    deferred: 'ضرر مؤجل ({damage})',
    killed: 'لقيت حتفك بتعويذة اللزوجة...',
  },
} satisfies Translation<typeof en, 'ar'>;
