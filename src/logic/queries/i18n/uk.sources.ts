// 每条乌克兰语出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 每条取自哪个仓库的哪一条；第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
  'describeCell.crystalChest': ['shattered', 'items.heap.crystal_chest'],
  'describeCell.inside': {
    from: ['remixed', 'WndInfoItem_Inside'],
    edits: [
      ['У середині ти бачиш ', 'Усередині видно '],
      ['%s, але, ', '({item}), але '],
    ],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'describeCell.unknown': {
    own: '自译，未经母语者审校',
  },
  'describeCell.nothing': {
    from: ['remixed', 'WndInfoCell_Nothing'],
    edits: [['нема.', 'немає.']],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'describeCell.sale': {
    from: ['remixed', 'WndTradeItem_Sale'],
    edits: [
      ['%1$s ', '{item} '],
      ['%2$dз', '{price} зол.'],
    ],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'describeCell.chest': ['shattered', 'items.heap.chest'],
  'describeCell.lockedChest': ['shattered', 'items.heap.locked_chest'],
  'describeCell.tomb': {
    own: '自译，未经母语者审校',
  },
  'describeCell.skeleton': ['shattered', 'items.heap.skeleton'],
  'describeCell.wontKnow': {
    own: '自译，未经母语者审校',
  },
  'describeCell.owner': {
    own: '自译，未经母语者审校',
  },
  'describeCell.remains': {
    from: ['shattered', 'items.heap.remains_desc'],
    edits: [
      ['залишилося ', 'лишилося '],
      ['ваших ', 'твоїх '],
      ['покопатися в його рештках.', 'пошукати тут щось цінне.'],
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
