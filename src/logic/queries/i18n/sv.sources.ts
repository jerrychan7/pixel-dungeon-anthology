// 每条瑞典语出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'describeCell.crystalChest': ['shattered', 'items.heap.crystal_chest'],
  'describeCell.inside': { own: '自译，未经母语者审校' },
  'describeCell.unknown': ['shattered', 'scenes.gamescene.dont_know'],
  'describeCell.nothing': { own: '自译，未经母语者审校' },
  'describeCell.sale': { own: '自译，未经母语者审校' },
  'describeCell.chest': ['shattered', 'items.heap.chest'],
  'describeCell.lockedChest': ['shattered', 'items.heap.locked_chest'],
  'describeCell.tomb': { own: '自译，未经母语者审校' },
  'describeCell.skeleton': ['shattered', 'items.heap.skeleton'],
  'describeCell.wontKnow': ['shattered', 'items.heap.chest_desc'],
  'describeCell.owner': {
    from: ['shattered', 'items.heap.tomb_desc'],
    edits: [
      [
        'Den här uråldriga graven kan innehålla något användbart, men dess ägare kommer med största sannolikhet att motsätta sig kontroll.',
        'Den här uråldriga graven kan innehålla något användbart, men dess ägare kommer med största sannolikhet att motsätta sig att du tittar efter.',
      ],
    ],
    reason: '“motsätta sig kontroll” 意思不通',
  },
  'describeCell.remains': ['shattered', 'items.heap.remains_desc'],
  'describeCell.needKey': ['shattered', 'items.heap.locked_chest_desc'],
  'describeCell.mobStatus': { own: '自译，未经母语者审校' },
  'heroSheet.title': {
    from: ['shattered', 'windows.wndgameinprogress.title'],
    edits: [['Nivå %1$d%2$s', '{className}, nivå {level}']],
    reason: '原译两个参数之间缺空格',
  },
} satisfies TranslationSources<typeof en>;
