// 每条日语出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 每条取自哪个仓库的哪一条；第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
  'describeCell.unknown': ['shattered', 'scenes.gamescene.dont_know'],
  'describeCell.nothing': ['remixed', 'WndInfoCell_Nothing'],
  'describeCell.chest': ['shattered', 'items.heap.chest'],
  'describeCell.lockedChest': ['shattered', 'items.heap.locked_chest'],
  'describeCell.tomb': ['shattered', 'items.heap.tomb'],
  'describeCell.skeleton': ['shattered', 'items.heap.skeleton'],
  'describeCell.wontKnow': ['shattered', 'items.heap.chest_desc'],
  'describeCell.owner': ['shattered', 'items.heap.tomb_desc'],
  'describeCell.remains': ['shattered', 'items.heap.remains_desc'],
  'heroSheet.title': {
    from: ['shattered', 'windows.wndgameinprogress.title'],
    edits: [['レベル %1$d %2$s', 'レベル{level} {className}']],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'describeCell.mobStatus': { own: '原版在代码里接的句点，这种文字用全角句号，未经母语者审校' },
  'describeCell.crystalChest': { own: '自译，未经母语者审校' },
  'describeCell.inside': { own: '自译，未经母语者审校' },
  'describeCell.sale': { own: '自译，未经母语者审校' },
  'describeCell.needKey': { own: '自译，未经母语者审校' },
} satisfies TranslationSources<typeof en>;
