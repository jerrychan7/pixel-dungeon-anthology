// العربية。取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、remixed-dungeon（提交 b2a2e03d4）（均为 GPLv3）。
// 每一条取自哪里见同目录的 ar.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  GoldenKey: {
    name: 'مفتاح ذهبي',
    info: 'أسنان هذا المفتاح الذهبي دقيقة ومعقدة. لعله يفتح قفل أحد الصناديق؟',
  },
  IronKey: {
    fromDepth: 'مفتاح حديدي من الطابق {depth}',
    name: 'مفتاح حديدي',
    info: 'تآكلت أسنان هذا المفتاح الحديدي العتيق، واهترأ رباطه الجلدي مع الزمن. أي باب يا ترى يفتح؟',
  },
  SkeletonKey: {
    name: 'مفتاح الهيكل العظمي',
    info: 'يبدو هذا المفتاح ذا شأن: رأسه على شكل جمجمة. لعله يفتح بابًا مهمًا.',
  },
} satisfies Translation<typeof en, 'ar'>;
