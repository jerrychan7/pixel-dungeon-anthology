// 每条עברית出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Scroll.blinded': { own: '自译，未经母语者审校' },
  'Scroll.unknownName': { own: '自译，未经母语者审校' },
  'Scroll.unknownInfo': {
    from: ['remixed', 'Scroll_Info'],
    edits: [
      [
        'המגילה הזו מכוסה בכתב בלתי ניתן לפענוח, ונושאת כותרת של רונה %s. מי יודע מה יקרה כשיקראו אותה בקול רם?',
        'הקלף הזה מכוסה בכתב שאין אפשרות לפענח, וכותרתו היא הרונה {rune}. מי יודע מה יקרה כשיקראו אותה בקול רם?',
      ],
    ],
    reason: '对照英文通读后改正语法和用词',
  },
  'InventoryScroll.warning': { own: '自译，未经母语者审校' },
  'InventoryScroll.yes': { own: '自译，未经母语者审校' },
  'InventoryScroll.no': ['remixed', 'InventoryScroll_No'],
  'InventoryScroll.title': {
    from: ['remixed', 'Carcass_SelectItem'],
    edits: [['בחר פריט', 'בחירת פריט']],
    reason: '改成不分性别、通顺的说法',
  },
  'ScrollOfChallenge.name': { own: '自译，未经母语者审校' },
  'ScrollOfChallenge.roar': {
    from: ['remixed', 'ScrollOfChallenge_Info1'],
    edits: [
      ['הגליל משמיע שאגה מאתגרת המהדהדת בכל המבוך!', 'המגילה משמיעה שאגה מתגרה המהדהדת בכל המבוך!'],
    ],
    reason: '术语统一',
  },
  'ScrollOfChallenge.info': {
    from: ['remixed', 'ScrollOfChallenge_Info'],
    edits: [
      [
        'כאשר נקרא בקול, מגילה זו תשחרר שאגה מאתגרת שתעיר את כל המפלצות ותתריע אותן למיקום הקורא.',
        'כשקוראים אותה בקול, המגילה הזו משחררת שאגה מתגרה שתעיר את כל המפלצות ותגלה להן היכן הקורא.',
      ],
    ],
    reason: '对照英文通读后改正语法和用词',
  },
  'ScrollOfEnchantment.glows': { own: '自译，未经母语者审校' },
  'ScrollOfEnchantment.name': { own: '自译，未经母语者审校' },
  'ScrollOfEnchantment.title': { own: '自译，未经母语者审校' },
  'ScrollOfEnchantment.info': { own: '自译，未经母语者审校' },
  'ScrollOfIdentify.name': ['remixed', 'ScrollOfIdentify_Name'],
  'ScrollOfIdentify.title': { own: '自译，未经母语者审校' },
  'ScrollOfIdentify.itIs': { own: '自译，未经母语者审校' },
  'ScrollOfIdentify.info': {
    from: ['remixed', 'ScrollOfIdentify_Info'],
    edits: [
      ['חושף לצמיתות את כל הסודות של פריט בודד.', 'חושפת לצמיתות את כל סודותיו של פריט אחד.'],
    ],
    reason: '对照英文通读后改正语法和用词',
  },
  'ScrollOfLullaby.name': { own: '自译，未经母语者审校' },
  'ScrollOfLullaby.melody': ['remixed', 'ScrollOfLullaby_Info1'],
  'ScrollOfLullaby.one': { own: '自译，未经母语者审校' },
  'ScrollOfLullaby.many': ['remixed', 'ScrollOfLullaby_Info3'],
  'ScrollOfLullaby.info': { own: '自译，未经母语者审校' },
  'ScrollOfMagicMapping.layout': { own: '自译，未经母语者审校' },
  'ScrollOfMagicMapping.name': {
    from: ['remixed', 'ScrollOfMagicMapping_Name'],
    edits: [['מגילת מיפוי קסם', 'מגילת מיפוי הקסם']],
    reason: '对照英文通读后改正语法和用词',
  },
  'ScrollOfMagicMapping.info': { own: '自译，未经母语者审校' },
  'ScrollOfMirrorImage.name': { own: '自译，未经母语者审校' },
  'ScrollOfMirrorImage.info': {
    from: ['remixed', 'ScrollOfMirrorImage_Info'],
    edits: [
      [
        'הלחש על מגילה זו ייצור תאומים אשלייתיים של הקורא, שירדפו אחר אויביו.',
        'הלחש שעל המגילה הזו ייצור כפילים מדומים של הקורא, שירדפו אחר אויביו.',
      ],
    ],
    reason: '对照英文通读后改正语法和用词',
  },
  'ScrollOfPsionicBlast.name': { own: '自译，未经母语者审校' },
  'ScrollOfPsionicBlast.info': {
    from: ['remixed', 'ScrollOfPsionicBlast_Info'],
    edits: [
      [
        'מגילה זו מכילה אנרגיה הרסנית, שניתן לרתום אותה בכוח הנפש כדי להסב נזק עצום לכל היצורים בשדה הראייה. הבזק אור נלווה יעוור זמנית את כולם באזור ההשפעה, כולל קורא המגילה.',
        'המגילה הזו מכילה אנרגיה הרסנית, שאפשר לתעל בכוח הנפש כדי להסב נזק עצום לכל היצורים בשדה הראייה. הבזק אור נלווה יעוור זמנית את כל מי שבתחום ההשפעה, כולל קורא המגילה.',
      ],
    ],
    reason: '对照英文通读后改正语法和用词',
  },
  'ScrollOfRecharging.name': ['remixed', 'ScrollOfRecharging_Name'],
  'ScrollOfRecharging.nothing': { own: '自译，未经母语者审校' },
  'ScrollOfRecharging.info': { own: '自译，未经母语者审校' },
  'ScrollOfRecharging.charged.one': { own: '自译，未经母语者审校' },
  'ScrollOfRecharging.charged.two': { own: '自译，未经母语者审校' },
  'ScrollOfRecharging.charged.other': { own: '自译，未经母语者审校' },
  'ScrollOfRemoveCurse.cleansed': { own: '自译，未经母语者审校' },
  'ScrollOfRemoveCurse.notCleansed': { own: '自译，未经母语者审校' },
  'ScrollOfRemoveCurse.name': { own: '自译，未经母语者审校' },
  'ScrollOfRemoveCurse.info': {
    from: ['remixed', 'ScrollOfRemoveCurse_Info'],
    edits: [
      [
        'הכתובת על המגילה הזו תסיר מיד מהנשק, השריון, הטבעות והפריטים הנישאים של הקורא כל קסם רע שעלול למנוע מהלובש להסיר אותם.',
        'הלחש שעל המגילה הזו מסיר מיד מהנשק, מהשריון, מהטבעות ומהחפצים שברשות הקורא כל כישוף רע שעלול למנוע את הסרתם.',
      ],
    ],
    reason: '对照英文通读后改正语法和用词',
  },
  'ScrollOfTeleportation.teleported': { own: '自译，未经母语者审校' },
  'ScrollOfTeleportation.noTeleport': {
    from: ['remixed', 'ScrollOfTeleportation_NoTeleport'],
    edits: [
      [
        'אאורה קסומה חזקה של המקום הזה מונעת ממך לטלפורט!',
        'הילה קסומה חזקה במקום הזה מונעת את הטלפורט!',
      ],
    ],
    reason: '术语统一',
  },
  'ScrollOfTeleportation.name': { own: '自译，未经母语者审校' },
  'ScrollOfTeleportation.info': { own: '自译，未经母语者审校' },
  'ScrollOfTerror.name': { own: '自译，未经母语者审校' },
  'ScrollOfTerror.flash': { own: '自译，未经母语者审校' },
  'ScrollOfTerror.one': { own: '自译，未经母语者审校' },
  'ScrollOfTerror.many': {
    from: ['remixed', 'ScrollOfTerror_Info3'],
    edits: [
      [
        'המגילה פולטת הבזק בהיר של אור אדום והמפלצות נמלטות!',
        'המגילה פולטת הבזק מסנוור של אור אדום והמפלצות נמלטות!',
      ],
    ],
    reason: '对照英文通读后改正语法和用词',
  },
  'ScrollOfTerror.info': {
    from: ['remixed', 'ScrollOfTerror_Info'],
    edits: [
      [
        'הבזק של אור אדום ישתלט על כל היצורים בשדה הראייה שלך בפחד, והם יסתובבו ויברחו. תקיפת אויב בורח תסיר את ההשפעה.',
        'הבזק של אור אדום ימלא אימה את כל היצורים בשדה הראייה שלך, והם יסתובבו ויברחו. תקיפת אויב בורח תבטל את ההשפעה.',
      ],
    ],
    reason: '对照英文通读后改正语法和用词',
  },
  'ScrollOfUpgrade.looksBetter': {
    from: ['remixed', 'Blacksmith_LooksBetter'],
    edits: [['ה%s שלך נראה הרבה יותר טוב עכשיו', '{item} בהחלט נראה טוב יותר עכשיו']],
    reason: '对照英文通读后改正语法和用词',
  },
  'ScrollOfUpgrade.name': ['remixed', 'ScrollOfUpgrade_Name'],
  'ScrollOfUpgrade.title': {
    from: ['remixed', 'ScrollOfUpgrade_InvTitle'],
    edits: [['בחר פריט לשדרוג', 'בחירת פריט לשדרוג']],
    reason: '改成不分性别、通顺的说法',
  },
  'ScrollOfUpgrade.info': { own: '自译，未经母语者审校' },
  'ScrollOfWipeOut.blinded': { own: '自译，未经母语者审校' },
  'ScrollOfWipeOut.name': { own: '自译，未经母语者审校' },
  'ScrollOfWipeOut.info': { own: '自译，未经母语者审校' },
} satisfies TranslationSources<typeof en>;
