// العربية。取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、remixed-dungeon（提交 b2a2e03d4）（均为 GPLv3）。
// 每一条取自哪里见同目录的 ar.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Amok: {
    name: 'هياج',
  },
  Barkskin: {
    name: 'جلد اللحاء',
  },
  Bleeding: {
    name: 'نزيف',
    death: 'نزفت حتى الموت...',
  },
  Blindness: {
    name: 'عمى',
  },
  Burning: {
    burnsUp: 'التهمت النار غرضًا: {item}!',
    death: 'احترقت حتى الموت...',
    name: 'احتراق',
  },
  Charm: {
    name: 'افتتان',
  },
  Combo: {
    hit: 'ضربات متتالية: {count}!',
    name: 'سلسلة ضربات',
  },
  Cripple: {
    name: 'عرج',
  },
  Disguise: {
    warrior: 'متنكر كمحارب',
    mage: 'متنكر كساحر',
    rogue: 'متنكر كلص',
    huntress: 'متنكر كصيادة',
  },
  Frost: {
    name: 'تجمد',
  },
  Fury: {
    name: 'غضب',
  },
  GasesImmunity: {
    name: 'مناعة من الغازات',
  },
  Hunger: {
    hungry: 'أصابك الجوع.',
    starving: 'أنت تتضور جوعًا!',
    death: 'لقد مت جوعًا...',
    hungryName: 'جوع',
    starvingName: 'تضور جوعًا',
  },
  Invisibility: {
    name: 'اختفاء',
  },
  Levitation: {
    name: 'طفو في الهواء',
  },
  Light: {
    name: 'إنارة',
  },
  MindVision: {
    name: 'رؤية ذهنية',
  },
  Ooze: {
    killed: 'لقيت حتفك على يد {name}...',
    name: 'حمأة كاوية',
  },
  Paralysis: {
    name: 'شلل',
  },
  Poison: {
    name: 'تسمم',
    death: 'لقيت حتفك بسبب السم...',
  },
  Rage: {
    name: 'عمى الغضب',
  },
  Roots: {
    name: 'تقيّد بالجذور',
  },
  Shadows: {
    name: 'اندماج في الظل',
  },
  Slow: {
    name: 'تباطؤ',
  },
  SnipersMark: {
    name: 'في مرمى القناصة',
  },
  Terror: {
    name: 'رعب',
  },
  Vertigo: {
    name: 'دوار',
  },
  Weakness: {
    name: 'وهن',
  },
} satisfies Translation<typeof en, 'ar'>;
