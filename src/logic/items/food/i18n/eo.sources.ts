// 每条Esperanto出自哪个仓库的哪一条，测试按它逐条核对。新写的。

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
  'MysteryMeat.hot': ['shattered', 'items.food.mysterymeat.hot'],
  'MysteryMeat.legs': {
    from: ['shattered', 'items.food.mysterymeat.legs'],
    edits: [['pied', 'gamb']],
    reason: '对照英文复查后修改：legs 译成了脚（piedoj）',
  },
  'MysteryMeat.notWell': {
    from: ['shattered', 'items.food.mysterymeat.not_well'],
    edits: [['sentiĝ', 'fart']],
    reason: '对照英文复查后修改：sentiĝi 是被感觉到',
  },
  'MysteryMeat.stuffed': { own: '自译，未经母语者审校；旧译文不用：「sentiĝas pufe」不是 stuffed' },
  'MysteryMeat.info': ['shattered', 'items.food.mysterymeat.desc'],
  'OverpricedRation.name': { own: '自译，未经母语者审校' },
  'OverpricedRation.eaten': {
    from: ['shattered', 'items.food.pasty$fishleftover.eat_msg'],
    edits: [['eĉ bongust', 'akceptebl']],
    reason: '对照英文复查后修改：「eĉ bongusta」说成了好吃',
  },
  'OverpricedRation.info': ['shattered', 'items.food.smallration.desc'],
  'Pasty.name': {
    from: ['shattered', 'items.food.pasty.name'],
    edits: [['aĵ', 'eĉ']],
    reason: '对照英文复查后修改：pasty 译成了面团类食品（pastaĵo）',
  },
  'Pasty.info': { own: '自译，未经母语者审校' },
} satisfies TranslationSources<typeof en>;
