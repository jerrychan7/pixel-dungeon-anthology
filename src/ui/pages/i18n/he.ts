// עברית。取用次序：remixed-dungeon（提交 b2a2e03d4）（均为 GPLv3）。
// 每一条取自哪里见同目录的 he.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  AboutScene: {
    title: 'אודות',
    text: 'קוד וגרפיקה: Watabou\nמוזיקה: Cube_Code\n\nהמשחק הזה נוצר בהשראת Brogue של Brian Walker. כדאי לנסות אותו ב־Windows, ב־Mac OS או ב־Linux - הוא נהדר! ;)\n\nמידע נוסף באתר הרשמי:',
    portedFrom: 'הוסב מ־{game}',
    edition:
      'המהדורה הזו היא שכתוב מאפס ב־TypeScript של Pixel Dungeon, המופץ ברישיון GPLv3. הגרפיקה היא מ־Pixel Dungeon של Watabou (GPLv3), ארוזה בתמונה אחת ומומרת ל־WebP.',
    translations:
      'התרגומים לקוחים מ־Shattered Pixel Dungeon, מ־Easier Sprouted PD ומ־Remixed Dungeon, בשינויים ובתוספות.',
  },
  AmuletScene: {
    amulet: 'קמע ינדור',
    text: 'סוף סוף קמע ינדור בידיך. בכוחו אפשר להשתלט על העולם, או להביא לאנשים שלום ושגשוג, או כל דבר אחר. כך או כך, החיים שלך ישתנו לתמיד והמשחק הזה יסתיים כאן. ואפשר גם להמשיך עוד קצת בחיי תמותה רגילים.',
    exit: 'מספיק להיום',
    stay: 'זה עוד לא הסוף',
  },
  BadgesScene: {
    title: 'העיטורים שלך',
    locked: 'עיטור נעול',
  },
  ExitButton: {
    back: 'חזרה',
  },
  InterlevelScene: {
    descending: 'יורדים...',
    ascending: 'עולים...',
    loading: 'טוענים...',
    resurrecting: 'קמים לתחייה...',
    returning: 'חוזרים...',
    falling: 'נופלים...',
    fileNotFound: 'הקובץ לא נמצא. מסיבה כלשהי.',
    error: 'משהו השתבש...',
  },
  RankingsScene: {
    title: 'טבלת המובילים',
    noGames: 'עדיין לא שוחק אף משחק.',
    total: 'משחקים ששוחקו: ',
    noInfo: 'אין מידע נוסף',
    unreadable: 'לא ניתן לקרוא את טבלת המובילים.',
  },
  StartScene: {
    selectHero: 'בחירת גיבור',
    challenges: 'אתגרים',
    unlock: 'כדי לפתוח את המקצוע הזה, יש להביס את הבוס השלישי עם מקצוע אחר כלשהו',
    load: 'טעינת משחק',
    newGame: 'משחק חדש',
    erase: 'מחיקת המשחק הנוכחי',
    depthLevel: 'קומה: {depth}, רמה: {level}',
    really: 'באמת להתחיל משחק חדש?',
    warning: 'ההתקדמות הנוכחית שלך במשחק תימחק.',
    yes: 'כן, להתחיל משחק חדש',
    no: 'לא, חזרה לתפריט הראשי',
    winTheGame: 'כדי לפתוח את "אתגרים", יש לנצח במשחק עם מקצוע כלשהו.',
    damagedSave: 'לא ניתן לקרוא את המשחק השמור של המקצוע הזה. עותק שלו יישמר כשיתחיל משחק חדש.',
  },
  SurfaceScene: {
    pet: 'חיית מחמד',
    gameOver: 'המשחק נגמר',
  },
  TitleScene: {
    name: 'Pixel Dungeon',
    play: 'משחק',
    rankings: 'דירוגים',
    badges: 'עיטורים',
    about: 'אודות',
    settings: 'הגדרות',
    exit: 'יציאה מהמשחק',
    stay: 'להישאר',
    leaveAnyway: 'לצאת בכל זאת',
  },
} satisfies Translation<typeof en, 'he'>;
