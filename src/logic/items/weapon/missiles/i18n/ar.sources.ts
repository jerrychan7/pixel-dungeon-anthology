// 每条العربية出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Boomerang.name': ['shattered', 'items.weapon.missiles.boomerang.name'],
  'Boomerang.info': {
    from: ['shattered', 'items.weapon.missiles.boomerang.desc'],
    edits: [
      [
        'عند رميه نحو العدو, سيعود هذا المقذيف الخشبي المفلطح إلى يد الرامي.',
        'عند رميه نحو العدو يعود هذا المقذوف الخشبي المسطح المنحني إلى يد راميه.',
      ],
    ],
    reason: '对照英文通读后改正语法和用词',
  },
  'CurareDart.name': { own: '自译，未经母语者审校' },
  'CurareDart.info': { own: '自译，未经母语者审校' },
  'Dart.name': ['shattered', 'items.weapon.missiles.darts.dart.name'],
  'Dart.info': { own: '自译，未经母语者审校' },
  'IncendiaryDart.name': ['shattered', 'items.weapon.missiles.darts.incendiarydart.name'],
  'IncendiaryDart.info': {
    from: ['remixed', 'IncendiaryDart_Info'],
    edits: [
      [
        'يُصمَّم سنّ كل من هذه السهام ليغرس في هدفه، بينما تنفجر المركبات غير المستقرة المربوطة بطوله في ألسنة لهبٍ باهرة.',
        'صمم سن كل من هذه السهام ليثبتها في الهدف، بينما تنفجر المركبات غير المستقرة المربوطة على طولها لهبًا ساطعًا.',
      ],
    ],
    reason: '对照英文通读后改正语法和用词',
  },
  'Javelin.name': ['shattered', 'items.weapon.missiles.javelin.name'],
  'Javelin.info': { own: '自译，未经母语者审校' },
  'MissileWeapon.title': { own: '自译，未经母语者审校' },
  'MissileWeapon.yes': {
    from: ['shattered', 'items.artifacts.chaliceofblood.yes'],
    edits: [['نعم, أنا أعرف ما أفعله', 'نعم، أنا أعرف ما أفعله']],
    reason: '对照英文改正拼写、标点和写法',
  },
  'MissileWeapon.no': {
    from: ['shattered', 'items.artifacts.chaliceofblood.no'],
    edits: [['لا لقد غيرت راي', 'لا، لقد غيرت رأيي']],
    reason: '对照英文改正拼写、标点和写法',
  },
  'MissileWeapon.sure': {
    from: ['remixed', 'MissileWeapon_Sure'],
    edits: [['هل تريد حقًا تجهيزه كسلاح قتال قريب؟', 'هل تريد حقًا تجهيزه سلاحًا للقتال القريب؟']],
    reason: '对照英文改正拼写、标点和写法',
  },
  'MissileWeapon.average': { own: '自译，未经母语者审校' },
  'MissileWeapon.encumbered': {
    from: ['remixed', 'MissileWeapon_Info2'],
    edits: [
      [
        'بسبب قوتك غير الكافية، تتناقص دقة وسرعة هجومك بهذا %s.',
        'تقل دقة هجومك وسرعته بهذا السلاح ({name}) لأن قوتك غير كافية.',
      ],
    ],
    reason: '对照英文通读后改正语法和用词',
  },
  'MissileWeapon.strong': {
    from: ['remixed', 'MissileWeapon_Info3'],
    edits: [
      [
        'بسبب قوتك الزائدة، يزداد ضرر هجومك بـ %s.',
        'يزداد ضرر هجومك بهذا السلاح ({name}) بفضل فائض قوتك.',
      ],
    ],
    reason: '对照英文通读后改正语法和用词',
  },
  'MissileWeapon.held': { own: '自译，未经母语者审校' },
  'Shuriken.name': ['shattered', 'items.weapon.missiles.shuriken.name'],
  'Shuriken.info': { own: '自译，未经母语者审校' },
  'Tamahawk.name': ['remixed', 'Tamahawk_Name'],
  'Tamahawk.info': { own: '自译，未经母语者审校' },
} satisfies TranslationSources<typeof en>;
