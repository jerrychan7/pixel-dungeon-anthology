// 每条العربية出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'CorpseDust.name': ['shattered', 'items.quest.corpsedust.name'],
  'CorpseDust.info': { own: '自译，未经母语者审校' },
  'DarkGold.name': ['shattered', 'items.quest.darkgold.name'],
  'DarkGold.info': {
    from: ['shattered', 'items.quest.darkgold.desc'],
    edits: [
      [
        'يُطلق على هذا المعدن اسم الداكن ليس بسبب لونه (فهو لا يختلف عن الذهب العادي), ولكن لأنه يذوب تحت ضوء النهار, مما يجعله عديم الفائدة على السطح.',
        'سمي هذا المعدن داكنًا لا بسبب لونه (فهو لا يختلف عن الذهب العادي)، بل لأنه يذوب تحت ضوء النهار، فيصير بلا نفع على السطح.',
      ],
    ],
    reason: '对照英文改正拼写、标点和写法',
  },
  'DriedRose.name': ['shattered', 'items.artifacts.driedrose.name'],
  'DriedRose.info': { own: '自译，未经母语者审校' },
  'DwarfToken.name': ['shattered', 'items.quest.dwarftoken.name'],
  'DwarfToken.info': {
    from: ['shattered', 'items.quest.dwarftoken.desc_old'],
    edits: [
      [
        'يحمل العديد من الأقزام وبعض مخلوقاتهم الأكبر حجمًا هذه القطع المعدنية الصغيرة ذات الغرض غير المعروف. ربما تكون مجوهرات أو ربما نوعًا من بطاقات الهوية. الأقزام شعب غريب.',
        'يحمل كثير من الأقزام وبعض مخلوقاتهم الأكبر هذه القطع المعدنية الصغيرة المجهولة الغرض. ربما هي حلي أو نوع من بطاقات الهوية. الأقزام قوم غريبو الأطوار.',
      ],
    ],
    reason: '对照英文改正拼写、标点和写法',
  },
  'PhantomFish.name': { own: '自译，未经母语者审校' },
  'PhantomFish.invisible': {
    from: ['shattered', 'items.food.frozencarpaccio.invis'],
    edits: [['ترى يديك تتحولان إلى غير مرئيتين!', 'ترى يديك تختفيان عن الأنظار!']],
    reason: '对照英文通读后改正语法和用词',
  },
  'PhantomFish.info': { own: '自译，未经母语者审校' },
  'Pickaxe.noVein': { own: '自译，未经母语者审校' },
  'Pickaxe.name': ['shattered', 'items.quest.pickaxe.name'],
  'Pickaxe.info': { own: '自译，未经母语者审校' },
  'RatSkull.name': {
    from: ['shattered', 'items.trinkets.ratskull.name'],
    edits: [['جمجمة فأر', 'جمجمة جرذ عملاق']],
    reason: '原译意思有误，按英文改正',
  },
  'RatSkull.info': {
    from: ['remixed', 'RatSkull_Info'],
    edits: [
      [
        'قد يكون غنيمة صيد لطيفة، لكن رائحته كريهة جداً لدرجة لا يمكن تعليقها على الحائط.',
        'قد تكون تذكار صيد لطيفًا، لكن رائحتها أكره من أن تعلق على الحائط.',
      ],
    ],
    reason: '对照英文通读后改正语法和用词',
  },
} satisfies TranslationSources<typeof en>;
