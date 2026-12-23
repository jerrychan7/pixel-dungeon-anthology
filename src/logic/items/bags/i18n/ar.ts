// العربية。取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、remixed-dungeon（提交 b2a2e03d4）（均为 GPLv3）。
// 每一条取自哪里见同目录的 ar.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Keyring: {
    name: 'حلقة المفاتيح',
    info: 'هذه حلقة مفاتيح نحاسية تتيح لك حفظ كل مفاتيحك منفصلة عن بقية متاعك.',
  },
  ScrollHolder: {
    name: 'حامل اللفائف',
    info: 'يمكنك وضع أي عدد من اللفائف في هذه الحاوية الأنبوبية. إنها توفر مساحة في حقيبتك وتحمي اللفائف من النار.',
  },
  SeedPouch: {
    name: 'كيس البذور',
    info: 'هذا الكيس المخملي الصغير يتيح لك تخزين أي عدد من البذور فيه. إنه مريح جدًا.',
  },
  WandHolster: {
    name: 'حافظة العصي',
    info: 'هذا الحامل الرفيع مصنوع من جلد حيوان غريب، ويتيح حمل العصي بشكل مدمج. سعته من العصي: {size}.',
  },
} satisfies Translation<typeof en, 'ar'>;
