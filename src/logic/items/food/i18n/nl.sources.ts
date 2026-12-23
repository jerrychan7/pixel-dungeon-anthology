// 每条Nederlands出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'ChargrilledMeat.name': { own: '按术语对照表统一用词，和上游译法不同；自译，未经母语者审校' },
  'ChargrilledMeat.info': {
    from: ['shattered', 'items.food.chargrilledmeat.desc'],
    edits: [['er uit', 'eruit']],
    reason: '按术语对照表、标点和语法，订正原译文',
  },
  'Food.eaten': ['shattered', 'items.food.food.eat_msg'],
  'Food.name': ['shattered', 'items.food.food.name'],
  'Food.info': ['shattered', 'items.food.food.desc'],
  'FrozenCarpaccio.name': ['shattered', 'items.food.frozencarpaccio.name'],
  'FrozenCarpaccio.invisible': ['shattered', 'items.food.frozencarpaccio.invis'],
  'FrozenCarpaccio.harden': { own: '自译，未经母语者审校' },
  'FrozenCarpaccio.refresh': ['shattered', 'items.food.frozencarpaccio.refresh'],
  'FrozenCarpaccio.better': ['shattered', 'items.food.frozencarpaccio.better'],
  'FrozenCarpaccio.info': { own: '自译，未经母语者审校' },
  'MysteryMeat.name': ['shattered', 'items.food.mysterymeat.name'],
  'MysteryMeat.eaten': ['shattered', 'items.food.mysterymeat.eat_msg'],
  'MysteryMeat.hot': {
    from: ['shattered', 'items.food.mysterymeat.hot'],
    edits: [['heet!!', 'heet!']],
    reason: '按术语对照表、标点和语法，订正原译文',
  },
  'MysteryMeat.legs': {
    from: ['shattered', 'items.food.mysterymeat.legs'],
    edits: [['kan', 'kunt']],
    reason: '按术语对照表、标点和语法，订正原译文',
  },
  'MysteryMeat.notWell': ['shattered', 'items.food.mysterymeat.not_well'],
  'MysteryMeat.stuffed': ['shattered', 'items.food.mysterymeat.stuffed'],
  'MysteryMeat.info': ['shattered', 'items.food.mysterymeat.desc'],
  'OverpricedRation.name': { own: '原译文不能直接用（原译是不存在的词）；自译，未经母语者审校' },
  'OverpricedRation.eaten': ['shattered', 'items.food.pasty$fishleftover.eat_msg'],
  'OverpricedRation.info': ['shattered', 'items.food.smallration.desc'],
  'Pasty.name': ['shattered', 'items.food.pasty.name'],
  'Pasty.info': { own: '自译，未经母语者审校' },
} satisfies TranslationSources<typeof en>;
