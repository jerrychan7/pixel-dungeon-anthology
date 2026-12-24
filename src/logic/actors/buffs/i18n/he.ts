// עברית。取用次序：remixed-dungeon（提交 b2a2e03d4）（均为 GPLv3）。
// 每一条取自哪里见同目录的 he.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Amok: {
    name: 'טירוף',
  },
  Barkskin: {
    name: 'עור קליפת עץ',
  },
  Bleeding: {
    name: 'מדמם',
    death: 'דיממת למוות...',
  },
  Blindness: {
    name: 'עיוור',
  },
  Burning: {
    burnsUp: 'האש כילתה: {item}',
    death: 'נשרפת למוות...',
    name: 'בוער',
  },
  Charm: {
    name: 'מוקסם',
  },
  Combo: {
    hit: 'קומבו של {count} מכות!',
    name: 'קומבו',
  },
  Cripple: {
    name: 'צליעה',
  },
  Disguise: {
    warrior: 'תחפושת של לוחם',
    mage: 'תחפושת של קוסם',
    rogue: 'תחפושת של נוכל',
    huntress: 'תחפושת של ציידת',
  },
  Frost: {
    name: 'קפוא',
  },
  Fury: {
    name: 'זעם',
  },
  GasesImmunity: {
    name: 'חסינות לגזים',
  },
  Hunger: {
    hungry: 'הרעב מציק לך.',
    starving: 'הרעב מכלה אותך!',
    death: 'מתת מרעב...',
    hungryName: 'רעב',
    starvingName: 'מורעב',
  },
  Invisibility: {
    name: 'בלתי נראה',
  },
  Levitation: {
    name: 'מרחף',
  },
  Light: {
    name: 'מואר',
  },
  MindVision: {
    name: 'ראיית תודעה',
  },
  Ooze: {
    killed: 'מתת מידי {name}...',
    name: 'ריר צורב',
  },
  Paralysis: {
    name: 'משותק',
  },
  Poison: {
    name: 'מורעל',
    death: 'מתת מרעל...',
  },
  Rage: {
    name: 'עיוור מזעם',
  },
  Roots: {
    name: 'מושרש',
  },
  Shadows: {
    name: 'התמזגות עם הצללים',
  },
  Slow: {
    name: 'מואט',
  },
  SnipersMark: {
    name: 'על הכוונת',
  },
  Terror: {
    name: 'אימה',
  },
  Vertigo: {
    name: 'סחרחורת',
  },
  Weakness: {
    name: 'מוחלש',
  },
} satisfies Translation<typeof en, 'he'>;
