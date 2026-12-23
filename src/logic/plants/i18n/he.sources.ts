// 每条עברית出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Plant.info': { own: '自译，未经母语者审校' },
  'Plant.seedOf': { own: '自译，未经母语者审校' },
  'Dreamweed.name': { own: '自译，未经母语者审校' },
  'Dreamweed.desc': { own: '自译，未经母语者审校' },
  'Earthroot.name': { own: '自译，未经母语者审校' },
  'Earthroot.desc': { own: '自译，未经母语者审校' },
  'EarthrootArmor.name': { own: '自译，未经母语者审校' },
  'Fadeleaf.name': { own: '自译，未经母语者审校' },
  'Fadeleaf.desc': { own: '自译，未经母语者审校' },
  'Firebloom.name': ['remixed', 'Firebloom_Name'],
  'Firebloom.desc': {
    from: ['remixed', 'Firebloom_Desc'],
    edits: [['כאשר משהו נוגע בפרח אש, הוא פורץ בלהבות.', 'כשמשהו נוגע בפרח אש, הוא מתלקח בלהבות.']],
    reason: '对照英文通读后改正语法和用词',
  },
  'Icecap.name': { own: '自译，未经母语者审校' },
  'Icecap.desc': { own: '自译，未经母语者审校' },
  'Rotberry.name': { own: '自译，未经母语者审校' },
  'Rotberry.desc': { own: '自译，未经母语者审校' },
  'Rotberry.roar': { own: '自译，未经母语者审校' },
  'Sorrowmoss.name': { own: '自译，未经母语者审校' },
  'Sorrowmoss.desc': {
    from: ['remixed', 'Sorrowmoss_Desc'],
    edits: [
      [
        'סורומוס הוא פרח (לא טחב) עם עלי כותרת חדים כתער, מצופים ברעל קטלני.',
        'אזוב צער הוא פרח (לא אזוב) עם עלי כותרת חדים כתער, המצופים בארס קטלני.',
      ],
    ],
    reason: '术语统一',
  },
  'Sungrass.name': { own: '自译，未经母语者审校' },
  'Sungrass.desc': {
    from: ['remixed', 'Sungrass_Desc'],
    edits: [['סונגראס ידוע בסגולות הריפוי של מיציו.', 'עשב השמש ידוע בסגולות הריפוי של שרפו.']],
    reason: '术语统一',
  },
  'SungrassHealth.name': { own: '自译，未经母语者审校' },
} satisfies TranslationSources<typeof en>;
