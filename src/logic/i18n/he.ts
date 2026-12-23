// עברית。取用次序：remixed-dungeon（提交 b2a2e03d4）（均为 GPLv3）。
// 每一条取自哪里见同目录的 he.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Badges: {
    endorsed: 'עיטור אושר: {badge}',
    newSuper: 'עיטור־על חדש: {badge}',
    new: 'עיטור חדש: {badge}',
  },
  GameQueries: {
    itemGone: 'הפריט כבר איננו',
  },
  Journal: {
    wellOfHealth: 'באר הבריאות',
    wellOfAwareness: 'באר המודעות',
    wellOfTransmutation: 'באר ההמרה',
    sacrificialFire: 'חדר הקורבנות',
    alchemy: 'קדרת אלכימיה',
    garden: 'גן',
    statue: 'פסל מונפש',
    ghost: 'רוח הרפאים העצובה',
    wandmaker: 'יצרן שרביטים זקן',
    troll: 'נפח טרול',
    imp: 'אימפ שאפתן',
  },
  LevelChange: {
    welcome: 'ברוכים הבאים לקומה {depth} של Pixel Dungeon!',
    welcomeBack: 'ברוכים השבים לקומה {depth} של Pixel Dungeon!',
    nightMode: 'זהירות, בלילה המבוך מסוכן עוד יותר!',
    chasm: 'צעדיך מהדהדים ברחבי המבוך.',
    water: 'נשמע פכפוך מים מסביבך.',
    grass: 'ריח צמחייה כבד באוויר.',
    secrets: 'האווירה רומזת שהקומה הזו מסתירה סודות רבים.',
  },
} satisfies Translation<typeof en, 'he'>;
