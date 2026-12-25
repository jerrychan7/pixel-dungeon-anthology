// עברית。取用次序：remixed-dungeon（提交 b2a2e03d4）（均为 GPLv3）。
// 每一条取自哪里见同目录的 he.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  ActionLabel: {
    drink: 'שתייה',
    drop: 'להניח',
    throw: 'הטלה',
    endTheGame: 'סיום המשחק',
    apply: 'הפעלה',
    equip: 'הצטיידות',
    unequip: 'הסרה',
    shatter: 'ניפוץ',
    set: 'הצבה',
    return: 'חזרה',
    read: 'קריאה',
    light: 'הדלקה',
    spectralBlades: 'להבים ערטילאיים',
    moltenEarth: 'אדמה מותכת',
    smokeBomb: 'פצצת עשן',
    heroicLeap: 'זינוק הרואי',
    open: 'פתיחה',
    eat: 'אכילה',
    mine: 'חציבה',
    zap: 'ירייה',
    merge: 'מיזוג',
    disenchant: 'הסרת כישוף',
    reforge: 'חישול מחדש',
    plant: 'שתילה',
  },
  About: {
    sourceCode: 'קוד המקור של המהדורה הזו',
    licenses: 'רישיונות',
  },
  Language: {
    loadFailed: 'לא ניתן לטעון את {name}. מוצגת אנגלית.',
    retry: 'ניסיון נוסף',
    retrying: 'מתבצע ניסיון נוסף…',
    connectionFailed: 'לא ניתן לטעון את {name}. יש לבדוק את החיבור.',
    refresh: 'המשחק עודכן. יש לרענן את הדף.',
    close: 'סגירה',
  },
  App: {
    newVersion: 'גרסה חדשה מוכנה.',
    update: 'עדכון',
    pageTitle: 'Pixel Dungeon Anthology: מהדורת רשת',
    readingSaves: 'קריאת המשחקים השמורים...',
    loadingImages: 'טעינת תמונות',
    imageProgress: 'התקדמות טעינת התמונות',
    retry: 'ניסיון נוסף',
    slow: 'זה נמשך זמן רב. אפשר להמשיך להמתין, או לרענן את הדף.',
    saveFailed: 'לא ניתן לשמור את המשחק. אם הדף ייסגר עכשיו, ההתקדמות תאבד.',
    saveFull:
      'השמירה נכשלה: האחסון של הדפדפן מלא. יש לפנות מקום. אין למחוק את נתוני האתר הזה, אחרת השמירות יאבדו.',
    close: 'סגירה',
    pageFailed: 'טעינת הדף נכשלה. כדאי לבדוק את החיבור ולנסות שוב.',
    newerSave:
      'השמירה הזו נכתבה על ידי גרסה חדשה יותר של המשחק. רעננו את הדף כדי לקבל את הגרסה האחרונה. השמירה שלכם לא שונתה. אם ההודעה עדיין מופיעה אחרי הרענון, נסו שוב מאוחר יותר.',
    refresh: 'רענון',
  },
  Failure: {
    openSavesDetail: 'הדפדפן לא הצליח לפתוח את מסד הנתונים של המשחקים השמורים.',
    saveSlowDetail: 'שמירת המשחק נמשכת זמן רב מדי.',
    seeConsole: 'הפרטים נמצאים בקונסולה של הדפדפן.',
    startFailed: 'הפעלת המשחק נכשלה. יש לרענן את הדף.',
    unsupported: 'הדפדפן הזה לא יכול להריץ את המשחק.',
    unsupportedDetail:
      'בדפדפן חסרות יכולות שהשמירה זקוקה להן (navigator.locks ו־IndexedDB). זה קורה כשהדפדפן ישן מדי, או כשהמשחק נפתח מכתובת http ברשת מקומית: יש להשתמש ב־https או ב־localhost.',
    tooOldDetail: 'הדפדפן הזה ישן מדי. יש לעדכן אותו או להשתמש בדפדפן אחר.',
    readSaves: 'לא ניתן לקרוא את המשחקים השמורים.',
    openElsewhere: 'המשחק כבר פתוח בלשונית אחרת. יש לסגור אותה, ואז ללחוץ על "ניסיון נוסף".',
    images: 'לא ניתן לטעון את התמונות. אם ניסיון נוסף לא עוזר, יש לרענן את הדף.',
    imagesDetail: 'תמונות שלא נטענו: {count} ({names}).',
    crashed: 'משהו השתבש במשחק. יש לרענן את הדף.',
    screen: 'משהו השתבש במסך. יש לרענן את הדף.',
    screenStart: 'לא ניתן להפעיל את המסך.',
    webgl2:
      'הדפדפן הזה לא יכול לפתוח WebGL2, ולכן אי אפשר לצייר את המבוך. יש להשתמש בדפדפן חדש יותר, או להפעיל האצת חומרה בהגדרות הדפדפן.',
    endRun: 'משהו השתבש בסיום הריצה. יש לרענן את הדף.',
    listSeparator: ', ',
  },
} satisfies Translation<typeof en, 'he'>;
