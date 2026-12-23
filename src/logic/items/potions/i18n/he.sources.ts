// 每条עברית出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Potion.harmfulTitle': { own: '自译，未经母语者审校' },
  'Potion.beneficialTitle': ['remixed', 'Potion_Beneficial'],
  'Potion.yes': { own: '自译，未经母语者审校' },
  'Potion.no': ['remixed', 'Potion_No'],
  'Potion.sureDrink': {
    from: ['remixed', 'Potion_SureDrink'],
    edits: [
      [
        'האם אתה בטוח שאתה רוצה לשתות את זה? ברוב המקרים כדאי לזרוק שיקויים כאלה על אויבים.',
        'לשתות את זה? ברוב המקרים כדאי לזרוק שיקויים כאלה על אויבים.',
      ],
    ],
    reason: '改成不分性别、通顺的说法',
  },
  'Potion.sureThrow': {
    from: ['remixed', 'Potion_SureThrow'],
    edits: [
      [
        'האם אתה בטוח שאתה רוצה לזרוק את זה? ברוב המקרים הגיוני לשתות את זה.',
        'לזרוק את זה? ברוב המקרים הגיוני לשתות אותו.',
      ],
    ],
    reason: '改成不分性别、通顺的说法',
  },
  'Potion.shatter': { own: '自译，未经母语者审校' },
  'Potion.unknownName': { own: '自译，未经母语者审校' },
  'Potion.unknownInfo': { own: '自译，未经母语者审校' },
  'Potion.colors.turquoise': { own: '自译，未经母语者审校' },
  'Potion.colors.crimson': { own: '自译，未经母语者审校' },
  'Potion.colors.azure': { own: '自译，未经母语者审校' },
  'Potion.colors.jade': ['remixed', 'Potion_Colors_3'],
  'Potion.colors.golden': { own: '自译，未经母语者审校' },
  'Potion.colors.magenta': { own: '自译，未经母语者审校' },
  'Potion.colors.charcoal': ['remixed', 'Potion_Colors_6'],
  'Potion.colors.ivory': { own: '自译，未经母语者审校' },
  'Potion.colors.amber': ['remixed', 'Potion_Colors_8'],
  'Potion.colors.bistre': { own: '自译，未经母语者审校' },
  'Potion.colors.indigo': { own: '自译，未经母语者审校' },
  'Potion.colors.silver': ['remixed', 'Potion_Colors_11'],
  'PotionOfExperience.name': ['remixed', 'PotionOfExperience_Name'],
  'PotionOfExperience.desc': { own: '自译，未经母语者审校' },
  'PotionOfFrost.name': { own: '自译，未经母语者审校' },
  'PotionOfFrost.desc': { own: '自译，未经母语者审校' },
  'PotionOfHealing.name': { own: '自译，未经母语者审校' },
  'PotionOfHealing.desc': { own: '自译，未经母语者审校' },
  'PotionOfHealing.apply': { own: '自译，未经母语者审校' },
  'PotionOfInvisibility.name': { own: '自译，未经母语者审校' },
  'PotionOfInvisibility.desc': {
    from: ['remixed', 'PotionOfInvisibility_Info'],
    edits: [
      [
        'שתיית שיקוי זה תהפוך אותך לבלתי נראה זמנית. בעודך בלתי נראה, אויבים לא יוכלו לראות אותך. תקיפת אויב, כמו גם שימוש במקל או מגילה מול עיניהם, יבטלו את האפקט.',
        'שתיית השיקוי הזה מעניקה היעלמות זמנית. כל עוד הגוף בלתי נראה, האויבים לא יכולים לראות אותו. תקיפת אויב, וכן שימוש בשרביט או במגילה לנגד עיניו, יבטלו את ההשפעה.',
      ],
    ],
    reason: '改成不分性别、通顺的说法',
  },
  'PotionOfInvisibility.apply': { own: '自译，未经母语者审校' },
  'PotionOfLevitation.name': { own: '自译，未经母语者审校' },
  'PotionOfLevitation.desc': { own: '自译，未经母语者审校' },
  'PotionOfLevitation.apply': { own: '自译，未经母语者审校' },
  'PotionOfLiquidFlame.name': ['remixed', 'PotionOfLiquidFlame_Name'],
  'PotionOfLiquidFlame.desc': { own: '自译，未经母语者审校' },
  'PotionOfMight.name': ['remixed', 'PotionOfMight_Name'],
  'PotionOfMight.apply': ['remixed', 'PotionOfMight_Apply'],
  'PotionOfMight.desc': { own: '自译，未经母语者审校' },
  'PotionOfMight.status': { own: '自译，未经母语者审校' },
  'PotionOfMindVision.name': { own: '自译，未经母语者审校' },
  'PotionOfMindVision.desc': { own: '自译，未经母语者审校' },
  'PotionOfMindVision.others': { own: '自译，未经母语者审校' },
  'PotionOfMindVision.alone': {
    from: ['remixed', 'PotionOfMindVision_Apply2'],
    edits: [
      [
        'משהו אומר לך שאתה היצור החי היחיד ברמה זו כרגע.',
        'משהו אומר לך שאין כרגע איש מלבדך בקומה הזו.',
      ],
    ],
    reason: '改成不分性别、通顺的说法',
  },
  'PotionOfParalyticGas.name': { own: '自译，未经母语者审校' },
  'PotionOfParalyticGas.desc': { own: '自译，未经母语者审校' },
  'PotionOfPurity.name': { own: '自译，未经母语者审校' },
  'PotionOfPurity.desc': { own: '自译，未经母语者审校' },
  'PotionOfPurity.freshness': { own: '自译，未经母语者审校' },
  'PotionOfPurity.noSmell': {
    from: ['remixed', 'PotionOfPurity_NoSmell'],
    edits: [['הפסקת להרגיש ריחות!', 'כל הריחות נעלמו!']],
    reason: '改成不分性别、通顺的说法',
  },
  'PotionOfStrength.name': { own: '自译，未经母语者审校' },
  'PotionOfStrength.desc': { own: '自译，未经母语者审校' },
  'PotionOfStrength.apply': ['remixed', 'PotionOfMight_Apply'],
  'PotionOfStrength.status': { own: '自译，未经母语者审校' },
  'PotionOfToxicGas.name': { own: '自译，未经母语者审校' },
  'PotionOfToxicGas.desc': { own: '自译，未经母语者审校' },
} satisfies TranslationSources<typeof en>;
