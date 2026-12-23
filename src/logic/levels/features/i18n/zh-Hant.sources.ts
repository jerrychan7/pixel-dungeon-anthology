// 每条繁体中文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 每条取自哪个仓库的哪一条；第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
  'Sign.deadEnd': ['remixed', 'Dungeon_DeadEnd'],
  'Sign.tip1': {
    from: ['remixed', 'Dungeon_Tips_0'],
    edits: [['對於使用武器、防具要量力而為。', '別高估自己的力量，使用你駕馭得了的武器和護甲。']],
    reason: '按术语表统一称呼和写法',
  },
  'Sign.tip2': {
    from: ['remixed', 'Dungeon_Tips_1'],
    edits: [
      ['牢裏', '牢裡並非所有'],
      ['不會明擺在你面前', '都能一眼看出'],
      ['你被困住了', '走投無路'],
      ['嘗試去尋', '就找'],
      ['藏門', '藏的門'],
    ],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'Sign.tip5': {
    from: ['remixed', 'Dungeon_Tips_4'],
    edits: [['咕!', '咕！']],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'Sign.tip6': {
    from: ['remixed', 'Dungeon_Tips_5'],
    edits: [['大!', '大！']],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'Sign.tip7': {
    from: ['remixed', 'Dungeon_Tips_6'],
    edits: [
      ['鑒', '鑑'],
      ['盡早', '儘早'],
      ['藥水', '藥劑'],
    ],
    reason: '按术语表统一称呼和写法；对着英文复读后改正，统一用字、标点和术语',
  },
  'Sign.tip8': {
    from: ['remixed', 'Dungeon_Tips_7'],
    edits: [
      ['人在饑', '肚子'],
      ['的時候', ''],
      ['會痛', '會傷身'],
      ['人在饑', '極度飢'],
      ['難耐的時候', ''],
      ['很痛', ''],
    ],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'Sign.tip10': {
    from: ['remixed', 'Dungeon_Tips_9'],
    edits: [['了!', '了！']],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'Sign.tip11': {
    from: ['remixed', 'Dungeon_Tips_10'],
    edits: [
      ['花更', '花錢。活更'],
      ['多的錢，走更長的路', '久'],
    ],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'Sign.tip12': {
    from: ['remixed', 'Dungeon_Tips_11'],
    edits: [
      ['當你', ''],
      ['被怪', '被多隻怪'],
      ['物攻', '物同時圍攻'],
      ['攻擊', '攻'],
      ['，嘗', '，'],
      ['試躲', '試著退'],
    ],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'Sign.tip14': {
    from: ['remixed', 'Dungeon_Tips_13'],
    edits: [
      ['復活十字架', '重生十字架'],
      ['多個', '同時持有多個'],
      ['法一起使用', '有意義'],
      ['因為你會在', ''],
      ['時丟', '時它們都會遺'],
      ['所有的道具', ''],
    ],
    reason: '按术语表统一称呼和写法；对着英文复读后改正，统一用字、标点和术语',
  },
  'Sign.tip15': {
    from: ['remixed', 'Dungeon_Tips_14'],
    edits: [
      ['! ', '！'],
      ['會使你', '可能造成'],
      ['，殘廢，甚至', '、失去肢體或'],
      ['亡!', '亡！'],
    ],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'Sign.tip16': {
    from: ['remixed', 'Dungeon_Tips_15'],
    edits: [
      ['。 ', '。讓'],
      ['裏的', '生活更'],
      ['全房', '全'],
    ],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'Sign.tip17': {
    from: ['remixed', 'Dungeon_Tips_16'],
    edits: [['升級附魔過的裝備會有損壞附魔的可能。', '升級附魔過的武器時，有可能毀掉上面的附魔。']],
    reason: '按术语表统一称呼和写法',
  },
  'Sign.tip20': {
    from: ['remixed', 'Dungeon_Tips_19'],
    edits: [['上朝覲見嚴禁刀具!', '陛下面前，禁止攜帶武器！']],
    reason: '按术语表统一称呼和写法',
  },
  'Sign.tip21': {
    from: ['remixed', 'Dungeon_Tips_20'],
    edits: [
      ['給與', '給予'],
      ['獵手', '獵人'],
      ['惠!', '惠！'],
    ],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'Chasm.title': ['shattered', 'levels.features.chasm.chasm'],
  'Chasm.yes': ['shattered', 'levels.features.chasm.yes'],
  'Chasm.no': ['shattered', 'levels.features.chasm.no'],
  'Chasm.jump': ['remixed', 'Chasm_Jump'],
  'Chasm.onDeath': {
    from: ['shattered', 'levels.features.chasm.ondeath'],
    edits: [['落地過猛', '']],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'AlchemyPot.selectSeed': ['remixed', 'AlchemyPot_SelectSeed'],
  'Sign.tip3': { own: '自译，未经母语者审校' },
  'Sign.tip4': { own: '自译，未经母语者审校' },
  'Sign.tip9': { own: '自译，未经母语者审校' },
  'Sign.tip13': { own: '自译，未经母语者审校' },
  'Sign.tip18': { own: '自译，未经母语者审校' },
  'Sign.tip19': { own: '自译，未经母语者审校' },
  'Sign.burn': { own: '自译，未经母语者审校' },
} satisfies TranslationSources<typeof en>;
