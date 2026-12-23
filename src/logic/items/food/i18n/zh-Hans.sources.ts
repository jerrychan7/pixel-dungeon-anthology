// 每条译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
  'ChargrilledMeat.name': ['shattered', 'items.food.chargrilledmeat.name'],
  'ChargrilledMeat.info': ['shattered', 'items.food.chargrilledmeat.desc'],
  'Food.eaten': ['shattered', 'items.food.food.eat_msg'],
  'Food.name': ['shattered', 'items.food.food.name'],
  'Food.info': ['shattered', 'items.food.food.desc'],
  'FrozenCarpaccio.name': ['shattered', 'items.food.frozencarpaccio.name'],
  'FrozenCarpaccio.invisible': ['shattered', 'items.food.frozencarpaccio.invis'],
  'FrozenCarpaccio.harden': ['shattered', 'items.food.frozencarpaccio.hard'],
  'FrozenCarpaccio.refresh': ['shattered', 'items.food.frozencarpaccio.refresh'],
  'FrozenCarpaccio.better': ['shattered', 'items.food.frozencarpaccio.better'],
  'FrozenCarpaccio.info': ['espd', 'items.food.frozencarpaccio.desc'],
  'MysteryMeat.name': ['shattered', 'items.food.mysterymeat.name'],
  'MysteryMeat.eaten': {
    from: ['shattered', 'items.food.mysterymeat.eat_msg'],
    edits: [['...', '……']],
    reason: '标点统一成中文写法',
  },
  'MysteryMeat.hot': ['shattered', 'items.food.mysterymeat.hot'],
  'MysteryMeat.legs': ['shattered', 'items.food.mysterymeat.legs'],
  'MysteryMeat.notWell': {
    from: ['shattered', 'items.food.mysterymeat.not_well'],
    edits: [['...', '……']],
    reason: '标点统一成中文写法',
  },
  'MysteryMeat.stuffed': ['shattered', 'items.food.mysterymeat.stuffed'],
  'MysteryMeat.info': ['shattered', 'items.food.mysterymeat.desc'],
  'OverpricedRation.name': ['espd', 'items.food.overpricedration.name'],
  'OverpricedRation.eaten': ['espd', 'items.food.overpricedration.eat_msg'],
  'OverpricedRation.info': ['espd', 'items.food.overpricedration.desc'],
  'Pasty.name': ['shattered', 'items.food.pasty.name'],
  'Pasty.info': ['espd', 'items.food.food.pasty_desc'],
} satisfies TranslationSources<typeof en>;
