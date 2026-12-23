// 每条捷克语出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'describeCell.crystalChest': ['shattered', 'items.heap.crystal_chest'],
  'describeCell.inside': { own: '自译，未经母语者审校' },
  'describeCell.unknown': {
    from: ['shattered', 'scenes.gamescene.dont_know'],
    edits: [['Nevíš co tam je.', 'Nevíš, co tam je.']],
    reason: '订正误译、语法、主角性别指代或措辞',
  },
  'describeCell.nothing': { own: '自译，未经母语者审校' },
  'describeCell.sale': { own: '自译，未经母语者审校' },
  'describeCell.chest': ['shattered', 'items.heap.chest'],
  'describeCell.lockedChest': ['shattered', 'items.heap.locked_chest'],
  'describeCell.tomb': ['shattered', 'items.heap.tomb'],
  'describeCell.skeleton': ['shattered', 'items.heap.skeleton'],
  'describeCell.wontKnow': ['shattered', 'items.heap.chest_desc'],
  'describeCell.owner': ['shattered', 'items.heap.tomb_desc'],
  'describeCell.remains': {
    from: ['shattered', 'items.heap.remains_desc'],
    edits: [
      [
        'Tohle je vše, co zbylo z jednoho z tvých předchůdců. Možná by stálo za to, podívat se tu po cennostech.',
        'Tohle je vše, co zbylo z jednoho z tvých předchůdců. Možná by stálo za to podívat se tu po cennostech.',
      ],
    ],
    reason: '订正误译、语法、主角性别指代或措辞',
  },
  'describeCell.needKey': {
    from: ['shattered', 'items.heap.locked_chest_desc'],
    edits: [
      [
        'Nebudeš vědět co je uvnitř, dokud ji neotevřeš! Ale na otevření budeš potřebovat zlatý klíč.',
        'Nebudeš vědět, co je uvnitř, dokud ji neotevřeš! Ale na otevření budeš potřebovat zlatý klíč.',
      ],
    ],
    reason: '订正误译、语法、主角性别指代或措辞',
  },
  'describeCell.mobStatus': { own: '自译，未经母语者审校' },
  'heroSheet.title': ['shattered', 'windows.wndgameinprogress.title'],
} satisfies TranslationSources<typeof en>;
