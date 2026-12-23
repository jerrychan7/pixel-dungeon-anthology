// 每条波兰语出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 每条取自哪个仓库的哪一条；第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
  'describeCell.crystalChest': ['shattered', 'items.heap.crystal_chest'],
  'describeCell.inside': {
    own: '自译，未经母语者审校',
  },
  'describeCell.unknown': {
    from: ['shattered', 'scenes.gamescene.dont_know'],
    edits: [['wiesz ', 'wiesz, ']],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'describeCell.nothing': {
    from: ['remixed', 'WndInfoCell_Nothing'],
    edits: [['Tutaj ', 'Tu ']],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'describeCell.sale': {
    own: '自译，未经母语者审校',
  },
  'describeCell.chest': ['shattered', 'items.heap.chest'],
  'describeCell.lockedChest': ['shattered', 'items.heap.locked_chest'],
  'describeCell.tomb': ['shattered', 'items.heap.tomb'],
  'describeCell.skeleton': ['shattered', 'items.heap.skeleton'],
  'describeCell.wontKnow': {
    own: '自译，未经母语者审校',
  },
  'describeCell.owner': ['shattered', 'items.heap.tomb_desc'],
  'describeCell.remains': {
    from: ['shattered', 'items.heap.remains_desc'],
    edits: [
      ['wszystko ', 'wszystko, '],
      ['sprawdzić ', 'sprawdzić, '],
    ],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'describeCell.needKey': {
    own: '自译，未经母语者审校',
  },
  'describeCell.mobStatus': {
    own: '自译，未经母语者审校',
  },
  'heroSheet.title': {
    own: '自译，未经母语者审校',
  },
} satisfies TranslationSources<typeof en>;
