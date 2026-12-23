// 每条Беларуская出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'ChargrilledMeat.name': ['shattered', 'items.food.chargrilledmeat.name'],
  'ChargrilledMeat.info': {
    own: '自译，未经母语者审校；旧译文不用：«looks like» перакладзена як «пахне»',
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
  'MysteryMeat.eaten': {
    from: ['shattered', 'items.food.mysterymeat.eat_msg'],
    edits: [['а', 'ая']],
    reason: '对照英文复查后修改：术语、语法或正字法',
  },
  'MysteryMeat.hot': ['shattered', 'items.food.mysterymeat.hot'],
  'MysteryMeat.legs': ['shattered', 'items.food.mysterymeat.legs'],
  'MysteryMeat.notWell': ['shattered', 'items.food.mysterymeat.not_well'],
  'MysteryMeat.stuffed': ['shattered', 'items.food.mysterymeat.stuffed'],
  'MysteryMeat.info': ['shattered', 'items.food.mysterymeat.desc'],
  'OverpricedRation.name': { own: '自译，未经母语者审校' },
  'OverpricedRation.eaten': {
    own: '自译，未经母语者审校；旧译文不用：«але нічога асабістага» — не «tasted ok»',
  },
  'OverpricedRation.info': { own: '自译，未经母语者审校；旧译文不用：术语或语法' },
  'Pasty.name': ['shattered', 'items.food.pasty.name'],
  'Pasty.info': { own: '自译，未经母语者审校' },
} satisfies TranslationSources<typeof en>;
