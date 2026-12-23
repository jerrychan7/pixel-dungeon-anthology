// 每条עברית出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'ChargrilledMeat.name': { own: '自译，未经母语者审校' },
  'ChargrilledMeat.info': { own: '自译，未经母语者审校' },
  'Food.eaten': ['remixed', 'Food_Message'],
  'Food.name': { own: '自译，未经母语者审校' },
  'Food.info': {
    from: ['remixed', 'Ration_Info'],
    edits: [
      [
        'אין כאן שום דבר מפואר: בשר מיובש, כמה ביסקוויטים — דברים כאלה.',
        'אין כאן שום דבר מפואר: בשר מיובש, כמה ביסקוויטים - דברים כאלה.',
      ],
    ],
    reason: '对照英文改正拼写、标点和写法',
  },
  'FrozenCarpaccio.name': { own: '自译，未经母语者审校' },
  'FrozenCarpaccio.invisible': { own: '自译，未经母语者审校' },
  'FrozenCarpaccio.harden': { own: '自译，未经母语者审校' },
  'FrozenCarpaccio.refresh': ['remixed', 'FrozenCarpaccio_Info3'],
  'FrozenCarpaccio.better': { own: '自译，未经母语者审校' },
  'FrozenCarpaccio.info': { own: '自译，未经母语者审校' },
  'MysteryMeat.name': { own: '自译，未经母语者审校' },
  'MysteryMeat.eaten': { own: '自译，未经母语者审校' },
  'MysteryMeat.hot': { own: '自译，未经母语者审校' },
  'MysteryMeat.legs': {
    from: ['remixed', 'MysteryMeat_Info2'],
    edits: [['אתה לא מרגיש את הרגליים שלך!', 'אין תחושה ברגליים!']],
    reason: '改成不分性别、通顺的说法',
  },
  'MysteryMeat.notWell': { own: '自译，未经母语者审校' },
  'MysteryMeat.stuffed': { own: '自译，未经母语者审校' },
  'MysteryMeat.info': { own: '自译，未经母语者审校' },
  'OverpricedRation.name': ['remixed', 'OverpricedRation_Name'],
  'OverpricedRation.eaten': { own: '自译，未经母语者审校' },
  'OverpricedRation.info': ['remixed', 'OverpricedRation_Info'],
  'Pasty.name': ['remixed', 'Pasty_Name'],
  'Pasty.info': {
    from: ['remixed', 'Pasty_Info'],
    edits: [
      [
        'זהו מאפה בשר קורנישי אותנטי עם מילוי מסורתי של בשר בקר ותפוחי אדמה.',
        'זהו מאפה בשר קורנישי אותנטי במילוי מסורתי של בקר ותפוחי אדמה.',
      ],
    ],
    reason: '对照英文通读后改正语法和用词',
  },
} satisfies TranslationSources<typeof en>;
