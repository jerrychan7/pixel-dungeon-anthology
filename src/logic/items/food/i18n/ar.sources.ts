// 每条العربية出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'ChargrilledMeat.name': ['shattered', 'items.food.chargrilledmeat.name'],
  'ChargrilledMeat.info': {
    from: ['shattered', 'items.food.chargrilledmeat.desc'],
    edits: [['تبدو وكأنها شريحة لحم جيدة.', 'يبدو شريحة لحم لا بأس بها.']],
    reason: '对照英文通读后改正语法和用词',
  },
  'Food.eaten': ['shattered', 'items.food.food.eat_msg'],
  'Food.name': ['shattered', 'items.food.food.name'],
  'Food.info': {
    from: ['shattered', 'items.food.food.desc'],
    edits: [
      [
        'لا شيء فاخر هنا: لحم مجفف, وبعض البسكويت - أشياء من هذا القبيل.',
        'لا شيء فاخر هنا: لحم مجفف، وبعض البسكويت - أشياء من هذا القبيل.',
      ],
    ],
    reason: '标点用阿拉伯语的写法',
  },
  'FrozenCarpaccio.name': ['shattered', 'items.food.frozencarpaccio.name'],
  'FrozenCarpaccio.invisible': {
    from: ['shattered', 'items.food.frozencarpaccio.invis'],
    edits: [['ترى يديك تتحولان إلى غير مرئيتين!', 'ترى يديك تختفيان عن الأنظار!']],
    reason: '对照英文通读后改正语法和用词',
  },
  'FrozenCarpaccio.harden': {
    from: ['shattered', 'items.food.frozencarpaccio.hard'],
    edits: [['تشعر بتصلب جلدك!', 'تشعر بأن جلدك يتصلب!']],
    reason: '对照英文通读后改正语法和用词',
  },
  'FrozenCarpaccio.refresh': {
    from: ['shattered', 'items.food.frozencarpaccio.refresh'],
    edits: [['منعش', 'منعش!']],
    reason: '对照英文改正拼写、标点和写法',
  },
  'FrozenCarpaccio.better': {
    from: ['shattered', 'items.food.frozencarpaccio.better'],
    edits: [['تشعر بتحسن!', 'تحسنت حالك!']],
    reason: '改成不分性别、通顺的说法',
  },
  'FrozenCarpaccio.info': { own: '自译，未经母语者审校' },
  'MysteryMeat.name': ['shattered', 'items.food.mysterymeat.name'],
  'MysteryMeat.eaten': ['shattered', 'items.food.mysterymeat.eat_msg'],
  'MysteryMeat.hot': {
    from: ['shattered', 'items.food.mysterymeat.hot'],
    edits: [['أوه إنه ساخن!', 'أوه، إنه حارق!']],
    reason: '对照英文改正拼写、标点和写法',
  },
  'MysteryMeat.legs': {
    from: ['shattered', 'items.food.mysterymeat.legs'],
    edits: [['لا يمكنك الشعور بساقيك!', 'لا تستطيع الإحساس بساقيك!']],
    reason: '对照英文通读后改正语法和用词',
  },
  'MysteryMeat.notWell': {
    from: ['shattered', 'items.food.mysterymeat.not_well'],
    edits: [['أنت لا تشعر أنك بخير.', 'حالك ليست على ما يرام.']],
    reason: '改成不分性别、通顺的说法',
  },
  'MysteryMeat.stuffed': ['shattered', 'items.food.mysterymeat.stuffed'],
  'MysteryMeat.info': {
    from: ['shattered', 'items.food.mysterymeat.desc'],
    edits: [['كُل على مسؤوليتك الخاصة!', 'الأكل على مسؤوليتك!']],
    reason: '改成不分性别、通顺的说法',
  },
  'OverpricedRation.name': {
    from: ['remixed', 'OverpricedRation_Name'],
    edits: [['حصة طعام باهظة الثمن', 'حصة غذائية باهظة الثمن']],
    reason: '术语统一',
  },
  'OverpricedRation.eaten': {
    from: ['shattered', 'items.food.pasty$fishleftover.eat_msg'],
    edits: [['كان مذاق هذا الطعام مقبولاً.', 'كان مذاق هذا الطعام مقبولًا.']],
    reason: '对照英文通读后改正语法和用词',
  },
  'OverpricedRation.info': {
    from: ['shattered', 'items.food.smallration.desc'],
    edits: [
      [
        'تبدو تمامًا مثل الحصة الغذائية القياسية ولكنها أصغر حجمًا.',
        'تبدو تمامًا مثل الحصة الغذائية العادية لكنها أصغر.',
      ],
    ],
    reason: '对照英文通读后改正语法和用词',
  },
  'Pasty.name': {
    from: ['shattered', 'items.food.pasty.name'],
    edits: [['فطيره المكرونه', 'فطيرة محشوة']],
    reason: 'pasty 译成“通心粉派”',
  },
  'Pasty.info': { own: '自译，未经母语者审校' },
} satisfies TranslationSources<typeof en>;
