// 每条עברית出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Armor.equipCursed': { own: '自译，未经母语者审校' },
  'Armor.identify': { own: '自译，未经母语者审校' },
  'Armor.broken': { own: '自译，未经母语者审校' },
  'Armor.incompatible': { own: '自译，未经母语者审校' },
  'Armor.enchanted': { own: '自译，未经母语者审校' },
  'Armor.absorb': { own: '自译，未经母语者审校' },
  'Armor.encumberedWorn': { own: '自译，未经母语者审校' },
  'Armor.encumberedUnworn': {
    from: ['remixed', 'Armor_Info3'],
    edits: [
      [
        'בגלל כוחך הלא מספיק, לבישת שריון זה תפחית את מהירות התנועה ואת יכולת ההגנה שלך.',
        '\n\nכוחך אינו מספיק, ולכן לבישת השריון הזה תפחית את מהירות התנועה ואת יכולת ההגנה שלך. ',
      ],
    ],
    reason: '对照英文通读后改正语法和用词',
  },
  'Armor.typical': { own: '自译，未经母语者审校' },
  'Armor.tooHeavy': { own: '自译，未经母语者审校' },
  'Armor.wearing': { own: '自译，未经母语者审校' },
  'Armor.wearingCursed': { own: '自译，未经母语者审校' },
  'Armor.lurking': { own: '自译，未经母语者审校' },
  'ClassArmor.lowHealth': { own: '自译，未经母语者审校' },
  'ClassArmor.notEquipped': {
    from: ['remixed', 'ClassArmor_NotEquipped'],
    edits: [
      [
        'אתה צריך ללבוש את השריון הזה כדי להשתמש בכוח המיוחד שלו!',
        'כדי להשתמש בכוח המיוחד של השריון הזה צריך ללבוש אותו!',
      ],
    ],
    reason: '改成不分性别、通顺的说法',
  },
  'ClassArmor.info': { own: '自译，未经母语者审校' },
  'ClothArmor.name': ['remixed', 'ClothArmor_Name'],
  'ClothArmor.info': ['remixed', 'ClothArmor_Desc'],
  'HuntressArmor.noEnemies': ['remixed', 'HuntressArmor_NoEnemies'],
  'HuntressArmor.notHuntress': ['remixed', 'HuntressArmor_NotHuntress'],
  'HuntressArmor.name': { own: '自译，未经母语者审校' },
  'HuntressArmor.info': { own: '自译，未经母语者审校' },
  'LeatherArmor.name': { own: '自译，未经母语者审校' },
  'LeatherArmor.info': { own: '自译，未经母语者审校' },
  'MageArmor.notMage': ['remixed', 'MageArmor_NotMage'],
  'MageArmor.name': ['remixed', 'MageArmor_Name'],
  'MageArmor.info': { own: '自译，未经母语者审校' },
  'MailArmor.name': { own: '自译，未经母语者审校' },
  'MailArmor.info': { own: '自译，未经母语者审校' },
  'PlateArmor.name': ['remixed', 'PlateArmor_Name'],
  'PlateArmor.info': {
    from: ['remixed', 'PlateArmor_Desc'],
    edits: [
      [
        'לוחות מתכת עצומים מחוברים יחד לחליפה המספקת הגנה ללא תחרות לכל הרפתקן חזק מספיק לשאת את משקלה המדהים.',
        'לוחות מתכת עצומים מחוברים יחד לחליפה שמספקת הגנה שאין שנייה לה לכל הרפתקן חזק מספיק לשאת את משקלה הכבד להדהים.',
      ],
    ],
    reason: '对照英文通读后改正语法和用词',
  },
  'RogueArmor.fov': { own: '自译，未经母语者审校' },
  'RogueArmor.notRogue': ['remixed', 'RogueArmor_NotRogue'],
  'RogueArmor.name': { own: '自译，未经母语者审校' },
  'RogueArmor.prompt': {
    from: ['remixed', 'RogueArmor_Prompt'],
    edits: [['בחר מיקום לקפוץ אליו', 'בחירת מקום לקפוץ אליו']],
    reason: '改成不分性别、通顺的说法',
  },
  'RogueArmor.info': { own: '自译，未经母语者审校' },
  'ScaleArmor.name': ['remixed', 'ScaleArmor_Name'],
  'ScaleArmor.info': { own: '自译，未经母语者审校' },
  'WarriorArmor.notWarrior': { own: '自译，未经母语者审校' },
  'WarriorArmor.name': ['remixed', 'WarriorArmor_Name'],
  'WarriorArmor.prompt': { own: '自译，未经母语者审校' },
  'WarriorArmor.info': {
    from: ['remixed', 'WarriorArmor_Desc'],
    edits: [
      [
        'למרות שהשריון הזה נראה כבד, הוא מאפשר ללוחם לבצע זינוק הירואי לעבר מיקום מטרה, ולנחות עם מכה שמממת את כל האויבים השכנים.',
        'אף שהשריון הזה נראה כבד, הוא מאפשר ללוחם לבצע זינוק הרואי אל מקום נבחר, ולנחות בחבטה שמהממת את כל האויבים הסמוכים.',
      ],
    ],
    reason: '对照英文通读后改正语法和用词',
  },
} satisfies TranslationSources<typeof en>;
