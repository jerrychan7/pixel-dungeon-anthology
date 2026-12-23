// العربية。取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、remixed-dungeon（提交 b2a2e03d4）（均为 GPLv3）。
// 每一条取自哪里见同目录的 ar.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  describeCell: {
    crystalChest: 'صندوق كريستالي',
    inside: 'ترى {item} بداخله، لكن فتح الصندوق يحتاج إلى مفتاح ذهبي.',
    unknown: 'لا تعرف ما الموجود هناك.',
    nothing: 'لا يوجد شيء هنا.',
    sale: 'للبيع: {item}، السعر {price} ذهب',
    chest: 'صندوق',
    lockedChest: 'صندوق مغلق',
    tomb: 'قبر',
    skeleton: 'بقايا هيكليّة',
    wontKnow: 'لن تعرف ما بداخله حتى تفتحه!',
    owner: 'قد يحتوي هذا القبر القديم على شيء مفيد، لكن صاحبه سيعترض بشدة على فحصه.',
    remains: 'هذا كل ما تبقى من أحد أسلافك في المغامرة. ربما يستحق البحث فيه عن أشياء ثمينة.',
    needKey: 'لن تعرف ما بداخله حتى تفتحه! لكن لفتحه تحتاج إلى مفتاح ذهبي.',
    mobStatus: '{status}.',
  },
  heroSheet: {
    title: '{className}، المستوى {level}',
  },
} satisfies Translation<typeof en, 'ar'>;
