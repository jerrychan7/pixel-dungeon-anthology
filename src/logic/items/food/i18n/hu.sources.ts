// 每条匈牙利语译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'ChargrilledMeat.name': ['shattered', 'items.food.chargrilledmeat.name'],
  'ChargrilledMeat.info': ['shattered', 'items.food.chargrilledmeat.desc'],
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
    edits: [['Hűha, ez csípős!', 'Hűha, ez forró!']],
    reason: '对照英文改正，未经母语者审校',
  },
  'MysteryMeat.legs': ['shattered', 'items.food.mysterymeat.legs'],
  'MysteryMeat.notWell': ['shattered', 'items.food.mysterymeat.not_well'],
  'MysteryMeat.stuffed': ['shattered', 'items.food.mysterymeat.stuffed'],
  'MysteryMeat.info': ['shattered', 'items.food.mysterymeat.desc'],
  'OverpricedRation.name': {
    from: ['remixed', 'OverpricedRation_Name'],
    edits: [['méregdrága készletek', 'túlárazott ételadag']],
    reason: '对照英文改正，未经母语者审校',
  },
  'OverpricedRation.eaten': ['shattered', 'items.food.pasty$fishleftover.eat_msg'],
  'OverpricedRation.info': ['shattered', 'items.food.smallration.desc'],
  'Pasty.name': ['shattered', 'items.food.pasty.name'],
  'Pasty.info': { own: '自译，未经母语者审校' },
} satisfies TranslationSources<typeof en>;
