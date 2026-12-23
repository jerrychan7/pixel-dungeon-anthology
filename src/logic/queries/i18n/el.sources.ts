// 每条Ελληνικά出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'describeCell.crystalChest': ['shattered', 'items.heap.crystal_chest'],
  'describeCell.inside': ['remixed', 'WndInfoItem_Inside'],
  'describeCell.unknown': ['shattered', 'scenes.gamescene.dont_know'],
  'describeCell.nothing': ['remixed', 'WndInfoCell_Nothing'],
  'describeCell.sale': ['remixed', 'WndTradeItem_Sale'],
  'describeCell.chest': ['shattered', 'items.heap.chest'],
  'describeCell.lockedChest': ['shattered', 'items.heap.locked_chest'],
  'describeCell.tomb': ['shattered', 'items.heap.tomb'],
  'describeCell.skeleton': ['shattered', 'items.heap.skeleton'],
  'describeCell.wontKnow': ['shattered', 'items.heap.chest_desc'],
  'describeCell.owner': ['shattered', 'items.heap.tomb_desc'],
  'describeCell.remains': ['shattered', 'items.heap.remains_desc'],
  'describeCell.needKey': ['shattered', 'items.heap.locked_chest_desc'],
  'describeCell.mobStatus': { own: '自译，未经母语者审校' },
  'heroSheet.title': {
    from: ['shattered', 'windows.wndgameinprogress.title'],
    edits: [['%2$s Επιπεδου %1$d', '{className} · επίπεδο {level}']],
    reason: '对照英文通读后改正术语、人称、冠词和格接参数、语法；未经母语者审校',
  },
} satisfies TranslationSources<typeof en>;
