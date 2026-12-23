// 每条العربية出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'describeCell.crystalChest': ['shattered', 'items.heap.crystal_chest'],
  'describeCell.inside': {
    from: ['shattered', 'items.heap.crystal_chest_desc'],
    edits: [
      [
        'يمكنك رؤية _%s_ بداخله, لكن لفتح الصندوق تحتاج إلى مفتاح بلوري.',
        'ترى {item} بداخله، لكن فتح الصندوق يحتاج إلى مفتاح ذهبي.',
      ],
    ],
    reason: 'golden key 配到了水晶钥匙句子（按来源英文）',
  },
  'describeCell.unknown': ['shattered', 'scenes.gamescene.dont_know'],
  'describeCell.nothing': { own: '自译，未经母语者审校' },
  'describeCell.sale': { own: '自译，未经母语者审校' },
  'describeCell.chest': ['shattered', 'items.heap.chest'],
  'describeCell.lockedChest': ['shattered', 'items.heap.locked_chest'],
  'describeCell.tomb': ['shattered', 'items.heap.tomb'],
  'describeCell.skeleton': ['shattered', 'items.heap.skeleton'],
  'describeCell.wontKnow': ['shattered', 'items.heap.chest_desc'],
  'describeCell.owner': {
    from: ['shattered', 'items.heap.tomb_desc'],
    edits: [
      [
        'قد يحتوي هذا القبر القديم على شيء مفيد, لكن صاحبه سيعترض بشدة على فحصه.',
        'قد يحتوي هذا القبر القديم على شيء مفيد، لكن صاحبه سيعترض بشدة على فحصه.',
      ],
    ],
    reason: '标点用阿拉伯语的写法',
  },
  'describeCell.remains': {
    from: ['shattered', 'items.heap.remains_desc'],
    edits: [
      [
        'هذا كل ما تبقى من أحد سوابقك. ربما يستحق الفحص بحثًا عن أي أشياء ثمينة.',
        'هذا كل ما تبقى من أحد أسلافك في المغامرة. ربما يستحق البحث فيه عن أشياء ثمينة.',
      ],
    ],
    reason: 'predecessors 译成“سوابقك”（你的前科）',
  },
  'describeCell.needKey': ['shattered', 'items.heap.locked_chest_desc'],
  'describeCell.mobStatus': { own: '自译，未经母语者审校' },
  'heroSheet.title': {
    from: ['shattered', 'windows.wndgameinprogress.title'],
    edits: [['المستوى %1$d %2$s', '{className}، المستوى {level}']],
    reason: '对照英文通读后改正语法和用词',
  },
} satisfies TranslationSources<typeof en>;
