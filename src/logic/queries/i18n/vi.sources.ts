// 每条越南语译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'describeCell.crystalChest': ['shattered', 'items.heap.crystal_chest'],
  'describeCell.inside': ['remixed', 'WndInfoItem_Inside'],
  'describeCell.unknown': ['shattered', 'scenes.gamescene.dont_know'],
  'describeCell.nothing': ['remixed', 'WndInfoCell_Nothing'],
  'describeCell.sale': {
    from: ['remixed', 'WndTradeItem_Sale'],
    edits: [['BÁN: %1$s - %2$dg', 'BÁN: {item} - {price} vàng']],
    reason: '对照英文改正，未经母语者审校',
  },
  'describeCell.chest': ['shattered', 'items.heap.chest'],
  'describeCell.lockedChest': ['shattered', 'items.heap.locked_chest'],
  'describeCell.tomb': ['shattered', 'items.heap.tomb'],
  'describeCell.skeleton': ['shattered', 'items.heap.skeleton'],
  'describeCell.wontKnow': ['shattered', 'items.heap.chest_desc'],
  'describeCell.owner': ['shattered', 'items.heap.tomb_desc'],
  'describeCell.remains': ['shattered', 'items.heap.remains_desc'],
  'describeCell.needKey': ['shattered', 'items.heap.locked_chest_desc'],
  'describeCell.mobStatus': { own: '自译，未经母语者审校' },
  'heroSheet.title': ['shattered', 'windows.wndgameinprogress.title'],
} satisfies TranslationSources<typeof en>;
