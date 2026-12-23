// العربية。取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、remixed-dungeon（提交 b2a2e03d4）（均为 GPLv3）。
// 每一条取自哪里见同目录的 ar.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Badges: {
    endorsed: 'تم تأكيد الشارة: {badge}',
    newSuper: 'شارة فائقة جديدة: {badge}',
    new: 'شارة جديدة: {badge}',
  },
  GameQueries: {
    itemGone: 'لم يعد الغرض موجودًا',
  },
  Journal: {
    wellOfHealth: 'بئر الصحة',
    wellOfAwareness: 'بئر الوعي',
    wellOfTransmutation: 'بئر التحويل',
    sacrificialFire: 'حجرة القرابين',
    alchemy: 'مرجل الخيمياء',
    garden: 'حديقة',
    statue: 'تمثال متحرك',
    ghost: 'الشبح الحزين',
    wandmaker: 'صانع عصي عجوز',
    troll: 'حدّاد الترول',
    imp: 'عفريت طموح',
  },
  LevelChange: {
    welcome: 'مرحبًا بك في الطابق {depth} من Pixel Dungeon!',
    welcomeBack: 'مرحبًا بعودتك إلى الطابق {depth} من Pixel Dungeon!',
    nightMode: 'توخَّ الحذر، فالزنزانة أشد خطرًا في الليل!',
    chasm: 'تتردد خطواتك في أرجاء الزنزانة.',
    water: 'سمعت خرير الماء من حولك.',
    grass: 'رائحة النباتات تفوح بكثافة في الهواء.',
    secrets: 'يوحي الجو بأن هذا الطابق يخفي أسرارًا كثيرة.',
  },
} satisfies Translation<typeof en, 'ar'>;
