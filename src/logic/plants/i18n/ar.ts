// العربية。取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、remixed-dungeon（提交 b2a2e03d4）（均为 GPLv3）。
// 每一条取自哪里见同目录的 ar.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Plant: {
    info: 'ارمِ هذه البذرة في المكان الذي تريد أن تزرع فيه {plant}.\n\n{desc}',
    seedOf: 'بذرة {plant}',
  },
  Dreamweed: {
    name: 'عشبة الدوار',
    desc: 'عند لمس عشبة الدوار تفرز سحابة لامعة من غاز الإرباك.',
  },
  Earthroot: {
    name: 'جذر الأرض',
    desc: 'عندما يلمس مخلوق جذر الأرض تصنع جذوره نوعًا من الدرع الطبيعي حوله.',
  },
  EarthrootArmor: {
    name: 'درع عشبي',
  },
  Fadeleaf: {
    name: 'ورقة التلاشي',
    desc: 'لمس ورقة التلاشي ينقل أي مخلوق إلى مكان عشوائي في الطابق الحالي.',
  },
  Firebloom: {
    name: 'زهرة النار',
    desc: 'عندما يلمس شيء زهرة النار تندلع ألسنة اللهب.',
  },
  Icecap: {
    name: 'قلنسوة الجليد',
    desc: 'عند لمس قلنسوة الجليد تطلق حبوب لقاح تجمد كل ما في جوارها.',
  },
  Rotberry: {
    name: 'توت العفن',
    desc: 'طعم توت هذه الشجيرة كطعم الموت الحلو، الحلو.',
    roar: 'تطلق البذرة زئيرًا يتردد صداه في أرجاء الزنزانة!',
  },
  Sorrowmoss: {
    name: 'طحلب الحزن',
    desc: 'طحلب الحزن هو زهرة (ليس طحلبًا) ذات بتلات حادة كالشفرة، مغطاة بسم قاتل.',
  },
  Sungrass: {
    name: 'عشب الشمس',
    desc: 'يشتهر عشب الشمس بخصائص عصارته العلاجية.',
  },
  SungrassHealth: {
    name: 'شفاء عشبي',
  },
} satisfies Translation<typeof en, 'ar'>;
