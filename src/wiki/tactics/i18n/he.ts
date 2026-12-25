import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  intro:
    'בקטעי "{rules}" כתוב מה חוקי המשחק עושים. "{advice}" הן ההצעות של הוויקי עצמו, שנגזרות מהחוקים האלה; ליד כל אחת כתוב הנימוק, עם קישור למקום שבו העובדה כתובה.',
  rules: 'חוקים',
  advice: 'עצות',
  newcomer: 'המסך לא מוכר? כדאי לקרוא קודם את הדפים האלה: {screen}, {controls}.',
  spoilerBosses: 'הדף הזה מגלה איך כל בוס מתנהג ואיך להילחם בו.',
  spoilerRegions: 'הדף הזה מגלה את הסכנות, המשימות והבוסים של כל אזור.',
  boss: 'בוס',
  immune: 'חסין מפני',
  resists: 'עמיד בפני',
  effect: {
    Paralysis: 'שיתוק',
    Terror: 'אימה',
    Sleep: 'שיר ערש',
    Poison: 'רעל',
    Burning: 'אש',
    ToxicGas: 'גז רעיל',
  },
} satisfies WikiTranslation<typeof en>;
