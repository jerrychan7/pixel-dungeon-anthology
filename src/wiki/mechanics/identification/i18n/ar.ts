import type { WikiTranslation } from '../../../core/translations';
import type { en } from './en';

export default {
  class: 'الفئة',
  knows: 'المعروف منذ البداية',
  nothing: 'لا شيء',
  potion: 'الجرعة',
  thrown: 'إذا رُميت حيث تراها',
  yes: 'تُعرف',
  no: 'تبقى مجهولة',
  onlyGas: 'فقط إذا أزالت غازًا أو كنت في نطاقها',
  upgradeLevel: 'المستوى',
  weapon: 'سلاح',
  armor: 'درع',
  ring: 'خاتم',
  wand: 'عصا',
} satisfies WikiTranslation<typeof en>;
