// 每条العربية出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Sign.deadEnd': { own: '自译，未经母语者审校' },
  'Sign.tip1': { own: '自译，未经母语者审校' },
  'Sign.tip2': { own: '自译，未经母语者审校' },
  'Sign.tip3': { own: '自译，未经母语者审校' },
  'Sign.tip4': { own: '自译，未经母语者审校' },
  'Sign.tip5': {
    from: ['remixed', 'Dungeon_Tips_4'],
    edits: [['احذر من الغو!', 'احذر غوو!']],
    reason: '术语统一',
  },
  'Sign.tip6': {
    from: ['remixed', 'Dungeon_Tips_5'],
    edits: [['بِكسل-مارت - كل ما تحتاجه لمغامرة ناجحة!', 'بكسل-مارت: كل ما تحتاجه لمغامرة ناجحة!']],
    reason: '对照英文改正拼写、标点和写法',
  },
  'Sign.tip7': { own: '自译，未经母语者审校' },
  'Sign.tip8': {
    from: ['remixed', 'Dungeon_Tips_7'],
    edits: [['الجوع لا يؤذي، لكن المجاعة تؤذي.', 'الإحساس بالجوع لا يؤذي، لكن التضور جوعًا يؤذي.']],
    reason: '对照英文通读后改正语法和用词',
  },
  'Sign.tip9': { own: '自译，未经母语者审校' },
  'Sign.tip10': { own: '自译，未经母语者审校' },
  'Sign.tip11': { own: '自译，未经母语者审校' },
  'Sign.tip12': { own: '自译，未经母语者审校' },
  'Sign.tip13': { own: '自译，未经母语者审校' },
  'Sign.tip14': { own: '自译，未经母语者审校' },
  'Sign.tip15': {
    from: ['remixed', 'Dungeon_Tips_14'],
    edits: [
      [
        'خطر! الآلات الثقيلة يمكن أن تسبب الإصابة، بتر الأطراف أو الموت!',
        'خطر! الآلات الثقيلة قد تسبب الإصابة أو فقدان الأطراف أو الموت!',
      ],
    ],
    reason: '对照英文改正拼写、标点和写法',
  },
  'Sign.tip16': { own: '自译，未经母语者审校' },
  'Sign.tip17': {
    from: ['remixed', 'Dungeon_Tips_16'],
    edits: [
      [
        'عند ترقية سلاح مسحور، هناك احتمال لتدمير ذلك السحر.',
        'عند ترقية سلاح مسحور ثمة احتمال لتدمير ذلك السحر.',
      ],
    ],
    reason: '对照英文通读后改正语法和用词',
  },
  'Sign.tip18': { own: '自译，未经母语者审校' },
  'Sign.tip19': { own: '自译，未经母语者审校' },
  'Sign.tip20': { own: '自译，未经母语者审校' },
  'Sign.tip21': {
    from: ['remixed', 'Dungeon_Tips_20'],
    edits: [['بكسل-مارت. أسعار خاصة لصيادي الشياطين!', 'بكسل-مارت. أسعار خاصة لصائدي الشياطين!']],
    reason: '术语统一',
  },
  'Sign.burn': { own: '自译，未经母语者审校' },
  'Chasm.title': ['shattered', 'levels.level.chasm_name'],
  'Chasm.yes': {
    from: ['shattered', 'levels.features.chasm.yes'],
    edits: [['نعم, أنا أعرف ما أفعله', 'نعم، أنا أعرف ما أفعله']],
    reason: '对照英文改正拼写、标点和写法',
  },
  'Chasm.no': {
    from: ['shattered', 'levels.features.chasm.no'],
    edits: [['لا لقد غيرت راي', 'لا، لقد غيرت رأيي']],
    reason: '对照英文改正拼写、标点和写法',
  },
  'Chasm.jump': { own: '自译，未经母语者审校' },
  'Chasm.onDeath': {
    from: ['shattered', 'levels.features.chasm.ondeath'],
    edits: [['لقد سقطت حتى الموت...', 'سقطت فلقيت حتفك...']],
    reason: '对照英文通读后改正语法和用词',
  },
  'AlchemyPot.selectSeed': { own: '自译，未经母语者审校' },
} satisfies TranslationSources<typeof en>;
