// 每条العربية出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Keyring.name': ['remixed', 'Keyring_Name'],
  'Keyring.info': { own: '自译，未经母语者审校' },
  'ScrollHolder.name': ['shattered', 'items.bags.scrollholder.name'],
  'ScrollHolder.info': {
    from: ['remixed', 'ScrollHolder_Info'],
    edits: [
      [
        'يمكنك وضع أي عدد من اللفائف في هذه الحاوية الأنبوبية. يوفر مساحة في حقيبتك ويحمي اللفائف من النار.',
        'يمكنك وضع أي عدد من اللفائف في هذه الحاوية الأنبوبية. إنها توفر مساحة في حقيبتك وتحمي اللفائف من النار.',
      ],
    ],
    reason: '对照英文改正拼写、标点和写法',
  },
  'SeedPouch.name': ['remixed', 'SeedPouch_Name'],
  'SeedPouch.info': {
    from: ['remixed', 'SeedPouch_Info'],
    edits: [
      [
        'هذه الحقيبة المخملية الصغيرة تسمح لك بتخزين أي عدد من البذور فيها. مريحة جداً.',
        'هذا الكيس المخملي الصغير يتيح لك تخزين أي عدد من البذور فيه. إنه مريح جدًا.',
      ],
    ],
    reason: '对照英文改正拼写、标点和写法',
  },
  'WandHolster.name': ['remixed', 'WandHolster_Name'],
  'WandHolster.info': {
    from: ['remixed', 'WandHolster_Info'],
    edits: [
      [
        'حامل رفيع هذا مصنوع من جلد حيوان غريب. يسمح بحمل ما يصل إلى %d عصا بشكل مضغوط.',
        'هذا الحامل الرفيع مصنوع من جلد حيوان غريب، ويتيح حمل العصي بشكل مدمج. سعته من العصي: {size}.',
      ],
    ],
    reason: '对照英文通读后改正语法和用词',
  },
} satisfies TranslationSources<typeof en>;
