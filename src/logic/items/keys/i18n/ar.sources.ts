// 每条العربية出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'GoldenKey.name': ['shattered', 'items.keys.goldenkey.name'],
  'GoldenKey.info': {
    from: ['remixed', 'GoldenKey_Info'],
    edits: [
      [
        'الشقوق الموجودة على هذا المفتاح الذهبي دقيقة ومعقدة. ربما يستطيع فتح قفل صندوق ما؟',
        'أسنان هذا المفتاح الذهبي دقيقة ومعقدة. لعله يفتح قفل أحد الصناديق؟',
      ],
    ],
    reason: '对照英文通读后改正语法和用词',
  },
  'IronKey.fromDepth': { own: '自译，未经母语者审校' },
  'IronKey.name': ['shattered', 'items.keys.ironkey.name'],
  'IronKey.info': {
    from: ['shattered', 'items.keys.ironkey.desc'],
    edits: [
      [
        'الثلمات الموجودة على هذا المفتاح الحديدي القديم مهترئة جيدًا; وحبل الجلد الخاص به متهالك بفعل الزمن. أي باب قد يفتح?',
        'تآكلت أسنان هذا المفتاح الحديدي العتيق، واهترأ رباطه الجلدي مع الزمن. أي باب يا ترى يفتح؟',
      ],
    ],
    reason: '对照英文改正拼写、标点和写法',
  },
  'SkeletonKey.name': ['shattered', 'items.artifacts.skeletonkey.name'],
  'SkeletonKey.info': {
    from: ['remixed', 'SkeletonKey_Info'],
    edits: [
      [
        'هذا المفتاح يبدو جاداً: رأسه على شكل جمجمة. على الأرجح يمكنه فتح باب جاد.',
        'يبدو هذا المفتاح ذا شأن: رأسه على شكل جمجمة. لعله يفتح بابًا مهمًا.',
      ],
    ],
    reason: 'serious 直译成“认真/严肃的门”（جاد），读起来不通',
  },
} satisfies TranslationSources<typeof en>;
