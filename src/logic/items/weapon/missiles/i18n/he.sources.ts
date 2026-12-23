// 每条עברית出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Boomerang.name': { own: '自译，未经母语者审校' },
  'Boomerang.info': { own: '自译，未经母语者审校' },
  'CurareDart.name': { own: '自译，未经母语者审校' },
  'CurareDart.info': { own: '自译，未经母语者审校' },
  'Dart.name': ['remixed', 'Dart_Name'],
  'Dart.info': { own: '自译，未经母语者审校' },
  'IncendiaryDart.name': { own: '自译，未经母语者审校' },
  'IncendiaryDart.info': { own: '自译，未经母语者审校' },
  'Javelin.name': ['remixed', 'Javelin_Name'],
  'Javelin.info': { own: '自译，未经母语者审校' },
  'MissileWeapon.title': {
    from: ['remixed', 'MissileWeapon_Missiles'],
    edits: [['נשק לטווח רחוק', 'נשק טווח']],
    reason: '术语统一',
  },
  'MissileWeapon.yes': { own: '自译，未经母语者审校' },
  'MissileWeapon.no': {
    from: ['remixed', 'MissileWeapon_No'],
    edits: [['לא, החלפתי את דעתי', 'לא, שיניתי את דעתי']],
    reason: '改成不分性别、通顺的说法',
  },
  'MissileWeapon.sure': {
    from: ['remixed', 'MissileWeapon_Sure'],
    edits: [['האם אתה באמת רוצה לצייד את זה כנשק קרוב?', 'באמת להצטייד בזה כנשק קרב?']],
    reason: '改成不分性别、通顺的说法',
  },
  'MissileWeapon.average': { own: '自译，未经母语者审校' },
  'MissileWeapon.encumbered': {
    from: ['remixed', 'MeleeWeapon_Info6a'],
    edits: [
      [
        'בגלל הכוח הלא מספק שלך, הדיוק והמהירות של ההתקפה שלך עם %s מופחתים.',
        'בגלל כוחך הלא מספיק, הדיוק והמהירות של ההתקפה שלך עם {name} נפגעים.',
      ],
    ],
    reason: '对照英文通读后改正语法和用词',
  },
  'MissileWeapon.strong': {
    from: ['remixed', 'MissileWeapon_Info3'],
    edits: [
      [
        'בשל כוחך העודף, הנזק של התקפתך עם %s זה גדל.',
        'בגלל כוחך העודף, הנזק של ההתקפה שלך עם {name} גדל.',
      ],
    ],
    reason: '对照英文通读后改正语法和用词',
  },
  'MissileWeapon.held': { own: '自译，未经母语者审校' },
  'Shuriken.name': ['remixed', 'Shuriken_Name'],
  'Shuriken.info': { own: '自译，未经母语者审校' },
  'Tamahawk.name': ['remixed', 'Tamahawk_Name'],
  'Tamahawk.info': { own: '自译，未经母语者审校' },
} satisfies TranslationSources<typeof en>;
