// العربية。取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、remixed-dungeon（提交 b2a2e03d4）（均为 GPLv3）。
// 每一条取自哪里见同目录的 ar.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  ChargrilledMeat: {
    name: 'لحم مشوي على الفحم',
    info: 'يبدو شريحة لحم لا بأس بها.',
  },
  Food: {
    eaten: 'كان مذاق هذا الطعام لذيذًا!',
    name: 'حصة غذائية',
    info: 'لا شيء فاخر هنا: لحم مجفف، وبعض البسكويت - أشياء من هذا القبيل.',
  },
  FrozenCarpaccio: {
    name: 'كارباتشيو مجمد',
    invisible: 'ترى يديك تختفيان عن الأنظار!',
    harden: 'تشعر بأن جلدك يتصلب!',
    refresh: 'منعش!',
    better: 'تحسنت حالك!',
    info: 'إنها قطعة لحم نيئ مجمد. الطريقة الوحيدة لأكلها تقطيعها شرائح رقيقة، وهكذا يكون مذاقها طيبًا على نحو مدهش.',
  },
  MysteryMeat: {
    name: 'لحم غامض',
    eaten: 'كان مذاق هذا الطعام... غريبًا.',
    hot: 'أوه، إنه حارق!',
    legs: 'لا تستطيع الإحساس بساقيك!',
    notWell: 'حالك ليست على ما يرام.',
    stuffed: 'لقد امتلأت معدتك.',
    info: 'الأكل على مسؤوليتك!',
  },
  OverpricedRation: {
    name: 'حصة غذائية باهظة الثمن',
    eaten: 'كان مذاق هذا الطعام مقبولًا.',
    info: 'تبدو تمامًا مثل الحصة الغذائية العادية لكنها أصغر.',
  },
  Pasty: {
    name: 'فطيرة محشوة',
    info: 'هذه فطيرة كورنيش أصيلة بالحشوة التقليدية من لحم البقر والبطاطس.',
  },
} satisfies Translation<typeof en, 'ar'>;
