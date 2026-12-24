// العربية。取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、remixed-dungeon（提交 b2a2e03d4）（均为 GPLv3）。
// 每一条取自哪里见同目录的 ar.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  ConfusionGas: {
    tileDesc: 'سحابة من غاز الإرباك تدور هنا.',
  },
  Fire: {
    tileDesc: 'نار تشتعل بعنف هنا.',
  },
  Foliage: {
    tileDesc: 'أشعة من الضوء تخترق عتمة الحديقة الموجودة تحت الأرض.',
  },
  ParalyticGas: {
    tileDesc: 'سحابة من غاز الشلل تدور هنا.',
  },
  SacrificialFire: {
    worthy: '«قربانك مقبول...» ',
    unworthy: '«قربانك غير مقبول...» ',
    reward: '«قربانك مقبول، وأنت كذلك!» ',
    tileDesc: 'هنا تشتعل نار القرابين. كل مخلوق تمسه هذه النار يوسم قربانًا لأرواح الزنزانة.',
  },
  Marked: {
    name: 'موسوم قربانًا',
  },
  ToxicGas: {
    tileDesc: 'سحابة خضراء من الغاز السام تدور هنا.',
    died: 'لقيت حتفك بغاز سام..',
  },
  WaterOfAwareness: {
    procced:
      'ما إن ترتشف حتى تشعر بالمعرفة تتدفق إلى عقلك. صرت تعرف كل شيء عن أغراضك المجهّزة. كما تحس بكل الأغراض في الطابق وتعرف كل أسراره.',
    tileDesc: 'تشع قوة المعرفة من ماء هذه البئر. ارتشف منه لكشف كل أسرار الأغراض المجهّزة.',
  },
  WaterOfHealth: {
    procced: 'ما إن ترتشف حتى تشعر بجروحك تلتئم تمامًا.',
    tileDesc: 'تشع قوة الصحة من ماء هذه البئر. ارتشف منه لتضميد جراحك وإشباع جوعك.',
  },
  WaterOfTransmutation: {
    procced: 'ما إن ترتشف حتى تشعر بشيء يتغير فيك.',
    tileDesc: 'تشع قوة التغيير من ماء هذه البئر. ارمِ غرضًا في البئر لتحويله إلى شيء آخر.',
  },
  Web: {
    tileDesc: 'كل شيء مغطى بشبكة كثيفة هنا.',
  },
} satisfies Translation<typeof en, 'ar'>;
