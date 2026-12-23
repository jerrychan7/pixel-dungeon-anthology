// 每条韩语出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 每条取自哪个仓库的哪一条；第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
  'describeCell.crystalChest': { own: '自译，未经母语者审校' },
  'describeCell.inside': { own: '自译，未经母语者审校' },
  'describeCell.unknown': {
    from: ['shattered', 'scenes.gamescene.dont_know'],
    edits: [['없다.', '없습니다.']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'describeCell.nothing': ['remixed', 'WndInfoCell_Nothing'],
  'describeCell.sale': { own: '自译，未经母语者审校' },
  'describeCell.chest': ['shattered', 'items.heap.chest'],
  'describeCell.lockedChest': ['shattered', 'items.heap.locked_chest'],
  'describeCell.tomb': ['shattered', 'items.heap.tomb'],
  'describeCell.skeleton': ['shattered', 'items.heap.skeleton'],
  'describeCell.wontKnow': {
    from: ['shattered', 'items.heap.chest_desc'],
    edits: [['없다!', '없습니다!']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'describeCell.owner': {
    from: ['shattered', 'items.heap.tomb_desc'],
    edits: [
      ['같다.', '같습니다.'],
      ['것이다.', '것입니다.'],
    ],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'describeCell.remains': {
    from: ['shattered', 'items.heap.remains_desc'],
    edits: [
      ['잔해.', '잔해입니다.'],
      ['보인다.', '보입니다.'],
    ],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'describeCell.needKey': { own: '自译，未经母语者审校' },
  'describeCell.mobStatus': { own: '自译，未经母语者审校' },
  'heroSheet.title': ['shattered', 'windows.wndgameinprogress.title'],
} satisfies TranslationSources<typeof en>;
