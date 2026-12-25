import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  intro:
    'تسرد «القواعد» ما تفعله قواعد اللعبة. أما «النصائح» فهي اقتراحات هذا الويكي، مستخلصة من تلك القواعد؛ ومع كل نصيحة سببها ورابط إلى موضع المعلومة.',
  newcomer: 'إذا كانت الشاشة جديدة عليك، فاقرأ {screen} و{controls} أولًا.',
  spoilerBosses: 'تعرض هذه الصفحة سلوك كل زعيم وطريقة قتاله.',
  spoilerRegions: 'تعرض هذه الصفحة مخاطر كل منطقة ومهامها وزعماءها.',
  boss: 'الزعيم',
  immune: 'المناعة ضد',
  resists: 'المقاومة',
  effect: {
    Paralysis: 'الشلل',
    Terror: 'الرعب',
    Sleep: 'التهويدة',
    Poison: 'السم',
    Burning: 'النار',
    ToxicGas: 'الغاز السام',
  },
} satisfies WikiTranslation<typeof en>;
