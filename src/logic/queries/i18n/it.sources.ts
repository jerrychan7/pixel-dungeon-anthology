// 每条Italiano出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'describeCell.crystalChest': ['shattered', 'items.heap.crystal_chest'],
  'describeCell.inside': { own: '原译文不能直接用；自译，未经母语者审校' },
  'describeCell.unknown': ['shattered', 'scenes.gamescene.dont_know'],
  'describeCell.nothing': ['remixed', 'WndInfoCell_Nothing'],
  'describeCell.sale': ['remixed', 'WndTradeItem_Sale'],
  'describeCell.chest': ['shattered', 'items.heap.chest'],
  'describeCell.lockedChest': { own: '原译文不能直接用；自译，未经母语者审校' },
  'describeCell.tomb': ['shattered', 'items.heap.tomb'],
  'describeCell.skeleton': ['shattered', 'items.heap.skeleton'],
  'describeCell.wontKnow': {
    from: ['shattered', 'items.heap.chest_desc'],
    edits: [['aprirai!', 'apri!']],
    reason: '按术语对照表、标点和语法，订正原译文',
  },
  'describeCell.owner': ['shattered', 'items.heap.tomb_desc'],
  'describeCell.remains': ['shattered', 'items.heap.remains_desc'],
  'describeCell.needKey': { own: '原译文不能直接用；自译，未经母语者审校' },
  'describeCell.mobStatus': { own: '自译，未经母语者审校' },
  'heroSheet.title': ['shattered', 'windows.wndgameinprogress.title'],
} satisfies TranslationSources<typeof en>;
