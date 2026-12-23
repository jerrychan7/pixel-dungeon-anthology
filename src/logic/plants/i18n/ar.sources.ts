// 每条العربية出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Plant.info': { own: '自译，未经母语者审校' },
  'Plant.seedOf': ['shattered', 'plants.plant$seed.seed_of'],
  'Dreamweed.name': {
    from: ['remixed', 'Dreamweed_Name'],
    edits: [['عشب الدوار', 'عشبة الدوار']],
    reason: '术语统一',
  },
  'Dreamweed.desc': { own: '自译，未经母语者审校' },
  'Earthroot.name': {
    from: ['shattered', 'plants.earthroot.name'],
    edits: [['جزر الارض', 'جذر الأرض']],
    reason: '术语统一',
  },
  'Earthroot.desc': {
    from: ['remixed', 'Earthroot_Desc'],
    edits: [
      [
        'عندما يلمس مخلوق جذر الأرض، تخلق جذوره نوعًا من الدروع الطبيعية حوله.',
        'عندما يلمس مخلوق جذر الأرض تصنع جذوره نوعًا من الدرع الطبيعي حوله.',
      ],
    ],
    reason: '对照英文通读后改正语法和用词',
  },
  'EarthrootArmor.name': ['shattered', 'plants.earthroot$armor.name'],
  'Fadeleaf.name': {
    from: ['shattered', 'plants.fadeleaf.name'],
    edits: [['نبات الانتقال', 'ورقة التلاشي']],
    reason: '术语统一',
  },
  'Fadeleaf.desc': {
    from: ['shattered', 'plants.fadeleaf.desc'],
    edits: [
      [
        'المس ورقة التلاشي فتنقل أي كائن إلى مكان عشوائي في المستوى الحالي.',
        'لمس ورقة التلاشي ينقل أي مخلوق إلى مكان عشوائي في الطابق الحالي.',
      ],
    ],
    reason: '术语统一',
  },
  'Firebloom.name': {
    from: ['shattered', 'plants.firebloom.name'],
    edits: [['زهره النار', 'زهرة النار']],
    reason: '对照英文改正拼写、标点和写法',
  },
  'Firebloom.desc': {
    from: ['shattered', 'plants.firebloom.desc'],
    edits: [['كل شيء يلمس زهرة النار يشتعل فجأة.', 'عندما يلمس شيء زهرة النار تندلع ألسنة اللهب.']],
    reason: '对照英文改正拼写、标点和写法',
  },
  'Icecap.name': {
    from: ['shattered', 'plants.icecap.name'],
    edits: [['نبات قبعه الجليد', 'قلنسوة الجليد']],
    reason: '对照英文改正拼写、标点和写法',
  },
  'Icecap.desc': { own: '自译，未经母语者审校' },
  'Rotberry.name': {
    from: ['shattered', 'plants.rotberry.name'],
    edits: [['توت فاسد', 'توت العفن']],
    reason: '术语统一',
  },
  'Rotberry.desc': {
    from: ['remixed', 'WandMaker_RotberryDesc'],
    edits: [
      ['توت هذا الشجيرة طعمه كالموت الحلو، الحلو.', 'طعم توت هذه الشجيرة كطعم الموت الحلو، الحلو.'],
    ],
    reason: '对照英文通读后改正语法和用词',
  },
  'Rotberry.roar': {
    from: ['remixed', 'WandMaker_RotberryInfo'],
    edits: [
      [
        'تُصدر البذرة زئيراً يتردد صداه في جميع أنحاء الزنزانة!',
        'تطلق البذرة زئيرًا يتردد صداه في أرجاء الزنزانة!',
      ],
    ],
    reason: '术语统一',
  },
  'Sorrowmoss.name': ['shattered', 'plants.sorrowmoss.name'],
  'Sorrowmoss.desc': {
    from: ['shattered', 'plants.sorrowmoss.desc'],
    edits: [
      [
        'طحلب الحزن هو زهرة (ليس طحلبًا) ذات بتلات حادة كالشفرة, مغطاة بسم قاتل.',
        'طحلب الحزن هو زهرة (ليس طحلبًا) ذات بتلات حادة كالشفرة، مغطاة بسم قاتل.',
      ],
    ],
    reason: '标点用阿拉伯语的写法',
  },
  'Sungrass.name': ['shattered', 'plants.sungrass.name'],
  'Sungrass.desc': { own: '自译，未经母语者审校' },
  'SungrassHealth.name': ['shattered', 'plants.sungrass$health.name'],
} satisfies TranslationSources<typeof en>;
