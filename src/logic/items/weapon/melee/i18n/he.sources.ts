// 每条עברית出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'MeleeWeapon.intro.plain': { own: '自译，未经母语者审校' },
  'MeleeWeapon.intro.upgraded': { own: '自译，未经母语者审校' },
  'MeleeWeapon.intro.degraded': { own: '自译，未经母语者审校' },
  'MeleeWeapon.intro.broken': { own: '自译，未经母语者审校' },
  'MeleeWeapon.damage': {
    from: ['remixed', 'MeleeWeapon_Info2a'],
    edits: [
      ['הנזק הממוצע שלה הוא %d נקודות לפגיעה.', 'הנזק הממוצע שלו הוא {damage} נקודות לפגיעה. '],
    ],
    reason: '对照英文通读后改正语法和用词',
  },
  'MeleeWeapon.typicalDamage': { own: '自译，未经母语者审校' },
  'MeleeWeapon.tooHeavy': { own: '自译，未经母语者审校' },
  'MeleeWeapon.balance.fast': { own: '自译，未经母语者审校' },
  'MeleeWeapon.balance.slow': { own: '自译，未经母语者审校' },
  'MeleeWeapon.balance.accurate': { own: '自译，未经母语者审校' },
  'MeleeWeapon.balance.inaccurate': { own: '自译，未经母语者审校' },
  'MeleeWeapon.balance.fastAccurate': { own: '自译，未经母语者审校' },
  'MeleeWeapon.balance.fastInaccurate': { own: '自译，未经母语者审校' },
  'MeleeWeapon.balance.slowAccurate': { own: '自译，未经母语者审校' },
  'MeleeWeapon.balance.slowInaccurate': { own: '自译，未经母语者审校' },
  'MeleeWeapon.balancedSpeed': { own: '自译，未经母语者审校' },
  'MeleeWeapon.balancedAccuracy': { own: '自译，未经母语者审校' },
  'MeleeWeapon.enchanted': {
    from: ['remixed', 'MeleeWeapon_Info5'],
    edits: [['זה מכושף.', 'יש עליו כישוף.']],
    reason: '对照英文通读后改正语法和用词',
  },
  'MeleeWeapon.encumbered': {
    from: ['remixed', 'MeleeWeapon_Info6a'],
    edits: [
      [
        'בגלל הכוח הלא מספק שלך, הדיוק והמהירות של ההתקפה שלך עם %s מופחתים.',
        '\n\nבגלל כוחך הלא מספיק, הדיוק והמהירות של ההתקפה שלך עם {name} נפגעים.',
      ],
    ],
    reason: '对照英文通读后改正语法和用词',
  },
  'MeleeWeapon.strong': {
    from: ['remixed', 'MissileWeapon_Info3'],
    edits: [
      [
        'בשל כוחך העודף, הנזק של התקפתך עם %s זה גדל.',
        '\n\nבגלל כוחך העודף, הנזק של ההתקפה שלך עם {name} גדל.',
      ],
    ],
    reason: '对照英文通读后改正语法和用词',
  },
  'MeleeWeapon.held': { own: '自译，未经母语者审校' },
  'MeleeWeapon.heldCursed': { own: '自译，未经母语者审校' },
  'MeleeWeapon.lurking': { own: '自译，未经母语者审校' },
  'BattleAxe.name': { own: '自译，未经母语者审校' },
  'BattleAxe.info': ['remixed', 'BattleAxe_Info'],
  'Dagger.name': { own: '自译，未经母语者审校' },
  'Dagger.info': { own: '自译，未经母语者审校' },
  'Glaive.name': ['remixed', 'Glaive_Name'],
  'Glaive.info': { own: '自译，未经母语者审校' },
  'Knuckles.name': { own: '自译，未经母语者审校' },
  'Knuckles.info': { own: '自译，未经母语者审校' },
  'Longsword.name': ['remixed', 'Longsword_Name'],
  'Longsword.info': { own: '自译，未经母语者审校' },
  'Mace.name': ['remixed', 'Mace_Name'],
  'Mace.info': {
    from: ['remixed', 'Mace_Info'],
    edits: [['ראש הברזל של נשק זה גורם נזק משמעותי.', 'ראש הברזל של הנשק הזה גורם נזק משמעותי.']],
    reason: '对照英文通读后改正语法和用词',
  },
  'Quarterstaff.name': { own: '自译，未经母语者审校' },
  'Quarterstaff.info': { own: '自译，未经母语者审校' },
  'ShortSword.selectWeapon': { own: '自译，未经母语者审校' },
  'ShortSword.reforged': { own: '自译，未经母语者审校' },
  'ShortSword.notBoomerang': { own: '自译，未经母语者审校' },
  'ShortSword.name': ['remixed', 'ShortSword_Name'],
  'ShortSword.info': { own: '自译，未经母语者审校' },
  'Spear.name': { own: '自译，未经母语者审校' },
  'Spear.info': ['remixed', 'Spear_Info'],
  'Sword.name': { own: '自译，未经母语者审校' },
  'Sword.info': { own: '自译，未经母语者审校' },
  'WarHammer.name': ['remixed', 'WarHammer_Name'],
  'WarHammer.info': {
    from: ['remixed', 'WarHammer_Info'],
    edits: [
      [
        'מעטות היצורים שיכולות לעמוד בפני המכה המוחצת של המסה האדירה הזו של עופרת ופלדה, אבל רק ההרפתקנים החזקים ביותר יכולים להשתמש בה ביעילות.',
        'מעטים היצורים שיכולים לעמוד בפני המכה המוחצת של הגוש האדיר הזה של עופרת ופלדה, אבל רק ההרפתקנים החזקים ביותר יכולים להשתמש בו ביעילות.',
      ],
    ],
    reason: '对照英文通读后改正语法和用词',
  },
} satisfies TranslationSources<typeof en>;
