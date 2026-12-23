// 每条עברית出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Bee.name': {
    from: ['remixed', 'Bee_Name'],
    edits: [['דבורה', 'דבורה זהובה']],
    reason: 'golden bee 只译成“蜜蜂”，漏掉“金色”',
  },
  'Bee.desc': { own: '自译，未经母语者审校' },
  'Blacksmith.name': { own: '自译，未经母语者审校' },
  'Blacksmith.gold1': {
    from: ['remixed', 'Blacksmith_Gold1'],
    edits: [
      [
        'היי, בן אדם! רוצה להיות מועיל, אה? קח את המעדר הזה ותחפור לי קצת _עפרת זהב אפלה_, _15 חתיכות_ יספיקו. למה אתה מתכוון, איך אני אשלם? אתה חמדן... בסדר, בסדר, אין לי כסף לשלם, אבל אני יכול לעשות עבודת נפחות בשבילך. תחשיב את עצמך בר מזל, אני הנפח היחיד בסביבה.',
        'היי, בן אדם! רוצה להביא תועלת, אה? הנה המעדר, צריך לחצוב לי קצת _עפרת זהב אפלה_, _15 חתיכות_ יספיקו. מה זאת אומרת איך אשלם? איזו חמדנות...\nטוב, טוב, אין לי כסף לשלם, אבל אני יכול לעשות בשבילך עבודת נפחות. מזל גדול, אני הנפח היחיד בסביבה.',
      ],
    ],
    reason: '改成不分性别、通顺的说法',
  },
  'Blacksmith.blood1': { own: '自译，未经母语者审校' },
  'Blacksmith.noPickaxe': { own: '自译，未经母语者审校' },
  'Blacksmith.gold2': {
    from: ['remixed', 'Blacksmith_Txt3'],
    edits: [
      [
        'עופרת זהב כהה. 15 חתיכות. ברצינות, זה כזה קשה?',
        'עפרת זהב אפלה. 15 חתיכות. ברצינות, זה כזה קשה?',
      ],
    ],
    reason: '来源写成 עופרת（铅），应为 עפרה（矿石）',
  },
  'Blacksmith.blood2': { own: '自译，未经母语者审校' },
  'Blacksmith.completed': {
    from: ['remixed', 'Blacksmith_Completed'],
    edits: [['אוי, חזרת... עדיף מאוחר מאשר אף פעם.', 'אוי, חזרת... מוטב מאוחר מלעולם לא.']],
    reason: '改成不分性别、通顺的说法',
  },
  'Blacksmith.getLost': { own: '自译，未经母语者审校' },
  'Blacksmith.looksBetter': {
    from: ['remixed', 'Blacksmith_LooksBetter'],
    edits: [['ה%s שלך נראה הרבה יותר טוב עכשיו', 'הפריט בהחלט נראה טוב יותר עכשיו: {item}']],
    reason: '对照英文通读后改正语法和用词',
  },
  'Blacksmith.differentItems': {
    from: ['remixed', 'Blacksmith_Verify1'],
    edits: [
      [
        'בחר 2 פריטים שונים, לא את אותו פריט פעמיים!',
        'צריך לבחור 2 פריטים שונים, לא את אותו פריט פעמיים!',
      ],
    ],
    reason: '改成不分性别、通顺的说法',
  },
  'Blacksmith.sameType': { own: '自译，未经母语者审校' },
  'Blacksmith.identify': { own: '自译，未经母语者审校' },
  'Blacksmith.cursed': ['remixed', 'Blacksmith_Verify4'],
  'Blacksmith.junk': { own: '自译，未经母语者审校' },
  'Blacksmith.cannotReforge': {
    from: ['remixed', 'Blacksmith_Verify6'],
    edits: [['אני לא יכול לשחזר את הפריטים האלה!', 'אני לא יכול לחשל מחדש את הפריטים האלה!']],
    reason: 'reforge 译成“恢复/还原”(לשחזר)',
  },
  'Blacksmith.desc': {
    from: ['remixed', 'Blacksmith_Desc'],
    edits: [
      [
        'נפח הטרול הזה נראה כמו שכל הטרולים נראים: הוא גבוה ורזה, ועורו דומה לאבן הן בצבע והן במרקם. נפח הטרול מתעסק עם כלים קטנים באופן לא פרופורציונלי.',
        'נפח הטרול הזה נראה כמו כל הטרולים: גבוה ורזה, ועורו דומה לאבן בצבעו ובמרקמו. הוא מתעסק בכלים קטנים באופן לא פרופורציונלי.',
      ],
    ],
    reason: '术语统一',
  },
  'Ghost.name': { own: '自译，未经母语者审校' },
  'Ghost.defenseVerb': {
    from: ['remixed', 'Ghost_Defense'],
    edits: [['התחמק', 'חמיקה']],
    reason: '改成不分性别、通顺的说法',
  },
  'Ghost.desc': {
    from: ['remixed', 'Ghost_Desc'],
    edits: [
      [
        'הרוח בקושי נראית. זה נראה כמו כתם חסר צורה של אור חלש עם פנים עצובות.',
        'רוח הרפאים נראית בקושי. היא נראית ככתם חסר צורה של אור חלוש עם פנים עצובות.',
      ],
    ],
    reason: '对照英文通读后改正语法和用词',
  },
  'Ghost.rose1': {
    from: ['remixed', 'Ghost_Rose1'],
    edits: [
      [
        'שלום הרפתקן... פעם הייתי כמוך - חזק ובטוח... ועכשיו אני מת... אבל אני לא יכול לעזוב את המקום הזה... לא עד שיהיה לי את _הוורד היבש_ שלי... זה מאוד חשוב לי... איזה מפלצת גנבה אותו מגופתי...',
        'שלום לך... פעם הייתי כמוך - עם כוח וביטחון... ועכשיו אני מת... אבל אין לי אפשרות לעזוב את המקום הזה... לא בלי _הוורד היבש_ שלי... הוא חשוב לי מאוד... איזו מפלצת גנבה אותו מגופתי...',
      ],
    ],
    reason: '改成不分性别、通顺的说法',
  },
  'Ghost.rose2': { own: '自译，未经母语者审校' },
  'Ghost.rose3': {
    from: ['remixed', 'WndSadGhost_Rose'],
    edits: [
      [
        'כן! כן!!! זה מה שצריך! בבקשה, תן לי את זה! ואתה יכול לקחת אחד מהפריטים האלה, אולי יהיו שימושיים לך במסע...',
        'כן! כן!!! זהו זה! אפשר לקבל אותו, בבקשה? ואפשר לקחת אחד מהפריטים האלה, אולי הם יועילו במסע שלך...',
      ],
    ],
    reason: '改成不分性别、通顺的说法',
  },
  'Ghost.rat1': {
    from: ['remixed', 'Ghost_Rat1'],
    edits: [
      [
        'שלום הרפתקן... פעם הייתי כמוך - חזק ובטוח... ועכשיו אני מת... אבל אני לא יכול לעזוב את המקום הזה... לא עד שאנקום... הרוג את _העכברוש המסריח_, שלקח את חיי...',
        'שלום לך... פעם הייתי כמוך - עם כוח וביטחון... ועכשיו אני מת... אבל אין לי אפשרות לעזוב את המקום הזה... לא לפני שאנקום... צריך להרוג את _החולדה המצחינה_ שנטלה את חיי...',
      ],
    ],
    reason: '改成不分性别、通顺的说法',
  },
  'Ghost.rat2': { own: '自译，未经母语者审校' },
  'Ghost.rat3': {
    from: ['remixed', 'WndSadGhost_Rat'],
    edits: [
      [
        'כן! היצור המכוער הובס ולבסוף אוכל לנוח... אנא קח אחד מהפריטים האלה, אולי הם יועילו לך במסע שלך...',
        'כן! היצור המכוער הובס ואוכל סוף סוף לנוח... אפשר לקחת אחד מהפריטים האלה, אולי הם יועילו במסע שלך...',
      ],
    ],
    reason: '改成不分性别、通顺的说法',
  },
  'Ghost.curse1': { own: '自译，未经母语者审校' },
  'Ghost.curse2': { own: '自译，未经母语者审校' },
  'Ghost.yes': { own: '自译，未经母语者审校' },
  'Ghost.no': { own: '自译，未经母语者审校' },
  'Ghost.weapon': { own: '自译，未经母语者审校' },
  'Ghost.armor': { own: '自译，未经母语者审校' },
  'Ghost.farewell': { own: '自译，未经母语者审校' },
  'Imp.name': ['remixed', 'ImpShopkeeper_Name'],
  'Imp.defenseVerb': {
    from: ['remixed', 'Ghost_Defense'],
    edits: [['התחמק', 'חמיקה']],
    reason: '改成不分性别、通顺的说法',
  },
  'Imp.desc': { own: '自译，未经母语者审校' },
  'Imp.golems1': { own: '自译，未经母语者审校' },
  'Imp.monks1': { own: '自译，未经母语者审校' },
  'Imp.golems2': { own: '自译，未经母语者审校' },
  'Imp.monks2': { own: '自译，未经母语者审校' },
  'Imp.cya': ['remixed', 'Imp_Cya'],
  'Imp.hey': { own: '自译，未经母语者审校' },
  'Imp.message': {
    from: ['remixed', 'WndImp_Message'],
    edits: [
      [
        'הו כן! אתה הגיבור שלי! בנוגע לגמול שלך, אין לי מזומן איתי כרגע, אבל יש לי משהו טוב יותר בשבילך. זו טבעת ירושה משפחתית: סבא שלי לקח אותה מאצבעו של פלדין מת.',
        'הו כן! איזו גבורה!\nבנוגע לגמול, אין עליי מזומן כרגע, אבל יש לי משהו טוב יותר בשבילך. זו טבעת שעוברת אצלנו במשפחה: סבא שלי לקח אותה מאצבעו של פלדין מת.',
      ],
    ],
    reason: '改成不分性别、通顺的说法',
  },
  'Imp.reward': {
    from: ['remixed', 'WndImp_Reward'],
    edits: [['קח את הטבעת', 'לקחת את הטבעת']],
    reason: '改成不分性别、通顺的说法',
  },
  'ImpShopkeeper.greetings': { own: '自译，未经母语者审校' },
  'ImpShopkeeper.name': ['remixed', 'ImpShopkeeper_Name'],
  'ImpShopkeeper.desc': { own: '自译，未经母语者审校' },
  'MirrorImage.name': ['remixed', 'MirrorImage_Name'],
  'MirrorImage.desc': { own: '自译，未经母语者审校' },
  'RatKing.name': { own: '自译，未经母语者审校' },
  'RatKing.notSleeping': ['remixed', 'RatKing_Info1'],
  'RatKing.nonsense': {
    from: ['remixed', 'RatKing_Info2'],
    edits: [
      [
        'מה זה? אין לי זמן לשטויות האלה. הממלכה שלי לא תשלוט בעצמה!',
        'מה יש? אין לי זמן לשטויות האלה. הממלכה שלי לא תשלוט בעצמה!',
      ],
    ],
    reason: '对照英文通读后改正语法和用词',
  },
  'RatKing.desc': { own: '自译，未经母语者审校' },
  'Shopkeeper.name': ['remixed', 'Shopkeeper_Name'],
  'Shopkeeper.desc': { own: '自译，未经母语者审校' },
  'Wandmaker.name': { own: '自译，未经母语者审校' },
  'Wandmaker.defenseVerb': {
    from: ['remixed', 'WandMaker_Defense'],
    edits: [['נבלע', 'ספיגה']],
    reason: '改成不分性别、通顺的说法',
  },
  'Wandmaker.desc': {
    from: ['remixed', 'WandMaker_Desc'],
    edits: [
      [
        'הזקן החזק הזה נראה מעט מבולבל. הוא מוגן על ידי מגן קסום.',
        'האדון הזקן והחסון הזה נראה מעט מבולבל. מגן קסום שומר עליו.',
      ],
    ],
    reason: '对照英文通读后改正语法和用词',
  },
  'Wandmaker.message': { own: '自译，未经母语者审校' },
  'Wandmaker.battle': ['remixed', 'WndWandmaker_Battle'],
  'Wandmaker.nonBattle': { own: '自译，未经母语者审校' },
  'Wandmaker.farewell': { own: '自译，未经母语者审校' },
  'Wandmaker.berry1': { own: '自译，未经母语者审校' },
  'Wandmaker.berry2': { own: '自译，未经母语者审校' },
  'Wandmaker.dust1': { own: '自译，未经母语者审校' },
  'Wandmaker.dust2': { own: '自译，未经母语者审校' },
  'Wandmaker.fish1': { own: '自译，未经母语者审校' },
  'Wandmaker.fish2': { own: '自译，未经母语者审校' },
} satisfies TranslationSources<typeof en>;
