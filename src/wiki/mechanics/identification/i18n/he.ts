import type { WikiTranslation } from '../../../core/translations';
import type { en } from './en';

export default {
  class: 'מקצוע',
  knows: 'מוכר מההתחלה',
  nothing: 'כלום',
  potion: 'שיקוי',
  thrown: 'הטלה למקום בשדה הראייה',
  yes: 'מזוהה',
  no: 'נשאר לא מזוהה',
  onlyGas: 'רק אם הוא מפזר גז או שההשפעה שלו מגיעה אליך',
  upgradeLevel: 'רמת שדרוג',
  weapon: 'נשק',
  armor: 'שריון',
  ring: 'טבעת',
  wand: 'שרביט',
} satisfies WikiTranslation<typeof en>;
