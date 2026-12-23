// 每条Беларуская出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'describeCell.crystalChest': ['shattered', 'items.heap.crystal_chest'],
  'describeCell.inside': { own: '自译，未经母语者审校' },
  'describeCell.unknown': ['shattered', 'scenes.gamescene.dont_know'],
  'describeCell.nothing': { own: '自译，未经母语者审校' },
  'describeCell.sale': { own: '自译，未经母语者审校' },
  'describeCell.chest': ['shattered', 'items.heap.chest'],
  'describeCell.lockedChest': {
    from: ['shattered', 'items.heap.locked_chest'],
    edits: [['чыне', 'мкнё']],
    reason: '对照英文复查后修改：locked перакладзена як «зачынены»',
  },
  'describeCell.tomb': ['shattered', 'items.heap.tomb'],
  'describeCell.skeleton': ['shattered', 'items.heap.skeleton'],
  'describeCell.wontKnow': ['shattered', 'items.heap.chest_desc'],
  'describeCell.owner': ['shattered', 'items.heap.tomb_desc'],
  'describeCell.remains': {
    from: ['shattered', 'items.heap.remains_desc'],
    edits: [
      [
        'тваіх папярэднікаў. Мабыць, варта праверыць. Р',
        'вашых папярэднікаў. Мабыць, варта праверыць: р',
      ],
    ],
    reason: '对照英文复查后修改：术语、语法或正字法',
  },
  'describeCell.needKey': ['shattered', 'items.heap.locked_chest_desc'],
  'describeCell.mobStatus': { own: '自译，未经母语者审校' },
  'heroSheet.title': { own: '自译，未经母语者审校' },
} satisfies TranslationSources<typeof en>;
