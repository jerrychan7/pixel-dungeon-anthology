// עברית。取用次序：remixed-dungeon（提交 b2a2e03d4）（均为 GPLv3）。
// 每一条取自哪里见同目录的 he.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Language: {
    label: 'שפה',
    saveFailed: 'לא ניתן לשמור את המשחק, ולכן השפה לא שונתה.',
    unreviewed: 'חלקים לא נבדקו בידי דוברי השפה מלידה',
    cancel: 'ביטול',
    keep: 'לא להחליף שפה',
    reload: 'רענון הדף',
  },
  WndItem: {
    durability: 'עמידות',
  },
  WndHero: {
    catalogus: 'קטלוג',
    hero: 'גיבור',
    stats: 'נתונים',
    buffs: 'השפעות',
    journal: 'יומן',
    strength: 'כוח',
    health: 'בריאות',
    experience: 'ניסיון',
    goldCollected: 'זהב שנאסף',
    maximumDepth: 'עומק מרבי',
  },
  WndCatalogus: {
    title: 'קטלוג',
    potions: 'שיקויים',
    scrolls: 'מגילות',
  },
  BadgesList: {
    title: 'עיטורים',
  },
  WndBag: {
    bags: 'תיקים',
    backpack: 'תרמיל',
    noWeapon: 'אין נשק',
    noArmor: 'אין שריון',
    noRing: 'אין טבעת',
  },
  WndBlacksmith: {
    name: 'נפח טרול',
    prompt:
      'טוב, עסקה זה עסקה, זה מה שאני יכול לעשות בשבילך: אני יכול לחשל מחדש 2 פריטים ולהפוך אותם לפריט אחד באיכות טובה יותר.',
    select: 'בחירת פריט לחישול מחדש',
    firstItem: 'פריט ראשון',
    secondItem: 'פריט שני',
    reforge: 'לחשל אותם מחדש',
  },
  WndChallenges: {
    title: 'אתגרים',
  },
  WndClass: {
    mastery: 'מומחיות',
  },
  WndError: {
    title: 'שגיאה',
  },
  WndGame: {
    menuLabel: 'תפריט',
    settings: 'הגדרות',
    challenges: 'אתגרים',
    start: 'התחלת משחק חדש',
    rankings: 'דירוגים',
    mainMenu: 'תפריט ראשי',
    return: 'חזרה למשחק',
  },
  WndJournal: {
    title: 'יומן',
  },
  WndStory: {
    label: 'סיפור',
  },
  WndRanking: {
    label: 'דירוג',
    stats: 'נתונים',
    items: 'פריטים',
    badges: 'עיטורים',
    levelTitle: '{className}, רמה {level}',
    challenges: 'אתגרים',
    strength: 'כוח',
    health: 'בריאות',
    gameDuration: 'משך המשחק',
    maximumDepth: 'עומק מרבי',
    mobsKilled: 'מפלצות שנהרגו',
    goldCollected: 'זהב שנאסף',
    foodEaten: 'אוכל שנאכל',
    potionsCooked: 'שיקויים שבושלו',
    ankhsUsed: "שימושים בענח'",
    error: 'לא ניתן לטעון מידע נוסף',
  },
  WndSettings: {
    label: 'הגדרות',
    zoomOut: 'הקטנת התצוגה',
    defaultZoom: 'תקריב ברירת מחדל',
    zoomIn: 'הגדלת התצוגה',
    scaleUp: 'ממשק מוגדל',
    immersive: 'מסך מלא',
    brightness: 'בהירות',
    quickslot: 'משבצת מהירה שנייה',
    music: 'מוזיקה',
    sound: 'אפקטים קוליים',
    agent: 'לאפשר לבינה מלאכותית בדפדפן לראות ולשחק',
  },
  WndLicenses: {
    originalGame: 'המשחק המקורי',
    translations: 'תרגומים',
    languageIcon: 'סמל כפתור השפה',
    fonts: 'גופנים',
    libraries: 'ספריות תוכנה',
    fullRecord: 'רשומת הרישיונות המלאה',
    loading: 'בטעינה…',
    loadFailed: 'טעינת נוסח הרישיון נכשלה.',
    openFile: 'פתיחת הקובץ',
  },
} satisfies Translation<typeof en, 'he'>;
